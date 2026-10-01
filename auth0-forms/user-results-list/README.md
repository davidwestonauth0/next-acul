# User Results List — Auth0 Forms custom field

Renders search results as a table (Name / User ID / Connection / Logins /
Latest Login), styled to match the Auth0 Dashboard's Users list — avatar +
name/email, a copyable User ID pill, connection name, login count, relative
"Latest Login" time, sortable Logins/Latest Login columns, a per-row `⋯`
menu, and pagination once results exceed `pageSize`.

## Important: this component does not call the Management API

Custom field **source code runs in the end user's browser** — anyone using
the form can open devtools and read it. It must never embed a Management
API token or client secret. This field is a pure renderer: something else
in your Form/Flow has to fetch the users server-side (e.g. right after the
[user-search-bar](../user-search-bar) field, using its `query_string`
output) and hand the results to this field.

The intended pairing, as a Forms flow:

1. **user-search-bar** field — user types a query, picks "Search by".
2. A **Custom API request** step calls
   `GET /api/v2/users?q=<query_string>&search_engine=v3` server-side.
3. A **Store shared variable** step stores that response under a shared
   variable named `search_results`.
4. **This field** reads `{{vars.search_results}}` via its `results` param
   and renders the table.

### Wiring the search-bar's query into the Flow step

The Forms Flow editor gives every field an ID (shown in the field's
settings panel — defaults to something like `field_abc123`, but rename it
to something readable, e.g. `user_search`). A field's submitted value is
then available to later steps via `{{fields.<field id>}}`.

Since `user-search-bar`'s `getValue()` returns an object
(`{ searchBy, query, query_string }`), reference its `query_string` member
with a dot-path: `{{fields.user_search.query_string}}`.

1. Add a **Custom API request** step (Flow > add step > Auth0 > Custom API
   request) right after the `user-search-bar` field, with an ID like
   `search_users`.
2. Configure it:
   - **Method:** `GET`
   - **Path:** `/api/v2/users`
   - **URL Params:**
     - `q` → `{{fields.user_search.query_string}}`
     - `search_engine` → `v3`
3. Add a **Store shared variable** step (Flow > add step > Logic > Store
   shared variable) right after it. Under **Data fields**, add a key/value
   pair: key `search_results`, value
   `{{functions.toString(actions.search_users.body)}}` — `toString` is
   needed because the step's output is a JSON array/object, and shared
   variables are stored as strings.
4. On **this field** (`user-results-list`), set its `results` param to
   `{{vars.search_results}}` (already the default in `params.txt`) — this
   is what "exposes" the otherwise server-side-only shared variable to the
   browser: referencing `{{vars.*}}` from a form component's own config is
   the documented mechanism for that. Place the field after the shared
   variable is set (same step or a later one).

This is why `results` in `params.txt` isn't a literal array — Forms
resolves `{{vars.search_results}}` to a string before the component ever
sees it, and `component.js`'s `coerceToArray()` parses that string with
`JSON.parse`. Shared variables don't have a documented size limit or
schema constraint in Auth0's docs, but keep in mind the whole thing is
still just being interpolated into a Params string, so very large result
sets (hundreds of full user objects) are worth capping — e.g. slice the
Custom API request's response server-side, or request fewer fields via
the Management API's `fields` param, rather than relying on this
component's client-side pagination alone.

**No hidden field needed.** An earlier version of this doc used a hidden
form field instead of a shared variable for the same purpose — both are
still supported (`resultsField` param + `readResultsFromHiddenField()` is
the fallback path in `component.js`), but the shared-variable route above
is simpler: one step instead of a step *and* a field, and nothing extra to
add to the visible form.

If you'd rather branch based on the search-by dropdown (e.g. a different
Management API filter shape for `phone_number` vs `email`), you can
reference `{{fields.user_search.searchBy}}` in a Flow **condition** before
the Custom API request step, or just always send `q`/`search_engine` — the
Lucene query string already encodes which field was searched.

### Linking a search result to a detail screen

Clicking a row (when `selectable;true`) or a row-menu item both record
`{ selectedUserId, action, user }` as this field's own value — readable by
later steps as `{{fields.<this field's id>.selectedUserId}}` and
`{{fields.<this field's id>.user}}` (the full user object), the same
dot-path pattern used for `user-search-bar` above. Give this field an ID in
its settings panel, e.g. `search_results`.

That value reaches the form via `getValue()`, which Forms calls
whenever a field's value is needed (step advance / submit) — this is the
reliable path. `component.js` also *tries* `context.custom.setValue(...)`
for an earlier (before step-advance) update, but wraps it defensively:
some Forms runtimes don't expose `setValue` on every field instance (seen
in testing as `TypeError: context.custom.setValue is not a function`), so
a missing/failing `setValue` is caught and ignored rather than crashing
the click handler — the locally-tracked state `getValue()` returns is
unaffected either way.

