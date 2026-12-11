# Transformations: page map

Draft for owner approval, 2026-11-27. Stage: structure only. Builds on #1237 (merged 2026-11-25), which already split Input and Output Mapping; that subtree stays as it is.

Evidence: the `docs-diataxis-check` script (24 pages, 16 FAIL, 33 WARN, 4 EVIDENCE), the `diataxis-checker` agent (five pages read as mixed: DuckDB, Snowflake-to-DuckDB, Python, R, Shared Code), and a read of each page's outline. Most step lists on these pages are bullets, so the script undercounts them; the agent's reading is the better evidence here.


**Refreshed 2026-12-09 against main `a049cb8d1`.** The script now reads 25 pages, 15 FAIL, 34 WARN, 5 EVIDENCE. What changed since 2026-11-27:

- **New page `mappings/bigquery-partitioning-clustering`** (189 lines, last under Input and Output Mapping, untyped). It belongs in the mappings subtree, which this map leaves alone; it needs a type marker (reference, with one how-to section, "Create a table with a layout in the UI"). Counts: 25 pages now, 31 proposed.
- `code-patterns` and `dbt/cli` now declare How-to, open with a Before you start box and end with a **Check:** step (T4/T5; on `code-patterns` it has Prompt and UI tabs). `duckdb/snowflake-migration` got the box and a Check step too. Line counts below are refreshed.
- **Open PRs on these pages:** #1231 edits `duckdb` (billed rates), which row 2 and the DuckDB split take apart; #1094 flips developers.keboola.com links on `transformations/`, `code-patterns`, `dbt/cli`, `mappings`, `mappings/output`, `python-plain` and `r-plain`. Both are smaller than the restructure and should land first.

## Current pages

| Page | Lines | Reads as | Problem |
|---|---|---|---|
| `transformations/` | 278 | explanation | Carries a feature/availability table, the code-blocks editor and autocompletion keys (reference); never links dbt, Oracle, shared code or code patterns |
| `mappings/` + 6 children | 100-224 | one type each, except the new BigQuery partitioning page | Done in #1237. Small form items only; the BigQuery page (added 2026-12) needs its marker |
| `snowflake-plain/` | 253 | reference + how-to + explanation | Limits, abort variable, dynamic backends (reference); "Example" create steps (how-to); ~110 lines of case-sensitivity, data-type and timestamp advice (explanation) |
| `bigquery/` | 137 | reference + how-to | Same shape as Snowflake, smaller |
| `duckdb/` | 428 | mixed | Create steps + config/type reference + 190 lines of best practices + "When to use DuckDB vs Snowflake" at the bottom |
| `duckdb/snowflake-migration/` | 330 | mixed, not in nav | A migration tutorial (steps 1-5) + a dialect-difference reference |
| `python-plain/` | 245 | mixed | Environment and limits (reference) + development in a workspace or locally (how-to) + three CSV examples |
| `r-plain/` | 201 | mixed | Same shape as Python; development section is nearly the same text |
| `r-plain/array-splitter/` | 91 | how-to | Title misses "R" and "rows" |
| `r-plain/plots/` | 102 | how-to | Title misses "R" |
| `r-plain/binary/` | 126 | tutorial | Really "use a pre-trained model"; the title says "binary files" |
| `oracle/` | 50 | how-to | Fine; the one thing that sets it apart (runs on your server) comes last |
| `shared-code/` | 293 | mixed | UI how-to (create, use, modify, examples) + 140 lines of API calls and config nodes |
| `code-patterns/` | 136 | how-to | Fine; title doesn't say what a code pattern does |
| `dbt/` | 148 | explanation | Never links its four children |
| `dbt/transformation/` | 153 | how-to (config walkthrough) | Title nearly the same as the parent's |
| `dbt/cli/` | 183 | tutorial + command reference | Uses the `kbc` CLI, not kbagent; trailing command reference |
| `dbt/cloud/` | 73 | reference | **Duplicate:** its trigger half repeats `components/applications/triggers/dbt-cloud-job-trigger/`; its API half is a connector with no component page |
| `dbt/troubleshooting/` | 37 | troubleshooting | Title has no "dbt" |

## Proposed pages

