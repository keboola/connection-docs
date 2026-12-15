# Components screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot under `public/components/`: a
blue ring on the control the step tells the reader to click, on the whole screen at 760 px. When the
UI changes, re-render from the plan instead of reshooting by hand. If a step fails, the control it
names has moved or been renamed: check the page text too.

The plans run in the docs-screenshots development branch of project 264 (branch 434234), never in
production. Some plans open configurations created there for these shots (named `docs-shot <component>`,
empty, never run or authorized); see "Configurations the plans need" below.

| Plan | Output | Page |
|---|---|---|
| `configurations-components.json` | `public/components/configurations-components.png` | `components/configurations/index.md`, Create a configuration, step 1 |
| `configurations-add-component.json` | `public/components/configurations-add-component.png` | `components/configurations/index.md`, Create a configuration, step 2 |
| `configurations-create-configuration.json` | `public/components/configurations-create-configuration.png` | `components/configurations/index.md`, Create a configuration, step 3 |
| `configurations-run.json` | `public/components/configurations-run.png` | `components/configurations/index.md`, Run a configuration, step 1 |
| `configurations-description.json` | `public/components/configurations-description.png` | `components/configurations/index.md`, Describe a configuration, step 2 |
| `configurations-versions-tab.json` | `public/components/configurations-versions-tab.png` | `components/configurations/index.md`, See the version history, step 2 |
| `configurations-compare.json` | `public/components/configurations-compare.png` | `components/configurations/index.md`, Compare two versions, step 1 |
| `configurations-restore-version.json` | `public/components/configurations-restore-version.png` | `components/configurations/index.md`, Roll back to an earlier version, step 1 |
| `configurations-copy-version.json` | `public/components/configurations-copy-version.png` | `components/configurations/index.md`, Copy a configuration, step 1 |
| `configurations-delete.json` | `public/components/configurations-delete.png` | `components/configurations/index.md`, Delete and restore a configuration, step 1 |
| `configurations-trash.json` | `public/components/configurations-trash.png` | `components/configurations/index.md`, Delete and restore a configuration, step 2 |
| `configuration-rows.json` | `public/components/configuration-rows.png` | `components/index.md`, Configuration rows (explanation; rings **New Sheet**) |
| `authorization-authorize-account.json` | `public/components/authorization-authorize-account.png` | `components/authorization/index.md`, Authorize with your own account, step 1 |
| `authorization-generate-link.json` | `public/components/authorization-generate-link.png` | `components/authorization/index.md`, Ask the account owner to authorize, step 2 |
| `authorization-reset.json` | `public/components/authorization-reset.png` | `components/authorization/index.md`, Reset an authorization, step 1 (rings **Reset**; never click it) |
| `debug-mode-open.json` | `public/components/debug-mode-open.png` | `components/debug-mode/index.md`, Edit the JSON configuration, step 1 |
| `debug-mode-run-custom-tag.json` | `public/components/debug-mode-run-custom-tag.png` | `components/debug-mode/index.md`, Run a custom tag, step 1 |
| `branches-switch.json` | `public/components/branches/branches-switch.png` | `components/branches/manage/index.md`, Switch between a branch and production, step 2 (top bar names redacted) |
| `branches-delete.json` | `public/components/branches/branches-delete.png` | `components/branches/manage/index.md`, Close a branch, step 3 (hover only; never click Delete branch) |
| `branched-storage-feature.json` | `public/components/branches/branched-storage-feature.png` | `components/branches/manage/index.md`, Enable branched storage, step 2 (never toggle) |
| `custom-python-git.json` | `public/components/applications/custom-python/custom-python-git.png` | `components/applications/custom-python/index.md`, Git Configuration |
| `dbt-trigger-config.json` | `public/components/applications/triggers/dbt-cloud-job-trigger/dbt-trigger-config.png` | `components/applications/triggers/dbt-cloud-job-trigger/index.md`, Create New Configuration |
| `deepnote-config.json` | `public/components/applications/triggers/deepnote-notebook-execution-trigger/deepnote-config.png` | `components/applications/triggers/deepnote-notebook-execution-trigger/index.md`, Create New Configuration |
| `exasol-config.json` | `public/components/applications/triggers/exasol-cluster-starter/exasol-config.png` | `components/applications/triggers/exasol-cluster-starter/index.md`, Create New Configuration |
| `powerbi-authorize.json` | `public/components/applications/triggers/powerbi-refresh/powerbi-authorize.png` | `components/applications/triggers/powerbi-refresh/index.md`, Authorization |
| `tableau-pat-token.json` | `public/components/applications/triggers/tableau-extract-refresh/tableau-pat-token.png` | `components/applications/triggers/tableau-extract-refresh/index.md`, Create New Configuration |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/components/shots/configurations-run.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/configurations-run
cp /tmp/keboola-clips/configurations-run/ring-frames/g009.png public/components/configurations-run.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying.

