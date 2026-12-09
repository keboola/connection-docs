# Overview and Flows: page map

Draft for owner approval, 2026-11-27. Stage: structure only. Two small sections in one map, because they share the API placement question. Overview has 9 pages (under Start, plus "APIs" under Develop and integrate); Flows has 5.

Evidence: the `docs-diataxis-check` script (14 pages, 5 FAIL, 22 WARN, 2 EVIDENCE), the `diataxis-checker` agent (three pages read as mixed: Our APIs, Conditional Flows, Business Data Model Guide; one concept with two homes twice; one audience split), and a read of each outline.


**Refreshed 2026-12-09 against main `a049cb8d1`.** The script now reads 14 pages, 3 FAIL, 22 WARN, 3 EVIDENCE. What changed since 2026-11-27:

- `flows/` grew from 280 to 377 lines: a Before you start box, Check tabs for running and scheduling (#1287, corrected in #1291), and a How-to type marker. This fits Q5's reading that the page is mostly a how-to. Under option (a) the box and the Check tabs move with the steps to `flows/build/`, and the marker on `flows/` changes to explanation.
- `flows-legacy` and `continue-on-failure` got the same box and Check tabs; `continue-on-failure` also got its How-to marker. Line counts below are refreshed.
- **Open PRs on these pages:** #1094 rewrites the integration-guide sentence on `overview/api/` (the last visible developers.keboola.com link in help) and flips links on `overview/`. It should land before the restructure.

## Current pages

| Page | Lines | Reads as | Problem |
|---|---|---|---|
| `overview/` | 194 | explanation | Good; never introduces its own children (Onboarding, Google policy, APIs) |
| `overview/api/` | 280 | mixed | API list + stacks and endpoint tables (reference), then click steps for Apiary, Postman and cURL (how-to). One of the scattered API pages (Q1) |
| `overview/google-data-policy/` | 36 | policy statement | Lede is about Keboola, not the policy; "watch the following video" with no video |
| `overview/onboarding/` | 65 | explanation (hub) | "Get hands-on" is split by role (analyst, engineer, developer), none of the role bullets link anywhere |
| `onboarding/usage-blueprint/` | 259 | reference (template) | Fine as a template; holds the site's naming conventions under a title that doesn't say so |
| `onboarding/architecture-guide/` | 228 | explanation | Defines multi-project architecture, then its tip says the concept lives at `/catalog/multi-project/` (two homes) |
| `onboarding/architecture-guide/bdm-guide/` | 209 | mixed | What a business data model is + a six-step workshop + examples and templates |
| `onboarding/cheat-sheet/` | 225 | explanation | Fine; one numbered procedure inside |
| `onboarding/governance-guide/` | 94 | explanation | Explains telemetry again; Management has a Telemetry page |
| `flows/` | 377 | mixed (3 of 4 smells) | How conditions evaluate (explanation) + build, run, schedule steps (how-to) + subject table and JSON operator shapes (reference); no map of its children |
| `flows/flows-legacy/` | 203 | how-to | Fine; title lacks "orchestrator", which 10 of its redirects use |
| `flows/flow-migration-guide/` | 78 | how-to | Fine; title "Migration Guide" means nothing out of context |
| `flows/flow-migration-guide/continue-on-failure/` | 107 | how-to, not in nav | Re-explains Continue on Failure almost word for word from `flows/` |
| `flows/schedule-api/` | 124 | how-to | Fine |

## Proposed pages: Overview

| # | Type | Title (reader's words) | Slug | Content | `redirect_from` |
|---|---|---|---|---|---|
| 1 | explanation | What Keboola is and how it fits together | `overview` | Current page + a short map of Onboarding, the policy page and the API page | none |
| 2 | reference | Keboola APIs, stacks and endpoints | `overview/api` | API list, stacks and endpoints, documentation portals, machine-readable index, service endpoint table; one example cURL call; Apiary and Postman reduced to a sentence each with a link | none (Q1 may move it) |
| 3 | explanation | Google API Services user data policy | `overview/google-data-policy` | Current text, real lede, the dangling video line removed. Slug must not change: Google's app verification points at it | none |
| 4 | explanation | Plan your Keboola rollout | `overview/onboarding` | Current hub; "Get hands-on" rewritten by task, not by role | none |
| 5 | reference | Usage blueprint template: users, naming conventions and security rules | `overview/onboarding/usage-blueprint` | Current page, retitled | none |
| 6 | explanation | Design a multi-project architecture | `overview/onboarding/architecture-guide` | Current page (see Q2) | none |
| 7 | explanation | Business data model: what it is and why you need one | `overview/onboarding/architecture-guide/bdm-guide` | What a BDM is, why, principles, examples and templates | none |
| 8 | how-to | Run a business data model workshop | `overview/onboarding/architecture-guide/bdm-guide/workshop` (new) | "What you need" + steps 0-5 (round up, storm, edit and define, organize, test, iterate) | none (new; anchors `bdm-guide/#step-0-round-up` … repointed) |
| 9 | explanation | Best practices for extracting, transforming, automating and writing data | `overview/onboarding/cheat-sheet` | Current page; the one numbered procedure becomes a link to the input mapping docs | none |
| 10 | explanation | Govern your Keboola usage: monitoring and data management | `overview/onboarding/governance-guide` | Current page; its telemetry explanation trimmed to a link to `management/telemetry` (Q3) | none |

## Proposed pages: Flows

| # | Type | Title (reader's words) | Slug | Content | `redirect_from` |
|---|---|---|---|---|---|
| 11 | explanation | How flows work: phases, tasks and conditions | `flows` | Phases and tasks, parallel execution, how conditions evaluate, continue on failure, retry and delay as concepts; maps every Flows page | none |
| 12 | how-to | Build, run and schedule a flow | `flows/build` (new) | Access, build, control task execution, start an app, variables, retry, delay, notifications, run (selected tasks, re-run failed, single phase), schedule, run history | none (new; anchors `flows/#build-the-flow`, `#run-the-flow`, `#schedule-and-automate`, `#check-run-history`, `#variables`, `#retry`, `#notifications` repointed: 16 in-repo links use `/flows/#…`) |
| 13 | reference | Flow conditions: subjects, operators and JSON | `flows/conditions` (new) | The subject table, logical AND/OR, the JSON operator shapes | none (new; anchors `#conditions`, `#3-what-the-condition-compares-subject` repointed) |
| 14 | how-to | Schedule any configuration through the API | `flows/schedule-api` | Current page (Q1) | none |
| 15 | how-to | Legacy flows (orchestrator) | `flows/flows-legacy` | Current page, retitled | none |
| 16 | how-to | Migrate a legacy flow to a conditional flow | `flows/flow-migration-guide` | Current page + `continue-on-failure` folded in as "After the migration: continue on failure" (one copy of the concept, which lives on #11) | `/flows/flow-migration-guide/continue-on-failure/` |

One slug dies: `flows/flow-migration-guide/continue-on-failure/` → #16. New pages: 8, 12, 13.

**Content that leaves a page:** Overview's "Calling API" click steps shrink to a sentence per tool (log the cut in the PR's conservation list); `continue-on-failure` merges into #16, its "build it yourself" steps kept, its concept paragraph dropped because #11 holds it.

## Nav, after

```
Start
  Home
  What Keboola is                  (1)
    Plan your rollout              (4)
      Usage blueprint              (5)
      Multi-project architecture   (6)
        Business data model        (7)
          Run the workshop         (8)
      Best practices               (9)
      Governance                   (10)
    Google data policy             (3)

Work with data
  Flows                            (11)
    Build, run and schedule        (12)
    Conditions                     (13)
    Schedule via the API           (14)
    Legacy flows                   (15)
    Migrate legacy flows           (16)

Develop and integrate
  APIs                             (2, Q1)
```

## Reading order (`Next` chain)

Overview: 1 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 3. Flows: 11 → 12 → 13 → 14 → 15 → 16. The API page (2) sits in Develop and integrate and chains from Extending Keboola's last page.

## Open questions for the owner

- **Q1. An API group?** API pages are scattered: `overview/api/` (the PRDCT-582 orphan; placement notes say this folder shouldn't exist), `storage/api/*` (overview, importer, three client libraries, configurations, TDE exporter), `extend/jobs/`, `flows/schedule-api/`, `components/variables/api/`. Options: (a) leave them under their product surfaces and make `overview/api/` the hub that links all of them; (b) one "API" group under Develop and integrate holding `overview/api/` (moved to `api/`, with a redirect), the Storage API pages, jobs and schedule; (c) leave everything as it is. This is the known regroup candidate from the placement skill. I'd go with (a): no slug moves, and readers get one map.
- **Q2. Two homes for multi-project architecture.** `overview/onboarding/architecture-guide/` and `/catalog/multi-project/` both explain it. Options: (a) the catalog page owns the concept and the guide keeps the design strategies (vertical, horizontal, hybrid) and links back; (b) merge the catalog page into the guide and redirect it; (c) keep both. I'd go with (a).
- **Q3. Two explanations of telemetry.** The governance guide and `management/telemetry` both explain what Keboola records. Options: (a) Management's page owns it and the guide links; (b) the reverse. I'd go with (a), because the Management page is where the dashboards live.
- **Q4. Should the Google data policy stay in the nav?** It's a compliance page for Google's verification, not something readers browse. Options: keep it in nav, or keep the page and drop it from the nav (the slug must not change either way).
- **Q5. Flows split.** The current `flows/` page is mostly a how-to. Options: (a) as above: explanation at `flows/`, how-to at `flows/build/`; (b) keep the how-to at `flows/` (fewer anchor repoints) and move the concepts to `flows/how-it-works/`. (a) follows the section rule that the index is the overview; (b) is cheaper. I'd go with (a).

## For later stages

- `flows-legacy` says "an automatic migration … is planned" while a migration guide already exists: check with the Flows owner.
- `overview/api/` puts the "wrong stack gives Invalid Token" warning in three places; keep one, at the end.
- Onboarding hub: the role bullets ("Analysts", "Data Engineers") link nowhere.
