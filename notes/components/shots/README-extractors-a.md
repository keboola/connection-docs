# Components screenshots: capture plans

Each JSON file here is the capture plan for one ringed screenshot in `public/components/`. The shot
shows the whole screen at 760 px with a blue ring on the control the step tells the reader to click.
When the UI changes, re-render from the plan instead of reshooting by hand. A failing step means the
control it names has moved or been renamed, so check the page text as well.

The plans open empty configurations named `docs-shot <connector>` in the `docs-screenshots`
development branch (434234) of project 264. They were created for these shots with
`kbagent config new --no-files --push --branch 434234`, hold no credentials, and were never run.
Keep them: deleting a configuration breaks its plan.

| Plan | Output | Page, step |
|---|---|---|
| `gmail-authorize.json` | `public/components/extractors/communication/gmail/gmail-authorize.png` | `components/extractors/communication/gmail/index.mdx`, Authorization, click Authorize Account |
| `google-calendar-authorize.json` | `public/components/extractors/communication/google-calendar/google-calendar-authorize.png` | `components/extractors/communication/google-calendar/index.mdx`, Configuration, click Authorize Account |
| `slack-authorize.json` | `public/components/extractors/communication/slack/slack-authorize.png` | `components/extractors/communication/slack/index.mdx`, Create New Configuration, click Authorize Account |
| `email-imap-add-row.json` | `public/components/extractors/communication/email-imap/email-imap-add-row.png` | `components/extractors/communication/email-imap/index.mdx`, Row Configuration, click Add row |
| `ms-outlook-add-row.json` | `public/components/extractors/communication/ms-outlook/ms-outlook-add-row.png` | `components/extractors/communication/ms-outlook/index.mdx`, Row Configuration, click Add row |
| `azure-storage-table-add-row.json` | `public/components/extractors/database/azure-storage-table/azure-storage-table-add-row.png` | `components/extractors/database/azure-storage-table/index.md`, Configuration, click Add row |
| `bigquery-set-service-account.json` | `public/components/extractors/database/bigquery/bigquery-set-service-account.png` | `components/extractors/database/bigquery/index.mdx`, Configuration, click Set Service Account Key |
| `cosmosdb-add-row.json` | `public/components/extractors/database/cosmosdb/cosmosdb-add-row.png` | `components/extractors/database/cosmosdb/index.md`, Configuration, click Add row |
| `filemaker-add-row.json` | `public/components/extractors/database/filemaker/filemaker-add-row.png` | `components/extractors/database/filemaker/index.mdx`, Authorization Setup, click Add row |
| `mongodb-set-up-connection.json` | `public/components/extractors/database/mongodb/mongodb-set-up-connection.png` | `components/extractors/database/mongodb/index.mdx`, Set Up Database Credentials, click Set Up Credentials |
| `mongodb-add-row.json` | `public/components/extractors/database/mongodb/mongodb-add-row.png` | `components/extractors/database/mongodb/index.mdx`, Configure Exports, click Add row |
| `mysql-cdc-connection.json` | `public/components/extractors/database/mysql/mysql-cdc-connection.png` | `components/extractors/database/mysql/index.md`, CDC Configuration, Connection Settings (first field) |
| `postgresql-cdc-connection.json` | `public/components/extractors/database/postgresql/postgresql-cdc-connection.png` | `components/extractors/database/postgresql/index.md`, CDC Configuration, Connection Settings (Hostname) |
| `sqldb-set-up-connection.json` | `public/components/extractors/database/sqldb/sqldb-set-up-connection.png` | `components/extractors/database/sqldb/index.mdx`, Initial Setup, click Set Up Credentials (shot on a MySQL configuration) |
| `k2-open-authorization.json` | `public/components/extractors/erp/k2/k2-open-authorization.png` | `components/extractors/erp/k2/index.mdx`, Configuration, open the K2 authorization settings |
| `adform-client-access.json` | `public/components/extractors/marketing-sales/adform-dsp-reports/adform-client-access.png` | `components/extractors/marketing-sales/adform-dsp-reports/index.mdx`, Configuration, API client secret |
| `babelforce-template.json` | `public/components/extractors/marketing-sales/babelforce/babelforce-template.png` | `components/extractors/marketing-sales/babelforce/index.mdx`, Configuration, Select configuration template |
| `bigcommerce-open-settings.json` | `public/components/extractors/marketing-sales/bigcommerce/bigcommerce-open-settings.png` | `components/extractors/marketing-sales/bigcommerce/index.md`, Global Configuration, open the settings |
| `bing-ads-open-settings.json` | `public/components/extractors/marketing-sales/bing-ads/bing-ads-open-settings.png` | `components/extractors/marketing-sales/bing-ads/index.md`, Global Configuration, open the settings |
| `criteo-add-row.json` | `public/components/extractors/marketing-sales/criteo/criteo-add-row.png` | `components/extractors/marketing-sales/criteo/index.mdx`, Configuration, click Add row |
| `customerio-clear-state.json` | `public/components/extractors/marketing-sales/customerio/customerio-clear-state.png` | `components/extractors/marketing-sales/customerio/index.mdx`, Messages, click Clear state |
| `facebook-ads-authorize.json` | `public/components/extractors/marketing-sales/facebook-ads/facebook-ads-authorize.png` | `components/extractors/marketing-sales/facebook-ads/index.md`, Configuration, click Authorize Account |
| `gooddata-reports-add-uri.json` | `public/components/extractors/marketing-sales/gooddata-reports/gooddata-reports-add-uri.png` | `components/extractors/marketing-sales/gooddata-reports/index.mdx`, Reports, click Add Uri |
| `google-ad-manager-add-row.json` | `public/components/extractors/marketing-sales/google-ad-manager/google-ad-manager-add-row.png` | `components/extractors/marketing-sales/google-ad-manager/index.mdx`, Authorization Configuration, click Add row |
| `google-ads-authorize.json` | `public/components/extractors/marketing-sales/google-ads/google-ads-authorize.png` | `components/extractors/marketing-sales/google-ads/index.mdx`, Configuration, click Authorize Account |
| `google-analytics-authorize.json` | `public/components/extractors/marketing-sales/google-analytics/google-analytics-authorize.png` | `components/extractors/marketing-sales/google-analytics/index.md`, Configuration, click Authorize Account |
| `linkedin-pages-authorize.json` | `public/components/extractors/marketing-sales/linkedin-pages/linkedin-pages-authorize.png` | `components/extractors/marketing-sales/linkedin-pages/index.md`, Global Configuration, click Authorize Account |
| `mailchimp-template.json` | `public/components/extractors/marketing-sales/mailchimp/mailchimp-template.png` | `components/extractors/marketing-sales/mailchimp/index.mdx`, Configuration, Select configuration template |
| `pipedrive-api-access.json` | `public/components/extractors/marketing-sales/pipedrive/pipedrive-api-access.png` | `components/extractors/marketing-sales/pipedrive/index.mdx`, Configuration, API token |
| `salesforce-add-row.json` | `public/components/extractors/marketing-sales/salesforce/salesforce-add-row.png` | `components/extractors/marketing-sales/salesforce/index.mdx`, Row configuration, click Add row |
| `shoptet-add-additional-data.json` | `public/components/extractors/marketing-sales/shoptet/shoptet-add-additional-data.png` | `components/extractors/marketing-sales/shoptet/index.mdx`, Configuration, click Add Additional data |
| `sklik-api-access.json` | `public/components/extractors/marketing-sales/sklik/sklik-api-access.png` | `components/extractors/marketing-sales/sklik/index.mdx`, Configuration, API token |

