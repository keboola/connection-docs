# Writers screenshots: capture plans (part 2)

Capture plans for the storage and other data destination pages, split out of `README-writers.md`
so each pull request stays under GitHub's diff limit. How to re-render a still, the masks, and the
empty configurations in project 264 that the plans open are described there.

ever run. Opening them read-only is all a plan does, with one exception: `writers-aws-s3-external-id.json`
`writers-storage-api-new-access.json` opens the New Token page in the production branch (`branch/default`),

| Plan | Output | Page, step |
|---|---|---|
| `writers-azure-event-hub-add-row.json` | `public/components/writers/other/azure-event-hub/azure-event-hub-add-row.png` | `components/writers/other/azure-event-hub/index.mdx`, Configuration, Add row |
| `writers-azure-event-hub-add-table-input.json` | `public/components/writers/other/azure-event-hub/azure-event-hub-add-table-input.png` | `components/writers/other/azure-event-hub/index.mdx`, Configuration, Add Table Input (in the row) |
| `writers-yourpass-add-row.json` | `public/components/writers/other/yourpass/yourpass-add-row.png` | `components/writers/other/yourpass/index.mdx`, Configuration, Add row |
| `writers-yourpass-add-table-input.json` | `public/components/writers/other/yourpass/yourpass-add-table-input.png` | `components/writers/other/yourpass/index.mdx`, Input table mapping, Add Table Input (in the row) |
| `writers-aws-s3-external-id.json` | `public/components/writers/storage/aws-s3/aws-s3-external-id.png` | `components/writers/storage/aws-s3/index.mdx`, Authentication with AWS role, External ID |
| `writers-aws-s3-add-row.json` | `public/components/writers/storage/aws-s3/aws-s3-add-row.png` | `components/writers/storage/aws-s3/index.mdx`, Configuration, add tables |
| `writers-dropbox-add-table-input.json` | `public/components/writers/storage/dropbox/dropbox-add-table-input.png` | `components/writers/storage/dropbox/index.mdx`, Configuration, Add Table Input |
| `writers-google-cloud-storage-authorize-account.json` | `public/components/writers/storage/google-cloud-storage/google-cloud-storage-authorize-account.png` | `components/writers/storage/google-cloud-storage/index.mdx`, Configuration, authorize |
| `writers-google-cloud-storage-add-row.json` | `public/components/writers/storage/google-cloud-storage/google-cloud-storage-add-row.png` | `components/writers/storage/google-cloud-storage/index.mdx`, Row Configuration, Add row |
| `writers-google-drive-authorize-account.json` | `public/components/writers/storage/google-drive/google-drive-authorize-account.png` | `components/writers/storage/google-drive/index.mdx`, Configuration, Authorize Account |
| `writers-google-sheets-authorize-account.json` | `public/components/writers/storage/google-sheets/google-sheets-authorize-account.png` | `components/writers/storage/google-sheets/index.mdx`, Configuration, Authorize Account |
| `writers-onedrive-add-row.json` | `public/components/writers/storage/onedrive/onedrive-add-row.png` | `components/writers/storage/onedrive/index.mdx`, Configuration, Add row |
| `writers-sftp-add-row.json` | `public/components/writers/storage/sftp/sftp-add-row.png` | `components/writers/storage/sftp/index.mdx`, Configuration, Add row |
| `writers-sftp-add-table-input.json` | `public/components/writers/storage/sftp/sftp-add-table-input.png` | `components/writers/storage/sftp/index.mdx`, Configuration, Add Table Input (in the row) |
| `writers-storage-api-new-access.json` | `public/components/writers/storage/storage-api/storage-api-new-access.png` | `components/writers/storage/storage-api/index.mdx`, Prepare API Token, Buckets with write access (production branch) |
| `writers-storage-api-add-row.json` | `public/components/writers/storage/storage-api/storage-api-add-row.png` | `components/writers/storage/storage-api/index.mdx`, Add Tables, first step |

node <plugin>/skills/docs-clip/scripts/capture-states.mjs notes/components/shots/writers-dropbox-add-table-input.json
cp /tmp/keboola-clips/writers-dropbox-add-table-input/ring-frames/g009.png public/components/writers/storage/dropbox/dropbox-add-table-input.png

## Removed

