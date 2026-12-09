---
title: dbt Cloud
lastUpdated: 2026-11-30
description: Trigger dbt Cloud jobs from Keboola and extract data from the dbt Cloud API with two dedicated components.
slug: 'transformations/dbt/cloud'
---

dbt Cloud is supported via dedicated components. You can find them in the menu section **Components**. To set one up,
open the component, for example **dbt Cloud Job Trigger**, and click **Create Configuration**:

![Screenshot - The dbt Cloud Job Trigger component with Create Configuration marked](/transformations/dbt/cloud/dbt-cloud-create-configuration.png)

*   `kds-team.ex-dbt-cloud-api` for extracting data from dbt Cloud API

*   `kds-team.app-dbt-cloud-job-trigger` for triggering a dbt Cloud job remotely, and optionally, wait for the job results. In that case, the component stores artifacts as well.


## dbt Cloud Trigger

To authorize the component, enter your **Account ID**, **Job ID**, and **API Key**. **Cause** is required too: a string
sent along with the job trigger request, `Triggered from Keboola` by default. Optionally, select **Wait for result**
and set the **Max wait time**.
<!-- Checked 2026-12-09: Developer Portal configurationSchema of kds-team.app-dbt-cloud-job-trigger and the component README: Account ID, Job ID, API Key and Cause are required (Cause defaults to "Triggered from Keboola"); Wait for result, Max wait time, DBT Cloud URL and Don't store artifacts are the other fields. The table columns match src/mapping.py. -->

The component generates a status table called `dbt_cloud_trigger` storing the job trigger API response, with the
columns `id`, `trigger_id`, `account_id`, `environment_id`, `project_id`, `job_definition_id`, `status`,
`dbt_version`, `git_branch`, `git_sha` and `status_message`, among others.

When **Wait for result** is selected, the component polls the status until the job ends. The component has a default wait time limit that can be optionally set to a different time. When the option **Wait for result** is used, the component extracts artifacts, stores them in the file storage, and additionally, produces a job result API call table, `dbt_cloud_run`, with the columns `id`, `trigger_id`, `account_id`,
`project_id`, `job_definition_id`, `status`, `git_branch`, `git_sha`, `status_message`, `created_at` and `updated_at`,
among others.

Both tables can be found in Storage, or accessed directly from the job detail.

Artifacts can be found in [**Storage → Files**](/storage/files/). Search by tag (component type or configuration ID):

`tags:"componentId-kds-team.app-dbt-cloud-job-trigger"`

**Tip:**: Those files can be also easily [retrieved externally via the API](https://api.keboola.com/?service=storage#get-/v2/storage/branch/-branchId-/files) or from an integrated Jupyter workspace for further analysis.

*Note: Please keep in mind that the base URL of the API call depends on the stack you are using: US vs. Azure EU vs. EU central.*

## dbt Cloud API Source Component

The purpose of this data source connector is to extract and store the [dbt Cloud API](https://docs.getdbt.com/dbt-cloud/api-v2) information (data is stored incrementally) for the following endpoints:

*   accounts

*   projects

*   jobs

*   runs

*   run\_artifacts


To configure the source connector, enter the API token and select a default configuration.

You can access the data from Storage, or directly from the job detail screen.

***Note:** The data source connector utilizes our powerful Generic Extractor. In case you want to customize the extraction, select just some endpoints, etc. You can switch to the JSON schema and edit the configuration manually.*