Re-render (keboola-docs plugin, a logged-in debug Chrome on port 9222, project 264), from the repo root:

```bash
node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/components/shots/gmail-authorize.json
uv run --with pillow python <plugin>/skills/docs-clip/scripts/ring-frames.py /tmp/keboola-clips/gmail-authorize
cp /tmp/keboola-clips/gmail-authorize/ring-frames/g009.png public/components/extractors/communication/gmail/gmail-authorize.png
```

`g009.png` is the frame with the ring fully drawn; open it before copying. The masks cover
e-mail addresses and relative times; `hideAvatars` hides avatar images. Read every frame before
committing: the repo is public.

## Configurations in branch 434234

| Component | Configuration ID |
|---|---|
| `kds-team.ex-adform-reports` | `01m8q6vgb7y1a6kgt9qz1cqnmz` |
| `kds-team.ex-bigcommerce` | `01m8q6tjtzv1q7v7cg1n17w6jf` |
| `kds-team.ex-bing-ads` | `01m8q6tmjvy11prpcybb75jpn3` |
| `kds-team.ex-criteo` | `01m8q6tp700vytqp140vc8chp9` |
| `kds-team.ex-customer-io` | `01m8q6tqzjzpcx8afbpagxqrqw` |
| `kds-team.ex-email-content` | `01m8q6v7vhnbveezpqym80701j` |
| `kds-team.ex-filemaker` | `01m8q6vbb8nb9wmzkc1etqqtn2` |
| `kds-team.ex-google-ad-manager` | `01m8q6txdvxpe4962ygjarj1ed` |
| `kds-team.ex-k2` | `01m8q6tfh7k4hrjaybtn0hx5dt` |
| `kds-team.ex-linkedin-pages` | `01m8q6vhy39zdt9q1bz10aehjn` |
| `kds-team.ex-ms-outlook-email-content` | `01m8q6v9j8v519b1ev5nkm6adj` |
| `kds-team.ex-mysql-cdc` | `01m8q6vd0468tvgvffsydgf5ha` |
| `kds-team.ex-postgres-cdc` | `01m8q6vemy8e0hnwkrygjpp0wy` |
| `kds-team.ex-salesforce-v2` | `01m8q6vkrmkjzxns7v344yepdx` |
| `kds-team.ex-shoptet-permalink` | `01m8q6vnpyk0sbnrakmhe4fyh7` |
| `keboola.ex-azure-storage-table` | `01m8q6t6jk5ncfybraxr2g1grx` |
| `keboola.ex-babelforce` | `01m8q6th43695xkktwx0gyexhf` |
| `keboola.ex-cosmosdb` | `01m8q6ta1m6fca762yhaj8xk3f` |
| `keboola.ex-db-mysql` | `01m8q6tdq36v9e0mfh24s59rky` |
| `keboola.ex-facebook-ads-v2` | `01m8q6tsk6x3n6k6zbh0wwfm6d` |
| `keboola.ex-gcalendar` | `01m8q6t1qj93c116rqq9yyqbsw` |
| `keboola.ex-gmail` | `01m8q6gahdy8tnrxq1rps3xee3` |
| `keboola.ex-gooddata` | `01m8q6tvde54ht4qq480gtymqv` |
| `keboola.ex-google-ads` | `01m8q6tz1h7rn59s4r8pppskwh` |
| `keboola.ex-google-analytics-v4` | `01m8q6v0qtke94pb5727b29qp9` |
| `keboola.ex-google-bigquery-v2` | `01m8q6t87ppsctta78ax8yvz1d` |
| `keboola.ex-mailchimp` | `01m8q6v2cgjt2skw9w5bp4x9n1` |
| `keboola.ex-mongodb` | `01m8q6tbyfc7v4wm4wk3mbrfrb` |
| `keboola.ex-pipedrive` | `01m8q6v3z6e5f1das2t0r11rea` |
| `keboola.ex-sklik` | `01m8q6v5rst0beq9g935y7aa3y` |
| `keboola.ex-slack` | `01m8q6t4y3fd269p9n58byecm9` |

