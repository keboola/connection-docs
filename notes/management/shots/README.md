# Management screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot in `public/management/`: a blue
ring on the control the step tells the reader to click, on the whole screen at 760 px. When the UI
changes, re-render from the plan instead of reshooting by hand. If a step fails, the control it names
has moved or been renamed: check the page text too.

Plans run in project 264. Pages that exist in a development branch use the `docs-screenshots` branch
(`branch/434234`). Project settings → Project, Users and API tokens are project-level pages: a
development branch redirects them to the dashboard, so the 11 plans for them open `branch/default`.
Like every plan here, they only open a page, menu or form and ring a control; no plan submits, saves or
creates anything. `tokens-events.json` opens the first token in the list (your own) and `tokens-send.json` the first
token whose name contains "Schedule for", by clicking the row, so no token ID is written in a plan.

| Plan | Output | Page | Step |
|---|---|---|---|
| `account-user-menu.json` | `public/management/account/account-user-menu.png` | `management/account/index.mdx` | Open account settings from the user menu |
| `account-change-password.json` | `public/management/account/account-change-password.png` | `management/account/index.mdx` | Changing Password |
| `account-two-factor.json` | `public/management/account/account-two-factor.png` | `management/account/index.mdx` | TOTP: Enable two-factor authentication |
| `account-security-key.json` | `public/management/account/account-security-key.png` | `management/account/index.mdx` | U2F: New security key |
| `account-invitations.json` | `public/management/account/account-invitations.png` | `management/account/index.mdx` | Invitations |
| `account-tokens.json` | `public/management/account/account-tokens.png` | `management/account/index.mdx` | Tokens: New Manage token |
| `account-sessions.json` | `public/management/account/account-sessions.png` | `management/account/index.mdx` | User Sessions: revoke a session |
| `global-search-organization.json` | `public/management/global-search/global-search-organization.png` | `management/global-search/index.md` | Searching: the Search in organization toggle |
| `jobs-open.json` | `public/management/jobs/jobs-open.png` | `management/jobs/index.md` | Open Jobs |
| `organization-project.json` | `public/management/organization/organization-project.png` | `management/organization/index.mdx` | See a project's organization |
| `ai-rules-add-component.json` | `public/management/project/ai-rules/ai-rules-add-component.png` | `management/project/ai-rules/index.md` | Component-Specific Instructions |
| `delete-request-removal.json` | `public/management/project/delete/delete-request-removal.png` | `management/project/delete/index.md` | Delete the project |
| `export-request-takeout.json` | `public/management/project/export/export-request-takeout.png` | `management/project/export/index.mdx` | Export Project: the Data Takeout page, Path ringed |
| `tokens-open.json` | `public/management/project/tokens/tokens-open.png` | `management/project/tokens/index.md` | Open the API tokens page |
| `tokens-events.json` | `public/management/project/tokens/tokens-events.png` | `management/project/tokens/index.md` | Token Events |
| `tokens-new.json` | `public/management/project/tokens/tokens-new.png` | `management/project/tokens/index.md` | Limited Tokens: New Token |
| `tokens-refresh.json` | `public/management/project/tokens/tokens-refresh.png` | `management/project/tokens/index.md` | Refreshing Token |
| `tokens-send.json` | `public/management/project/tokens/tokens-send.png` | `management/project/tokens/index.md` | Sharing Token (deprecated) |
| `users-invite.json` | `public/management/project/users/users-invite.png` | `management/project/users/index.md` | Inviting User |
| `users-change-role.json` | `public/management/project/users/users-change-role.png` | `management/project/users/index.md` | Changing User Role |
| `users-remove.json` | `public/management/project/users/users-remove.png` | `management/project/users/index.md` | Removing User |
| `support-feedback.json` | `public/management/support/support-feedback.png` | `management/support/index.md` | Ask support |
| `telemetry-user-menu.json` | `public/management/telemetry/telemetry-user-menu.png` | `management/telemetry/index.md` | Open the telemetry dashboards |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222, project 264), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/management/shots/users-invite.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/users-invite
cp /tmp/keboola-clips/users-invite/ring-frames/g009.png public/management/project/users/users-invite.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying.

Privacy (the repo is public): project 264 has members besides the capture account. The plans never
name a person; they `redact` by CSS instead: the User column of the Users table, the creator chip in the
API tokens list, the name on the Account & Security profile card and the name at the top of the user
menu. Masks are patterns only: e-mail addresses, relative times, session dates and the
organization name in the search toggle. The global search plan uses a 1000 px viewport: at 760 px
the toggles overlap the search placeholder.

