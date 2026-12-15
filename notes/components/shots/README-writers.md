# Writers screenshots: capture plans

Each `writers-*.json` file here is the capture plan behind one ringed screenshot in
`public/components/writers/`: a blue ring on the control the step tells the reader to click, on the
whole screen, 760 px wide. When the UI changes, re-render from the plan instead of reshooting by hand. If a
step fails, the control it names has moved or been renamed: check the page text too.

The plans run in project 264's development branch `docs-screenshots` (434234), against empty
configurations created there for these shots (below). Nothing in them holds credentials, and none was
switches **Login Type** to `Role` on the form without saving, so that **External Id** shows.
the only place it exists; it clicks New Token to open the form and never Create, and the form shows no names.

| Plan | Output | Page, step |
|---|---|---|
| `writers-gooddata-set-up-project.json` | `public/components/writers/bi-tools/gooddata/gooddata-set-up-project.png` | `components/writers/bi-tools/gooddata/index.mdx`, Configuration, first step |
| `writers-gooddata-new-date-dimension.json` | `public/components/writers/bi-tools/gooddata/gooddata-new-date-dimension.png` | `components/writers/bi-tools/gooddata/index.mdx`, Date Dimension, add a date dimension |
| `writers-gooddata-new-table.json` | `public/components/writers/bi-tools/gooddata/gooddata-new-table.png` | `components/writers/bi-tools/gooddata/index.mdx`, Configure Tables, first step |
| `writers-looker-connect-account.json` | `public/components/writers/bi-tools/looker/looker-connect-account.png` | `components/writers/bi-tools/looker/index.mdx`, Configuration, set up your Looker credentials |
| `writers-tableau-add-table.json` | `public/components/writers/bi-tools/tableau/tableau-add-table.png` | `components/writers/bi-tools/tableau/index.mdx`, Configuration, create a table configuration |
| `writers-tableau-set-up-upload.json` | `public/components/writers/bi-tools/tableau/tableau-set-up-upload.png` | `components/writers/bi-tools/tableau/index.mdx`, Uploading TDE File, first step |
| `writers-thoughtspot-set-up-connection.json` | `public/components/writers/bi-tools/thoughtspot/thoughtspot-set-up-connection.png` | `components/writers/bi-tools/thoughtspot/index.mdx`, Configuration, Set up Credentials |
| `writers-bigquery-set-service-account.json` | `public/components/writers/database/bigquery/bigquery-set-service-account.png` | `components/writers/database/bigquery/index.mdx`, Configuration, Set Service Account Key |
| `writers-bigquery-add-row.json` | `public/components/writers/database/bigquery/bigquery-add-row.png` | `components/writers/database/bigquery/index.mdx`, Add Tables, first step |
| `writers-exasol-set-up-connection.json` | `public/components/writers/database/exasol/exasol-set-up-connection.png` | `components/writers/database/exasol/index.mdx`, Configuration, first step |
| `writers-firebolt-set-up-connection.json` | `public/components/writers/database/firebolt/firebolt-set-up-connection.png` | `components/writers/database/firebolt/index.md`, Configuration, first step |
| `writers-mssql-set-up-connection.json` | `public/components/writers/database/mssql/mssql-set-up-connection.png` | `components/writers/database/mssql/index.mdx`, Configuration, first step |
| `writers-mysql-set-up-connection.json` | `public/components/writers/database/mysql/mysql-set-up-connection.png` | `components/writers/database/mysql/index.mdx`, Configuration, first step |
| `writers-oracle-set-up-connection.json` | `public/components/writers/database/oracle/oracle-set-up-connection.png` | `components/writers/database/oracle/index.mdx`, Configuration, first step |
| `writers-postgresql-set-up-connection.json` | `public/components/writers/database/postgresql/postgresql-set-up-connection.png` | `components/writers/database/postgresql/index.mdx`, Configuration, first step |
| `writers-snowflake-set-up-connection.json` | `public/components/writers/database/snowflake/snowflake-set-up-connection.png` | `components/writers/database/snowflake/index.mdx`, Configuration, first step |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222), from the repo root:

