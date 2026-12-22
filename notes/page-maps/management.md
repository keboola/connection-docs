# Management: page map

Draft for owner approval, 2026-11-27. Stage: structure only. No page is edited until this map is approved.

Evidence: the `docs-diataxis-check` script (18 pages, 14 FAIL, 22 WARN, 2 EVIDENCE), the `diataxis-checker` agent (four pages read as mixed or mistyped), and a read of every page's outline. FAILs are form work (missing `Next`, ledes) and get fixed while each page is open; they don't change the map.


**Refreshed 2026-12-09 against main `a049cb8d1`.** The script now reads 18 pages, 11 FAIL, 22 WARN, 3 EVIDENCE. What changed since 2026-11-27:

- `account`, `organization` and `project/export` now declare How-to, open with a Before you start box and end their tasks with a **Check:** step (T4/T5); `export` checks with Prompt, UI and CLI tabs. Line counts below are refreshed. The splits proposed for these pages don't change.
- **Open PRs on these pages:** #1119 deletes `project/ai-rules` and folds it into Project settings. If it merges, Q1 is settled and row 23 goes. #1231 edits `project/limits` (DuckDB rates). #1094 flips developers.keboola.com links on `project/` and `project/tokens`. All three should land before the restructure.

## Current pages

| Page | Lines | Reads as | Problem |
|---|---|---|---|
| `management/` | 66 | explanation (overview) | Doesn't link 5 of its children |
| `management/account/` | 211 | how-to | U2F browser table and session rules inside; explains management vs Storage tokens instead of linking |
| `management/support/` | 70 | how-to + explanation | "Require approval for support access" repeats Auto Join from Organizations |
| `management/jobs/` | 96 | reference | A terminate-a-job procedure in the middle |
| `management/notifications/` | 147 | mixed | Per-target setup (flows, jobs, apps) + webhook reference + best practices; H1 in the body |
| `management/project/` | 50 | explanation (thin) | A tour of the settings tabs, mostly one line and a link each; doesn't link Limits |
| `management/project/users/` | 206 | mixed | Invite/change/remove steps + roles reference + access and authentication concepts |
| `management/project/tokens/` | 197 | mixed | Declared explanation; half is steps (limited tokens, refresh, share, events) |
| `management/project/limits/` | 197 | reference | Most of it is credit pricing; the title says "limits" |
| `management/project/export/` | 172 | how-to | Fine |
| `management/project/migration/` | 76 | how-to | Fine |
| `management/project/delete/` | 31 | how-to | Fine |
| `management/project/ai-rules/` | 48 | explanation | Placement question (Q1) |
| `management/payg-project/` | 75 | reference + how-to | Limits open the page; buying minutes and troubleshooting mid-page |
| `management/organization/` | 173 | mixed | Admin concept + member/project/settings steps + Connect GitHub how-to + permission table |
| `management/global-search/` | 77 | reference | No lede; "Searching" and "Using Global Search" cover the same flow |
| `management/telemetry/` | 44 | explanation (thin) | The second half is credit-usage email notifications, a different topic |
| `management/telemetry/telemetry-dashboards/` | 284 | reference | Fine; the title misses the dashboard names readers search |

## Proposed pages

| # | Type | Title (reader's words) | Slug | Content | `redirect_from` |
|---|---|---|---|---|---|
| 1 | explanation | Administer Keboola: projects and organizations | `management` | Current overview, plus a one-line map of every child | none |
| 2 | how-to | Change your password, MFA and account settings | `management/account` | Current page; the token concept becomes a link to #7 | none |
| 3 | how-to | Get help from Keboola Support | `management/support` | Current page; the Auto Join paragraph becomes a link to #14 | none |
| 4 | explanation | Project settings | `management/project` | Each settings tab with what it's for and a link; adds Limits | none |
| 5 | how-to | Invite, change and remove project users | `management/project/users` | Invite, change role, remove | none |
| 6 | reference | Project user roles and permissions | `management/project/users/roles` (new) | Roles list, who can access a project, authentication, authorization | none (new page) |
| 7 | explanation | How API tokens work | `management/project/tokens` | Master tokens, limited tokens, component access, token events as concepts | none |
| 8 | how-to | Create, refresh and share an API token | `management/project/tokens/manage` (new) | Working with tokens, limited-token steps, refresh, share, Storage Console links | none (new page) |
| 9 | reference | Project limits and credit pricing | `management/project/limits` | Current page, retitled so "credits", "PPU" and "pricing" find it | none |
| 10 | how-to | Export a project (Data Takeout) | `management/project/export` | Current page | none |
| 11 | how-to | Move a project to another region | `management/project/migration` | Current page | none |
| 12 | how-to | Delete or restore a project | `management/project/delete` | Current page | none |
| 13 | explanation | Organizations and organization admins | `management/organization` | Admin concept, admin vs project roles, who should be an admin | none |
| 14 | how-to | Manage organization members, projects and settings | `management/organization/manage` (new) | Members, projects, Auto Join, Require MFA (the one home of Auto Join) | none (new page) |
| 15 | how-to | Connect GitHub to your organization | `management/organization/github` (new) | Connect GitHub steps + "What the App can access" table | none (new page) |
| 16 | how-to | Use the Free Plan: buy minutes, upgrade or delete | `management/payg-project` | Buying minutes, upgrade, deletion and troubleshooting first; the limits table at the bottom | none |
| 17 | how-to | Set up notifications for flows, jobs and apps | `management/notifications` | Flow, job, app and credit-consumption notifications (`<Tabs>` per target) and best practices; the credit-usage emails move in from Telemetry | none |
| 18 | reference | Webhook notifications | `management/notifications/webhooks` (new) | How it works, supported events, payload, timeout and retry limits | none (new page) |
| 19 | reference | Jobs log, job states and limits | `management/jobs` | Current page; the terminate procedure shrinks to one line in the states table | none |
| 20 | reference | Global search | `management/global-search` | Current page with a lede; the two overlapping sections merged | none |
| 21 | explanation | Telemetry: what Keboola records about your usage | `management/telemetry` | The three telemetry modes, explained; the email half moves to #17 | none |
| 22 | reference | Telemetry dashboards: Project Consumption, Organization Usage, Activity Center | `management/telemetry/telemetry-dashboards` | Current page | none |
| 23 | explanation | AI rules | `management/project/ai-rules` | Stays where it is unless Q1 moves it | depends on Q1 |