Tasks with no picture yet, because project 264 or the capture account cannot show them (each has a
`VERIFY(Nikita)` comment on its page):

- Organization page: members, New Project, Auto Join (Change), Require MFA, and Install GitHub App on
  the GitHub tab. The capture account is not an organization admin.
- Jobs: Terminate on a running job. Running a job is not allowed for screenshots.
- Support: Approve on a pending support access request. There is no pending request.
- Users: the Google sign-in button on the login page. It needs a signed-out browser.
- Tokens: the Storage API Console. Signing in needs a token.

## Removed

Removed from `public/management/` on 2026-11-30, with their byte-identical copies under
`src/content/docs/management/`. Reasons: the 2019-2020 UI, a screen that no longer exists, a picture
of a form or result whose labels the text already names, or a person's name, e-mail, photo, token or
AWS key in the frame.

- `account/account-setting-1.png`: 2019 home page dropdown with a name and e-mail; replaced by `account-user-menu.png`
- `account/account-setting-2.png`: 2019 top bar with names; replaced by `account-user-menu.png`
- `account/change-password.png`: 2019 page with a name, e-mail and photo; replaced by `account-change-password.png`
- `account/enable-mfa-1.png`: 2019 page with a name and e-mail; replaced by `account-two-factor.png` and `account-security-key.png`
- `account/enable-totp-1.png`: the TOTP/U2F chooser is gone
- `account/enable-mfa-2.png`: QR code with a TOTP secret, name and photo
- `account/enable-mfa-3.png`: result state; the Check line says it; name, e-mail, photo
- `account/login-3.png`: 2019 login MFA prompt; the text says you are prompted
- `account/enable-u2f-1.png` … `enable-u2f-6.png` (six files): the old U2F flow, replaced by New security key / New passkey; one showed an e-mail
- `account/invitations.png`: 2019 page with a name and photo; replaced by `account-invitations.png`
- `account/manage-tokens.png`: 2019 page with a name; replaced by `account-tokens.png`
- `account/manage-token-create.png`: form whose fields the text names; a name in the top bar
- `account/manage-token-created.png`: showed a token string
- `account/promo-codes.png`: screen not found today (VERIFY on the page); a name
- `account/user-sessions-1.png`: 2019 page with a name, photo and IP addresses; replaced by `account-sessions.png`
- `global-search/global-search-1.png`: unringed crop; replaced by `global-search-organization.png`
- `global-search/global-search-2.png`: results panel, covered by the matched-column and regex shots; a photo avatar
- `global-search/global-search-3.png`: zoomed tooltip whose message the text gives
- `project-overview.png`: 2019 Overview dashboard with names and a photo; not a click task
- `jobs/jobs.png`: 2019 list with e-mails; replaced by `jobs-open.png`
- `jobs/jobs-detail.png`: the text lists what the detail shows; an e-mail
- `jobs/terminate-job.png`: 2019 UI with a name; no running job to reshoot (VERIFY on the page)
- `organization/organization-1.png`, `organization-2.png`, `organization-3.png`, `organization-4.png`, `organization-7.png`: 2019 organization page with names and e-mails; capture account is not an organization admin (VERIFY on the page)
- `organization/organization-5.png`, `organization-6.png`, `organization-8.png`: settings form and result states the text names; names
- `organization/project-detail.png`: 2019 settings page; replaced by `organization-project.png`
- `project/ai-rules/screenshot.png`: 2024-25 top navigation with a photo avatar; replaced by `ai-rules-add-component.png`
- `project/delete/project-delete.png`: 2020 page with a name, e-mail and photo; replaced by `delete-request-removal.png`
- `project/export/aws-user-credentials.png`, `aws-create-policy-intro.png`, `aws-create-custom-policy.png`, `aws-create-custom-policy-document.png`: the 2016 AWS IAM console, not Keboola; AWS account ID, access key ID and IAM user handle (the policy JSON is already in the text)
- `project/export/data-takeout-project-settings.png`: 2019 page; replaced by `export-request-takeout.png`
- `project/export/data-takeout-settings.png`, `data-takeout-project-export.png`: the form; the text names its fields and Run Export
- `project/export/folder-structure.png`: a Finder tree; now a `text` code block
- `project/tokens/API_tokens.png`: 2024-25 UI with a name and e-mails; replaced by `tokens-open.png`
- `project/tokens/token-list.png`: second shot of the list; an e-mail
- `project/tokens/events.png`: 2019 UI with e-mails; replaced by `tokens-events.png`
- `project/tokens/access-tokens.png`: 2019 UI with an e-mail; replaced by `tokens-new.png`
- `project/tokens/access-token-detail.png`, `access-token-detail-3.png`, `component-limited.png`: forms and a detail page the text describes; e-mails
- `project/tokens/access-token-detail-2.png`, `refresh-token-done.png`, `token-welcome.png`, `storage-console-login.png`: showed a token string
- `project/tokens/refresh-token.png`: 2020 UI with e-mails and a photo; replaced by `tokens-refresh.png`
- `project/tokens/refresh-token-detail.png`: confirmation dialog; the text names Refresh
- `project/tokens/send-token-button.png`, `send-token.png`: deprecated feature, e-mail; replaced by `tokens-send.png`
- `project/tokens/storage-console.png`: old Storage API Console with e-mails (VERIFY on the page)
- `project/users/users-list-1.png`: 2020 list with names, e-mails and photos; replaced by `users-invite.png`
- `project/users/invite-project-1.png`: invite dialog; the text names e-mail and role; a real e-mail
- `project/users/users-list-2.png`, `users-list-3.png`, `users-list-4.png`: list states the text describes; names and photos (`users-change-role.png` and `users-remove.png` are the new click stills)
- `project/users/invite-project-2.png`, `invite-project-3.png`: invitation e-mails, not UI; names and e-mails
- `project/users/register-2.png`: 2020 activation page with a name and e-mail
- `project/users/invitation-1.png`, `invitation-2.png`, `invitation-3.png`: 2020 home, account invitations and Unauthorized pages; names and photos
- `project/users/login-1.png`: 2020 login page; needs a signed-out browser to reshoot (VERIFY on the page)
- `support/help-support-new-widget.png`: the floating help button is gone; replaced by `support-feedback.png`
- `support/support-error.png`: 2019 error alert with a name and photo; its button label, **Contact Support**, is now in the text (VERIFY on the page)
- `support/users.png`: 2019 users list with names; the text names the octopus badge
- `support/organization-allow-auto-join-on.png`: duplicate of `organization-4.png`; names
- `support/access-request-mail.png`: an e-mail, not UI; a name and e-mail
- `support/approve-user-list.png`: 2019 list with names; no pending request to reshoot (VERIFY on the page)
- `support/approve-user-list-2.png`: result state; names
- `telemetry/telemetry-menu.png`: menu header with a name and e-mail; replaced by `telemetry-user-menu.png`

