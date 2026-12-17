# Transformations screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot in `public/transformations/`: a blue
ring on the control the step tells the reader to click, on the whole screen at 760 px. When the
Transformations UI changes, re-render from the plan instead of reshooting by hand. If a step fails, the
control it names has moved or been renamed: check the page text too.

All plans but one run in project 264, development branch 434234. `code-patterns-predefined-pattern`
opens the production branch read-only (the create dialog, closed with Escape), because the select it
rings does not show in a development branch. Two plans open
configurations created there for these shots, empty and never run:

- `keboola.r-transformation-v2` / `01m8q6p7q9ym9z8v9kwacrmdmg` ("docs-shot r")
- `keboola.snowflake-transformation` / `01m8q6p9mezjze5ys26y9c4stp` ("docs-shot snowflake mapping", created for the
  data types still; the final plan uses an existing transformation's Edit Input dialog instead)

| Plan | Output | Page |
|---|---|---|
| `snowflake-add-table-input.json` | `public/transformations/snowflake-plain/add-table-input.png` | `transformations/snowflake-plain/index.md`, Example, "Create an input mapping" |
| `python-add-table-input.json` | `public/transformations/python-plain/add-table-input.png` | `transformations/python-plain/index.md`, Local Development, "Create an input mapping" |
| `python-backend-size.json` | `public/transformations/python-plain/backend-size-small.png` | `transformations/python-plain/index.md`, Dynamic Backends |
| `python-packages.json` | `public/transformations/python-plain/packages-field.png` | `transformations/python-plain/index.md`, Packages |
| `input-data-types.json` | `public/transformations/mappings/data-types-field.png` | `transformations/mappings/input.md`, Data types (opens Edit Input, then Escape; nothing saved) |
| `r-backend-version.json` | `public/transformations/r-plain/backend-version.png` | `transformations/r-plain/index.md`, Environment, switching the R version |
| `r-new-file-input.json` | `public/transformations/r-plain/new-file-input.png` | `transformations/r-plain/binary.md`, Step 3, file input mapping by tag |
| `dbt-cloud-create-configuration.json` | `public/transformations/dbt/cloud/dbt-cloud-create-configuration.png` | `transformations/dbt/cloud/cloud.md`, opening the component |
| `code-patterns-create-transformation.json` | `public/transformations/code-patterns/create-transformation.png` | `transformations/code-patterns/index.mdx`, New Transformation with Code Pattern, "click Create Transformation" |
| `code-patterns-predefined-pattern.json` | `public/transformations/code-patterns/predefined-code-pattern.png` | `transformations/code-patterns/index.mdx`, New Transformation with Code Pattern, "select a code pattern" (production branch) |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/transformations/shots/python-packages.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/python-packages
cp /tmp/keboola-clips/python-packages/ring-frames/g009.png public/transformations/python-plain/packages-field.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying.

Privacy: the Transformations list and a component's configuration list show people's names under
**Last Change**. The two plans that frame a list (`code-patterns-create-transformation`,
`dbt-cloud-create-configuration`) type a search that matches nothing, so the list is empty and no name
reaches the frame (a CSS `redact` of the column did not match the table on 2026-11-30). `code-patterns-predefined-pattern` opens
only the create dialog over the list, so it redacts the names instead, with
`span[class~='tw:max-w-44'][class~='tw:truncate']` (matched on 2026-12-09). The masks cover
e-mail addresses and relative times. Read every frame before committing (PRDCT-616).

## Click tasks still without a picture

Project 264 cannot show these screens; each place has a `VERIFY(Nikita)` comment in the page:

- BigQuery Example (no BigQuery backend in 264).
- Snowflake Dynamic Backends: 264's Snowflake side panel has no Backend size.
- Python workspace Load Data / Connect (no Python workspace in 264).
- Oracle Database Credentials (no Oracle transformation in 264).
- dbt transformation: New dbt Transformation dialog (`dbt/index.md`), Load Branches, Edit step, Run debug,
  dbt Project Documentation, Discovery (no dbt transformation type in 264).

## Removed

Every file below was deleted together with its byte-identical twin under `src/content/docs` (verdicts and
reasons from the impact map of 2026-11-30). For a reshoot verdict, the ringed still in the table above
replaces it, or the page has a `VERIFY(Nikita)` comment saying which picture is missing and why. Code in
the removed terminal and editor screenshots (`dbt/cli`), event lines (`mappings/input.md`,
`r-plain/index.md`) and the folder trees (`python-plain`, `r-plain`, `code.png`) are now fenced code
blocks with placeholder values.

- `public/transformations/bigquery/abort.png` (and its twin under `src/content/docs`) from `transformations/bigquery/index.md`: delete; 2024-25 job detail; text quotes the error message; shows internal GCP project/job IDs
- `public/transformations/bigquery/sample-transformation.png` (and its twin under `src/content/docs`) from `transformations/bigquery/index.md`: reshoot; 2024-25, person name in Versions; Example is a click task: ringed still on Add Table Input (blocked: no BigQuery in 264)
- `public/transformations/code-patterns/overview-0-dev-portal.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: delete; Developer Portal filter; say "set the type filter to **Code Pattern**" in text
- `public/transformations/code-patterns/overview-1-intro.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: delete; 2019, avatar; step names the button
- `public/transformations/code-patterns/overview-2-modal.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: delete; 2019 type chooser, avatar; step names the type
- `public/transformations/code-patterns/overview-3-new.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: reshoot; 2019, avatar; the hard part: ring **Use predefined code pattern** in the New Snowflake SQL Transformation form (the control does not show in the development branch); shipped: `code-patterns/create-transformation.png`, Create Transformation ringed, and on 2026-12-09 `code-patterns/predefined-code-pattern.png` from the production branch
- `public/transformations/code-patterns/overview-4-ui.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: delete; 2019, name + avatar, numbered arrows; the six-item list describes it
- `public/transformations/code-patterns/overview-7-mapping.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: delete; 2019, names; example mapping, can be written as text
- `public/transformations/code-patterns/overview-5-parameters.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: delete; generated form; text says it depends on the pattern
- `public/transformations/code-patterns/overview-6-code.png` (and its twin under `src/content/docs`) from `transformations/code-patterns/index.mdx`: delete; generated code, read-only; nothing to click
- `public/transformations/dbt/cli/imgs/2772467715.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `kbc --version` output; local username in prompt
- `public/transformations/dbt/cli/imgs/2770010115.jpg` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `kbc dbt init` output; username in path, token blurred
- `public/transformations/dbt/cli/imgs/2770206732.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `.zshrc` with **unmasked workspace password**, username in path
- `public/transformations/dbt/cli/imgs/2777448699.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; generated sources yml in VS Code
- `public/transformations/dbt/cli/imgs/2769649699.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; profiles.yml
- `public/transformations/dbt/cli/imgs/2770239505.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `dbt debug` output; username in prompt
- `public/transformations/dbt/cli/imgs/2769879073.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; 4-line SQL snippet
- `public/transformations/dbt/cli/imgs/2770042889.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; sources yml (duplicate of 2777448699)
- `public/transformations/dbt/cli/imgs/2769879081.png` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `dbt run` output; username in prompt; Check step already quotes it
- `public/transformations/dbt/cli/imgs/2770010121.jpg` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `kbc dbt generate profile`; username in path
- `public/transformations/dbt/cli/imgs/2770010127.jpg` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `kbc dbt generate sources`; username in path, token blurred
- `public/transformations/dbt/cli/imgs/2770010133.jpg` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `kbc dbt generate env`; username in path
- `public/transformations/dbt/cli/imgs/2770010139.jpg` (and its twin under `src/content/docs`) from `transformations/dbt/cli/cli.mdx`: delete; `kbc remote workspace create`; username in path, password partly blurred
- `public/transformations/dbt/cloud/imgs/2777448719.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: reshoot; 2024-25 Add New Component; shipped as `dbt/cloud/dbt-cloud-create-configuration.png`: the dbt Cloud Job Trigger component with **Create Configuration** ringed
- `public/transformations/dbt/cloud/imgs/2776563988.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; trigger config form; text names Account ID, Job ID, API key; add Wait for result, Max wait time
- `public/transformations/dbt/cloud/imgs/2776269020.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; column header row; list the columns in text
- `public/transformations/dbt/cloud/imgs/2776564000.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; column header row; same
- `public/transformations/dbt/cloud/imgs/2777710848.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; job Mapping dialog; text says tables are in Storage and the job
- `public/transformations/dbt/cloud/imgs/2777448746.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; 2024-25 Storage Files button; link Storage Files
- `public/transformations/dbt/cloud/imgs/2776269036.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; Files search; text gives the tag query
- `public/transformations/dbt/cloud/imgs/2777448752.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; API config, token masked; text says enter the token and pick a template
- `public/transformations/dbt/cloud/imgs/2777710857.png` (and its twin under `src/content/docs`) from `transformations/dbt/cloud/cloud.md`: delete; job Mapping dialog
- `public/transformations/dbt/imgs/table-keboola.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: delete; decorative logo in a table header
- `public/transformations/dbt/imgs/table-remote.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: delete; decorative third-party logos
- `public/transformations/dbt/imgs/table-dbt.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: delete; decorative logo
- `public/transformations/dbt/imgs/table-dbt-transformation.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: reshoot; 2023-24 New dbt Transformation dialog; one ringed still for "create a dbt transformation" (blocked: dbt not offered in 264)
- `public/transformations/dbt/imgs/table-dbt-transformation-remote.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: delete; same dialog with Warehouse open; text says select your DWH type
- `public/transformations/dbt/imgs/table-dbt-components.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: delete; 2023-24 Add New Component; dbt Cloud page gets the ringed still
- `public/transformations/dbt/imgs/table-dbt-components-trigger.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: delete; component tile; text names it
- `public/transformations/dbt/imgs/table-dbt-components-cloud-api-ex.png` (and its twin under `src/content/docs`) from `transformations/dbt/index.md`: delete; component tile; text names it
- `public/transformations/dbt/transformation/imgs/dbt-transformation-overview.webp` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; 2024-25 top nav, person name in Versions; the section stills below replace it
- `public/transformations/dbt/transformation/imgs/dbt-transformation-db-connection.webp` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; **private key in frame**, real host; text says fields vary by backend
- `public/transformations/dbt/transformation/imgs/2776563898.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: reshoot; crop, no ring, a person's GitHub handle in URL; ring Load/Reload branches (blocked)
- `public/transformations/dbt/transformation/imgs/2776563904.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; same task, branch list open, GitHub handle
- `public/transformations/dbt/transformation/imgs/2740748169.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: reshoot; crop, no ring; ring Edit step (pencil) on a step row (blocked)
- `public/transformations/dbt/transformation/imgs/dbt-transformation-step-edit.webp` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; dialog shows the command already in the text
- `public/transformations/dbt/transformation/imgs/2740735193.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; Freshness form; name Warn After / Error After in text
- `public/transformations/dbt/transformation/imgs/2776563928.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; standard output mapping dialog; link output mapping options
- `public/transformations/dbt/transformation/imgs/dbt-transformation-run.webp` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: reshoot; 2024-25 sidebar crop; ring Run debug in place (blocked)
- `public/transformations/dbt/transformation/imgs/2776563946.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; debug log; transcribe (masked)
- `public/transformations/dbt/transformation/imgs/2776269049.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; dbt docs popup: **e-mail**, person names, avatar, other project's URL
- `public/transformations/dbt/transformation/imgs/2776563952.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; job log; text lists what the job stores
- `public/transformations/dbt/transformation/imgs/2776563958.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; 2024 Jobs page, person name + avatar; links to Jobs docs
- `public/transformations/dbt/transformation/imgs/2776563964.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; Last Use with a person's name; nothing to click
- `public/transformations/dbt/transformation/imgs/2777448784.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: reshoot; 2024 top nav, avatar; ring the Discovery tab (blocked)
- `public/transformations/dbt/transformation/imgs/2740663016.png` (and its twin under `src/content/docs`) from `transformations/dbt/transformation/transformation.md`: delete; one step row; write `dbt run -t myprofile` as code
- `public/transformations/mappings.png` (and its twin under `src/content/docs`) from `transformations/index.md`: delete; 2019 UI, name + photo avatar; the schema SVG above and the Mapping text say it
- `public/transformations/code.png` (and its twin under `src/content/docs`) from `transformations/index.md`: replace; 2019 UI, names in Versions; shows execution order with drawn arrows: shipped as a fenced text tree of blocks and codes in `transformations/index.md`
- `public/transformations/autocompletion.png` (and its twin under `src/content/docs`) from `transformations/index.md`: delete; 2019 editor modal; text names the shortcut and what gets suggested; no click task
- `public/transformations/mappings/mappings.png` (and its twin under `src/content/docs`) from `transformations/mappings/index.md`: delete; 2019 UI, name + avatar; explanation page, the source-destination SVG carries the idea
- `public/transformations/mappings/table-input-mapping.png` (and its twin under `src/content/docs`) from `transformations/mappings/input.md`: delete; 2019 dialog, avatar + name behind; the Options list names every field
- `public/transformations/mappings/data-types.png` (and its twin under `src/content/docs`) from `transformations/mappings/input.md`: reshoot; 2019 dialog, avatar; shipped as `mappings/data-types-field.png`: today's input mapping dialog with the **Data types** select ringed
- `public/transformations/mappings/table-copy.png` (and its twin under `src/content/docs`) from `transformations/mappings/input.md`: delete; three event lines from 2020; transcribe the messages into a code block
- `public/transformations/mappings/table-clone.png` (and its twin under `src/content/docs`) from `transformations/mappings/input.md`: delete; same, for clone
- `public/transformations/mappings/storage.png` (and its twin under `src/content/docs`) from `transformations/mappings/input.md`: delete; 2024-25 top nav; the sentence already gives the ID form (`in.c-main`)
- `public/transformations/mappings/read-only-transformation.png` (and its twin under `src/content/docs`) from `transformations/mappings/input.md`: delete; 2024-25; the SQL it shows is already in the text
- `public/transformations/mappings/read-only-trasnformation-storage.png` (and its twin under `src/content/docs`) from `transformations/mappings/input.md`: delete; 2024-25 Storage list; the text says the table appears
- `public/transformations/mappings/table-output-mapping.png` (and its twin under `src/content/docs`) from `transformations/mappings/output.md`: delete; 2019 dialog, name + avatar; Options list names the fields
- `public/transformations/mappings/file-output-mapping.png` (and its twin under `src/content/docs`) from `transformations/mappings/output.md`: delete; 2019 dialog, avatar; Options list names the fields
- `public/transformations/oracle/navigate-to-credentials.png` (and its twin under `src/content/docs`) from `transformations/oracle/index.md`: reshoot; 2019, name + avatar; ring Database Credentials (blocked: no Oracle in 264)
- `public/transformations/oracle/credentials.png` (and its twin under `src/content/docs`) from `transformations/oracle/index.md`: delete; 2019 form, avatar; list the fields (Hostname, Port, Username, Password, Database, Schema) in text
- `public/transformations/oracle/sample-transformation.png` (and its twin under `src/content/docs`) from `transformations/oracle/index.md`: delete; 2019, names; same example as the other backends
- `public/transformations/python-plain/packages.png` (and its twin under `src/content/docs`) from `transformations/python-plain/index.md`: reshoot; 2019, name + avatar; ringed still on the Packages field of today's Python transformation
- `public/transformations/python-plain/backend-size.png` (and its twin under `src/content/docs`) from `transformations/python-plain/index.md`: reshoot; 2024-25 crop with menu open, not in place, no ring; ring Backend size: Small in the sidebar
- `public/transformations/python-plain/tree.png` (and its twin under `src/content/docs`) from `transformations/python-plain/index.md`: replace; Windows Explorer folder icons, not Keboola UI: a text tree in a code block
- `public/transformations/python-plain/input-output.png` (and its twin under `src/content/docs`) from `transformations/python-plain/index.md`: reshoot; 2019 workspace (under Transformations), names + avatar; ring Load Data on today's Python workspace (blocked)
- `public/transformations/python-plain/workspace.png` (and its twin under `src/content/docs`) from `transformations/python-plain/index.md`: delete; JupyterLab; the code it shows is already above it in the text
- `public/transformations/python-plain/create-transformation.png` (and its twin under `src/content/docs`) from `transformations/python-plain/index.md`: delete; 2019, names; same screen as input-output, text names Create Transformation
- `public/transformations/python-plain/sample-io.png` (and its twin under `src/content/docs`) from `transformations/python-plain/index.md`: reshoot; 2019, names; Example is a click task: ring Add Table Input on Python transformation `uppercase`
- `public/transformations/r-plain/array-split-io.png` (and its twin under `src/content/docs`) from `transformations/r-plain/array-splitter.md`: delete; 2019 (Sandbox BETA, Enabled switch), name + avatar; put the mapping names (`in/tables/array-source.csv`, `out/tables/split-values.csv`) in text
- `public/transformations/r-plain/file-import.png` (and its twin under `src/content/docs`) from `transformations/r-plain/binary.md`: delete; 2019 upload dialog, Creator name + avatar; link Storage Files "Upload a file", which has a ringed still (storage pilot)
- `public/transformations/r-plain/binary-transformation.png` (and its twin under `src/content/docs`) from `transformations/r-plain/binary.md`: reshoot; 2019 (Stored Files section), name + avatar; shipped as `r-plain/new-file-input.png`: an R transformation with **New File Input** ringed
- `public/transformations/r-plain/change-backend.png` (and its twin under `src/content/docs`) from `transformations/r-plain/index.md`: reshoot; 2019, name + avatar; shipped as `r-plain/backend-version.png`: an R transformation with **Backend version** ringed in the side panel
- `public/transformations/r-plain/version-list.png` (and its twin under `src/content/docs`) from `transformations/r-plain/index.md`: delete; 2019 dialog, avatar; name the options in text
- `public/transformations/r-plain/tree.png` (and its twin under `src/content/docs`) from `transformations/r-plain/index.md`: replace; Windows Explorer icons: text tree in a code block (same as Python)
- `public/transformations/r-plain/events.png` (and its twin under `src/content/docs`) from `transformations/r-plain/index.md`: delete; 2021 event log; transcribe the event lines into a code block
- `public/transformations/r-plain/graph-source.png` (and its twin under `src/content/docs`) from `transformations/r-plain/plots.md`: delete; 2019 data sample, avatar; the CSV link gives the data
- `public/transformations/r-plain/graph-source-2.png` (and its twin under `src/content/docs`) from `transformations/r-plain/plots.md`: delete; 2019, names; text says add graph-source as input, no output
- `public/transformations/r-plain/plot-file-uploads.png` (and its twin under `src/content/docs`) from `transformations/r-plain/plots.md`: delete; 2019 Files list, Creator names; link Storage Files (ringed download still exists)
- `public/transformations/snowflake-plain/abort.png` (and its twin under `src/content/docs`) from `transformations/snowflake-plain/index.md`: delete; 2019 job detail, person name + avatar; text quotes the message
- `public/transformations/snowflake-plain/backend-size.png` (and its twin under `src/content/docs`) from `transformations/snowflake-plain/index.md`: reshoot; ~2020 sidebar crop, no ring; ring Backend size in place (blocked: 264's Snowflake sidebar has no Backend size)
- `public/transformations/snowflake-plain/sample-transformation.png` (and its twin under `src/content/docs`) from `transformations/snowflake-plain/index.md`: reshoot; 2019, names + avatar, red arrows; ringed still on Add Table Input in a 264 Snowflake transformation
- `public/transformations/dbt/cli/imgs/2771025925.png`, `public/transformations/dbt/cli/imgs/2772041733.png` and their twins: unreferenced byte-identical copies of `2772467715.png` (local username in the prompt).
- `public/transformations/dbt/cloud/imgs/2777448728.png` and its twin: unreferenced byte-identical copy of `2777448719.png`.