Five new pages (6, 8, 14, 15, 18) and no slug removed, so no `redirect_from` is needed. Every split keeps the main content at its current slug. The work at split time is anchors: `users/#user-roles`, `#who-can-access-project`, `#authentication`, `#authorization`; `tokens/#limited-tokens`, `#refreshing-token`, `#sharing-token`; `organization/#manage-members`, `#auto-join`, `#require-mfa`, `#connect-github`; `notifications/#webhook-notifications`; `telemetry/#email-notifications`. Run `repoint-anchors.mjs` on each, and search the `keboola` org for external links to these anchors before splitting.

**Nothing is deleted.** Content that moves: Auto Join (support → organization/manage, kept once), credit-usage emails (telemetry → notifications), the user-types paragraph (overview → roles).

## Nav, after

```
Administer
  Management overview               (1)
  Your account                      (2)
  Projects
    Project settings                (4)
    Users                           (5)
      Roles and permissions         (6)
    API tokens                      (7)
      Create and share a token      (8)
    Limits and credits              (9)
    Export a project                (10)
    Move to another region          (11)
    Delete a project                (12)
    AI rules                        (23, Q1)
  Organizations                     (13)
    Manage the organization         (14)
    Connect GitHub                  (15)
  Free Plan                         (16)
  Jobs                              (19)
  Notifications                     (17)
    Webhooks                        (18)
  Telemetry                         (21)
    Dashboards                      (22)
  Global search                     (20, Q2)
  Support                           (3)
```

Before: Support, Account, Jobs, Notifications, Project (7 children), Free Plan, Organization, Global search, Telemetry. The new order runs from your own account to the project, then the organization, then day-to-day operations, with Support last.

## Reading order (`Next` chain)

1 → 2 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12 → 13 → 14 → 15 → 16 → 19 → 17 → 18 → 21 → 22 → 20 → 3

## Open questions for the owner

- **Q1. Where do AI rules live?** They set per-project instructions for AI features. Options: (a) stay under Project settings, where the UI puts them; (b) move to the AI section next to Kai settings, with a redirect; (c) stay, and the AI overview links here. I'd pick (c).
- **Q2. Is Global search a Management topic?** It's a search UI for everyone in an organization, not an admin task. Options: (a) stay; (b) move to Start or Work with data. The evidence is weak either way, so I'd leave it.
- **Q3. Three jobs pages in two sections.** `management/jobs` (UI and log search), `extend/jobs` (Queue API how-to) and `extend/job-queue` (how the service works). Options: (a) keep all three and cross-link; (b) one Jobs group under Management with the explanation, the UI reference and the API how-to; (c) move the API how-to into an API group (see the Overview and Flows map). It spans sections, so no nav change until you decide.
- **Q4. Is the webhook page too thin?** It would be about 50 lines. The alternative is to keep it on the notifications page in a collapsible block. I'd split it: people look the payload up, they don't follow it.
- **Q5. Two pages on Kai budgets.** Project limits lists the Kai credit rate and `kai/pricing` owns Kai spend limits. I'd keep both and cross-link.

## For the accuracy stage (not this PR)

- `users/` :200 says everyone on Users & Settings is a project administrator, which contradicts the Guest and ReadOnly roles above it.
- `management/` :32 says there are three types of users; Users lists seven roles.
- The `account/` U2F table lists Internet Explorer.