## Privacy

- The masks cover e-mail addresses and relative times. Names are hidden by CSS, never by a mask:
  `td:nth-child(2)` empties the **Created** column of the Versions tab, and `{ "text": "ago by" }`
  empties the "N hours ago by <name>" lines of the Versions box in a configuration's right panel.
- The two Components-list plans collapse the first eight component groups (**Collapse
  configurations**, eight clicks), because the **Last Change** column shows the name of whoever
  changed a configuration and no CSS target for it was found. Collapsing is view state only.
- `debug-mode-run-custom-tag.json` uses `"top": 0`: the debug editor covers the whole window, so
  no organization or project name is in frame. Every other plan crops the top bar (`"top": 52`).

## Configurations the plans need

Created on 2026-11-30 with `kbagent config new … --branch 434234` in project 264 (empty, no
credentials, no OAuth, never run). The dbt one got two description edits so that its Versions tab
has a non-active row (**Restore this version** shows only there).

| Component | Configuration ID | Used by |
|---|---|---|
| `kds-team.app-custom-python` | `01m8q6gbw259brp8m46sg22gf1` | `custom-python-git.json` |
| `keboola.ex-gcalendar` | `01m8q6gdj2nf5a8mwb2771t8kn` | `authorization-authorize-account.json`, `authorization-generate-link.json` |
| `kds-team.app-dbt-cloud-job-trigger` | `01m8q6gf5hzv1aw7yvsa8jh1jy` | `dbt-trigger-config.json`, the three version plans, `configurations-delete.json`, both debug plans |
| `kds-team.app-deepnote-notebook-trigger` | `01m8q6ggvbany1h2mxk2p2pfqv` | `deepnote-config.json` |
| `kds-team.app-exasol-cluster-starter` | `01m8q6gjqyew47v3kn8hpq0faj` | `exasol-config.json` |
| `kds-team.app-powerbi-refresh` | `01m8q6gmdzj59nb6vcjyq08t1z` | `powerbi-authorize.json` |
| `kds-team.app-tableau-extract-refresh-trigger` | `01m8q6gp4t04bw6xw0vr5hew0c` | `tableau-pat-token.json` |

The other plans use configurations the branch copied from production (Google Sheets data source
`01kxn095j07rwn4avzawxwmce3`).

The two branch-switcher plans (`branches-switch.json`, `branches-delete.json`) keep the top bar
(`top` 0), because the switcher opens from it. They `redact` the organization and project names in
the top bar breadcrumbs by CSS (to My Organization and My Project) and open the Jobs page, not the
dashboard, whose greeting names the signed-in user. They only open the switcher and hover its
Current row; they never click Delete branch.

## Tasks still without a picture

- Data Gateway (`components/applications/data-gateway/index.md`): every task. Data Gateway
  configurations do not open in the docs-screenshots branch (the page redirects to the dashboard;
  the Developer Portal lists the feature `dev-branch-configuration-unsafe` for
  `keboola.app-data-gateway`), and **Add Table**, **Clean up workspace** and an enabled **Run Component** appear only after
  **Set Up Credentials**, which creates a Snowflake reader account.

Each has a `VERIFY(Nikita)` comment on its page.

## Removed

Removed on 2026-11-30, each with its byte-identical copy under `src/content/docs/components/`.

