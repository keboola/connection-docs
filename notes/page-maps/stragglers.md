# Stragglers: page map

Draft for owner approval, 2026-11-27. The 33 pages in otherwise typed sections that declare no Diátaxis type: Components 15, Getting Started 7, Storage 8 (`storage/index` turned out to be typed already, so 7 need work), CLI 2, Workspace 1.

Evidence: the `diataxis-checker` agent on all 33 pages (9 script FAILs, all D5; three pages read as mixed: MySQL, PostgreSQL, `cli/for-agents`) and the script output per section.

Conventions used for the types: typed connector pages are mostly how-to (87) or reference (55); category index pages are reference (7) or explanation (4); Getting Started declares its type with `<PageMeta genre="…">`, not a comment.

**Overlap with running work:** T3 (connector prerequisites) and T4 (task-page prerequisites, which adds type markers to untyped task pages) are editing some of these pages right now. Type markers and `Before you start` sections on the same page should land in one PR. Whoever opens the page first adds the marker using the type below; the structural items wait until T3 and T4 have merged.


**Refreshed 2026-12-09 against main `a049cb8d1`.** What changed since 2026-11-27:

- `cli/for-agents` now declares How-to (added with its Before you start box), so one of the 33 is done.
- **New untyped page `storage/tables/bigquery-repartition`** (235 lines, last under Tables & Aliases). It is a how-to (copy, validate, swap; change clustering in place) and joins the Storage list below: 34 pages listed, 33 still to type.
- **Open PRs on these pages:** #1306 edits `storage/byodb/bigquery-policy-tags` (Q4 proposes splitting it); #1284 edits `storage/tables/incremental-loading`. Add the type markers in those PRs or after them, not in parallel.

## Components (15)

