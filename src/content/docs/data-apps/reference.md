---
title: Apps reference
lastUpdated: 2026-12-09
slug: 'data-apps/reference'
description: Per-app settings, environment variables, data access, backend versions, and limits for Keboola apps.
redirect_from:
  - /components/data-apps/terminal-log-tab/
  - /data-apps/terminal-log-tab/
  - /data-apps/storage-access/
---

Technical reference for building and running Keboola apps — the settings, variables, and runtime behavior you'll reach for while developing.

**On this page:** [Environment variables](#environment-variables) · [Data access](#data-access) · [Backend versions](#backend-versions) · [App actions](#app-actions) · [Sleep and resume](#sleep-and-resume) · [Limits](#limits)

## Per-app settings

Each app has its own configuration.

| Setting | What it does |
|---|---|
| Authentication | Who can open the app — None, Basic, OIDC, GitHub, GitLab, or JumpCloud. See [Authentication](/data-apps/authentication/). |
| Code Source | Where the app's code comes from — inline **Code** or a **Git Repository**. |
| Backend version | The runtime image (Python version and, for Streamlit, the Streamlit version). See [Backend versions](#backend-versions). |
| Backend size | The compute allocated to the app (for example XSmall, Small); chosen on deploy. The hourly rate in time credits depends on the size and the framework. See [Apps pricing](/management/project/limits/#apps-pricing) and the [backend sizes](/management/project/limits/#apps-backend-sizes). |
| Auto-sleep | The inactivity timeout before the app suspends. See [Sleep and resume](#sleep-and-resume). |
| URL | The address where the app is served. You can add your own domain; see [Custom domains](/data-apps/custom-domains/). |
| Versioning | Draft vs production versions of the app, on the **Versions** tab. |
| Kai in the app | Gives the app its own read-only Kai token at the next deploy, for a Kai chat in the app. See [Add a Kai chat to your app](/data-apps/kai-chat/). |

## Environment variables

Sensitive values — API keys, tokens, passwords — should be stored as **secrets** in the app configuration, never written into your code. The platform also injects several variables automatically: `BRANCH_ID` (always set), `KBC_TOKEN` and `DATA_LOADER_API_URL` (with Data Loader), and `WORKSPACE_ID` / `QUERY_SERVICE_URL` / `KBC_WORKSPACE_MANIFEST_PATH` (with Storage Access). See the [runtime README](https://github.com/keboola/data-app-python-js/blob/main/README.md#environment-variables) for the full list.

| Variable | Notes |
|---|---|
| `KBC_TOKEN` | Storage token, **injected automatically**. Reserved — do not set it yourself, and keep it server-side. |
| `KBC_URL` | Storage API URL for the current stack, **injected automatically**. Pair it with `KBC_TOKEN` when creating the Storage client. |
| `DATA_LOADER_API_URL` | Address of the Data Loader API, **injected automatically** together with `KBC_TOKEN` when the app uses the Data Loader. Used by the runtime; you rarely need it directly. |
| `KBC_WORKSPACE_MANIFEST_PATH` | Path to the workspace manifest JSON file (contains `workspaceId`). Recommended source for the workspace ID. Set with Storage Access. |
| `WORKSPACE_ID` | ID of the provisioned workspace. Also in the manifest — prefer the manifest in new code. Set with Storage Access. |
| `BRANCH_ID` | Storage API branch ID of the project. |
| `KBC_APP_PUBLIC_URL` | The app's primary URL. It is the Keboola address until you make a [custom domain](/data-apps/custom-domains/#make-a-domain-the-primary-url) primary. It changes, with one restart, when you make a custom domain primary or reset it. |
| `QUERY_SERVICE_URL` | URL of the Query Service API (stack-specific). Set with Storage Access. |
| `KAI_ENABLED` | Set when **Kai in the app** is on. See [Add a Kai chat to your app](/data-apps/kai-chat/). |
| `KAI_STORAGE_API_TOKEN` | The app's own Kai token, valid for 90 days and renewed at each deploy. Set with **Kai in the app**. Keep it server-side. |

### Secrets

Add secrets as key-value pairs in the app configuration. The `#` prefix marks a value as a secret (encrypted at rest). Keboola makes secrets available as environment variables when your app starts: the `#` prefix is stripped and the **variable name** is uppercased. For example, `#my-custom-var` becomes `MY_CUSTOM_VAR` — the `#` is removed, dashes become underscores, and the name is uppercased. The value itself is passed through unchanged.

### Write an app for several hosts

An app can answer on several hosts at once: its Keboola address and any [custom domain](/data-apps/custom-domains/). Keboola routes every host to the app. `KBC_APP_PUBLIC_URL` holds only the primary URL, so write the app to work on any host:

- Use relative URLs for links, redirects and assets.
- When you need an absolute URL, build it from the `X-Forwarded-Host` and `X-Forwarded-Proto` request headers. <!-- VERIFY(platform): the design states that `X-Forwarded-Host` carries the real host on the custom-domain path only; confirm it also does on the `.hub` path. -->
- Don't hard-code a base URL. Use `KBC_APP_PUBLIC_URL` only for values that must name the primary URL, such as an OAuth issuer.
- Cookies are tied to the host that set them. Don't set a `Domain` attribute.
- If your framework checks the host or origin of a request, add the custom domain to its allowed list. This covers Django `ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS`, CORS settings and WebSocket origin checks.

When the primary URL changes, so does everything your app builds from `KBC_APP_PUBLIC_URL`: an OAuth issuer or resource URL, or a webhook address. Connectors and integrations set up on the old address must be created again on the new one.

## Backend versions

When deploying an app, you select a **backend version** — the runtime image — in the deploy wizard. For **Python/JS** apps it looks like this:

```
1.6.1 - Python 3.11 + JavaScript (Node 20, Bun 1.3)
```

- **Backend version** (`1.6.1`): the release of the base image that runs your app.
- **Python / Node / Bun versions**: the interpreters available to your code.

Python/JS apps bring their own dependencies from the repository, installed on deploy by the repo's own `keboola-config/setup.sh`: `pyproject.toml` for Python with [uv](https://docs.astral.sh/uv/), `package.json` for Node. There is no pre-installed package list to depend on. [App structure](/data-apps/build-locally/#app-structure) links the skill's templates and its reference for `keboola-config/`, and [The app doesn't start](/data-apps/troubleshooting/#the-app-doesnt-start) covers a failing install step.

Building a **Streamlit** app? Its backend versions, supported Python variants, and the pre-installed package list live in the [Streamlit section](/data-apps/streamlit/#backend-versions).

## Data access

Apps read and write Keboola data three ways: a one-time load via **Input Mapping**, on-demand reads via the **Storage API**, and real-time SQL via **Storage Access**.

### Input Mapping

If you configure **Input Mapping**, Keboola loads selected tables into the container before your app starts. Read them as CSV files:

```python
import pandas as pd

# File path pattern: /data/in/tables/<table-name>.csv
df = pd.read_csv("/data/in/tables/my_table.csv")
```

Input Mapping data is loaded once at startup. To get fresh data, redeploy the app, [start it from a flow](/data-apps/operate/#start-the-app-from-a-flow) after the tables change, or use the Storage API at runtime.

### Storage API at runtime

To fetch up-to-date data without redeploying, use the Keboola Storage API. Exporting a table is an asynchronous job, so use the official client rather than calling the endpoint by hand — it handles the export job, download, and paging for you:

```python
import os
import pandas as pd
from kbcstorage.client import Client

client = Client(os.environ["KBC_URL"], os.environ["KBC_TOKEN"])  # KBC_TOKEN is injected automatically

client.tables.export_to_file(table_id="in.c-main.my_table", path_name=".")
df = pd.read_csv("my_table")
```

For the full API, see the [Keboola Storage Python Client documentation](https://developers.keboola.com/integrate/storage/python-client/).

### Storage Access

Storage Access lets your app read from and write back to Keboola Storage tables in real time, over SQL through the Query Service.

:::note
Storage Access works on both **Snowflake** and **BigQuery** backends. The SQL examples below use Snowflake identifier quoting (`"bucket"."table"`); on BigQuery, identifier quoting and table naming differ — see [BigQuery backend](#bigquery-backend).
:::

**Enable it:** in **Project Settings > Features**, activate **Storage Access**. Then, in the app's **Advanced Settings > Storage Access**, click **+ Add Writable Table** and select the buckets/tables the app may read and write (`SELECT`, `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`). All selected tables must exist before you deploy. Managing configs via the Storage API? The same selection is expressed under `storage.output.tables` with `"unload_strategy": "direct-grant"` per table.

**Read data** with the [keboola-query-service](https://pypi.org/project/keboola-query-service/) client (also on npm as [@keboola/query-service](https://www.npmjs.com/package/@keboola/query-service)):

```python
import json
import os
from keboola_query_service import Client

branch_id = os.environ["BRANCH_ID"]
query_service_url = os.environ["QUERY_SERVICE_URL"]
with open(os.environ["KBC_WORKSPACE_MANIFEST_PATH"]) as f:
    workspace_id = json.load(f)["workspaceId"]

client = Client(base_url=query_service_url, token=os.environ["KBC_TOKEN"])

results = client.execute_query(
    branch_id=branch_id,
    workspace_id=workspace_id,
    statements=['SELECT * FROM "in.c-main"."customers" LIMIT 1000'],
)
```

**Write data** with standard SQL (`INSERT` / `UPDATE` / `DELETE` / `TRUNCATE`) via `execute_query`. The Query Service refreshes table metadata automatically after writes.

:::caution
The Query Service accepts raw SQL and does not support parameterized queries. Validate and sanitize every untrusted value before interpolating it into a statement (coerce types, use allowlists for string values). `TRUNCATE` cannot be undone.
:::

**How it works:** enabling Storage Access provisions an ephemeral **workspace** (a database user with the granted permissions). A fresh workspace is created each time the app starts, wakes from sleep, or is redeployed, and is deleted when the app is deleted — so permission changes take effect on the next start.

#### BigQuery backend

Setup, workspace lifecycle, environment variables, and the Query Service client are identical on BigQuery — only the SQL dialect differs. The Query Service passes SQL through to the backend unchanged (it does **not** translate dialects), so apply two rules to every query:

- **Quote identifiers with backticks**, as `dataset.table` (two parts). Do not prepend the Keboola stage (`in`/`out`) as a third segment — BigQuery resolves a three-part name as `project.dataset.table` and fails with an error like `The project <stage> has not enabled BigQuery`.
- **Use the mangled dataset name.** BigQuery dataset names cannot contain `.` or `-`, so every `.` and `-` in the bucket ID becomes `_` (`in.c-main` → `in_c_main`). Only the bucket (dataset) name is mangled — the table name keeps its original form.

```sql
-- ✅ Correct — dataset.table (two parts); either quoting style works
SELECT * FROM `in_c_main`.`customers` LIMIT 1000
SELECT * FROM `in_c_main.customers`  LIMIT 1000

-- ❌ Wrong — the Keboola stage `in` becomes a third (project) segment
SELECT * FROM `in`.`c-main`.`customers` LIMIT 1000
```

:::tip[Find the exact names in Storage]
Open the table in **Storage** and check its **Overview** tab — it shows the **Dataset Name** and **Table Name** to use in queries. To discover names dynamically at runtime, query `INFORMATION_SCHEMA.SCHEMATA`.
:::

**Input Mapping vs Storage Access:**

| Aspect | Input Mapping | Direct Storage Access |
| --- | --- | --- |
| **Data freshness** | Snapshot at deploy time | Real-time, always current |
| **Data loading** | CSV files at `/data/in/tables/` | Query on demand via API |
| **Write capability** | None (read-only) | INSERT, UPDATE, DELETE, TRUNCATE |
| **Dataset size** | Limited by container memory | Virtually unlimited (pagination) |
| **Configuration** | Select tables in UI | Select tables + enable toggle |
| **Use case** | Static dashboards, reports | Interactive apps, data entry |

## Terminal log

The **Terminal Logs** tab provides an **almost real-time** view of the application's terminal logs (with a slight delay of a few seconds), for monitoring and troubleshooting.

![Screenshot - Hello World App](/data-apps/terminal-log.png)

- **Near real-time log display** — terminal output as it is generated, with a short delay.
- **Full log download** — download the complete log from the app's start with **Download logs**.
- **Log availability** — logs are accessible only while the app is running, and are deleted when it stops or pauses.

## App actions

Manage an app from the header and the **⋮** (More actions) menu on its page.

![A stopped app's header with Open and the ⋮ menu open over the Start button: Duplicate with Kai, Automate, Debug mode and Delete app](/data-apps/app-actions-menu.png)

- **Deploy** — starts an app that has never run. Once the deployment job finishes, open the app with **Open**.
- **Open** — on any app that has been deployed, opens the **Open app** dialog, whatever the app's authentication. The dialog shows the app's address with a copy button, then the hidden password with its own copy button. An app without a password gets a line saying why instead. The dialog's **Open app** button opens the app in a new tab.
- **Redeploy** — apply changes made in the app configuration (they take effect only after a redeploy).
- **Start** — starts a stopped or sleeping app with its current configuration.
- **Edit with Kai** — opens the Builder, where Kai changes the app in a draft. Shown on Python/JS apps with a Keboola-managed repository, to users who can edit the app, when Kai can build apps in the project.
- **Migrate to Python/JS with Kai** — on Streamlit apps, asks Kai to migrate the app to Python/JS. Shown to users who can edit the app, when Kai can build apps in the project and the stack offers Python/JS apps. [Migrate to Python/JS](/data-apps/streamlit/migrate-to-python-js/) walks through it.
- **Pause app** — puts a running app to sleep right away, before its inactivity timeout runs out. The configuration is kept, and the next visit or **Start** wakes the app. While the app is still starting, the item is **Cancel start** instead, which stops the start and keeps the deployed configuration.
- **Duplicate with Kai** — on apps with a Keboola-managed repository, opens a new Kai chat and asks Kai to copy the app. The request tells Kai to say what carries over and to wait for your confirmation.
- **Duplicate** — on all other apps, copies the app's code (or its repository and branch) and settings into a new app, which starts undeployed and gets its own address when you deploy it.
- **Automate** — creates a flow that starts the app on a schedule you pick. To add the app to a flow you already have, see [Start the app from a flow](/data-apps/operate/#start-the-app-from-a-flow).
- **Debug mode** — opens the app's configuration and its state as raw JSON in a full-screen editor, on the **Update Configuration** and **Update State** tabs. It doesn't run the app. A configuration saved there is a change like any other, and the app picks it up at the next **Redeploy** or **Start**. Saving the state doesn't create a configuration version.
- **Delete app** — stops the deployment and deletes its configuration.

Which of these the header and the **⋮** menu offer depends on the app's state and where its code lives, on your role in the project, and on whether Kai can build apps there. [Operate and update an app](/data-apps/operate/) walks through them in the order you meet them.

## Sleep and resume

The Suspend/Resume feature saves resources by putting your app to sleep after a period of inactivity.

- **Activity monitoring** — the app watches for HTTP requests and active WebSocket connections. If none occur for the configured period, it suspends. An inactive browser tab can still cause background activity; Chrome's Memory Saver can help prevent this.
- **Automatic resumption** — the next request wakes the app, except after a failed start (see below). The first request after waking may take slightly longer.
- **Cost efficiency** — you're billed only for the time the app was active or waiting to suspend.

If you open the URL of a sleeping app, the visit wakes it and shows a page headed **Starting** and the app's name (or **Starting your application**).

If waking fails, an error page appears instead, with an exception ID. If it has a **Technical details** section, open it to see the reason.

<!-- Checked 2026-12-15: the same template folder's spinner.gohtml heads the starting page "Starting" and the app's name, or "Starting your application" when the name is missing. Checked 2026-12-09: keboola/keboola-as-code main, internal/pkg/service/appsproxy/proxy/pagewriter/template/error.gohtml (redesigned in August 2026) has a "Technical details" disclosure and no Show More link. VERIFY(Nikita): confirm the redesigned page is what a failed wakeup shows on the stacks, then shoot it with a ring on Technical details. -->

If a deploy or start of a stopped or sleeping app fails, Keboola stops trying, and visits no longer wake the app. Its URL shows a page headed **This app is not running** instead, which tells visitors to contact the app's maintainer. The app's page in Keboola warns that it "was disabled because it failed to start automatically multiple times", though one failed start is enough. It stays off until someone fixes the cause and starts it by hand with **Start**, which turns waking on visits back on (`kbagent data-app deploy` starts it from a terminal); [Troubleshooting](/data-apps/troubleshooting/#sleeping-and-waking) explains how to find the cause. A failed **Redeploy** of a running app doesn't disable it: the previous version keeps running.

When you **Deploy**, a wizard prompts for the backend version, the backend size and the auto-sleep timeout (five minutes to 30 days; default 15 minutes). **Redeploy** opens the same wizard with the app's current values in a collapsed **Deploy settings** section; expand it to change them. **Start** starts a stopped or sleeping app right away with those saved values and opens the wizard only when Kai has undeployed drafts of the app. [Pay-as-you-go](/management/payg-project/) projects have no backend size field.

![The Redeploy wizard of a running app, with the Deploy settings section collapsed to its summary: 1.18.0 · XSmall · Sleeps after 15 minutes](/data-apps/redeploy-wizard.png)

## Debugging app deployment

If the app deployment job fails, you can see the logs from its container in the event log of the deployment job. For example, there may be a conflict with the specified packages:

```text
Failed to build fbprophet
ERROR: Could not build wheels for fbprophet, which is required to install pyproject.toml-based projects
./run.sh: line 39: streamlit: command not found
```

<!-- VERIFY(Nikita): no picture of where the deployment job's event log is. The old screenshot was a 2023 job page from another stack. The screenshot project's development branch has no Data Apps page, and causing a failed deployment is not allowed. Shoot a ringed still of a failed deploy job's events in a project that has one. -->

## Limits

Storage Access has the following limitations:

- **No column-level permissions on the grant** — granting access to a table grants read/write on all its columns. To limit the rows and columns that the signed-in users of an app can read, use [row-level and column-level security](/storage/row-level-security/set-up/#apply-policies-to-a-data-app); a governed app can only read.
- **Permission changes require app restart** — adding or removing tables takes effect on the next app start (deploy, redeploy, or wake from sleep).

---

**Next:** [Streamlit apps →](/data-apps/streamlit/)
