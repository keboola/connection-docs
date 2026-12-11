# T6 page maps: summary and open questions

Prepared 2026-11-27 for the docs owner's approval; refreshed 2026-12-09 against main `a049cb8d1` (see [What changed since](#what-changed-since-2026-11-27)). These maps propose structure only. No page under `src/content/docs/` is edited by these maps. Each section becomes one PR, in the order below, once its map is approved.

Evidence for every map: the `docs-diataxis-check` script, the `diataxis-checker` agent (8 runs, 162 pages), a read of each page's outline, in-repo link counts, and for Extending Keboola the `migration-placement` and `devdocs-rework` checks. Where the checker says a page "reads as mixed", the map proposes a split; the decision stays yours.

## At a glance

| Section | Map | Pages now → proposed | New | Removed (redirected) | Biggest change |
|---|---|---|---|---|---|
| Transformations | [transformations.md](transformations.md) | 25 → 31 | 7 | 1 (only if Q-T2a) | One "Create and run" how-to for all backends; DuckDB, Snowflake, Python/R and shared code split by type |
| Extending Keboola | [extending-keboola.md](extending-keboola.md) | 47 → 45 | 5 | 7 | Variant A: keep slugs, fold the manifest family, pull config-file examples out; Variant B: rebuild flat (~40 redirects) |
| Management | [management.md](management.md) | 18 → 23 | 5 | 0 | Users, tokens, organization and notifications each split into concept/how-to/reference |
| Kai and AI | [kai-and-ai.md](kai-and-ai.md) | 13 → 19 | 6 | 0 | The MCP split from closed #1074, redone; Kai Getting Started becomes a tutorial plus a chat reference |
| Overview and Flows | [overview-and-flows.md](overview-and-flows.md) | 14 → 16 | 3 | 1 | `flows/` becomes an overview + "Build, run and schedule" + a conditions reference |
| Data Apps | [data-apps.md](data-apps.md) | 14 → 14 | 0 | 0 | Form only: type markers, titles in readers' words, duplicate blocks cut to one copy |
| Stragglers | [stragglers.md](stragglers.md) | 34 listed, 33 to type | 0-3 | 0-1 | Types assigned; optional splits for MySQL, PostgreSQL and BigQuery policy tags |

Slugs mostly stay. Every removed slug has its `redirect_from` in the map, and every split lists the anchors to repoint. External links from other `keboola` repos (files found by `gh search code`): Extend 53, Management 27, Data Apps 13, Transformations 8, Kai 0. MCP, Flows and Overview still need checking (GitHub rate limit).

## What changed since 2026-11-27

Main moved 198 commits between the maps' base (`8f37ee8f1`, 2026-11-26) and `a049cb8d1`. Most of it is form work from T4/T5 on pages these maps cover: Before you start boxes, **Check:** steps (often as Prompt, UI and CLI tabs), `.md` → `.mdx`, and How-to markers on task pages. None of it removes a page or a section the maps rely on; it changes line counts (refreshed in every table) and puts the checks on the pages that the splits will move. Each map opens with its own list.

New pages since the base, all untyped:

