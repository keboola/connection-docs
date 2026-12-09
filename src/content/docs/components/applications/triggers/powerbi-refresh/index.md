---
title: Power BI Refresh
lastUpdated: 2026-11-30
description: 'Refresh Power BI datasets at the end of a flow: authorize, find the dataset ID, and create one configuration per Power BI workspace.'
slug: 'components/applications/triggers/powerbi-refresh'
---



The Power BI Refresh application automatically triggers dataset refreshes in your [Power BI](https://powerbi.microsoft.com/) workspace. Add it to the end of your Keboola flow so that your dashboards are updated immediately after your data pipelines complete — no manual steps, no scheduled mismatches.

<!-- Reference-type page. Type declared in the 2026-11-19 section rework; the content is unchanged and was not re-checked against the component. -->

**Important:** Each Power BI Refresh configuration can only work with a single Power BI workspace. To refresh datasets in multiple workspaces, create a separate configuration for each workspace.

## Prerequisites

- OAuth2 authorization (Microsoft account with access to the target Power BI workspace)
- Dataset ID(s) from Power BI

## Authorization

[Create a new configuration](/components/configurations/#create-a-configuration) of the **PowerBI Refresh** application (its name in the component list) and authorize it using OAuth2. Click **Authorize Account** and sign in with the Microsoft account that has access to the Power BI workspace you want to refresh.

![Screenshot - Authorize Account in a PowerBI Refresh configuration](/components/applications/triggers/powerbi-refresh/powerbi-authorize.png)

## Create New Configuration

Once authorized, fill in the configuration parameters.

<!-- Checked 2026-12-09: Developer Portal (apps-api.keboola.com/apps/kds-team.app-powerbi-refresh) names the component PowerBI Refresh; its schema has tenant_id, titled Tenant ID (optional, external/B2B guest accounts only), ordered before PowerBI workspace. -->

- **Tenant ID (optional, external/B2B guest accounts only)**: leave it blank unless you authorized with an external (B2B guest) account. In that case, enter the Microsoft Entra tenant ID (GUID) or the domain name of the tenant that hosts the workspace. Set it before you load the workspace and dataset lists, because they list the tenant this field points at.
- **PowerBI workspace** — Enter the workspace ID (UUID) or use the **Load workspaces** button to select from available workspaces. Leave it blank, or set it to `Default Workspace`, to refresh a dataset that is not assigned to a workspace.
- **PowerBI datasets** — Enter the dataset ID (UUID) of the dataset to refresh. Use the **Reload dataset names** button to select from datasets available in the selected workspace. You can add multiple datasets to refresh them in sequence.
- **Wait for refresh jobs to finish** — Set to **Yes** to poll the refresh status after sending the request and wait until all refreshes complete. **No** (default) finishes as soon as the refresh requests are sent.

The following options apply when **Wait for refresh jobs to finish** is set to **Yes**:

- **Wait for all datasets to finish** — Set to **Yes** to end the job with an error if any dataset finishes with a failed status, preventing downstream processes from running on stale data. Default **No**.
- **Refresh job status polling interval(s)** — How often (in seconds) to check the refresh status. Default `30`.
- **Refresh job status polling timeout** — How long (in seconds) to keep polling before the component stops. Default `3600`. A maximum timeout is also set in the project settings.

## Finding Your Dataset ID

1. Open [Power BI Service](https://app.powerbi.com/).
2. Navigate to your workspace and open the dataset settings.
3. The dataset ID is the UUID in the browser URL: `app.powerbi.com/groups/{workspace-id}/datasets/{dataset-id}/details`.

Alternatively, use the **Reload Dataset Names** button in the configuration — this lists all datasets accessible with your credentials so you can select the correct one.

## Sample Configuration

```json
{
  "parameters": {
    "workspace": "27582307-ab04-4269-a6e7-4d1c803ba6ba",
    "dataset_list": [
      "3ad5e537-2352-43f2-a30e-14c6eb11712a"
    ],
    "wait": "Yes",
    "alldatasets": "No",
    "interval": 30,
    "timeout": 3600
  }
}
```

`dataset_list` is a flat array of dataset UUIDs. Note that `wait` and `alldatasets` are the strings `"Yes"` / `"No"`, not booleans.

## Output

The component produces log output showing when each dataset refresh was triggered and whether it succeeded. Detailed refresh history is also available directly in Power BI under **Semantic Model > Refresh history**.

## Notes

- Dataset credentials set in Power BI Desktop are not transferred when you publish a report to Power BI Online. You must re-enter them in Power BI Service under **Semantic Model > File > Settings > Data source credentials**.
- The component communicates with Power BI via the Microsoft Power BI REST API using OAuth2.