```bash
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/writers-dropbox-add-table-input
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying. The masks cover e-mail
addresses and relative times. The configuration pages show a **Versions** box with the name of whoever
created the configuration; in the 720 px-high frame it stays out of view in every plan here (checked by eye and
OCR on 2026-11-30). If a re-render brings it into view, `redact` that line by CSS: never put the name in
a mask, the repo is public.

## Configurations created for these shots

All in project 264, branch 434234, empty (`{}`), created on 2026-11-30 with
`kbagent config new ... --no-files --branch 434234`:

| Component | Configuration ID | Name |
|---|---|---|
| `keboola.gooddata-writer` | `01m8q69t67m99d3k8prbtkdfdf` | docs-shot gooddata |
| `keboola.wr-looker-v2` | `01m8q69w6denth5trweax6m3m1` | docs-shot looker |
| `tde-exporter` | `01m8q69y73twxdqsjj2fs3hp7p` | docs-shot tableau |
| `keboola.wr-thoughtspot` | `01m8q6a01my8k3wdykxt7spxf8` | docs-shot thoughtspot |
| `keboola.wr-google-bigquery-v2` | `01m8q6a1rpcjjxe3fhhjds41q6` | docs-shot bigquery |
| `kds-team.wr-exasol` | `01m8q6a3caypaec2davhd0qghz` | docs-shot exasol |
| `kds-team.wr-firebolt` | `01m8q6a4yv2qcqs5810x9s7qn3` | docs-shot firebolt |
| `keboola.wr-db-mssql-v2` | `01m8q6a6w5vkq8xcz1hzxxeysy` | docs-shot mssql |
| `keboola.wr-db-mysql` | `01m8q6a8h706drb7f56bke27kh` | docs-shot mysql |
| `keboola.wr-db-oracle` | `01m8q6aa2qkr3v03431kh94ard` | docs-shot oracle |
| `keboola.wr-db-pgsql` | `01m8q6abp34y5tt1rdyf9xef49` | docs-shot pgsql |
| `keboola.wr-db-snowflake-gcs` | `01m8q6adtjan61p0sfc7k4t2wm` | docs-shot snowflake |
| `keboola.wr-azure-event-hub` | `01m8q6afv9adbz1bmg1t94kq85` | docs-shot eventhub |
| `kds-team.wr-yourpass` | `01m8q6ahf7mjsgedqpajycgc7d` | docs-shot yourpass |
| `keboola.wr-aws-s3` | `01m8q6ak40yr1r968gf8e2s134` | docs-shot s3 |
| `keboola.wr-dropbox-v2` | `01m8q6amw0tp7e9agqex0g7szw` | docs-shot dropbox |
| `kds-team.wr-google-cloud-storage` | `01m8q6apfytfckvw4ytj5zc1d9` | docs-shot gcs |
| `keboola.wr-google-drive` | `01m8q6ar8hjahtymmgc7kf0qs0` | docs-shot gdrive |
| `keboola.wr-google-sheets` | `01m8q6at2b9wx8rnrmx42shbds` | docs-shot gsheets |
| `keboola.wr-onedrive` | `01m8q6avzers03dt146q3zkth1` | docs-shot onedrive |
| `kds-team.wr-sftp` | `01m8q6axjpb9mcdtpv7dhwes6w` | docs-shot sftp |
| `keboola.wr-storage` | `01m8q6az9q1epp40jxw6rbes99` | docs-shot storage |

Empty rows, so the row page with **Add Table Input** can be shown:

| Component | Configuration ID | Row ID | Name |
|---|---|---|---|
| `keboola.wr-azure-event-hub` | `01m8q6afv9adbz1bmg1t94kq85` | `01m8q7tkcgh5mbe64s1bm4ewj6` | docs-shot row |
| `kds-team.wr-yourpass` | `01m8q6ahf7mjsgedqpajycgc7d` | `01m8q7tn6jj2mbksgvp3d7fsfn` | docs-shot row |
| `kds-team.wr-sftp` | `01m8q6axjpb9mcdtpv7dhwes6w` | `01m8q7tpwezg7hvds74787ra9c` | docs-shot row |

## Tasks still without a picture

Each has a `VERIFY(Nikita)` comment on its page saying which picture is missing and why:

- Screens behind saved credentials or OAuth: the table list and table detail (Add Table, the Load Type
  pencils) of ThoughtSpot, Exasol, Firebolt, SQL Server, MySQL, Oracle, PostgreSQL and Snowflake; Looker's
  table and foreign-key steps; the add-table button of Google Drive and Google Sheets; OneDrive's
  Use File Picker, row list, Create Workbook and Create Worksheet.
- Tableau's TDE download link appears only after a successful run.
- Redshift (`keboola.wr-redshift-v2`) and Synapse (`keboola.wr-synapse`) do not exist on project 264's
  stack (GCP europe-west3): they need a project on an AWS or Azure stack.
- Storage API's **New Token**: the token settings exist only outside a development branch, and the token
  list shows creator names.

## Removed

Every file below was a pre-2026 screen (the 2019 to 2021 top bar or the 2024 and 2025 top navigation), and most showed
a person's name, an e-mail, a photo avatar, a key or a token. Their byte-identical copies under
`src/content/docs/components/writers/` were removed too. Kept: `gooddata-model.png`, `looker/10.png`,
`bigquery/google-1.png` to `google-3.png` and `aws-s3/aws-ui-2.png` (third-party screens, not checked).

- `public/components/writers/bi-tools/gooddata/gooddata-1.png`: pre-2026 UI; replaced by the ringed still `gooddata-set-up-project.png`
- `public/components/writers/bi-tools/gooddata/gooddata-2.png`: Setup dialog; the text names its fields; 2019 UI, avatar, name
- `public/components/writers/bi-tools/gooddata/gooddata-3.png`: text names Go To Project; 2019 UI, avatar, name
- `public/components/writers/bi-tools/gooddata/gooddata-4.png`: pre-2026 UI; replaced by the ringed still `gooddata-new-date-dimension.png`
- `public/components/writers/bi-tools/gooddata/gooddata-5.png`: pre-2026 UI; replaced by the ringed still `gooddata-new-table.png`
- `public/components/writers/bi-tools/gooddata/gooddata-6.png`: column form; text lists Title, Data Type, Type
- `public/components/writers/bi-tools/gooddata/gooddata-7.png`: same column form, nothing hyperlink-specific
- `public/components/writers/bi-tools/gooddata/gooddata-8.png`: text names the three load types
- `public/components/writers/bi-tools/gooddata/gooddata-9.png`: text names the load modes; name in Versions
- `public/components/writers/bi-tools/looker/01.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page). A new Looker configuration in project 264 (2026-11-30) shows only the Looker credentials box with **Connect your Looker account**, and no Snowflake workspace step before it. A configuration with a connected Looker account would show whether the workspace step now comes after the account; if it does, the page should describe the account first and the workspace second.
- `public/components/writers/bi-tools/looker/03.png`: pre-2026 UI; replaced by the ringed still `looker-connect-account.png`
- `public/components/writers/bi-tools/looker/04.png`: credentials dialog; the text names its fields
- `public/components/writers/bi-tools/looker/05.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the Looker account and the Snowflake workspace are set up, which needs real credentials (2026-11-30).
- `public/components/writers/bi-tools/looker/06.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table with a primary key, which needs real credentials (2026-11-30).
- `public/components/writers/bi-tools/looker/07.png`: link-table dialog; the text says what to select
- `public/components/writers/bi-tools/looker/08.png`: text names the FK badge
- `public/components/writers/bi-tools/looker/09.png`: 2019 job log
- `public/components/writers/bi-tools/tableau/tableau-1.png`: pre-2026 UI; replaced by the ringed still `tableau-add-table.png`
- `public/components/writers/bi-tools/tableau/tableau-2.png`: 2019 top bar, photo avatar
- `public/components/writers/bi-tools/tableau/tableau-3.png`: text names the types and the Preview icon
- `public/components/writers/bi-tools/tableau/tableau-4.png`: text names file name and Table data filter; photo avatar
- `public/components/writers/bi-tools/tableau/tableau-5.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): the link appears only after a successful run, and runs are not allowed in the docs-shot configuration (2026-11-30).
- `public/components/writers/bi-tools/tableau/tableau-6.png`: pre-2026 UI; replaced by the ringed still `tableau-set-up-upload.png`
- `public/components/writers/bi-tools/tableau/tableau-7.png`: text names Choose Destination
- `public/components/writers/bi-tools/tableau/tableau-8.png`: Tableau Server credentials with a colleague's e-mail
- `public/components/writers/bi-tools/tableau/tableau-9.png`: e-mail in Authorized for; text names Enable instant upload
- `public/components/writers/bi-tools/thoughtspot/thoughtspot-1.png`: pre-2026 UI; replaced by the ringed still `thoughtspot-set-up-connection.png`
- `public/components/writers/bi-tools/thoughtspot/thoughtspot-2.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/bi-tools/thoughtspot/thoughtspot-4.png`: column form; text lists name and data type; avatar
- `public/components/writers/bi-tools/thoughtspot/thoughtspot-5.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/bi-tools/thoughtspot/thoughtspot-6.png`: Load Settings dialog; text names the modes
- `public/components/writers/database/bigquery/bigquery-1.png`: showed a full service-account private key and its client e-mail; the ringed still `bigquery-set-service-account.png` took its place
- `public/components/writers/database/bigquery/bigquery-2.png`: 2020 top bar, service-account e-mail, name; the ringed still moved to Set Service Account Key
- `public/components/writers/database/bigquery/bigquery-3.png`: pre-2026 UI; replaced by the ringed still `bigquery-add-row.png`
- `public/components/writers/database/bigquery/bigquery-4.png`: table detail; text names table name and load types; name in Versions
- `public/components/writers/database/exasol/add_table.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/exasol/case_sensitive_and_db_name.png`: text describes the pencil and the Case Sensitivity dropdown; name
- `public/components/writers/database/exasol/credentials.png`: text lists hostname, port, user, token or password, schema
- `public/components/writers/database/exasol/load_settings.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/exasol/select_cred_type.png`: pre-2026 UI; replaced by the ringed still `exasol-set-up-connection.png`
- `public/components/writers/database/exasol/select_dataset.png`: Add new table dialog; name
- `public/components/writers/database/firebolt/firebolt-1.png`: pre-2026 UI; replaced by the ringed still `firebolt-set-up-connection.png`
- `public/components/writers/database/firebolt/firebolt-cols.png`: column form; text lists name, type, nullable; name
- `public/components/writers/database/firebolt/firebolt-creds.png`: text lists the fields
- `public/components/writers/database/firebolt/firebolt-index-settings.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/firebolt/firebolt-load-type.png`: text names Full Load and Append; name
- `public/components/writers/database/firebolt/firebolt-load.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/firebolt/firebolt-new-table.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/firebolt/firebolt-table-type.png`: text names Database Table Type and fact or dimension; name
- `public/components/writers/database/mssql/mssql-2.png`: pre-2026 UI; replaced by the ringed still `mssql-set-up-connection.png`
- `public/components/writers/database/mssql/mssql-3.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/mssql/mssql-5.png`: column form; text lists name, type, nullable, default; avatar, name in Versions
- `public/components/writers/database/mssql/mssql-6.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/mysql/mysql-2.png`: pre-2026 UI; replaced by the ringed still `mysql-set-up-connection.png`
- `public/components/writers/database/mysql/mysql-3.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/mysql/mysql-5.png`: column form; text lists name, type, nullable, default; avatar, name in Versions
- `public/components/writers/database/mysql/mysql-6.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/oracle/oracle-2.png`: pre-2026 UI; replaced by the ringed still `oracle-set-up-connection.png`
- `public/components/writers/database/oracle/oracle-3.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/oracle/oracle-5.png`: column form; text lists name, type, nullable, default; avatar, name in Versions
- `public/components/writers/database/oracle/oracle-6.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/postgresql/postgre-2.png`: pre-2026 UI; replaced by the ringed still `postgresql-set-up-connection.png`
- `public/components/writers/database/postgresql/postgre-3.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/postgresql/postgre-5.png`: column form; text lists name, type, nullable, default; avatar, name in Versions
- `public/components/writers/database/postgresql/postgre-6.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/redshift/redshift-1.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): the connector (keboola.wr-redshift-v2) does not exist on project 264's stack (GCP europe-west3, "Component not found"), so a project on an AWS or Azure stack is needed (2026-11-30).
- `public/components/writers/database/redshift/redshift-2.png`: text lists the fields; avatar
- `public/components/writers/database/redshift/redshift-3.png`: provisioned credentials with a real cluster host and workspace user; avatar
- `public/components/writers/database/redshift/redshift-4.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): the connector (keboola.wr-redshift-v2) does not exist on project 264's stack (GCP europe-west3, "Component not found"), so a project on an AWS or Azure stack is needed.
- `public/components/writers/database/redshift/redshift-6.png`: column form; avatar, name
- `public/components/writers/database/redshift/redshift-7.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): the connector (keboola.wr-redshift-v2) does not exist on project 264's stack (GCP europe-west3, "Component not found"), so a project on an AWS or Azure stack is needed.
- `public/components/writers/database/snowflake/snowflake-1.png`: pre-2026 UI; replaced by the ringed still `snowflake-set-up-connection.png`
- `public/components/writers/database/snowflake/snowflake-2.png`: key-pair form; text lists every field
- `public/components/writers/database/snowflake/snowflake-3.png`: provisioned credentials with a real workspace user and database; avatar
- `public/components/writers/database/snowflake/snowflake-4.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it appears only after the credentials are saved, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/snowflake/snowflake-5.png`: column form; text lists the columns; name in Versions, avatar
- `public/components/writers/database/snowflake/snowflake-6.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs a configured table, which needs saved credentials, and the docs-shot configuration in project 264 holds no credentials (2026-11-30).
- `public/components/writers/database/synapse/synapse-1.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): the connector (keboola.wr-synapse) does not exist on project 264's stack (GCP europe-west3, "Component not found"), so a project on an AWS or Azure stack is needed (2026-11-30).
- `public/components/writers/database/synapse/synapse-2.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): the connector (keboola.wr-synapse) does not exist on project 264's stack (GCP europe-west3, "Component not found"), so a project on an AWS or Azure stack is needed.
- `public/components/writers/database/synapse/synapse-3.png`: select-table dialog; project named after a person
- `public/components/writers/database/synapse/synapse-4.png`: column form; name in Versions
- `public/components/writers/database/synapse/synapse-5.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): the connector (keboola.wr-synapse) does not exist on project 264's stack (GCP europe-west3, "Component not found"), so a project on an AWS or Azure stack is needed.
