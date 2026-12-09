# Components screenshots: capture plans

Each JSON file here is the capture plan behind one ringed screenshot in `public/components/`: a blue
ring on the control the step tells the reader to click, on the whole screen at 760 px. When the UI
changes, re-render from the plan instead of reshooting by hand. If a step fails, the control it names
has moved or been renamed: check the page text too.

The plans open configurations in project 264, development branch `docs-screenshots` (434234). Most
of them are empty configurations named `docs-shot <component>`, created for these shots with
`kbagent config new ... --push --no-files --branch 434234` (no credentials, never run). The HTTP and
Google Sheets plans use the project's own `[TUTORIAL] Sample data` and `My Google Sheets Data Source`.
`storage-api-new-token.json` opens the New Token page in the production branch (`branch/default`), the
only place it exists; it clicks New Token to open the form and never Create, and the form shows no names.

## Data source connectors (other, social, storage)

| Plan | Output | Page, step |
|---|---|---|
| `airtable-add-row.json` | `public/components/extractors/other/airtable/airtable-add-row.png` | `components/extractors/other/airtable/index.md`, Configuration Guide, step 3 (Add row) |
| `azure-cost-authorize.json` | `public/components/extractors/other/azure-cost/azure-cost-authorize.png` | `components/extractors/other/azure-cost/index.mdx`, Configuration, click Authorize Account |
| `azure-cost-sp-parameters.json` | `public/components/extractors/other/azure-cost/azure-cost-sp-parameters.png` | `components/extractors/other/azure-cost/index.mdx`, Service principal variant, Open Parameters settings |
| `ceps-add-endpoint.json` | `public/components/extractors/other/ceps/ceps-add-endpoint.png` | `components/extractors/other/ceps/index.mdx`, Configuration, endpoints (Add Endpoint) |
| `currency-rates-source-currency.json` | `public/components/extractors/other/currency-rates/currency-rates-source-currency.png` | `components/extractors/other/currency-rates/index.mdx`, Configuration, Source Currency |
| `dynamodb-streams-add-row.json` | `public/components/extractors/other/dynamodb-streams/dynamodb-streams-add-row.png` | `components/extractors/other/dynamodb-streams/index.md`, Row Configuration, Add row |
| `geocoding-add-table-input.json` | `public/components/extractors/other/geocoding-augmentation/geocoding-add-table-input.png` | `components/extractors/other/geocoding-augmentation/index.mdx`, Augment Locations, Add Table Input |
| `github-authorize.json` | `public/components/extractors/other/github/github-authorize.png` | `components/extractors/other/github/index.mdx`, Configuration, Authorize Account |
| `google-search-console-add-row.json` | `public/components/extractors/other/google-search-console/google-search-console-add-row.png` | `components/extractors/other/google-search-console/index.mdx`, Row Configuration, Add row |
| `google-search-console-authorize.json` | `public/components/extractors/other/google-search-console/google-search-console-authorize.png` | `components/extractors/other/google-search-console/index.mdx`, Configuration, Authorize Account |
| `papertrail-template.json` | `public/components/extractors/other/papertrail/papertrail-template.png` | `components/extractors/other/papertrail/index.mdx`, Configuration, select the template |
| `pingdom-template.json` | `public/components/extractors/other/pingdom/pingdom-template.png` | `components/extractors/other/pingdom/index.md`, Configuration, Basic template |
| `servicenow-add-row.json` | `public/components/extractors/other/servicenow/servicenow-add-row.png` | `components/extractors/other/servicenow/index.md`, Row Configuration, Add row |
| `stripe-template.json` | `public/components/extractors/other/stripe/stripe-template.png` | `components/extractors/other/stripe/index.mdx`, Configuration, select a template |
| `time-doctor-2-email.json` | `public/components/extractors/other/time-doctor-2/time-doctor-2-email.png` | `components/extractors/other/time-doctor-2/index.md`, Configuration, Email |
| `what3words-add-table-input.json` | `public/components/extractors/other/what3words/what3words-add-table-input.png` | `components/extractors/other/what3words/index.mdx`, Augment What3words Address, Add Table Input |
| `yourpass-add-row.json` | `public/components/extractors/other/yourpass/yourpass-add-row.png` | `components/extractors/other/yourpass/index.mdx`, Configuration, Add row |
| `facebook-authorize.json` | `public/components/extractors/social/facebook/facebook-authorize.png` | `components/extractors/social/facebook/index.mdx`, Configuration, Authorize Account |
| `instagram-authorize.json` | `public/components/extractors/social/instagram/instagram-authorize.png` | `components/extractors/social/instagram/index.mdx`, Configuration, Authorize Account |
| `youtube-template.json` | `public/components/extractors/social/youtube/youtube-template.png` | `components/extractors/social/youtube/index.mdx`, Configuration, select a template |
| `aws-s3-add-row.json` | `public/components/extractors/storage/aws-s3/aws-s3-add-row.png` | `components/extractors/storage/aws-s3/index.mdx`, Add Tables, Add row |
| `aws-s3-login-type.json` | `public/components/extractors/storage/aws-s3/aws-s3-login-type.png` | `components/extractors/storage/aws-s3/index.mdx`, Configuration, Login Type |
| `azure-datalake-gen2-add-row.json` | `public/components/extractors/storage/azure-datalake-gen2/azure-datalake-gen2-add-row.png` | `components/extractors/storage/azure-datalake-gen2/index.mdx`, Add Tables, Add row |
| `ftp-add-row.json` | `public/components/extractors/storage/ftp/ftp-add-row.png` | `components/extractors/storage/ftp/index.mdx`, Add Tables, Add row |
| `ftp-connection-type.json` | `public/components/extractors/storage/ftp/ftp-connection-type.png` | `components/extractors/storage/ftp/index.mdx`, Configuration, Connection Type |
| `google-drive-new-sheet.json` | `public/components/extractors/storage/google-drive/google-drive-new-sheet.png` | `components/extractors/storage/google-drive/index.mdx`, Configuration, New Sheet |
| `http-add-row.json` | `public/components/extractors/storage/http/http-add-row.png` | `components/extractors/storage/http/index.mdx`, Add Rows, Add row |
| `http-base-url.json` | `public/components/extractors/storage/http/http-base-url.png` | `components/extractors/storage/http/index.mdx`, Configuration, Base URL and Connection Options |
| `http-path.json` | `public/components/extractors/storage/http/http-path.png` | `components/extractors/storage/http/index.mdx`, Specify File to Download, Path (row opportunity) |
| `onedrive-add-row.json` | `public/components/extractors/storage/onedrive-excel-sheets/onedrive-add-row.png` | `components/extractors/storage/onedrive-excel-sheets/index.mdx`, Configuration, Add row |
| `storage-api-new-token.json` | `public/components/extractors/storage/storage-api/storage-api-new-token.png` | `components/extractors/storage/storage-api/index.mdx`, Prepare API token, Buckets with read access (production branch) |
| `storage-api-add-row.json` | `public/components/extractors/storage/storage-api/storage-api-add-row.png` | `components/extractors/storage/storage-api/index.mdx`, Add Tables, Add row |
| `storage-api-project-stack.json` | `public/components/extractors/storage/storage-api/storage-api-project-stack.png` | `components/extractors/storage/storage-api/index.mdx`, Configuration, Project stack |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222, project 264), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/components/shots/ceps-add-endpoint.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/ceps-add-endpoint
cp /tmp/keboola-clips/ceps-add-endpoint/ring-frames/g009.png public/components/extractors/other/ceps/ceps-add-endpoint.png
```

`g009.png` is the frame where the ring is fully drawn. Open it before copying.

The configuration page's **Last Use** and **Versions** panels name who changed it ("2 hours ago by
<name>"). At 760 px they sit below **Run component**, outside every frame here; a ring further down
the page could scroll them in, so read every frame before committing (PRDCT-616). The plans mask
e-mail addresses and relative times; never put a person's name in a plan, the repo is public.

### Still without a picture

Click steps that need a screen project 264 cannot show carry a `VERIFY(Nikita)` comment on the page:

- Row pages (a configuration row must exist; only empty configurations were created): Google Search
  Console filter group and Sitemaps endpoint, AWS S3 source, Azure Data Lake Gen2 source, FTP path,
  Keboola Storage table name, OneDrive file picker and rows list.
- Authorized configurations (OAuth with a real account): Facebook Pages and Instagram New Query and
  API version.
- AWS S3 Role login type: the External ID shows only after switching **Login Type** to Role, a change
  to the form.
- AWS Cost Usage Reports: the component is not available on the stack of project 264.
- Keboola Storage New Token form: the API Tokens page does not open in the development branch.

### Kept

Third-party screens, not checked against today's consoles: `other/airtable/pat.png`,
`other/aws-cur-reports/aws_screen.png`, `other/pingdom/03-pingdom-api.png`,
`other/pingdom/05-pingdom-api-key.png`, `social/youtube/api_sample.png`,
`storage/google-drive/google-drive-2.png`, and `storage/onedrive-excel-sheets/onedrive-04.png`
(the OneDrive picker; the account e-mail under the title is painted over with the background colour,
and its unpainted twin under `src/content/docs/` is removed).

## Removed

Removed from `public/components/extractors/` and their byte-identical twins under
`src/content/docs/components/extractors/` (2026-11-30), with the reason for each.

- `other/airtable/config_row.png`: old UI; text lists every field; names
- `other/aws-cur-reports/aws_setup.png`: old UI crop with arrows; text names the AWS config fields
- `other/aws-cur-reports/report_config.png`: old UI crop with arrows; text lists all loading options
- `other/azure-cost/config.png`: 2019 top-bar UI; names (a person, the project name); replaced by `azure-cost-authorize.png`
- `other/azure-cost/modal.png`: add-row dialog; next step names its fields
- `other/azure-cost/row.png`: 2019 UI; text lists the row fields; name
- `other/azure-cost/table.png`: output data sample; text lists the columns (Markdown sample table if wanted)
- `other/ceps/ceps_config.png`: old top-bar UI; name; replaced by `ceps-add-endpoint.png`
- `other/currency-rates/currency-rates-1.png`: 2019 UI; photo avatar, name; replaced by `currency-rates-source-currency.png`
- `other/currency-rates/currency-rates-2.png`: output data sample; text lists the columns
- `other/dark-sky/dark-sky-token.png`: screen gone (Dark Sky API shut down 2023)
- `other/dark-sky/input-mapping.png`: old input-mapping dialog; connector deprecated, no longer offered
- `other/dynamodb-streams/dynamodb-streams.png`: old UI; text lists params; names and an AWS access key ID (AKIA...) in frame
- `other/geocoding-augmentation/geocoding-1.png`: old UI; name; replaced by `geocoding-add-table-input.png`
- `other/geocoding-augmentation/geocoding-2.png`: same screen; text names the **reverse** method; name
- `other/github/github-1.png`: 2019 UI; e-mail, photo avatar, name; replaced by `github-authorize.png`
- `other/google-search-console/auth.png`: 2019 UI; name; replaced by `google-search-console-authorize.png`
- `other/google-search-console/config.png`: 2019 UI; e-mail; replaced by `google-search-console-add-row.png`
- `other/google-search-console/row_config.png`: text lists every field; name
- `other/google-search-console/filters.png`: duplicate of filter1 in the full row page; name
- `other/google-search-console/filter1.png`: row page; no replacement yet, see the VERIFY comment on the page
- `other/google-search-console/filter2.png`: text names **Add Filter** and dimension/operator/expression
- `other/google-search-console/loading_options.png`: wrong subject (shows filters, not loading options); name
- `other/google-search-console/row_config_sitemaps.png`: 2019 UI; name; no replacement yet, see the VERIFY comment on the page
- `other/papertrail/papertrail-1.png`: 2019 UI; photo avatar, name; replaced by `papertrail-template.png`
- `other/pingdom/04-pingdom-api-form.png`: third-party form whose fields the text lists
- `other/pingdom/pingdom-1.png`: 2019 UI; e-mail in User e-mail field, photo avatar; replaced by `pingdom-template.png`
- `other/servicenow/servicenow_tables_1.png`: old UI; text lists row fields; names
- `other/stripe/stripe-1.png`: 2019 UI; photo avatar, name; replaced by `stripe-template.png`
- `other/time-doctor-2/time-doctor-2.png`: old form crop; text lists fields; e-mail
- `other/what3words/what3words-1.png`: old UI; name, encrypted KBC::ProjectSecure value; replaced by `what3words-add-table-input.png`
- `other/what3words/what3words-2.png`: same screen; text names **reverse**; e-mail, encrypted value
- `other/yourpass/yourpass_auth.png`: old UI; text names fields; replaced by `yourpass-add-row.png`
- `other/yourpass/yourpass_row.png`: text lists row fields
- `social/facebook/facebook-1.png`: 2019 UI; e-mail, photo avatar; replaced by `facebook-authorize.png`
- `social/facebook/facebook-2.png`: Setup Pages dialog; text says select pages
- `social/facebook/facebook-3.png`: New Query dialog; fields described in sections below
- `social/facebook/facebook-4.png`: API version dialog; no replacement yet, see the VERIFY comment on the page
- `social/instagram/instagram-1.png`: 2019 UI; e-mail, photo avatar; replaced by `instagram-authorize.png`
- `social/instagram/instagram-2.png`: account dialog; a person's account name
- `social/instagram/instagram-3.png`: New Query dialog; fields described below; name in background
- `social/instagram/instagram-4.png`: API version dialog; no replacement yet, see the VERIFY comment on the page
- `social/youtube/youtube-1.png`: 2019 UI; e-mail, photo avatar; replaced by `youtube-template.png`
- `storage/aws-s3/aws-s3-1.png`: old UI; name; replaced by `aws-s3-login-type.png`
- `storage/aws-s3/aws-s3-2.png`: old UI; name; no replacement yet, see the VERIFY comment on the page
- `storage/aws-s3/aws-s3-3.png`: add-table dialog; text names it
- `storage/aws-s3/aws-s3-4.png`: 2019 row page; avatar, name; ring the additional source settings toggle; no replacement yet, see the VERIFY comment on the page
- `storage/aws-s3/aws-s3-5.png`: text lists CSV settings; name
- `storage/aws-s3/aws-s3-6.png`: text lists Destination fields
- `storage/aws-s3/aws-s3-7.png`: text lists Processing settings
- `storage/azure-datalake-gen2/auth.png`: 2019 UI; name; replaced by `azure-datalake-gen2-add-row.png`
- `storage/azure-datalake-gen2/new_table.png`: add-table dialog; text names it
- `storage/azure-datalake-gen2/source.png`: 2019 UI; name; ring additional source settings toggle; no replacement yet, see the VERIFY comment on the page
- `storage/azure-datalake-gen2/csv_settings.png`: text lists CSV settings; name
- `storage/azure-datalake-gen2/destination.png`: text lists Destination fields
- `storage/azure-datalake-gen2/processing_settings.png`: text lists Processing settings
- `storage/ftp/ftp-1.png`: 2019 UI; avatar, name; replaced by `ftp-connection-type.png`
- `storage/ftp/ftp-2.png`: add-table dialog
- `storage/ftp/ftp-3.png`: 2019 row page; avatar, name; no replacement yet, see the VERIFY comment on the page
- `storage/ftp/ftp-4.png`: text lists Save Settings
- `storage/ftp/ftp-5.png`: text lists header options
- `storage/ftp/ftp-6.png`: text names the audit columns
- `storage/google-drive/google-drive-1.png`: old Add Sheets dialog; text names **Select spreadsheet**; partial name
- `storage/google-drive/google-drive-3.png`: old dialog; text says select sheets; partial e-mail
- `storage/google-drive/google-drive-4.png`: 2019 UI; e-mail, avatar; replaced by `google-drive-new-sheet.png`
- `storage/http/http-1.png`: 2019 UI; avatar, name; replaced by `http-base-url.png`
- `storage/http/http-2.png`: add-row dialog; text names name + **Create**
- `storage/http/http-3.png`: 2019 row page; avatar, name; replaced by `http-path.png`
- `storage/http/http-4.png`: text lists Save Settings; name
- `storage/http/http-5.png`: text lists header options; name
- `storage/onedrive-excel-sheets/onedrive-01.png`: 2019 UI; e-mail, name; replaced by `onedrive-add-row.png`
- `storage/onedrive-excel-sheets/onedrive-02.png`: add-table dialog; text names fields
- `storage/onedrive-excel-sheets/onedrive-03.png`: 2019 UI; name; no replacement yet, see the VERIFY comment on the page
- `storage/onedrive-excel-sheets/onedrive-05.png`: IDs fill in automatically, text says so; name
- `storage/onedrive-excel-sheets/onedrive-06.png`: same screen as 03; text names **Load Worksheets**; name
- `storage/onedrive-excel-sheets/onedrive-07.png`: worksheet list dialog; text says click the name
- `storage/onedrive-excel-sheets/onedrive-08.png`: same screen, filled; name
- `storage/onedrive-excel-sheets/onedrive-09.png`: same screen, table name; name
- `storage/onedrive-excel-sheets/onedrive-10.png`: **Save** named in text; name
- `storage/onedrive-excel-sheets/onedrive-11.png`: 2019 UI; e-mail, name; ring the row in the list; no replacement yet, see the VERIFY comment on the page
- `storage/storage-api/storage-api-1.png`: old New Token form; ring the bucket read-access field (Project Settings, API Tokens: open form, never Create); no replacement yet, see the VERIFY comment on the page Replaced on 2026-12-09 by `storage-api-new-token.png`.
- `storage/storage-api/storage-api-2.png`: 2019 UI; avatar, name; replaced by `storage-api-project-stack.png`
- `storage/storage-api/storage-api-3.png`: add-table dialog
- `storage/storage-api/storage-api-4.png`: 2019 row page; avatar, name; no replacement yet, see the VERIFY comment on the page
- `storage/storage-api/storage-api-5.png`: same row page, other field; name
