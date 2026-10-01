# Authorize Redirect — Auth0 Forms custom field

Sends the user to a session-transfer login URL — meant for the last step of
a Flow, once an earlier step has produced a `session_transfer_token` (e.g.
via Auth0 Session Delegation / Custom Token Exchange) and stashed it in a
shared variable for this field to read.

Builds the destination by substituting `{token}` into `urlTemplate`:

```
https://maison.westondemos.co.uk/auth/login?session_transfer_token={token}
```

Can either navigate the current tab away, or open the URL in a new
window/tab — e.g. so an admin keeps their own Form open in the original tab
while the impersonated session opens alongside it in a new one.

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

- `urlTemplate` — the destination URL, with `{token}` as a placeholder for
  the token value. Defaults to the Maison session-transfer login URL.
- `token` — the session transfer token. Bind this to wherever an earlier
  step stored it, e.g. `{{vars.session_transfer_token}}`. **Required.**
- `autoStart` (default `true`) — redirect/open as soon as the field mounts.
- `openInNewWindow` (default `true`) — if `true`, uses `window.open()`
  instead of navigating the current tab.
- `delayMs` (default `0`) — wait this long before redirecting/opening.
- `message` (default `"Redirecting…"`) — text shown while waiting/after
  opening successfully.
- `blockedMessage` — shown if the browser's popup blocker prevented
  `window.open()` from working (see "Popup blocking" below).
- `linkLabel` (default `"Continue"`) — label for the fallback link shown in
  that case.

## Popup blocking

`window.open()` called from code that isn't directly inside a click/keypress
handler — which is exactly what an auto-started field's `mount()` is — is
the pattern most browsers' popup blockers exist to stop. It can silently
return `null` instead of opening anything, with no error thrown.

This component always renders a real `<a target="_blank">` fallback link
underneath its status text. If `window.open()` is blocked, that link is
revealed (and `blockedMessage` shown instead of `message`) — a direct click
on an anchor is never blocked, so there's always a way for the user to
actually get to the destination even in the worst case.

If `autoStart`-triggered popups are getting blocked often in practice, set
`openInNewWindow` to `false` and let it navigate the current tab instead —
or set `autoStart` to `false` and drive `start()` from a visible button
field's logic, since a popup opened directly from a real click is never
blocked.

## Output value

`getValue()` returns `{ started, opened, blocked, errorMessage }` — in the
same-tab case this is academic, since the page has already navigated away
by the time anything would read it; in the new-window case the Form stays
put, so this is how a later step/condition could check whether the handoff
actually succeeded.
