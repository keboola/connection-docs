# Data Apps: form map (no structural moves)

Draft for owner approval, 2026-11-27. Stage: **form only**, as the handoff plan asks. No page is created, split, merged or moved, no slug changes and the nav stays. The section was restructured in #1013 (16 nested pages → 11 flat ones); this pass makes each page meet the page-shape rules.

Evidence: the `docs-diataxis-check` script (13 pages, 2 FAIL, 23 WARN, 4 EVIDENCE) and the `diataxis-checker` agent. The agent read four pages as mixed; under this stage those findings are logged for later, not acted on (last section).


**Refreshed 2026-12-09 against main `a049cb8d1`.** The script now reads 14 pages, 3 FAIL, 24 WARN, 6 EVIDENCE. What changed since 2026-11-27:

- **New page `kai-chat`** (#1275, AJDA-3867), fifth in the nav, untyped. Added to the table below.
- `publish-and-share` and `operate` now declare How-to and open with a Before you start box and Check tabs (T4/T5). `operate` also gained the wait for a starting deployment (AJDA-3841).
- `authentication` gained "Limit sign-in to groups (Allowed Roles)" under OIDC, Auth0 notes and the 403 reasons (AJDA-3878, AJDA-3928). The form fixes below still apply as written: "Callback URL format" is still there, and GitHub, GitLab and JumpCloud still put their field tables before the setup steps.
- **Open PRs on these pages:** #1281 adds a `custom-domains` page (a 15th) and edits `authentication`, `publish-and-share` and `reference`; #1300 edits `build-locally`, `getting-started`, `operate`, `troubleshooting` and `what-are-apps`; #1305 edits `authentication`. The form PR goes after these three, or it conflicts with all of them.

## Per-page form work

| Page | Type to declare | Title change (reader's words) | Form fixes |
|---|---|---|---|
| `data-apps/` | explanation | "Data apps" (sidebar keeps "Apps") | Lede names the reader and links siblings; the "two ways to build" paragraph describes routes by task, not by audience ("for developers") |
| `what-are-apps` | explanation | "What a Keboola data app is" | Lede links siblings; the `kbagent data-app create` commands become a link to Build locally |
| `getting-started` | tutorial | "Build your first data app with Kai" | Lede links siblings, not an in-page anchor; tutorial keeps one path, the Streamlit/Python choice and the older-layout note go into a single aside |
| `build-locally` | how-to | "Build a data app locally with Claude Code, Cursor or by hand" | Lede shorter, siblings linked in it; "What you get by default" becomes a link to Reference |
| `kai-chat` (new) | how-to | none ("Add a Kai chat to your app" already names the task) | `Next` footer (script FAIL D5); at 259 lines it is past the 250-line split trigger, and "Props" and "Use the HTTP API instead" read as reference, which goes to the deferred list below |
| `authentication` | how-to | "Restrict who can open your app: password, SSO, GitHub, GitLab" | Drop the "Callback URL format" section, which repeats Step 1 word for word; GitHub, GitLab and JumpCloud sections open with their setup steps and keep the field tables after them, as OIDC does |
| `publish-and-share` | how-to | "Publish a data app and share its link" | Replace "Manage a deployed app" (a copy of Operate's header list) with one line linking Operate |
| `operate` | how-to | "Stop, restart, schedule or delete a data app" | "Read the app's state" shrinks to a link to the header list in Reference (one copy) |
| `reference` | reference | "Data apps reference: settings, variables, Storage access, limits" | Steps in "Storage Access" become a link to the how-to; scattered limits (container memory, log retention, sleep range) gathered under "Limits"; "Debugging app deployment" becomes a link to Troubleshooting |
| `troubleshooting` | reference | "Fix a data app that won't start, misbehaves or won't wake" | Lede names the reader |
| `streamlit/` | explanation (hub) | "Streamlit apps" | `Next` footer (script FAIL D5); the four runtime blocks (runtime, backend versions, packages, base image) brought together; the wrong "see below" pointer fixed |
| `streamlit/lock-version` | how-to | "Pin Streamlit and package versions" | "Why lock" trimmed to one paragraph; the PyPI-publishing pointer removed (off task) |
| `streamlit/design-guide` | how-to | "Streamlit design recipes: logo, theme, buttons, footer" | `Next` footer (script FAIL D5); Theming and Storage-access sections become links to the hub, which already has them |
| `streamlit/migrate-to-python-js` | how-to | none | Nothing; it passes |

Every page gets its type marker (`<!-- <Type>-type page. … -->`, or the JSX comment in `.mdx`), which also clears the script's D2 warnings. `publish-and-share`, `operate`, `lock-version` and `migrate-to-python-js` already have one on main. `redirect_from`: none, since no slug changes. Retitles keep the slug; the old titles go into `search_keywords` where they carry search value.

**Content removed (log in the PR's conservation list):** the duplicate callback-URL section (authentication), the duplicate header-actions lists (publish-and-share, operate), the duplicate theming and Storage sections (design guide). Each has one surviving copy, named above.

## Structural evidence, deferred

Logged for a later structure pass; not acted on here.

- `authentication` is how-to + reference (field tables per provider). A later pass could split a provider-settings reference.
- `build-locally` carries concept sections ("How development works", "Access your data") that cover all build routes; they may belong on `what-are-apps`.
- `getting-started` carries a manual-creation how-to after the tutorial; a later pass could move it to `build-locally` or its own page.
- `streamlit/` hub is also a how-to and a runtime reference.
- `kai-chat` (new) is a how-to with a props reference and an HTTP API alternative; the props and the API could move to Reference.
- "What a data app is" is written on both `data-apps/` and `what-are-apps`; one should own it.
- The agent-client setup on `build-locally` repeats MCP and CLI setup (Kai and AI map, Q1).

## Open questions for the owner

- **Q1. Title for the section: "Apps" or "Data apps"?** The slug and old URLs say `data-apps`, the UI says Apps, and readers search "data app". I'd use "Data apps" in titles and keep "Apps" as the sidebar label.
- **Q2. Is a structure pass wanted later?** Four pages read as mixed. If yes, it goes after T6's other sections, as its own PR.