- `data-apps/kai-chat` (#1275, AJDA-3867), added to the Data Apps map;
- `transformations/mappings/bigquery-partitioning-clustering` (#1254), inside the mappings subtree that the Transformations map leaves alone;
- `storage/tables/bigquery-repartition` (#1254), added to Stragglers.

The `docs-diataxis-check` script, same scope per section, base → main:

| Section | Pages | FAIL | WARN | EVIDENCE |
|---|---|---|---|---|
| Data Apps | 13 → 14 | 2 → 3 | 23 → 24 | 4 → 6 |
| Transformations | 24 → 25 | 16 → 15 | 33 → 34 | 4 → 5 |
| Extending Keboola | 47 → 47 | 32 → 31 | 65 → 64 | 8 → 9 |
| Management | 18 → 18 | 14 → 11 | 22 → 22 | 2 → 3 |
| Kai and AI | 13 → 13 | 10 → 8 | 43 → 42 | 6 → 6 |
| Overview and Flows | 14 → 14 | 5 → 3 | 22 → 22 | 2 → 3 |

## Open PRs that touch mapped pages

None of them touches `notes/page-maps/`, so this PR merges cleanly. They do edit pages the maps move or split, so each should land before its section's restructure PR, not after:

| PR | Pages | Maps |
|---|---|---|
| #1094 developers.keboola.com links → help | `transformations/`, `code-patterns`, `mappings`, `python-plain`, `r-plain`, `dbt/cli`, `overview/`, `overview/api`, `management/project`, `tokens`, `ai/ai-kit` and more | Transformations, Overview, Management, Kai and AI, Extend |
| #1119 remove AI rules | `management/project/ai-rules`, `management/project/`, `ai/` | Management Q1, Kai Q4, question 7 |
| #1231 DuckDB billed rates | `transformations/duckdb`, `management/project/limits` | Transformations, Management |
| #1281 custom domains for Data Apps | new `data-apps/custom-domains`, `authentication`, `publish-and-share`, `reference` | Data Apps |
| #1300 managed app to own Git repository | `build-locally`, `getting-started`, `operate`, `troubleshooting`, `what-are-apps` | Data Apps, Kai Q1 |
| #1305 JumpCloud groups claim | `data-apps/authentication` | Data Apps |
| #1306 BigQuery policy tags | `storage/byodb/bigquery-policy-tags` | Stragglers Q4 |
| #1284 Storage screenshots (draft) | `storage/tables/incremental-loading` and other Storage pages | Stragglers |

## Open questions for the owner

### Across sections (placement calls)

1. **One "connect your AI client" page?** Client setup for Claude Code, Cursor, VS Code and ChatGPT is written four times: MCP Server, `cli/for-agents`, `data-apps/build-locally`, AI Kit. Recommendation: keep each for now, merge after the CLI and Apps pages are reworked. *(Kai and AI Q1)*
2. **An API group?** API pages are scattered across `overview/api/`, `storage/api/*`, `extend/jobs/`, `flows/schedule-api/` and `components/variables/api/`. Recommendation: no moves; make `overview/api/` the hub that maps them all. *(Overview and Flows Q1)*
3. **Three jobs pages, two sections.** `management/jobs` (UI), `extend/jobs` (API how-to), `extend/job-queue` (explanation). Keep apart and cross-link, or group under Management? *(Management Q3, Extend Q3)*
4. **Two nav entries named "Components".** Recommendation: retitle the Extend one "Build a component". *(Extend Q1)*
5. **Encryption and Processors.** Both are used outside component development. Recommendation: Encryption stays in Extend, Processors move to Components with a redirect. *(Extend Q2)*
6. **Native-type conversion tables.** 940 lines in Extend; base types already live in Storage. Recommendation: move them to `storage/tables/data-types/`. *(Extend Q4)*
7. **AI rules.** Recommendation: keep under Project settings, link from the AI overview. Open #1119 deletes the page and folds it into Project settings; if it merges, this question is answered. *(Management Q1)*
8. **Multi-project architecture has two homes** (onboarding guide and `/catalog/multi-project/`). Recommendation: the catalog page owns the concept; the guide keeps the design strategies. *(Overview Q2)*
9. **Telemetry is explained twice** (governance guide and `management/telemetry`). Recommendation: Management owns it. *(Overview Q3)*
10. **dbt Cloud duplicate.** The trigger half of `transformations/dbt/cloud/` repeats a component page. Recommendation: merge into the component page, give the API source its own connector page, redirect. *(Transformations Q2)*

### Product facts (an owner has to answer these)

11. **Is `kbc` (Keboola-as-Code) still the supported way to develop dbt locally?** If not, `dbt/cli/` needs a rewrite or retirement. *(Transformations Q4)*
12. **Does the component tutorial survive?** It depends on a deleted example repo, Travis and quay.io images. Rewrite on `cookiecutter-python-component`, or retire it in favour of code patterns and AI Kit. *(Extend Q5)*

### Per section (structure choices with a recommendation)

13. Extend: Variant A (keep slugs) or B (flat, ~40 redirects)? Recommend A. *(Extend Q0)*
14. Transformations: one tabbed "Create and run" how-to instead of five per-backend examples? Recommend yes. *(T Q1)*
15. Transformations: shared-code API as its own reference page, or kept on the how-to behind a note? Recommend its own page. *(T Q3)*
16. Transformations: merge the Python and R development sections into one tabbed how-to? Recommend yes. *(T Q5)*
17. Management: webhooks on their own ~50-line reference page? Recommend yes. *(M Q4)*
18. Management: Global search stays in Management? Recommend yes. *(M Q2)*
19. Management and Kai: Kai budgets on two pages (Project limits, Kai pricing); Kai's spend-limit steps move into Kai Settings? Recommend both, cross-linked. *(M Q5, Kai Q2)*
20. Kai: split Getting Started into a tutorial and a chat reference? Recommend yes. *(Kai Q3)*
21. Flows: explanation at `flows/` and the how-to at `flows/build/`, or the reverse? Recommend the explanation at the root. *(Flows Q5)*
22. Overview: keep the Google data policy in the nav? Its slug must not change either way. *(Overview Q4)*
23. Extend: keep the component-in-a-branch page next to the user page on branches? Recommend yes, retitled. *(Extend Q6)*
24. Data Apps: "Data apps" or "Apps" in titles; and is a structure pass wanted later? *(Data Apps Q1, Q2)*
25. Stragglers: fold the 13-line AI applications category; split MySQL and PostgreSQL (after T3); where the terminal branch commands go; split BigQuery policy tags. *(Stragglers Q1-Q4)*

## How to use these maps

- Approve, change or reject per section; one approved map becomes one PR, with a verbatim-move commit first and the rewrite second.
- Placement questions (1-10) change no nav until decided. A section can ship with its placement items left as they are.
- Stragglers and the Getting Started branches tutorial overlap with the T3 and T4 sessions now running; their type markers land with whichever PR opens the page first, and the structural items wait until T3 and T4 merge.
- Accuracy findings spotted on the way are listed at the end of each map for the accuracy stage; none was acted on.