Removed on 2026-12-15 (PR #1315 review), with their byte-identical copies under
`src/content/docs/management/`. No page, `_data/`, `vercel.json` or plan here referenced them, yet
`public/` served them to anyone with the URL.

- `organization/new-project.png`: old New Project dialog; unreferenced
- `project/settings.png`: old Project settings page with a user menu open, a name, e-mail and photo; unreferenced
- `support/auto-join-change.png`: old organization page with names and e-mails; unreferenced
- `support/organization-allow-auto-join-off.png`: old organization settings with a name; unreferenced
- `telemetry/telemetry-dashboards/`: 15 figures no page shows: `ac-info-button.png`,
  `ac-org-usage-config-health.png`, `ac-org-usage-consumption.png`, `ac-org-usage-contract.png`,
  `ac-org-usage-kpis.png`, `ac-org-usage-projects1.png`, `ac-org-usage-projects2.png`,
  `ac-project-health-components.png`, `ac-project-overview-ppu.png`, `ac-project-overview-top10.png`,
  `ac-project-users-activities.png`, `ac-project-users-overview.png`, `activity-centre-kbc.png`,
  `ou-project1.png`, `ou-project2.png`. Unreferenced; `ac-project-users-activities.png` showed
  e-mails and `activity-centre-kbc.png` a user menu with a name and e-mail, the others internal
  project and configuration names.

Kept, besides the ringed stills in the table above: the 21 telemetry dashboard figures the
telemetry dashboards page shows, in `public/management/telemetry/telemetry-dashboards/` (no Keboola
chrome, e-mails and token names pixelated); the hierarchy diagram
`organization/organizations-maintainers.png`; `global-search/global-search-matched-column.png` and
`global-search/global-search-regex.png`; and `notifications/flow-notifications.png` and
`notifications/webhook-notification.png`.
