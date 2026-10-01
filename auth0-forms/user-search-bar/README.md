# User Search Bar — Auth0 Forms custom field

Matches the "Search for a user's name, email address, or Auth0 user ID" bar
in the dashboard, but with a "Search by" dropdown limited to `email`
(default), `phone_number`, `user_id`, and `customer_id`.

Custom domains must be enabled on the tenant, or the form will error instead
of rendering this field.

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
themselves be JSON (objects/arrays), as with `options` and `fieldMap`
below. See `params.txt`.

## Output value

`getValue()` returns an object:

```json
{
  "searchBy": "email",
  "query": "jane@example.com",
  "query_string": "email:\"jane@example.com\""
}
```

- `searchBy` / `query` — the raw dropdown selection and typed text, in case a
  downstream Action wants to branch on them directly.
- `query_string` — pre-built for the Management API's `GET /api/v2/users`
  `q` param (Lucene syntax), so a Flow/Action can pass it straight through:
  `GET /api/v2/users?q=<query_string>&search_engine=v3`.

Submitting with an empty query throws from `getValue()`, which Forms
surfaces as a client-side validation error on the field.

## Customizing the field list

Edit `params.txt`'s `options` line (dropdown entries) and `fieldMap` line
(maps each `options[].value` to the actual field/metadata path used in
`query_string`). `customer_id` defaults to `app_metadata.customer_id` —
change this to match wherever that value actually lives for your users
(e.g. `user_metadata.customer_id`, or a top-level field if you sync it
there).

If you add/rename an option, update `schema.json`'s `searchBy` enum to
match, otherwise the new value will fail server-side validation.