To actually navigate to a detail screen:

1. Set `advanceOnSelect;true` in `params.txt` (clicking a row immediately
   advances) — or leave it `false` and rely on the row menu's "View user"
   action instead (`advanceOnAction;true`, already the default), so the
   user has to explicitly choose "View user" rather than any click on the
   row navigating away.
2. Add a **new form step** after this field — this is your "user detail"
   screen. It can be:
   - A **read-only display**, if the fields you need are already in the
     `user` object this component captured (email, name, connection,
     logins_count, etc.) — reference them directly, e.g.
     `{{fields.search_results.user.email}}` in a text/HTML block, no extra
     API call needed.
   - Backed by a **fresh Custom API request** (`GET
     /api/v2/users/{{functions.encodeURIComponent(fields.search_results.selectedUserId)}}`),
     if you need fields the search response didn't include (full
     `user_metadata`, `app_metadata`, enrolled factors, etc.) or want
     up-to-date data rather than what was cached at search time.
3. If you only want the row menu's "View user" action (not every action) to
   navigate to this step, add a Flow **condition** at the top of the step
   checking `{{fields.search_results.action}} == "view"`, and route
   `"impersonate"`/`"block"` to different steps/API calls instead.

If "detail screen" means the **Auth0 Dashboard's** user page rather than
another step in this same form, skip the Flow entirely and render a link
per row instead: `https://manage.auth0.com/dashboard/<region>/<tenant>/users/{{encoded user_id}}`.
That's an operator-facing dashboard route, though, not something an
end-user-facing Form should normally link to — it requires the visitor to
already have Dashboard access to that tenant.

### Just previewing the table's look

`params.preview.txt` is the same file with `results` swapped for the three
literal rows from your original screenshot, so you can see the table
render before wiring up the real Flow steps. Paste it into Params instead
of `params.txt`, temporarily.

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
trailing `;`) — matches the Dashboard's bulk Params editor. Values can
themselves be JSON (objects/arrays), as with `rowActions` and `results`
below. See `params.txt`.

## Params

- `resultsField` (default `"search_results"`) — fallback only: name of a
  hidden form field holding the JSON array of user objects, used when
  `results` isn't set (or resolves empty). Prefer `results;{{vars.<name>}}`
  (see above) over this.
- `results` — the array of user objects to render, or a `{{vars.*}}` /
  `{{fields.*}}` template reference that resolves to one (as a JSON
  string). This is the primary way to feed data into the field.
- `selectable` (default `true`) — clicking a row selects it (highlights +
  sets `selectedUserId`).
- `advanceOnSelect` (default `false`) — if `true`, selecting a row advances
  the form to the next step immediately.
- `advanceOnAction` (default `true`) — if `true`, clicking a row-menu item
  advances the form to the next step.
- `rowActions` — array of `{ label, action }` shown in each row's `⋯` menu.
  `action` is an arbitrary string your Flow can branch on afterward.
- `pageSize` (default `10`) — rows per page before pagination appears.
- `emptyText` — message shown when the results array is empty.

## Expected user object shape

Each entry should look like a Management API user (only fields actually
used are listed; everything else is ignored):

```json
{
  "user_id": "auth0|...",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "picture": "https://...",
  "connection": "Username-Password-Authentication",
  "logins_count": 38,
  "last_login": "2026-09-26T14:05:00.000Z"
}
```

If your Management API response returns `identities` instead of a top-level
`connection`, the component falls back to
`identities[0].connection || identities[0].provider`.

## Output value

`getValue()` returns:

```json
{
  "selectedUserId": "auth0|6ab50026db504952bae8966e",
  "action": "impersonate",
  "user": { "user_id": "auth0|6ab50026db504952bae8966e", "...": "..." },
  "resultCount": 3
}
```

`action`/`user` are `null` until a row or row-menu item is clicked; after a
plain row click (not a menu item), `action` stays `null` while
`selectedUserId`/`user` are set. A Flow condition checking this field's
value can branch on `action` (e.g. `"impersonate"` vs `"block"`) after
`goForward()` fires (when `advanceOnAction` is `true`).

## Customizing

- Row menu items: edit `rowActions` in `params.txt`.
- Avatar colors / initials: cosmetic only, generated client-side — no
  dependency on gravatar or any external avatar service.
- Sorting: click "Logins" or "Latest Login" headers to toggle sort direction
  client-side (Name/Connection sorting isn't wired up, matching the
  dashboard screenshot where only Latest Login shows a sort caret by
  default — add more `buildHeaderCell(label, key)` calls in `component.js`
  if you want those sortable too).
