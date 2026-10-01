# Silent Auth ID Token — Auth0 Forms custom field

Extracts the current end user's **real, signed ID token** (and access token,
if `audience` is set, or if using `responseType;id_token token`) by running
silent authentication (`prompt=none`) in a hidden iframe, using
`response_mode=web_message` so the result comes back via `postMessage`
instead of a page navigation. No SDK — this is a from-scratch request built
with the Web Crypto API.

**This field renders nothing.** There is no status text, no visible error
message, no button — by design (see "Invisible by design" below). It exists
purely to run silent auth as a side effect and expose the result through
`getValue()` (and best-effort `setValue()`) for other fields/Flow steps to
consume.

## Why this exists

Forms' own `{{context.*}}` namespace only exposes user *attributes*
(`context.user.email`, `context.user.user_id`, etc.) — there is no
`{{context.id_token}}` or any session/token namespace at all (confirmed
against Auth0's Forms variables documentation). If a later Flow step needs
the current user's actual signed ID token — for example as the
`actor_token` in an
[Auth0 Session Delegation](https://auth0.com/docs/authenticate/single-sign-on/session-delegation)
/ Custom Token Exchange call — this is the only way to get one from inside
a Form: ask Auth0 for it directly, the same way a SPA would.

## When this can and can't work

**This only makes sense on a Form step reached *after* the user has already
authenticated** — e.g. a post-login Form, a step in an account-settings
flow, or a My Account-style journey. It will reliably fail with
`login_required` on a step during signup/login itself, because there's no
Auth0 session yet to silently re-confirm.

**Why this is more reliable here than the same pattern is for an ordinary
SPA:** the Form itself is rendered on the tenant's own domain (or a custom
domain), so the hidden iframe's request to that same domain's `/authorize`
is same-site, not third-party — it isn't subject to Safari ITP or Chrome
SameSite cookie blocking, which is exactly what makes this pattern fragile
for a cross-site SPA. (For a normal SPA embedding this same trick against
its *own* different domain, Auth0's docs flag third-party cookie
restrictions as a real limitation — see "Configure Silent Authentication"
in Auth0's docs. That specific risk doesn't apply here.)

## Invisible by design

This field has no UI at all — the root element is zero-sized
(`width`/`height: 0`, `overflow: hidden`) both inline in `component.js` and
again in `component.css` as a belt-and-suspenders guard in case the Forms
runtime's own field wrapper adds spacing around whatever a custom field
returns. There's nothing to click, nothing to read.

Since there's no "Retry" button to fall back on, `component.js` retries
**automatically** (up to twice, immediately) for errors that are plausibly
transient — a timed-out iframe, a dropped `fetch()` to `/oauth/token`. It
does **not** auto-retry `login_required` / `consent_required` /
`interaction_required` (retrying can't change any of those outcomes — see
"Error states" below), nor a state/nonce mismatch (that's a security check,
not a glitch — silently retrying past it would defeat its purpose).

If you want the *user* to see something (a spinner, an error, a manual
retry option), that has to live in a separate, visible field/HTML block on
the same step, driven by reading this field's value — this component
intentionally doesn't own any of that.

## Prerequisites (Auth0 Dashboard)

On the **Application** you set as `clientId`:

- **Allowed Callback URLs** must include the exact `redirectUri` value
  you configure (see Params below — defaults to the current page's URL).
- **Allowed Web Origins** must include that URL's origin. This is what
  authorizes Auth0 to `postMessage()` back to this window at all —
  without it, the request will time out (Auth0's own docs call this out
  as the fix for the `timeout` error).
- **Grant Types** must include **Authorization Code** (true by default
  for virtually every application type — this does *not* need "Implicit").

## Setup

In the Forms editor: add a **Custom** field, then paste each file's contents
into the matching tab.

| File | Goes into |
| --- | --- |
| `component.js` | Source code |
| `component.css` | CSS |
| `schema.json` | JSON Schema |
| `params.txt` | Params |

Params are one `key;value` pair per line (`;` separates key from value, no
trailing `;`) — matches the Dashboard's bulk Params editor.

## Params

- `domain` — your tenant's domain or custom domain (e.g.
  `your-tenant.auth0.com`). **Required.**
- `clientId` — the Application's client ID to authenticate against.
  **Required.**
- `audience` — API identifier, if you need an access token for a specific
  API rather than just the ID token. Leave blank to skip requesting one.
- `scope` (default `"openid profile email"`) — must include `openid`.
- `redirectUri` — must exactly match an entry in that Application's
  Allowed Callback URLs. Defaults to the current page's URL
  (`window.location.href`) if left blank — convenient, but means you must
  add the *exact* Form URL (including its path) as a callback URL; a more
  stable choice is a fixed, dedicated URL you control.
- `responseType` (default `"code"`) — `"code"` uses Authorization Code +
  PKCE (a second `/oauth/token` call from this component; nothing sensitive
  ever appears in the `postMessage` payload itself). `"id_token"` or
  `"id_token token"` returns tokens directly in that payload instead — one
  request instead of two, but requires the Application's Grant Types to
  include **Implicit**, which `"code"` does not need. See the comment block
  at the top of `component.js` for the full tradeoff.
- `timeoutMs` (default `8000`) — how long to wait for the iframe's
  response before giving up with an error.
- `autoStart` (default `true`) — start silent auth as soon as the field
  mounts. Set `false` if you'd rather trigger it yourself — there's no
  built-in button for that (see "Invisible by design" above); you'd extend
  the component or drive it from another field's logic.
- `advanceOnSuccess` (default `false`) — if `true`, automatically advances
  to the next form step once a token is obtained.
- `required` (default `false`) — if `true`, `getValue()` throws when status
  isn't `"success"`, which Forms surfaces as a field validation error,
  blocking submission/advance until silent auth succeeds.

## Output value

`getValue()` returns:

```json
{
  "status": "success",
  "idToken": "eyJhbGciOi...",
  "accessToken": "eyJhbGciOi...",
  "claims": { "sub": "auth0|...", "email": "jane@example.com", "...": "..." },
  "errorMessage": null
}
```

- `status` is one of `"idle"`, `"loading"`, `"success"`, `"error"`.
- `accessToken` is `null` if `audience` wasn't set.
- `claims` is the ID token's decoded (not re-verified client-side) payload
  — convenient for reading `sub`/`email` without a second call, but treat
  it as informational only; don't trust it as a security boundary. The
  component does check that the `nonce` claim matches the request's own
  nonce before accepting the token at all, which rules out a stale/replayed
  token being handed back.
- `errorMessage` is `null` unless `status` is `"error"`, in which case it's
  a human-readable reason — this is the only place to see *why* a failure
  happened, since the field itself is invisible (see "Invisible by design"
  above). It's pushed via `setValue()` as soon as retries are exhausted
  (not on every individual retry), and always present on `getValue()`.
  `component.js` also logs every attempt, every received `postMessage`, and
  every error to the console with a `[SilentAuthIdToken]` prefix — check
  there first when debugging, since it shows the full sequence (state/nonce
  values per attempt) that a single snapshot of `getValue()`'s return can't.

This field's own value is then available to later Flow steps as
`{{fields.<this field's id>.idToken}}`, e.g. to use as `actor_token` in a
Custom API request step's **Body**:

```
grant_type=urn:ietf:params:oauth:grant-type:token-exchange
actor_token={{fields.silent_auth.idToken}}
actor_token_type=urn:ietf:params:oauth:token-type:id_token
```

## Error states

`status: "error"` with `claims`/tokens left `null`, and a message from one
of — noting which ones get an automatic retry (up to twice) first, since
there's no visible "Retry" affordance to fall back on instead:

- **`login_required`** *(not retried)* — no active Auth0 session on this
  browser. Expected if this field is reached before the user has ever
  logged in.
- **`consent_required` / `interaction_required`** *(not retried)* — session
  exists, but something (first-party consent, a redirect rule, an Action
  requiring interaction) needs non-silent user interaction. Silent auth
  cannot resolve these — you'd need a full, non-silent `/authorize`
  redirect instead, which isn't what this component does.
- **State/nonce mismatch, missing code/id_token in the response**
  *(not retried)* — either a security check failing (state/nonce), which
  should never be silently retried past, or a structurally malformed
  response that a retry of the identical request would just repeat. A
  nonce mismatch specifically can also happen benignly: if an *earlier*
  attempt's iframe is slow and its response only arrives after a newer
  `start()` call has already generated a fresh `pendingNonce`, that older
  (but not necessarily invalid) token gets discarded because it's being
  checked against the wrong request's nonce. The console log for this case
  prints both `tokenNonce` and `expectedNonce` — if `tokenNonce` matches
  one of the nonces from an *earlier* logged "starting attempt" entry
  rather than nothing at all, that's this scenario rather than an actually
  forged token. Slower `timeoutMs` or fewer concurrent retries reduces how
  often this can happen, but the fundamental race — an old iframe finally
  responding after the field has moved on — can't be fully eliminated.
- **Timeout, or a network/HTTP failure calling `/oauth/token`**
  *(retried automatically, up to twice)* — the two failure modes plausibly
  caused by a transient blip rather than anything structural.

## Security notes

- This component never holds a client secret — the Authorization Code +
  PKCE flow is specifically designed to be safe for a public,
  credential-less client running in a browser (this is the same security
  model an SPA using `auth0-spa-js` relies on).
- The `code_verifier`/`code_challenge` (PKCE) pair and the `nonce` are both
  freshly randomized per attempt, so a captured authorization `code` from
  one attempt can't be replayed against a different one, and a token
  without a matching nonce is discarded rather than trusted.
- `event.origin` is checked against `https://{domain}` before any
  `postMessage` payload is processed — messages from any other origin are
  ignored outright.
