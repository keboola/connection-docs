# Workspace screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot in `public/workspace/`: a blue
ring on the control the step tells the reader to click, on the whole screen at 760 px. When the
Workspaces or SQL Editor UI changes, re-render from the plan instead of reshooting by hand. If a step
fails, the control it names has moved or been renamed: check the page text too.

All plans run in the `docs-screenshots` development branch (434234) of project 264, on its Snowflake
SQL workspace `[TUTORIAL] Development workspace`. The plans only open pages, menus and dialogs, and
close them with Escape. Nothing is saved or run. The SQL Editor plans use `"top": 0`, because the
editor opens full screen and its own header (Run, Save Queries) would be cropped by `"top": 52`; at
760 px that header is cut off after **Save Queries**.

| Plan | Output | Page |
|---|---|---|
| `workspace-create.json` | `public/workspace/create-workspace.png` | `workspace/create.mdx`, Create a workspace, step 1; `workspace/sql-editor/use.mdx`, Create an SQL workspace, step 2 |
| `workspace-load-data.json` | `public/workspace/workspace-load-data.png` | `workspace/create.mdx`, Load data into a workspace, step 2 |
| `workspace-unload-data.json` | `public/workspace/workspace-unload-data.png` | `workspace/create.mdx`, Unload data from a workspace, step 2 |
| `workspace-create-transformation.json` | `public/workspace/workspace-create-transformation.png` | `workspace/create.mdx`, Create a transformation from a workspace, step 2 |
| `workspace-connect-dialog.json` | `public/workspace/workspace-connect-dialog.png` | `workspace/connect.mdx`, Connect to a workspace, Snowflake tab (Key Pair) |
| `workspace-id.json` | `public/workspace/workspace-id.png` | `workspace/connect.mdx`, Use a Snowflake key pair with your own tools, step 1 |
| `workspace-open-sql-editor.json` | `public/workspace/sql-editor/open-sql-editor.png` | `workspace/sql-editor/use.mdx`, Create an SQL workspace and open the editor, step 7 |
| `sql-editor-overview.json` | `public/workspace/sql-editor/editor-overview.png` (no ring) | `workspace/sql-editor/index.md`, The interface |
| `sql-editor-data-preview.json` | `public/workspace/sql-editor/data-preview.png` | `workspace/sql-editor/use.mdx`, Preview a table, step 2 |
| `sql-editor-run.json` | `public/workspace/sql-editor/run.png` | `workspace/sql-editor/use.mdx`, Run a query, step 2 |
| `sql-editor-select-shared-code.json` | `public/workspace/sql-editor/select-shared-code.png` | `workspace/sql-editor/use.mdx`, Reuse shared code, step 1 (greyed out: 264 has no shared code) |
| `sql-editor-export-results.json` | `public/workspace/sql-editor/export-results.png` | `workspace/sql-editor/use.mdx`, Export a query result, step 2 (disabled before a Run) |
| `sql-editor-input-mapping.json` | `public/workspace/sql-editor/input-mapping.png` | `workspace/sql-editor/use.mdx`, Load filtered tables with input mapping, step 3 |
| `sql-editor-save-queries.json` | `public/workspace/sql-editor/save-queries.png` | `workspace/sql-editor/use.mdx`, Save queries as a transformation, step 1 |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222, project 264), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/workspace/shots/workspace-load-data.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/workspace-load-data
cp /tmp/keboola-clips/workspace-load-data/ring-frames/g009.png public/workspace/workspace-load-data.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying.

Privacy: the Workspaces list shows a person's name under **Last Change**, and the workspace detail
shows one in **Versions** ("… ago by …"). The plans `redact` both by CSS (`tbody
span[class~='tw:max-w-44']` and the Versions line), never by name. The credentials plan masks the
Snowflake host and the workspace schema by pattern. Read every frame before committing.

The table menu in the Storage Explorer only appears while the pointer is on the table row; the two
menu plans hover `[data-testid=sql-editor-table-item]` first, then click the button inside it.
`workspace-id.json` and `workspace-connect-dialog.json` click the Workspace ID value by its text
(`10152077`): if the workspace is recreated, put the new ID in both plans.

## Not pictured yet

These click tasks still have no ringed still; each page has a `VERIFY(Nikita)` comment at the step.

- `workspace/connect.mdx`, Python/R tab: project 264 has no Python or R workspace (creating one starts a job).
- `workspace/connect.mdx`, BigQuery tab: project 264 runs on Snowflake.
- `workspace/sql-editor/use.mdx`, Save results with output mapping, step 4 (**Add table to Output Mapping**) and
  Direct Mode, step 1 (**Create writable table**): both need a working table, which needs a query run.