| Page | Lines | Type | Change |
|---|---|---|---|
| `components/applications/ai/` | 13 | explanation | Thin (one child). Either give it a real paragraph on what AI applications do, or fold it into `components/applications/` and redirect (Q1) |
| `extractors/communication/intercom/` | 386 | reference | None structural. Form: its tables use em-dash delimiter rows and probably don't render |
| `extractors/database/azure-storage-table/` | 138 | how-to | Retitle "Azure Table Storage" (Microsoft's name, used in its own lede) |
| `extractors/database/cosmosdb/` | 123 | how-to | None |
| `extractors/database/mysql/` | 621 | mixed | Two connectors (query-based, CDC) + server setup + type reference on one page. Split (Q2): `mysql/` how-to "Connect MySQL, MariaDB or Aurora" (prerequisites, setup, configuration) + `mysql/cdc/` reference "MySQL CDC: snapshots, schema drift, data types, topologies" (new) |
| `extractors/database/oracle/` | 22 | explanation | Fix the carried-over "They are all configured…" sentence; nothing structural |
| `extractors/database/postgresql/` | 707 | mixed | Same as MySQL (Q2): `postgresql/` how-to + `postgresql/cdc/` reference (new). Also: the replication-group procedure is written twice and one paragraph repeats verbatim; keep one copy |
| `extractors/erp/` | 18 | reference (catalog) | Add a one-line description per connector, as `extractors/other/` does |
| `extractors/marketing-sales/facebook-ads/` | 150 | how-to | Retitle "Facebook and Meta Ads"; limits to the end |
| `extractors/marketing-sales/google-analytics/` | 121 | how-to | Its incremental-loading explanation becomes a link to `/storage/tables/incremental-loading/` |
| `extractors/marketing-sales/` | 40 | reference (catalog) | One-line descriptions per connector; drop the trailing space in the title |
| `extractors/other/` | 39 | reference (catalog) | Alphabetical order; drop "above mentioned" |
| `extractors/other/pingdom/` | 188 | reference | Form: tables have no delimiter row and probably don't render |
| `extractors/social/youtube-reporting/` | 108 | reference | None |
| `writers/database/firebolt/` | 125 | how-to | The Firebolt-internals tail (TripleF, indexes) shrinks to a link to Firebolt's docs |

New pages: `mysql/cdc/`, `postgresql/cdc/` (only if Q2 is yes). Anchors to repoint: `mysql/#mysql-log-based-cdc`, `#snapshots`, `#schema-drift`, `#data-type-mapping`, and the same on PostgreSQL. No slug dies.

## Getting Started: development branches tutorial (7)

All seven are one tutorial in parts. Each gets `<PageMeta genre="tutorial">` (G1), a `<Prereqs>` where it needs one (G3) and a check block at the end (G4). This is the same work T4 does elsewhere, so it can ride T4's Getting Started PR.

| Page | Lines | Type | Change |
|---|---|---|---|
| `getting-started/branches/` | 60 | tutorial (hub) | Retitle "Tutorial: work in a development branch" (the explanation is `/components/branches/` with the same name today). Its "From a terminal" section (kbagent branch and merge-request commands) leaves the tutorial: move it to `/components/branches/` as a how-to section or to `cli/workflows` (Q3) |
| `prepare-tables` | 76 | tutorial | None |
| `prepare-files` | 55 | tutorial | Its two-way ending becomes one `Next` |
| `tables-in-branch` | 174 | tutorial | End with a check block, not a recap |
| `files-in-branch` | 69 | tutorial | None |
| `project-diff` | 45 | tutorial | Lede describes this page, not the next one |
| `merge-to-production` | 90 | tutorial | None |

## Storage (8)

| Page | Lines | Type | Change |
|---|---|---|---|
| `storage/api/` | 39 | explanation (hub) | Thin: four external links and four section links. Say what the Storage API is and what you can do with it, then map the pages (ties to Overview and Flows Q1, the API group) |
| `storage/api/importer/` | 52 | how-to | Retitle "Upload a CSV to a table through the Storage API"; the 2 GB and 45-minute limits move to the end |
| `storage/api/clients/python-client/` | 123 | how-to | Retitle "Storage API client for Python (kbcstorage)"; lede links the sibling clients |
| `storage/api/clients/php-client/` | 155 | how-to | Retitle "Storage API client for PHP"; lede links siblings |
| `storage/api/clients/r-client/` | 133 | how-to | Retitle "Storage API client for R"; a lede before the maintenance note |
| `storage/byodb/bigquery-policy-tags/` | 216 | explanation + reference | Split (Q4): `bigquery-policy-tags/` explanation (how it works, fine-grained access, what it doesn't cover) + `bigquery-policy-tags/reference/` (grants, events, known gaps, limits) (new) |
| `storage/byodb/bigquery-policy-tags/enable/` | 57 | how-to | None |
| `storage/tables/bigquery-repartition/` (new) | 235 | how-to | Type marker only; at 235 lines it is just over the band, and its "kbagent skill" closing section could become a link |

## CLI (2)

| Page | Lines | Type | Change |
|---|---|---|---|
| `cli/` | 84 | explanation | None; it's the template overview other sections copy. Add the marker |
| `cli/for-agents` | 200 | mixed | Keep it a how-to, "Use kbagent from Claude Code, Cursor or another AI agent": plugin install, client setup, sandboxing, conversation ID. The `context` reference moves to `cli/commands` (no new page; anchor `for-agents/#the-context-reference` repointed). See Kai and AI Q1 on one shared client-setup page |

## Workspace (1)

| Page | Lines | Type | Change |
|---|---|---|---|
| `workspace/snowflake-workspaces-access-changes/` | 134 | reference (dated timeline) | Retitle with the words readers search: "Snowflake password deprecation: workspace access changes"; the apology paragraph and options list move below the timeline |

## Open questions for the owner

- **Q1. Thin AI applications category.** `components/applications/ai/` is 13 lines with one child (Generative AI). Options: (a) enrich it; (b) fold it into the applications index and redirect. I'd fold it, unless more AI applications are coming.
- **Q2. Split MySQL and PostgreSQL into setup + CDC reference?** Each page carries two connectors and runs 600-700 lines. It changes connector pages that T3 is editing, so it can only happen after T3's database PR merges. Yes / no / later?
- **Q3. Where do the terminal branch commands go?** The `kbagent branch` and merge-request commands on the branches tutorial hub. Options: (a) `/components/branches/` as a short how-to section; (b) `cli/workflows` as a recipe; (c) both, one linking the other. I'd pick (b).
- **Q4. Split BigQuery policy tags?** 216 lines of explanation with reference tables. Splitting gives a 120-line explanation and a 90-line reference. The alternative is to keep one page typed explanation with the tables at the end. I'd split, since the grants and events tables are what admins come back for.