## Click tasks still without a picture

Project 264 cannot show these screens, so each page carries a `VERIFY(Nikita)` comment instead:

- Email Attachments, copying the generated address: the component runs only on AWS stacks.
- Intercom, Authorize Account: no Intercom component on the GCP europe-west3 stack.
- Database connectors, the table list and table detail (`database/index.md` incremental fetching,
  `sqldb` Modify Configuration, MS SQL CDC mode): they need credentials to a reachable test
  database. `ms-sql/cdc_table.png` is kept unchecked until then.
- Facebook Ads (Meta Ads V2) Select Ad accounts and Create new query, Google Analytics new query:
  they need an authorized account.

## Removed

- `public/components/extractors/communication/email-attachments/email-attachments-1.png`: 2019 UI with a photo avatar; Email Attachments cannot run in project 264 (GCP), so no reshoot: VERIFY on the page
- `public/components/extractors/communication/email-attachments/email-attachments-2.png`: job/table link already described in the Check tab; shows a person's e-mail and an avatar
- `public/components/extractors/communication/email-imap/auth.png`: form crop with red arrows; the text lists all four fields (test@gmail.com is only a placeholder)
- `public/components/extractors/communication/email-imap/row.png`: form crop; the text lists every field; shows a real bank's sender address. Also used on ms-outlook
- `public/components/extractors/communication/email-imap/tags.png`: lone tag chips (old green style). The text now names the tags: `email_pk` and `email_date` from the connector, plus Keboola's system tags. Also used on ms-outlook
- `public/components/extractors/communication/gmail/custom-credentials.png`: 2024-25 top nav; a person's name in Description, project "Odinuv Sandbox", names in Versions, avatar; the text names the Custom Authorization tab
- `public/components/extractors/communication/gmail/gmail-2.png`: 2019 UI; a person's e-mail in the query and the auth line; the text lists Query and Headers
- `public/components/extractors/communication/google-calendar/google-calendar-2.png`: template select named in text; e-mail + avatar
- `public/components/extractors/communication/intercom/intercom-1.png`: 2019 UI, a person's e-mail, names, avatar; no Intercom component in project 264: VERIFY on the page
- `public/components/extractors/database/azure-storage-table/config.png`: 2021-22 UI; a person's name in Versions and the project name; Connection String named in text
- `public/components/extractors/database/azure-storage-table/add-row-modal.png`: dialog fields named in text
- `public/components/extractors/database/azure-storage-table/row.png`: JSON row editor; parameters listed in text; names
- `public/components/extractors/database/bigquery/bigquery-2.png`: shows a real service-account private key, key id and client e-mail
- `public/components/extractors/database/bigquery/bigquery-3.png`: 2019 UI, avatar, real SA e-mail; Save named
- `public/components/extractors/database/bigquery/bigquery-4.png`: bucket/location fields named in text
- `public/components/extractors/database/bigquery/bigquery-5.png`: **Add Query** named in text
- `public/components/extractors/database/bigquery/bigquery-6.png`: dialog fields named
- `public/components/extractors/database/cosmosdb/config.png`: 2021-22 UI, a person's name; fields named
- `public/components/extractors/database/cosmosdb/add-row-modal.png`: dialog fields named
- `public/components/extractors/database/cosmosdb/row-config.png`: JSON editor; parameters listed; names
- `public/components/extractors/database/filemaker/image_auth.png`: form crop; fields listed in text
- `public/components/extractors/database/filemaker/image_metadata.png`: a person's name in Versions; Object type named
- `public/components/extractors/database/filemaker/image_layout.png`: a person's name; parameters listed
- `public/components/extractors/database/db-detail.png`: 2019 UI with names and an avatar; the table list needs credentials to a test database: VERIFY on database/index.md
- `public/components/extractors/database/incremental-fetching-1.png`: old crop; text says "select the ordering column"
- `public/components/extractors/database/incremental-fetching-2.png`: old crop; text says the last fetched value is shown and can be cleared
- `public/components/extractors/database/mongodb/mongodb-3.png`: mapping JSON; the section has its own examples
- `public/components/extractors/database/mysql/img_4.png`: form crop; fields listed; shows a real public IP
- `public/components/extractors/database/mysql/img_1.png`: fields listed
- `public/components/extractors/database/column_masks.png`: fields described in the text (was on mysql and postgresql)
- `public/components/extractors/database/mysql/img_2.png`: fields listed
- `public/components/extractors/database/mysql/img_3.png`: fields listed
- `public/components/extractors/database/postgresql/img.png`: form crop; fields listed
- `public/components/extractors/database/postgresql/img_1.png`: fields listed
- `public/components/extractors/database/postgresql/sync_options.png`: fields listed
- `public/components/extractors/database/postgresql/img_4.png`: heartbeat fields listed (good alt text, but the text says the same)
- `public/components/extractors/database/postgresql/img_2.png`: fields listed
- `public/components/extractors/database/postgresql/img_3.png`: load types listed
- `public/components/extractors/database/sqldb/sqldb-2.png`: fields and Save named
- `public/components/extractors/database/sqldb/sqldb-3.png`: table pick + **Create** named
- `public/components/extractors/database/sqldb/sqldb-4.png`: 2019 UI; the table list needs credentials to a test database: VERIFY on sqldb
- `public/components/extractors/database/sqldb/sqldb-5.png`: table detail fields named
- `public/components/extractors/database/sqldb/sqldb-6.png`: advanced mode; name the control in text instead
- `public/components/extractors/erp/k2/auth_config.png`: fields listed; name
- `public/components/extractors/erp/k2/ssh_config.png`: fields listed; name
- `public/components/extractors/erp/k2/config_row.png`: fields listed; name
- `public/components/extractors/erp/k2/incremental_fetching.png`: fields listed; name
- `public/components/extractors/marketing-sales/adform-dsp-reports/config_adform_all.png`: 2021-22 UI, a person's name; fields named
- `public/components/extractors/marketing-sales/bigcommerce/global_config.png`: fields named
- `public/components/extractors/marketing-sales/bigcommerce/add_row.png`: lone button crop without its place; **Add Row** named
- `public/components/extractors/marketing-sales/bigcommerce/row_config.png`: fields named; name
- `public/components/extractors/marketing-sales/bing-ads/config_oauth.png`: lone crop; **Authorize Account** named
- `public/components/extractors/marketing-sales/bing-ads/config_global.png`: fields named
- `public/components/extractors/marketing-sales/bing-ads/add_row.png`: lone button crop
- `public/components/extractors/marketing-sales/bing-ads/row_object_type.png`: object types listed; name
- `public/components/extractors/marketing-sales/bing-ads/row_reports_prebuilt.png`: fields listed; name
- `public/components/extractors/marketing-sales/bing-ads/row_reports_custom.png`: fields listed
- `public/components/extractors/marketing-sales/bing-ads/row_entities.png`: fields listed
- `public/components/extractors/marketing-sales/bing-ads/row_destination.png`: fields listed
- `public/components/extractors/marketing-sales/criteo/row.png`: fields listed
- `public/components/extractors/marketing-sales/customerio/api_key.png`: field named
- `public/components/extractors/marketing-sales/customerio/load_type.png`: load types listed
- `public/components/extractors/marketing-sales/facebook-ads/facebook-ads-2.png`: a person's name and a personal ad-account ID
- `public/components/extractors/marketing-sales/facebook-ads/facebook-ads-3.png`: dialog; partial e-mails in background; name the template control in text
- `public/components/extractors/marketing-sales/facebook-ads/facebook-ads-4.png`: stale (it calls v3.3 the latest API version)
- `public/components/extractors/marketing-sales/gooddata-reports/gooddata-reports-2.png`: same form; URI named
- `public/components/extractors/marketing-sales/gooddata-reports/gooddata-reports-3.png`: credentials fields named
- `public/components/extractors/marketing-sales/gooddata-reports/gooddata-writer-1.png`: deprecated provisioned-project option (page VERIFY says it no longer works); e-mails, avatar
- `public/components/extractors/marketing-sales/gooddata-reports/gooddata-reports-4.png`: same deprecated option
- `public/components/extractors/marketing-sales/google-ad-manager/row_config.png`: fields listed
- `public/components/extractors/marketing-sales/google-ads/example-config.png`: query and PK are in text; e-mail and names
- `public/components/extractors/marketing-sales/google-analytics/google-analytics-2.png`: wrong: UA "Setup Profiles", while the text is about GA4 properties
- `public/components/extractors/marketing-sales/google-analytics/google-analytics-5.png`: UA-era anti-sampling dialog (ga:users); the text names DailyWalk
- `public/components/extractors/marketing-sales/google-analytics/google_console_project.png`: clearly wrong: 2017 Google APIs console; photo avatar. Gmail's google_console_*.png can be reused
- `public/components/extractors/marketing-sales/google-analytics/google_console_enable.png`: wrong: enables "Google Analytics Reporting API", not the Data/Admin APIs; photo avatar
- `public/components/extractors/marketing-sales/google-analytics/google_console_credentials.png`: old console; photo avatar (reuse gmail/google_console_credentials.png)
- `public/components/extractors/marketing-sales/google-analytics/google_console_detail.png`: wrong: syrup.keboola.com redirect URIs vs oauth.keboola.com in text
- `public/components/extractors/marketing-sales/google-analytics/google-analytics-6.png`: 2019 authorize dialog; the text names the Custom Authorization tab
- `public/components/extractors/marketing-sales/linkedin-pages/linkedin-pages-1.png`: a person's e-mail, a first name and an avatar in Authorization
- `public/components/extractors/marketing-sales/linkedin-pages/linkedin-pages-2.png`: row fields; describe them in text
- `public/components/extractors/marketing-sales/salesforce/row_config.png`: fields listed; a person's name
- `public/components/extractors/marketing-sales/salesforce/incremental_fetching.png`: fields named
- `public/components/extractors/marketing-sales/shoptet/config1.png`: fields listed
- `public/components/extractors/marketing-sales/shoptet/add1.png`: lone button crop; **Add Additional Data** named
- `public/components/extractors/marketing-sales/shoptet/add2.png`: fields named
- `public/components/extractors/marketing-sales/shoptet/loading.png`: fields listed
- `public/components/extractors/marketing-sales/sklik/sklik-2.png`: report fields; describe in text
- `public/components/extractors/communication/gmail/gmail-1.png`: replaced by a ringed still (`gmail-authorize.png`); old shot: 2019 UI, photo avatar
- `public/components/extractors/communication/google-calendar/google-calendar-1.png`: replaced by a ringed still (`google-calendar-authorize.png`); old shot: 2019 UI, avatar
- `public/components/extractors/communication/slack/slack-1.png`: replaced by a ringed still (`slack-authorize.png`); old shot: 2019 UI, e-mail, names, avatar
- `public/components/extractors/database/azure-storage-table/add-row.png`: replaced by a ringed still (`*-add-row.png`); old shot: same leaks
- `public/components/extractors/database/bigquery/bigquery-1.png`: replaced by a ringed still (`bigquery-set-service-account.png`); old shot: 2019 UI, avatar
- `public/components/extractors/database/cosmosdb/add-row.png`: replaced by a ringed still (`*-add-row.png`); old shot: same leaks
- `public/components/extractors/database/mongodb/mongodb-1.png`: replaced by a ringed still (`mongodb-set-up-connection.png`); old shot: 2019 UI, organization name, avatar
- `public/components/extractors/database/mongodb/mongodb-2.png`: replaced by a ringed still (`mongodb-add-row.png`); old shot: 2019 UI, avatar
- `public/components/extractors/database/sqldb/sqldb-1.png`: replaced by a ringed still (`sqldb-set-up-connection.png`); old shot: 2019 UI, avatar
- `public/components/extractors/erp/k2/open_auth.png`: replaced by a ringed still (`k2-open-authorization.png`); old shot: 2023-25 top nav, a person's name in Versions
- `public/components/extractors/marketing-sales/babelforce/babelforce-1.png`: replaced by a ringed still (`babelforce-template.png`); old shot: 2019 UI, name, avatar
- `public/components/extractors/marketing-sales/bigcommerce/global_config_collapsed.png`: replaced by a ringed still (`*-open-settings.png`); old shot: 2023-25 top nav, a person's name
- `public/components/extractors/marketing-sales/bing-ads/global_config_collapsed.png`: replaced by a ringed still (`*-open-settings.png`); old shot: 2023-25 top nav, name
- `public/components/extractors/marketing-sales/criteo/auth.png`: replaced by a ringed still (`criteo-add-row.png`); old shot: 2022-23 crop without nav
- `public/components/extractors/marketing-sales/customerio/incremental.png`: replaced by a ringed still (`customerio-clear-state.png`); old shot: a person's e-mail in Last runs and a name
- `public/components/extractors/marketing-sales/facebook-ads/facebook-ads-1.png`: replaced by a ringed still (`facebook-ads-authorize.png`); old shot: 2019 UI, e-mail, avatar
- `public/components/extractors/marketing-sales/gooddata-reports/gooddata-reports-1.png`: replaced by a ringed still (`gooddata-reports-add-uri.png`); old shot: 2019 UI, name
- `public/components/extractors/marketing-sales/google-ad-manager/auth_config.png`: replaced by a ringed still (`google-ad-manager-add-row.png`); old shot: 2022-23 crop
- `public/components/extractors/marketing-sales/google-ads/google-ads-1.png`: replaced by a ringed still (`google-ads-authorize.png`); old shot: 2023 UI; e-mail and names
- `public/components/extractors/marketing-sales/google-analytics/google-analytics-1.png`: replaced by a ringed still (`google-analytics-authorize.png`); old shot: 2019 UI, e-mail, avatar
- `public/components/extractors/marketing-sales/mailchimp/mailchimp-1.png`: replaced by a ringed still (`mailchimp-template.png`); old shot: 2019 UI, name, avatar
- `public/components/extractors/marketing-sales/pipedrive/pipedrive-1.png`: replaced by a ringed still (`pipedrive-api-access.png`); old shot: 2019 UI, name
- `public/components/extractors/marketing-sales/sklik/sklik-1.png`: replaced by a ringed still (`sklik-api-access.png`); old shot: 2019 UI, name