Third-party screenshots in `workspace/jdbc-driver/` (DataGrip, DBeaver, Tableau) have no plans: they need the
app with the Keboola JDBC driver installed. `DataGrip_driver_1.png` and `DBeaver_driver_2.png` were kept, with
the local jar path (it held a home-folder user name) painted over in the list background colour (2026-11-30).

## Removed (2026-11-30)

Each file was removed from `public/workspace/` together with its byte-identical copy under
`src/content/docs/workspace/`.

- `workspace-connect-pythonr.png` → old credentials dialog (CONNECT button) with a real host ID; no Python/R workspace in 264 to reshoot; VERIFY left.
- `workspace-connect-snowflake-person.png` → old dialog (CONNECT button, no Use Own Key); replaced by `workspace-connect-dialogs.png`.
- `workspace-connect-snowflake-legacy.png` → Legacy Service (password) workspaces are being deprecated; none in 264; the text names the fields.
- `workspace-connect-bigquery.png` → showed a real service-account e-mail and project ID; 264 is Snowflake.
- `workspace-intro.png` → 2024 to 2025 top navigation with an organization name; replaced by `create-workspace.png`.
- `workspace-create-1.png` → type picker; step 2 names the choice.
- `workspace-create-2.png` → form whose fields step 3 lists.
- `workspace-create-3.png` → transient Creating state; showed a person's name.
- `workspace-create-4.png` → 2020 UI with a photo avatar; the Check tab names the status (Active, seen 2026-11-30).
- `workspace-detail-1.png` → overview of the detail; the bullet list says it; showed a person's name.
- `load-data.png` → showed a person's name; replaced by `workspace-load-data.png`.
- `unload-data.png` → showed a person's name; replaced by `workspace-unload-data.png`.
- `create-transformation-1.png` → showed a person's name; replaced by `workspace-create-transformation.png`.
- `create-transformation-2.png` → dialog whose fields step 3 lists.
- `create-new-ws-with-ro.png` (`workspace/index.md`) → the option differs by project and the text names it; red box, not a ring.
- `example-of-empty-im.png` (`workspace/index.md`) → showed a person's name and old labels; the text explains the empty input mapping.
- `sql-editor/02-create-workspace-action.jpg` → create form (fields listed in step 4); Edge frame with a profile photo, project 10495.
- `sql-editor/03-workspace-details-open-editor.jpg` → old editor header; replaced by `sql-editor/open-sql-editor.png`.
- `sql-editor/04-editor-storage-explorer.jpg` → Edge frame with a profile photo, project 10495; replaced by `sql-editor/editor-overview.png`.
- `sql-editor/05-data-preview-menu.jpg` → replaced by `sql-editor/data-preview.png`.
- `sql-editor/06-query-result-preview.jpg` → result; the Check sentence says it.
- `sql-editor/07-place-name-in-editor-menu.jpg` → the same menu as Data preview; the item is named in bold.
- `sql-editor/08-run-query-button.jpg` → old RUN ALL header; replaced by `sql-editor/run.png`.
- `sql-editor/09-new-query-block.jpg` → step 3 names the buttons.
- `sql-editor/10-query-details-panel.jpg` → Check-only; a sample row with a person-like name.
- `sql-editor/11-create-table-select.jpg` → the SQL is in fenced blocks.
- `sql-editor/12-working-tables-qr.jpg` → result the step text names.
- `sql-editor/13-add-to-output-mapping-menu.jpg` → Edge frame with a profile photo; no working table in 264 to reshoot; VERIFY left.
- `sql-editor/14-working-tables-om.jpg` → the Check sentence says it.
- `sql-editor/15-save-queries-button.jpg` → replaced by `sql-editor/save-queries.png`.
- `sql-editor/21-input-mapping-context-menu.jpg` → replaced by `sql-editor/input-mapping.png`.
- `sql-editor/22-input-mapping-dialog.jpg` → step 4 lists every field.
- `sql-editor/23-input-mapping-changed-in-last.jpg` → open dropdown of a field the step names.
- `sql-editor/24-load-data-confirmation.jpg` → showed the Load Data link in the Working Tables header, not a confirmation; VERIFY left on the step.
- `sql-editor/25-unloaded-table-tooltip.jpg` → the Check sentence says it.
- `sql-editor/26-select-shared-code.jpg` → replaced by `sql-editor/select-shared-code.png`.
- `sql-editor/27-add-shared-code-dialog.jpg` → steps 2 and 3 name the dropdown and both options.
- `jdbc-driver/Tableau_drivers_folder.png` → macOS Finder in Czech with a home-folder user name; the OS table gives the paths.
- `jdbc-driver/Tableau_connection_form.png` → its URL held `?token`, against the page's own rule (token in Password); step 2 lists every field.
