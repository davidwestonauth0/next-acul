# CIBA Poll — Auth0 Forms custom field

Drives the wait-and-retry loop for CIBA (Client-Initiated Backchannel
Authentication) approval. Shows a spinner + status message while waiting,
and a "Check now" button once polling has given up.

## Why this needs a Flow step, not just this component

This component **cannot call `/oauth/token` itself** — a CIBA poll request
needs the client's `client_secret`, which must never be exposed to browser
JS. Only a Form's own **Custom API Request** Flow step can hold that
secret server-side. So the actual poll request lives in this Step's Flow,
and this component's job is to trigger that Flow repeatedly
(`context.form.goForward()`) and react to what it reports back.

## Required Flow wiring on this Step

1. **Custom API Request** — `POST https://{domain}/oauth/token`
   ```
   grant_type=urn:openid:params:grant-type:ciba
   client_id={{...}}
   client_secret={{...}}
   auth_req_id={{vars.auth_req_id}}
   ```
   (`auth_req_id` comes from the earlier `/bc-authorize` call — store it as a
   shared variable on whatever step makes that call.)

2. **Store shared variable** — write the API response's outcome so this
   component can read it back on the next `update()`:
   - `vars.ciba_error_code` ← the response's `error` field (blank/absent
     when the call succeeded — i.e. approval already happened).
   - `vars.ciba_error_description` ← the response's `error_description`.
   - `vars.ciba_ack_id` ← **`{{fields.<this field's id>.requestId}}`**, i.e.
     echo this field's own current `requestId` value straight back. This is
     the important one — see "Why `ackId` exists" below.
   - While pending, Auth0 returns `error: "authorization_pending"`,
     `error_description: "The user has not yet approved the request"` — this
     is expected and is NOT a failure, just "ask again later" (see below).

3. On success (no `error` in the response), also store whatever token
   fields you need downstream (`access_token`, `id_token`) to their own
   shared variables — this component itself never touches or exposes them.

4. **This Step's transition/condition** must NOT advance to the next step
   just because the Flow ran — only when `vars.ciba_error_code` is empty.
   This component calling `goForward()` re-runs the Flow each time; whether
   that actually leaves the Step is entirely this condition's job, not the
   component's.

### Why `ackId` exists

Without it, this component has no way to tell "the Flow just ran and
approval succeeded" apart from "the Flow hasn't run yet, and
`vars.ciba_error_code` is simply still at its default, never-set blank
value" — both look identical (`errorCode: null`). That ambiguity caused a
real bug: the very first attempt was misread as instantly "approved"
*before* its own `goForward()` had gotten the Flow to make the CIBA request
even once, because Forms re-validates the step (calling this component's
`getValue()`/triggering another `update()`) essentially immediately, well
before the Flow's async Custom API Request step has actually returned.

`requestId` is a fresh ID generated every time this component starts a new
attempt (exposed on `getValue()`/`setValue()`). Step 2's write of
`vars.ciba_ack_id` back to that same value is the Flow's way of confirming
"I have now actually processed *this specific* attempt" — the component
only acts on `errorCode`/`errorMessage` once it sees its own current
`requestId` echoed back as `ackId`. Until then, an update() carrying stale
or blank values is correctly ignored instead of misread as an outcome.

As a backstop for cases where the Flow's async step is slow enough that no
acking `update()` arrives promptly at all, `stallTimeoutMs` (default
`15000`) makes the component just retry on its own if nothing acks in time
— same as a normal pending response, rather than waiting forever.

## Setup

| File | Goes into |
| --- | --- |
| `component.js` | Source code |
| `component.css` | CSS |
| `schema.json` | JSON Schema |
| `params.txt` | Params |

Params are one `key;value` pair per line (`;` separates key from value, no
trailing `;`).

## Params

- `errorCode` / `errorMessage` / `ackId` — bind these to the shared
  variables the Flow wrote (defaults in `params.txt` assume
  `vars.ciba_error_code` / `vars.ciba_error_description` /
  `vars.ciba_ack_id` — adjust if you named them differently). See "Why
  `ackId` exists" above — it's not optional, without it the component can't
  reliably tell a real approval from a not-yet-run Flow.
- `stallTimeoutMs` (default `15000`) — if no ack for the current attempt
  arrives within this long, retry anyway rather than waiting forever.
- `initialDelayMs` (default `300`) — how long to wait after this field first
  mounts before its very first `goForward()` fires. This field's `init()`
  runs as part of Forms committing the transition onto this Step; calling
  `goForward()` synchronously from inside that same call stack risks the
  backend still treating the *previous* step as current, which then re-runs
  that step's own `next_node` Flow instead of this Step's — with no error
  surfaced anywhere in this component, just a Flow that silently never runs
  and, eventually, an `ERR_INVALID_FORM_SESSION` from calling `goForward()`
  over and over while nothing ever acks. Only the very first attempt is
  delayed this way; retries (already off their own `setTimeout`) are
  unaffected.
- `pollIntervalMs` (default `5000`) — how long to wait between attempts
  while the response is `authorization_pending`.
- `slowDownStepMs` (default `5000`) — added to the current interval every
  time a `slow_down` response is seen (per the CIBA spec, `slow_down` means
  "you're polling too fast," not just once — the backoff compounds).
- `maxAttempts` (default `36`, i.e. ~3 minutes at the default interval) —
  gives up with a timeout error after this many pending/slow_down responses.
- `pendingCodes` / `slowDownCodes` / `deniedCodes` / `expiredCodes` — the
  error codes that map to each outcome. Defaults match the CIBA spec's own
  codes (`authorization_pending`, `slow_down`, `access_denied`,
  `expired_token`) — override only if your Custom API Request step
  normalizes them to something else.
- `autoStart` (default `true`) — trigger the first attempt as soon as the
  field mounts.
- `advanceOnApproval` (default `true`) — call `goForward()` again once
  approved, so the Step's transition condition (see above) can let the user
  through immediately rather than waiting for a manual submit.
- `required` (default `true`) — `getValue()` throws while not yet approved,
  which Forms surfaces as a field validation error blocking submission.
- `waitingMessage`, `deniedMessage`, `expiredMessage`, `timeoutMessage`,
  `genericErrorMessage`, `checkNowLabel` — all user-visible text.

## Output value

`getValue()` / `setValue()` push:

```json
{ "status": "waiting", "attempts": 3, "errorCode": "authorization_pending", "errorMessage": "The user has not yet approved the request", "requestId": "a1b2c3..." }
```

- `status` is one of `"idle"`, `"waiting"`, `"success"`, `"error"`.
- `requestId` identifies the attempt currently in flight — the Flow must
  echo it back as `ackId` (see "Why `ackId` exists" above).
- `attempts` counts pending/slow_down responses seen so far (not calls to
  `goForward()` before the Flow has responded).

## Error states

- **`authorization_pending`** *(retried)* — normal "not yet" response;
  waits `pollIntervalMs` then triggers the Flow again automatically.
- **`slow_down`** *(retried, with backoff)* — same as above, but the wait
  grows by `slowDownStepMs` each time this code is seen.
- **`access_denied`** *(final)* — the user explicitly declined the request.
- **`expired_token`** *(final)* — the `auth_req_id` expired; a fresh
  `/bc-authorize` call (on an earlier step) is needed, not a retry here.
- **Attempts exhausted (`maxAttempts`)** *(final)* — gives up with a
  generic timeout, in case the requesting device never responds at all.
- Any other/unrecognized error code is also treated as final, since a
  retry of an identical request can't be assumed safe by default.

Every attempt and outcome is logged to the console with a `[CibaPoll]`
prefix.
