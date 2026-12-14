---
title: Policy Reference
lastUpdated: 2026-11-24
slug: 'storage/row-level-security/policy-reference'
description: 'The format of row-level and column-level security policies: rule selectors, the condition language with typed range conditions, how rules and policies combine, scope, and examples.'
---

This page describes the policies behind [row-level and column-level security](/storage/row-level-security/): what a policy contains and how a rule selects its readers. To create one in the Keboola UI, with the Keboola CLI or the API, follow [Set up row-level and column-level security](/storage/row-level-security/set-up/#3-write-the-policies).

:::caution[Public Beta]
Row-level and column-level security is in free public beta until 28 February 2027. A project admin can turn it on in **Project settings → Features**. After the beta it becomes a paid add-on; your Customer Success Manager will share the details.
:::

<!-- Reference-type page. Source: the policy reference as it stood on main before its "Create a policy" sections moved to the set-up page. Structure checked 2026-11-19; public beta facts checked 2026-11-23. -->

## A policy

A policy protects **one table**, identified by its Storage table ID (for example `in.c-crm.orders`). There are two kinds, and a table can have both:

| Kind | Object type | Contains | Controls |
|---|---|---|---|
| Row-level | `rls-policy` | `rules`, optional `default` | Which rows a reader sees |
| Column-level | `cls-policy` | `rules` | Which columns a reader sees |

Each **rule** has a selector, which says whom the rule is for, and a payload:

- In an `rls-policy` the payload is a `condition`, a filter on the table's rows.
- In a `cls-policy` the payload is `visible_columns`, the list of columns the selected readers can read. Columns that are not listed are left out of the result.

The policy editor and kbagent name a policy after its table, so with them a table has one policy of each kind per owning project. With the API a table can have more, each with another `name`, and they combine with AND (see [How rules and policies combine](#how-rules-and-policies-combine)). A policy applies to the project that owns it and to the projects it is shared with (see [Scope](#scope-and-permissions)).

## Who a rule selects

Each rule has exactly one selector: `subjects` or `groups`.

| Selector | Value | Matches |
|---|---|---|
| `subjects` | A list of `<idp>|<sub>` strings | A reader with exactly that subject: the issuer of the identity provider, a `|`, and the user's `sub` |
| `groups` | A list of group names | A reader whose identity provider delivered one of these groups |
| `["*"]` in either list | The only entry of its list | Every identified reader |

- **Administrators.** An administrator who queries with a Storage token or an MCP Server session has the subject `keboola|<administrator ID>`, for example `keboola|1234`. Administrators get no exemption, so they need a rule like any other reader.
- **Data App users.** A user who signs in to a Data App has the subject `<idp>|<sub>`, where `idp` is the issuer URL of the identity provider and `sub` is the user's `sub` claim, for example `https://login.example.com|user-1`. For GitHub sign-in the `sub` is the account login. An author cannot read a `sub` off an identity provider, so in practice **group rules and `["*"]` are the usual selectors for app users**.
- **Groups** are the strings the identity provider sends in its groups claim, exactly as delivered. Keboola does not manage group membership. A reader whose groups are unknown never matches a group rule.
- **Email is not a selector.** New policies cannot select a reader by email, because an identity provider can assert any email. Policies written earlier with `principal` or `principals` (schema 1.0.0 and 1.1.0) keep working and are read by their own rules. To change who they select, create a new policy with `subjects` or `groups`.
- `"*"` must be the only entry of its list. It never matches a reader with no identity, and it cannot widen a stricter policy on the same table.

To find the administrator ID that goes after `keboola|`, list the tokens of the project and read the `admin.id` of your own master token:

```bash
kbagent --json token list --project my-project
```

In the Keboola UI chat, [Kai can look up a project member's ID](/storage/row-level-security/set-up/#create-a-policy-with-kai-in-the-keboola-ui) from their whole e-mail address; the rule still selects the `keboola|<administrator ID>` subject, not the e-mail.

## Conditions

A condition is a filter on the rows of the table. It is built from the following shapes. There is no free-text SQL, which keeps the policy safe to author.

```json
{"column": "status", "op": "eq", "value": "active"}
```

Comparison operators are `eq`, `ne`, `gt`, `gte`, `lt` and `lte`, with a string, number or boolean `value`. The range operators `gt`, `gte`, `lt` and `lte` also take a `type` that says how to compare the values: see [Range conditions and types](#range-conditions-and-types).

```json
{"column": "region", "op": "in", "values": ["EU", "US"]}
```

Membership operators are `in` and `not_in`.

```json
{"column": "deleted_at", "op": "is_null"}
```

`is_null` and `is_not_null` match NULL, which only a column of a typed table can hold. On an untyped table (the Keboola default) every column is text that cannot be NULL, and an empty cell holds an empty string: match it with `{"column": "deleted_at", "op": "eq", "value": ""}`, or `ne` for the opposite. Do not compare with `null`; use `is_null` or `is_not_null`. kbagent refuses a comparison with `null`, but the API saves it, and the rule then matches no row.

A text column of a typed table can hold an empty string as well as NULL, and `is_null` does not match an empty string. On BigQuery, for example, a quoted empty CSV field (`""`) loads into a STRING column as an empty string (see [unquoted vs quoted empty values](/storage/tables/data-types/reference/#csv-format-unquoted-vs-quoted-empty-values)). To match every empty cell of a text column on a typed table, combine both conditions with `or`:

```json
{"or": [
  {"column": "note", "op": "is_null"},
  {"column": "note", "op": "eq", "value": ""}
]}
```

A number or date column of a typed table cannot hold an empty string, so `is_null` alone is enough there.

```json
{"and": [
  {"column": "region", "op": "eq", "value": "EU"},
  {"column": "status", "op": "ne", "value": "draft"}
]}
```

`and` and `or` combine two or more conditions. There is no `not`.

```json
{"true": true}
```

`{"true": true}` applies no filter and `{"false": true}` matches no row. Use `{"true": true}` sparingly: it is how you give a reader every row.

Column names are matched exactly, including case.

### Range conditions and types

In schema version 1.3.0 of `rls-policy`, the range operators `gt`, `gte`, `lt` and `lte` require a `type`: `number`, `date` or `text`. New policies are created in 1.3.0. The version of an existing policy is in its `meta.schemaVersion`. `eq`, `ne`, `in` and `not_in` do not take a `type` and compare as before.

[kbagent](/cli/getting-started/) writes range conditions with `type` and `format` from version 1.5.0. Older versions refuse a condition with a `type` (`unexpected keys ['type']`). Because new policies are created in 1.3.0, an older kbagent cannot create a policy with a range condition. It also cannot change a policy that has a typed range condition, not even only its `default`, because it checks the stored rules again on every update. Update kbagent, or use the policy editor, Kai or the API.
<!-- VERIFY(Miroslav): 1.5.0 is a placeholder; set it to the first keboola/cli release that accepts type and format on range conditions. -->

```json
{"column": "injured", "op": "gte", "type": "number", "value": 2}
```

| `type` | Compares as | `value` |
|---|---|---|
| `number` | Decimals with up to 38 digits, 9 of them after the decimal point. `2.5` stays 2.5; it is not rounded. | A JSON number, or a string of plain digits with an optional minus sign and decimal point, for example `2` or `"2.5"` |
| `date` | Dates, or points in time with `ISO8601`. The cell and the `value` are both read with the condition's `format`. | A string in the same format as the cells |
| `text` | Strings, character by character, so `"10"` is less than `"2"`. Characters compare by their character codes, not alphabetically: digits sort before uppercase letters, and uppercase letters before lowercase ones. So `"abc"` sorts after `"M"`, and `gte "M"` also matches values that start with a lowercase letter. Use it for codes written in one consistent case. | A string, or `{"$identity": "email"}` |

A number string such as `"1e3"`, `"+2"`, `".5"` or `"2,5"` is refused when the policy is saved.

`text` is the only type that accepts `{"$identity": "email"}` as the value of a range condition.

On a typed table the `type` works the same way: a NUMBER column compares as a number, and a DATE column is read as `YYYY-MM-DD`, so leave `format` out. For a TIMESTAMP column, use `"format": "ISO8601"`: read with the default `YYYY-MM-DD`, its values carry a time, do not match, and every row is hidden.

<!-- VERIFY(Miroslav): TIMESTAMP column with type date and no format hides every row, and ISO8601 matches it, on Snowflake and BigQuery. -->

#### Date formats

`format` is allowed only with `"type": "date"`. Without `format`, dates are read as `YYYY-MM-DD`.

| `format` | Example cell | Example `value` |
|---|---|---|
| `YYYY-MM-DD` (default) | `2024-01-05` | `"2024-01-05"` |
| `MM/DD/YYYY` | `01/05/2024` | `"01/05/2024"` |
| `DD.MM.YYYY` | `05.01.2024` | `"05.01.2024"` |
| `ISO8601` | `2024-01-05T14:30:00+02:00` | `"2024-07-01T00:00:00Z"` |

With `ISO8601`, the cells and the value compare as timestamps (points in time). A value without a time zone offset is read as UTC. A cell without an offset is read as UTC on BigQuery, and on Snowflake in the session time zone, which is UTC in Keboola workspaces.

<!-- VERIFY(Miroslav): Snowflake reads an ISO8601 cell without offset in the session TIMEZONE; confirm Keboola workspaces run in UTC. -->

Write the `value` in the same format as the cells. With `MM/DD/YYYY`, `"01/05/2024"` is 5 January 2024:

```json
{"column": "order_date", "op": "gte", "type": "date", "format": "MM/DD/YYYY", "value": "01/05/2024"}
```

```json
{"column": "created_at", "op": "lt", "type": "date", "format": "ISO8601", "value": "2024-07-01T00:00:00Z"}
```

```json
{"column": "customer_code", "op": "lt", "type": "text", "value": "M"}
```

#### Values that cannot be read as the type

- With `number` and `date`, a **cell** that cannot be read as the type, such as an empty string `''`, `n/a` or a date in another format, does not match. The row is hidden for that condition, and the query does not fail.
- With `text`, every cell can be read. An empty string sorts before any other value, so `lt` and `lte` match empty cells. To leave them out, combine the range with `ne ""` using `and`:

  ```json
  {"and": [
    {"column": "customer_code", "op": "lt", "type": "text", "value": "M"},
    {"column": "customer_code", "op": "ne", "value": ""}
  ]}
  ```

- A NULL cell, which only a typed table can hold, matches no range condition of any type.
- A policy **`value`** that the schema can check is rejected when the policy is saved, for example text where a number is expected, or a `format` that is not in the list. A value the schema cannot check is saved, and then rejected when the policies are loaded for a query, which refuses the whole request (code `RULE_INVALID`): a query that reads the table is refused as a whole, including the other tables it reads, and a request about several tables is refused for all of them. Examples: a date that does not exist (`"02/30/2024"` with `MM/DD/YYYY`), a date that does not fit the `format`, a date without zero padding (`"1/5/2024"` with `MM/DD/YYYY`; write `"01/05/2024"`), or a number with more than 9 digits after the decimal point.

<!-- VERIFY(Miroslav): which values the metastore rls-policy schema rejects on save; match this list to the schema once it is merged. -->

A range condition with `"type": "number"` or `"type": "date"` therefore never shows a row whose cell cannot be read as that type. If readers should see rows with empty cells, give those rows their own condition combined with `or`: `{"column": "...", "op": "eq", "value": ""}` on an untyped table. On a typed table use `is_null`, and for a text column also `eq ""`, combined with `or`.

:::agent
If a user reports that rows with empty or malformed cells disappeared after adding a range condition (`gt`, `gte`, `lt`, `lte`) with `"type": "number"` or `"type": "date"`, this is expected: cells that cannot be read as the type never match. Suggest a separate condition for those rows combined with `or`: `eq` with `""` on an untyped table. On a typed table use `is_null`, and for a text column also `eq` with `""`, combined with `or`: on BigQuery a quoted empty CSV field (`""`) loads into a STRING column as an empty string, not NULL, so `is_null` alone leaves those rows hidden. With `"type": "text"` it is the other way round: empty cells match `lt` and `lte`. If a user is surprised that rows with empty cells show up, suggest combining the range with `ne ""` using `and`. If every query that reads the table is refused instead, together with the other tables in that query, check that the condition's `value` parses as its `type` and `format`.
:::

#### Older schema versions

In schema versions 1.0.0, 1.1.0 and 1.2.0, range operators have no `type` and compare the column as it is stored. On an untyped table, where every column is stored as text (the Keboola default), that is a text comparison: `"10" >= "2"` is false, and dates not in `YYYY-MM-DD` compare wrong. Existing policies are not migrated to 1.3.0 and keep this behavior. Changing an existing policy keeps its version.

To move a policy to 1.3.0, create a new policy with a `type` next to the old one, and remove the old one only after that. New policies are created in 1.3.0. Several policies on one table combine with AND, so while both exist, readers see only the rows that both allow, never more than before.

1. Create the new policy with the [Metastore API](/storage/row-level-security/set-up/#create-a-policy-with-the-api), with the same `table` and a `name` other than the table ID, for example `in.c-crm.orders-v2`. The policy editor and kbagent name a policy after its table, and a project can have only one object with a given name, so they cannot create a second policy for the table. Give the new policy the same `scope` and `targetProjectIds` as the old one. Read them from the `meta` of the old policy in the project that owns it, because `targetProjectIds` is returned only to that project. In the example request, keep `"scope"` at the old policy's value: for an organization policy, replace `"targeted"` with `"organization"` and do not add a second `scope` key. If the old policy is `targeted` and has `targetProjectIds`, add `"targetProjectIds": [...]` next to `name` and `data`; an `organization` policy takes no `targetProjectIds`. Creating an `organization` policy, or a `targeted` policy with `targetProjectIds`, needs the organization administrator role (see [Scope and permissions](#scope-and-permissions)). Without the same scope and targets, a project that got the old policy through sharing or organization scope loses the row filter in step 4, and its readers can see more rows if a column policy or its own row policy still opens the table.
2. If an App lists the old policy in `rlsPolicies`, or a workspace binding lists it, add the ID of the new policy next to the old one and redeploy the App or update the binding.
3. If you did step 2, remove the old ID: from `rlsPolicies` of the App, then redeploy the App and archive its older deployments, because each deployment keeps its own binding; or from the workspace binding.
4. Delete the old policy (see `rls delete` in [Set up](/storage/row-level-security/set-up/)). A policy that a workspace binding still lists cannot be deleted (HTTP 409).

kbagent sends the policy name, which is the table ID, only when you pass `--table-id`. Otherwise it changes only the fields you pass and keeps the name. While both policies exist, `kbagent rls update --table-id <table>` on the new policy fails with HTTP 409, because the old policy still has that name. Without `--table-id` the update works, and the name stays, for example `in.c-crm.orders-v2`.

After step 4, rename the new policy to the table ID once:

```bash
kbagent rls update --project my-project --policy-id <new-policy-id> --table-id in.c-crm.orders
```

Otherwise a later `kbagent rls create` for the table does not fail with HTTP 409 but adds a second policy, because the names differ.

Do not delete the old policy first. Until the new policy exists, the table is read under its remaining policies: with none, it is refused for an administrator and empty for an App user, and with only a column policy, the readers it names see all rows.

### Values that come from the reader

Instead of a fixed value, a condition can use the reader's own identity:

- `{"$identity": "email"}` as a `value` is the reader's email, lowercased. It exists only when the identity provider verified the email. The column value is compared as stored: store the emails in the column in lowercase and without spaces, or the rows do not match. A rule that uses it cannot be applied to a reader without one: an end user of a Data App gets an empty result for the table, and an administrator is refused (HTTP 403).
- `{"$identity": "groups"}` as `values` is the reader's list of groups.

```json
{"column": "owner_email", "op": "eq", "value": {"$identity": "email"}}
```

## How rules and policies combine

- Within one `rls-policy`, every rule that selects the reader applies, and their conditions are combined with **OR**.
- If no rule selects the reader, the reader gets the policy's `default` condition. Without a `default` an administrator is **refused** and an end user of a Data App gets an empty result. Use `{"false": true}` as the `default` to return no rows for every reader instead of a refusal.
- Within one `cls-policy`, the reader sees the **union** of the `visible_columns` of the rules that select them. A column policy has no `default`: a reader that no rule selects is refused.
- Several policies on one table combine with **AND** (for columns, the intersection). A policy added later can only narrow access for a workspace that has no policy binding (a list of the policies that apply to one workspace or app). A Data App applies only the policies listed in its configuration, and a workspace that is bound to policies only those. A binding can leave a policy out, an organization-scoped one too. The table is then read under fewer policies, so access can be wider than the full set of policies of the project allows. Whoever edits the list of an app or the binding of a workspace decides which policies apply.
- A table needs a policy. A table with no policy is refused for an administrator and empty for a Data App user. A column policy alone opens the table for the readers it names, with all rows and only the columns it allows, and refuses everyone else (see [deny by default](/storage/row-level-security/#deny-by-default)). When the table has a row policy as well, the rows come from the row policy and the columns from the column policy.

## Scope and permissions

| `scope` | Applies to |
|---|---|
| `targeted` (default) | The project that owns the policy, plus the projects listed in `targetProjectIds` |
| `organization` | **Every** project of the organization |

There is no project-only scope; a `targeted` policy with no targets covers its own project. Prefer `targeted`: an `organization` policy is loaded by every project of the organization, including projects on a different backend.

A project administrator (master Storage token) can create, change and delete a `targeted` policy of their own project. Sharing it with other projects (`targetProjectIds`) or creating an `organization` policy needs the organization administrator role.

The `dialect` field of a policy (`snowflake` or `bigquery`) is optional in the API, and Query Service does not read it: it compiles every condition for the backend of the workspace, so one policy works on both backends. The CLI leaves `dialect` out of a new policy unless you pass `--dialect`, and it refuses a `--dialect` that differs from the backend of the project.

## Examples

All names and values below are made up.

### Rows by region for a group, and own rows for sales representatives

The group `eu-analysts` sees the rows of the region `EU`. A representative in the group `sales-reps` sees the rows whose `owner_email` is their own email. Everyone else gets no rows.

```json
{
  "rules": [
    {
      "groups": ["eu-analysts"],
      "condition": {"column": "region", "op": "eq", "value": "EU"}
    },
    {
      "groups": ["sales-reps"],
      "condition": {"column": "owner_email", "op": "eq", "value": {"$identity": "email"}}
    }
  ],
  "default": {"false": true}
}
```

### A numeric range for a group

The group `finance` sees the rows whose `amount` is at least 1000. The `type` makes the comparison numeric, so `950` is left out and `1200.50` is included. Everyone else gets no rows.

```json
{
  "rules": [
    {
      "groups": ["finance"],
      "condition": {"column": "amount", "op": "gte", "type": "number", "value": 1000}
    }
  ],
  "default": {"false": true}
}
```

### An administrator who sees every row

Add a rule for the administrator with ID 1234. Rules combine with OR, so this reader sees all rows even when other rules are narrower.

```json
{
  "subjects": ["keboola|1234"],
  "condition": {"true": true}
}
```

### Columns for a group

Members of `analysts` see three columns and the administrator sees one more. Nobody else can read the table. The `salary` column is hidden from both.

```json
{
  "rules": [
    {
      "groups": ["analysts"],
      "visible_columns": ["id", "region", "amount"]
    },
    {
      "subjects": ["keboola|1234"],
      "visible_columns": ["id", "region", "amount", "owner_email"]
    }
  ]
}
```

### A table everyone may read

A reference table that every identified reader may read in full needs a policy that selects every reader: a row policy with the wildcard, or a column policy with the wildcard that lists the columns. Without a policy the table is refused.

```json
{
  "rules": [
    {"subjects": ["*"], "condition": {"true": true}}
  ]
}
```

## See also

- [Row-level and column-level security](/storage/row-level-security/): what is protected, deny by default, limitations
- [Set up row-level and column-level security](/storage/row-level-security/set-up/): the Keboola CLI commands and API calls that create a policy
- [Keboola CLI](/cli/)
- [MCP Server](/ai/mcp-server/)

---

**Next:** [Storage API →](/storage/api/)