| # | Type | Title (reader's words) | Slug | Content | `redirect_from` |
|---|---|---|---|---|---|
| 1 | explanation | How transformations work | `transformations` | Current concept text (mapping, backends, development, read-only input mapping), plus a map that links every child | none |
| 2 | how-to | Create and run a transformation | `transformations/create` (new) | The five "Example" sections (Snowflake, BigQuery, DuckDB create steps) as `<Tabs syncKey="backend">`, "Writing scripts" (code blocks), versioning and rollback pointers | none (new) |
| 3 | reference | Transformation features and editor | `transformations/features` (new) | The feature/availability table and autocompletion from the overview | none (new; anchor `transformations/#transformations-features` repointed) |
| 4-9 | as now | Mappings subtree (seven pages since 2026-12; the BigQuery partitioning page shares the range) | `transformations/mappings/**` | Unchanged from #1237; form fixes only (output.md drops its explanation opener, input.md moves its limit to the end; the new BigQuery partitioning page gets its type marker) | none |
| 10 | reference | Snowflake transformation reference | `transformations/snowflake-plain` | Limits, abort variable, dynamic backends, read-only input mapping objects | none |
| 11 | explanation | Write Snowflake SQL for Keboola: case, data types, timestamps | `transformations/snowflake-plain/best-practices` (new) | The "Best Practices" block | none (new; anchors `#case-sensitivity`, `#working-with-data-types`, `#timestamp-columns` repointed) |
| 12 | reference | BigQuery transformation reference | `transformations/bigquery` | Limits, abort, data types, UDFs, read-only input mapping; too short to split | none |
| 13 | reference | DuckDB transformation reference | `transformations/duckdb` | Configuration, version, block orchestration, sync actions, dynamic backends, Parquet, inferred types, output types | none |
| 14 | explanation | When and how to use DuckDB: fit, speed and memory | `transformations/duckdb/best-practices` (new) | "When to use DuckDB vs. Snowflake" + the best-practices block + the CRM worked example | none (new) |
| 15 | how-to | Migrate Snowflake transformations to DuckDB | `transformations/duckdb/snowflake-migration` | The migration component steps, what it does, its limits, migration tips; added to nav | none |
| 16 | reference | Snowflake and DuckDB SQL differences | `transformations/duckdb/snowflake-sql-differences` (new) | Identifier case, type mapping, function differences, CREATE TABLE, the replacements table | none (new; anchors repointed) |
| 17 | reference | Python transformation reference | `transformations/python-plain` | Environment, limits, file locations, packages, CSV format, dynamic backends | none |
| 18 | reference | R transformation reference | `transformations/r-plain` | Environment, limits, packages, CSV format, row index, errors, dynamic backends | none |
| 19 | how-to | Develop a Python or R transformation in a workspace or locally | `transformations/develop-python-r` (new) | The two "Development Tutorial" sections merged, `<Tabs syncKey="language">`; the three Python CSV examples as recipes | none (new; anchors `python-plain/#development-tutorial`, `r-plain/#development-tutorial` repointed) |
| 20 | how-to | Split a delimited cell into rows in R | `transformations/r-plain/array-splitter` | Current page, retitled | none |
| 21 | how-to | Save R plots and charts to Storage | `transformations/r-plain/plots` | Current page, retitled | none |
| 22 | how-to | Use a pre-trained model in an R transformation | `transformations/r-plain/binary` | Current page, retyped how-to; the local-debug tail links #19 | none |
| 23 | how-to | Run a transformation on your own Oracle database | `transformations/oracle` | Current page; the "runs on your server" point moves into the lede | none |
| 24 | how-to | Reuse code across transformations with shared code | `transformations/shared-code` | UI: create, use, modify, both examples | none |
| 25 | reference | Shared code in the API and configuration | `transformations/shared-code/api` (new) | Creating shared code with the API, the `shared_code_id` / `shared_code_row_ids` nodes | none (new; anchor `shared-code/#shared-code-via-the-api` repointed). See Q3 |
| 26 | how-to | Generate transformation code from a template (code patterns) | `transformations/code-patterns` | Current page, retitled; links the builder side `/extend/component/code-patterns/` | none |
| 27 | explanation | dbt in Keboola | `transformations/dbt` | Current page; links all children; a short dbt Cloud section pointing at the two components (Q2) | `/transformations/dbt/cloud/` if Q2(a) |
| 28 | how-to | Set up and run a dbt transformation | `transformations/dbt/transformation` | Current page | none |
| 29 | how-to | Develop dbt models locally with the CLI | `transformations/dbt/cli` | Current tutorial steps; the "Other commands" block becomes a link to the CLI reference (Q4) | none |
| 30 | how-to | Fix dbt connection errors | `transformations/dbt/troubleshooting` | Current page, retitled | none |