| File (under `public/components/`) | Reason |
|---|---|
| `applications/custom-python/custom-python-0.png` | decorative overview; a colleague's name in Last Use and Versions |
| `applications/custom-python/custom-python-1.png` | the page lists the versions; its labels were older than the UI |
| `applications/custom-python/custom-python-3-code.png` | code in a screenshot; the page names **Python Packages** |
| `applications/custom-python/custom-python-2.png` | JSON in a screenshot (with an encrypted value); now a fenced example with placeholders |
| `applications/custom-python/custom-python-3-git.png` | old labels; replaced by `custom-python-git.png` |
| `applications/data-gateway/data-gateway-1.png` | 2025 top-navigation UI, photo avatar, internal project; no replacement possible (VERIFY on the page) |
| `applications/data-gateway/data-gateway-2.png` | a private key in frame; the text names both buttons |
| `applications/data-gateway/data-gateway-3.png` | credentials dialog with hosts and user names; the text names the menu item |
| `applications/data-gateway/data-gateway-4.png` | 2025 UI, photo avatar, label Add Row; no replacement possible (VERIFY) |
| `applications/data-gateway/data-gateway-5.png` | dialog; the text names Create |
| `applications/data-gateway/data-gateway-6.png` | a colleague's e-mail in Versions; the text names Save |
| `applications/data-gateway/data-gateway-7.png` | duplicate of data-gateway-4 |
| `applications/data-gateway/data-gateway-8.png` | another project's configuration name; the text names the tab and Create |
| `applications/data-gateway/data-gateway-9.png` | 2025 UI, photo avatar; no replacement possible (VERIFY) |
| `applications/data-gateway/data-gateway-10.png` | 2025 UI, photo avatar; no replacement possible (VERIFY) |
| `applications/applications.png` | decorative crop of old component cards; no task |
| `applications/triggers/dbt-cloud-job-trigger/dbt_trigger_config.png` | form crop with arrows and missing fields; replaced by `dbt-trigger-config.png` |
| `applications/triggers/deepnote-notebook-execution-trigger/deepnote_config.png` | 2022 UI, a colleague's name, internal project; replaced by `deepnote-config.png` |
| `applications/triggers/exasol-cluster-starter/token_generated.png` | token names with a person's first name; nothing to click |
| `applications/triggers/exasol-cluster-starter/exas_config.png` | 2022 UI, a colleague's name; replaced by `exasol-config.png` |
| `applications/triggers/powerbi-refresh/powerbi-refresh-config.png` | a colleague's name six times; the text lists every field; `powerbi-authorize.png` added at Authorization |
| `applications/triggers/tableau-extract-refresh/tableau-config.png` | a colleague's name; replaced by `tableau-pat-token.png` |
| `authorization-1.png` | 2019 UI, photo avatar; replaced by `authorization-authorize-account.png` |
| `authorization-2.png` | dialog; the text names the field |
| `authorization-3.png` | Google consent screen with a colleague's e-mail; the text says it varies by service |
| `authorization-4.png` | 2019 UI; replaced by `authorization-generate-link.png` |
| `authorization-5.png` | an external authorization link with its token in frame |
| `authorization-6.png` | external page with a colleague's e-mail; the text describes it |
| `authorization-7.png` | dialog; the text names the field |
| `authorization-8.png` | e-mail and avatar; replaced by `authorization-reset.png` |
| `branches/branched_storage.png` | a mechanism shown as an old Storage screen with another project's name; a diagram is still to draw (VERIFY on `components/branches/index.md`) |
| `branches/feature-branched-storage.png` | a lone row crop; replaced by `branches/branched-storage-feature.png` |
| `configuration-1.png` | 2019 UI, photo and name; replaced by `configurations-components.png` |
| `configuration-2.png` | 2019 UI; replaced by `configurations-add-component.png` |
| `configuration-3.png` | 2019 UI; the search step is merged into the card step |
| `configuration-4.png` | 2019 UI; replaced by `configurations-create-configuration.png` |
| `configuration-5.png` | dialog; the text names Name and Create Configuration |
| `configuration-6.png` | the form varies per component, as the text says |
| `configuration-7.png` | 2019 UI, e-mails; replaced by `configurations-run.png` |
| `description-button.png` | photo avatar, internal project; replaced by `configurations-description.png` |
| `description-generated.png` | an AI output example; the text describes it |
| `configuration-13.png` | 2019 UI, e-mails; the text names the inline field |
| `configuration-8.png` | 2019 UI, names; replaced by `configurations-compare.png` |
| `configuration-9.png` | diff dialog with e-mails; the text says what it shows |
| `configuration-18.png` | 2019 UI; replaced by `configurations-restore-version.png` |
| `configuration-10.png` | a result list; the text says a new version is created |
| `configuration-11.png` | 2019 UI; replaced by `configurations-copy-version.png` |
| `configuration-12.png` | dialog with an e-mail; the text names its fields |
| `configuration-19.png` | 2019 UI; replaced by `configurations-delete.png` |
| `configuration-20.png` | 2019 UI; replaced by `configurations-trash.png` |
| `configuration-21.png` | an e-mail; the text names Restore Configuration and Delete Forever |
| `configuration-22.png` | names; a result only |
| `configuration-23.png` | the 2019 legacy orchestrator Trash with an e-mail |
| `configuration-24.png` | a colleague's name, internal project; replaced by `debug-mode-open.png` |
| `components_job_parameters.png` | another project's job; the text names Parameters & Results |
| `configuration-25.png` | menu crop with numbered callouts; replaced by `debug-mode-run-custom-tag.png` |
| `configuration-26.png` | dialog; the text names Set Tag and Run With Tag |
| `configuration-14.png` | 2019 UI, names; replaced by `configuration-rows.png` |
| `configuration-15.png` | a version list with names; the text explains it |
| `configuration-16.png` | row versions with names; the text explains it |