- `public/components/writers/other/azure-event-hub/add-row-modal.png`: text names Name, Description, Add Row; project name
- `public/components/writers/other/azure-event-hub/add-row.png`: pre-2026 UI; replaced by the ringed still `azure-event-hub-add-row.png`
- `public/components/writers/other/azure-event-hub/add-table-modal.png`: text names Source and Add Input; project name
- `public/components/writers/other/azure-event-hub/add-table.png`: pre-2026 UI; replaced by the ringed still `azure-event-hub-add-table-input.png`
- `public/components/writers/other/azure-event-hub/config.png`: text names the fields and Save; partial live connection string; project named after a person
- `public/components/writers/other/azure-event-hub/row-save.png`: text names Mapping Mode and Save; name
- `public/components/writers/other/yourpass/inputmapping.png`: pre-2026 UI; replaced by the ringed still `yourpass-add-table-input.png`
- `public/components/writers/other/yourpass/row.png`: colleague e-mail and name; the ringed still moved to Add Table Input
- `public/components/writers/other/yourpass/yourpass_auth.png`: the text lists the fields; name
- `public/components/writers/storage/aws-s3/aws-s3-1.png`: 2019 UI; text names bucket and keys; photo avatar, name
- `public/components/writers/storage/aws-s3/aws-s3-2.png`: pre-2026 UI; replaced by the ringed still `aws-s3-add-row.png`
- `public/components/writers/storage/aws-s3/aws-s3-3.png`: 2024-25 config page; the ringed still moved under the External ID step
- `public/components/writers/storage/aws-s3/aws-ui-1.png`: third-party, wrong: IAM Add user no longer has the Programmatic access type
- `public/components/writers/storage/dropbox/dropbox-1.png`: pre-2026 UI; replaced by the ringed still `dropbox-add-table-input.png`
- `public/components/writers/storage/google-cloud-storage/add-row-gcs.png`: pre-2026 UI; replaced by the ringed still `google-cloud-storage-add-row.png`
- `public/components/writers/storage/google-cloud-storage/authorization-gcs.png`: pre-2026 UI; replaced by the ringed still `google-cloud-storage-authorize-account.png`
- `public/components/writers/storage/google-cloud-storage/new-row-gcs.png`: Add row dialog; text names its fields
- `public/components/writers/storage/google-cloud-storage/row-config-gcs.png`: text names the parameters; name in Versions
- `public/components/writers/storage/google-drive/google-drive-1.png`: Add Table wizard; e-mail fragment behind the backdrop; the ringed still moved to Authorize Account
- `public/components/writers/storage/google-drive/google-drive-2.png`: wizard step named in the text; e-mail fragment
- `public/components/writers/storage/google-drive/google-drive-3.png`: wizard step named in the text; e-mail fragment
- `public/components/writers/storage/google-sheets/google-sheets-1.png`: Add Table wizard; e-mail fragment behind the backdrop; the ringed still moved to Authorize Account
- `public/components/writers/storage/google-sheets/google-sheets-2.png`: wizard step named in the text; e-mail fragment
- `public/components/writers/storage/google-sheets/google-sheets-3.png`: wizard step named in the text; e-mail fragment
- `public/components/writers/storage/onedrive/onedrive-01.png`: pre-2026 UI; replaced by the ringed still `onedrive-add-row.png`
- `public/components/writers/storage/onedrive/onedrive-02.png`: Add table dialog; text names it
- `public/components/writers/storage/onedrive/onedrive-03.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs an authorized configuration with a workbook, which needs a real Microsoft account (2026-11-30).
- `public/components/writers/storage/onedrive/onedrive-04.png`: third-party Microsoft picker with an account e-mail and names
- `public/components/writers/storage/onedrive/onedrive-05.png`: text names File Name, Drive ID, File ID; name
- `public/components/writers/storage/onedrive/onedrive-06.png`: text names Load Worksheets; name
- `public/components/writers/storage/onedrive/onedrive-07.png`: list of sheet names; text says click the name
- `public/components/writers/storage/onedrive/onedrive-08.png`: filled worksheet fields; text names them; name
- `public/components/writers/storage/onedrive/onedrive-09.png`: text names Save; name
- `public/components/writers/storage/onedrive/onedrive-10.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs an authorized configuration with a workbook, which needs a real Microsoft account (2026-11-30).
- `public/components/writers/storage/onedrive/onedrive-11.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs an authorized configuration with a workbook, which needs a real Microsoft account (2026-11-30).
- `public/components/writers/storage/onedrive/onedrive-12.png`: dialog; text names Path and Create
- `public/components/writers/storage/onedrive/onedrive-13.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page): it needs an authorized configuration with a workbook, which needs a real Microsoft account (2026-11-30).
- `public/components/writers/storage/onedrive/onedrive-14.png`: dialog; text names Name and Create
- `public/components/writers/storage/sftp/newrow.png`: pre-2026 UI; replaced by the ringed still `sftp-add-row.png`
- `public/components/writers/storage/sftp/rowconfig.png`: colleague name; the ringed still moved to Add Table Input
- `public/components/writers/storage/sftp/sampleconfig.png`: text lists the fields; a private-key string, a host IP and a name in frame
- `public/components/writers/storage/storage-api/storage-api-1.png`: old UI; the screen needs what project 264 cannot give (VERIFY on the page). The API token settings page exists only outside a development branch, and its token list shows creator names, so a new capture needs the creator column redacted. The page text still sends readers to **Users & Settings**; on 2026-11-30 the place was **Project settings**, with a **New Token** button. Replaced on 2026-12-09 by `storage-api-new-access.png`, a still of the New Token form only.
- `public/components/writers/storage/storage-api/storage-api-2.png`: text names region and token field; photo avatar, name
- `public/components/writers/storage/storage-api/storage-api-3.png`: text says review the target project; avatar, name
- `public/components/writers/storage/storage-api/storage-api-4.png`: pre-2026 UI; replaced by the ringed still `storage-api-add-row.png`
- `public/components/writers/storage/storage-api/storage-api-5.png`: text names Table Name and Mode; name