Five new pages from splits (11, 14, 16, 19, 25) and two new pages pulled out of the overview and the backend pages (2, 3). No slug dies unless Q2 goes with (a).

**Deletions and where the content goes:**
- `dbt/cloud/` (if Q2(a)): the trigger half merges into `components/applications/triggers/dbt-cloud-job-trigger/` (unique bits: the artifact tags search and the status tables); the API half becomes a connector page (Q2). The slug redirects to `/transformations/dbt/`.
- The five "Example" create sections leave the backend pages for #2. Nothing else leaves the section.

## Nav, after

```
Transformations
  How transformations work           (1)
  Create and run                     (2)
  Features and editor                (3)
  Input and output mapping           (4-9, unchanged)
  SQL backends
    Snowflake                        (10)
      Best practices                 (11)
    BigQuery                         (12)
    DuckDB                           (13)
      Best practices                 (14)
      Migrate from Snowflake         (15)
      SQL differences                (16)
    Oracle                           (23)
  Python and R
    Develop in a workspace or locally (19)
    Python reference                 (17)
    R reference                      (18)
      Split cells into rows          (20)
      Save plots                     (21)
      Use a pre-trained model        (22)
  Shared code                        (24)
    In the API                       (25)
  Code patterns                      (26)
  dbt                                (27)
    Set up and run                   (28)
    Develop locally                  (29)
    Fix connection errors            (30)
```

Before: one flat list of 11 entries under Transformations (mappings, shared code, dbt, Python, R, Snowflake, BigQuery, DuckDB, Oracle, code patterns), with the Snowflake-to-DuckDB page missing from nav.

## Reading order (`Next` chain)

1 → 2 → 3 → 4…9 → 10 → 11 → 12 → 13 → 14 → 15 → 16 → 23 → 19 → 17 → 18 → 20 → 21 → 22 → 24 → 25 → 26 → 27 → 28 → 29 → 30

## Open questions for the owner

- **Q1. One "Create and run" how-to for all backends?** Today each backend page carries its own five-step "Example". Options: (a) one how-to with backend tabs (#2); (b) keep the steps on each backend page and accept that those pages mix types. I recommend (a). The Getting Started transform tutorial stays the learning path; #2 is the reference task.
- **Q2. Where does dbt Cloud go?** The trigger half of `dbt/cloud/` already has a component page. Options: (a) merge it there, make the API source its own connector page (for example `components/extractors/other/dbt-cloud/`), redirect `dbt/cloud/` to the dbt overview; (b) keep `dbt/cloud/` as the one page and delete the trigger duplicate in Components instead; (c) leave both and cross-link. This is a component catalog call, so it's yours. I'd go with (a).
- **Q3. Is the shared-code API split by task or by audience?** The API half is 140 lines of `shared_code_id` nodes and API calls. Options: (a) its own reference page (#25); (b) keep it on the how-to behind an on-page "more technical" note, as the MCP page did with its programmatic recipes. The checker flagged it as a possible audience split. I lean (a) because the config nodes are something people look up.
- **Q4. Is the `kbc` CLI still the supported way to develop dbt locally?** `dbt/cli/` uses the Keboola-as-Code `kbc` commands, while the CLI section documents kbagent. If `kbc dbt` is retired, a retitle won't help: the page needs a rewrite or a retirement. Needs a `VERIFY` from the owner.
- **Q5. Python and R develop page.** Merging the two near-identical development sections into one tabbed how-to (#19) saves a copy. The alternative is two how-tos, one per language. I'd merge.

## For later stages

- Overview feature table has a broken first row in "Other features" (a `✓` cell with no feature name).
- `dbt/cli/` uses setext headings, so its heading levels jump.
- `python-plain` says "the following two examples" about 90 lines before them.
- `direct-mode/` repeats its "What Keboola no longer does for you" points under Limitations.
- External links: run `gh search code "help.keboola.com/transformations" --owner keboola` before the split; the anchors in the "repointed" cells are the ones at risk.
