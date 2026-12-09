---
title: Data Gateway
lastUpdated: 2026-11-30
description: 'Share Storage tables read-only with BI tools through a Snowflake reader account: setup, loading data, privileges for dedicated Snowflake accounts, and limits.'
slug: 'components/applications/data-gateway'
redirect_from:
    - /applications/data-gateway/
---

This application allows you to share data in read-only mode with third-party BI and visualization tools.

<!-- How-to-type page. Source: this page as it was before the 2026-11-19 rework (screenshots from October 2025). Text reshaped into tasks; facts not re-checked against the component. -->

Data Gateway utilizes Snowflake's reader account technology, which creates a separate read-only account allowing users to directly access Snowflake tables without granting permissions to the original Snowflake database.

As the application uses Snowflake database backend, there are a couple of prerequisites to be met:

- The project must be using Snowflake database backend to support reader account creation.
- The tool accessing the data must support Snowflake as a data source.
- The tool accessing the data must support [Key-pair authentication](https://docs.snowflake.com/en/user-guide/key-pair-auth).
- On a dedicated Snowflake backend, the Keboola root user needs additional privileges before you can use Data Gateway. Your Snowflake account admin sets them up as described in [Grant privileges on a dedicated Snowflake account](#grant-privileges-on-a-dedicated-snowflake-account).

## Set up the read-only workspace

**Goal:** create the reader account workspace that the BI tool will connect to.

1. [Create a new configuration](/components/configurations/#create-a-configuration) of the **Data Gateway** application.
2. The first step is to set up a reader account workspace that will be used for sharing the data by clicking the **Set Up Credentials** button.

   <!-- VERIFY(Nikita): this step needs a ringed screenshot of Set Up Credentials. The old one (2025 top-navigation UI, a photo avatar, an internal project) was removed on 2026-11-30; Data Gateway configurations do not open in the screenshot project's development branch (the page redirects to the dashboard), so no new one could be taken. -->

3. A new key-pair is immediately generated and displayed. It is important to download the private key and keep it in a safe place as it is shown only once.
4. After downloading the private key, click the **Create Read-Only Workspace** button to create the reader account workspace with the generated public key.

**Result:** you are then presented with the credentials for the reader account workspace. You can access the credentials (excluding the private key) later on from the right side menu by clicking the **Database Credentials** menu item.

<!-- VERIFY(Nikita): the 2025 screenshots labelled this menu item Database credentials (lower-case c); not re-checked, the configuration in the screenshot project has no credentials. -->

## Add tables to share

**Goal:** choose the tables the gateway shares, and how each one is loaded.

1. To add data to be shared by the Data Gateway, click the **Add Row** button.

   <!-- VERIFY(Nikita): this step needs a ringed screenshot. The old one (2025 UI, photo avatar) was removed on 2026-11-30; it showed the button as Add Row under Tables, and the Developer Portal uiOptions of keboola.app-data-gateway include genericDockerUI-rows. The button appears only after Set Up Credentials, which the screenshot project cannot do in its development branch. Check the label in today's UI. -->

2. Select the table you want to add and click the **Create** button.

3. You'll be redirected to the table detail page. Here you can configure how the table will be shared by the Data Gateway.

   - **Database table name** - the name of the table in the Snowflake database.
   - **Load type** - the component supports four load types:
     - **Full load (Clone)** - clones the entire table to the read-only workspace (including the data types).
     - **Full load (Copy)** - replaces all existing table rows in the read-only workspace (allows changing the data types).
     - **Incremental load** - inserts new rows into the table in the read-only workspace. If a primary key is defined on the table, the data are [upserted](https://en.wikipedia.org/wiki/Merge_(SQL)). If no primary key is defined, the data are inserted.
       - **Manual** - the data that has been added or updated in selected time period will be fetched.
       - **Automatic** - the data that has been added or updated since the last run of the component will be fetched.

   Following modifications are **not** available for **Full load (Clone)** load type.

   - **Data filter** - you can filter the data to be loaded by adding a value filter on a column and/or by selecting only rows updated in a selected time period.
   - **Primary key** - you can specify the primary key of the target table. Primary key is required for the incremental loads for deduplication, otherwise the data will be appended.
   - **Columns**
       - **Column Name** - the name of the column in the Snowflake database.
       - **Data Type** - the data type of the column in the Snowflake database. If [typed table](/storage/tables/data-types/) is selected, you can use only the data type defined in Storage, or set the data type to **IGNORE** to exclude the column from loading.
       - **Nullable** - whether the column is nullable.
       - **Default value** - the default value of the column.

4. Changes to columns need to be confirmed by clicking the **Save** button.
5. You can add additional tables to the Data Gateway by clicking the **Add Row** button from the main configuration page.

Alternatively, you can add all tables from existing [Snowflake Writer](/components/writers/database/snowflake/) configuration by selecting **Import Snowflake Writer Tables** tab, selecting the existing configuration from a dropdown and clicking the **Create** button.

This is especially helpful when you are migrating from Snowflake Writer to Data Gateway, as all the tables, columns and settings will be pre-filled.

**Result:** the configuration lists the tables to share. They reach the read-only workspace when you load the data.

## Load data

**Goal:** load the tables into the read-only workspace, where the BI tool reads them.

1. To load the selected tables and columns to the read-only workspace, click the **Run Component** button on the main configuration page.

   <!-- VERIFY(Nikita): this step needs a ringed screenshot of Run Component; the old one (2025 UI, photo avatar) was removed on 2026-11-30. Blocked: Data Gateway does not open in the screenshot project's development branch, and Run Component is enabled only after Set Up Credentials. -->

2. You can load data only for a selected table if you click the **Run Component** button on the table detail page.

**Result:** the loaded tables are in the read-only workspace, and a tool that connects with the workspace credentials can read them.

## Clean up the workspace

**Goal:** remove previously loaded tables from the read-only workspace.

1. If you need to clean the workspace and remove previously loaded tables, you can do so by clicking the **Clean up workspace** menu item on the right side.

   <!-- VERIFY(Nikita): this step needs a ringed screenshot of Clean up workspace; the old one (2025 UI, photo avatar) was removed on 2026-11-30. Blocked: the item appears only after Set Up Credentials, and Data Gateway does not open in the screenshot project's development branch. -->

**Result:** this operation removes all **tables** and **views** from the workspace schema. However, **stored procedures** and **user-defined functions (UDFs)** are not removed and will persist. This is because Keboola does not create these objects, so it does not manage or remove them. If you need to remove these objects, you must drop them manually.

:::caution
Cleaning up all tables will also remove those loaded by every other configuration using the same read-only workspace.
:::

## Copy a configuration

**Goal:** get a second configuration that loads into the same read-only workspace.

1. You can copy the configuration to create a new configuration with the same settings by clicking the **Copy configuration** button on the main configuration page.

   <!-- VERIFY(Nikita): this step needs a ringed screenshot of Copy configuration in the right-hand panel; Data Gateway does not open in the screenshot project's development branch. -->

**Result:** the new configuration will be created with the same settings as the original configuration and will be using the **same read-only workspace**. That means that the new configuration will be loading data into the same workspace as the original configuration. And resetting the Key Pair Authentication will affect all configurations using the same reader account workspace (all will be sharing the same credentials).

Using multiple configurations with the same reader account workspace can be useful if you want to load different data into the same workspace in different frequencies.

## Grant privileges on a dedicated Snowflake account

:::note[For the Snowflake account admin]
This part is for whoever administers the Snowflake account, with the `ACCOUNTADMIN` role. It applies only to projects on a dedicated Snowflake backend, where these grants must be in place before the first task on this page works. If you do not administer the account, hand this section to your admin or to [Keboola Support](/management/support/).
:::

**Goal:** let the Keboola root user create reader accounts and share data into them.

Before you can use Data Gateway with a dedicated Snowflake backend, the Keboola root user (typically named `KEBOOLA_STORAGE`) needs additional privileges. These privileges allow the root user to create reader accounts and share data into them.

### Who can set up these privileges

- **Bring-Your-Own-Database (BYODB) customers**: You can set up the privileges yourself if you have access to the Snowflake `ACCOUNTADMIN` role, or you can contact [Keboola Support](/management/support/) for assistance.
- **Keboola-Brings-Database (KBDB) customers**: You must contact [Keboola Support](/management/support/) as you don't have access to the `ACCOUNTADMIN` role.

### Required privileges

A user with `ACCOUNTADMIN` permission needs to run the following SQL commands in your Snowflake account. Replace `KEBOOLA_STORAGE` with your actual Keboola root user name if it's different:

```sql
GRANT CREATE SHARE ON ACCOUNT TO ROLE KEBOOLA_STORAGE WITH GRANT OPTION;
GRANT MANAGE SHARE TARGET ON ACCOUNT TO ROLE KEBOOLA_STORAGE WITH GRANT OPTION;
GRANT CREATE ACCOUNT ON ACCOUNT TO ROLE KEBOOLA_STORAGE;
```

### How to identify missing privileges

If you try to set up Data Gateway without these privileges, you'll see an error message like this:

```
Insufficient privileges to create reader account for ROOT user "SAPI_PROD".
```

This error indicates that the required grants need to be applied before you can continue.

**Result:** with the grants in place, Data Gateway can create the reader account, and the error above no longer appears.

### Reader account limits

Snowflake sets a default limit of 20 reader accounts per single Snowflake account. If you plan to create Data Gateway configurations in multiple organizations, you may want to request a higher limit from Snowflake support. Each organization uses one reader account.
