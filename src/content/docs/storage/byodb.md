---
title: Bring Your Own Database (BYODB)
lastUpdated: 2026-11-19
description: 'Host your Keboola project data in your own Snowflake or BigQuery account: access from outside, backend sizes, rules for Keboola-created objects, and limits.'
slug: 'storage/byodb'
---

In some instances, you can use your own Snowflake/BigQuery account to host data from Keboola. Currently, this option is only supported for the Snowflake and BigQuery backends.  

<!-- Reference-type page. Source: this page as it stood on main; only the introduction and the section map are new. Structure checked 2026-11-19, facts not re-verified. -->

With BYODB, the Storage of your Keboola project lives in a Snowflake or BigQuery account that your organization owns. Use it when you want the project's data in your own account, for example so that your own users and tools can read it there through the read-only role described below.

## This section

- [Connect your own BigQuery](/storage/byobq/): create the Google Cloud folder, project, service account and bucket, and register them in Keboola.
- [External Datasets](/storage/byodb/external-buckets/): read data that already sits in your warehouse as a read-only bucket, and [register and use one](/storage/byodb/external-buckets/register/).
- [Import a Snowflake share](/storage/byodb/snowflake-secure-data-sharing/): create a database from a share of another Snowflake account and register its schema as an external dataset.
- [BigQuery policy tags](/storage/byodb/bigquery-policy-tags/): keep the column protection of BigQuery policy tags on the copies Keboola makes within your backend, set policy tags on columns from Keboola, and [enable it](/storage/byodb/bigquery-policy-tags/enable/).

The rest of this page lists what to know about each backend: access from outside, backend sizes, the rules for objects Keboola creates, and limits.

## Snowflake
For the integration to work, your Snowflake account must be accessible from a subset of [our IP addresses](/components/ip-addresses/).

***Note:** [SCIM](https://docs.snowflake.com/en/user-guide/scim-intro) authentication (AAD, Okta) is not supported.* 

### Accessing Data in Keboola from Outside
To access Keboola-managed data, you should use only the provided roles and avoid granting permissions on Keboola-managed resources.

#### Read-only access to project storage
If your project has the [read-only input mapping](/transformations/mappings/input/#read-only-input-mapping) feature enabled, then a role `KEBOOLA_<PROJECT_ID>_RO` (for example `KEBOOLA_5762_RO`) is provided for each project. 
This role grants read-only access to all the schemas and tables in the project. You can assign this role to any of your roles or users to allow access to the project's storage.

#### Read-only access without granting roles in Snowflake
To access data without granting roles in Snowflake, use the [transformation workspaces](/workspace/) feature. The user created for each workspace is automatically assigned the role mentioned above.
This method is effective even if you *do not* use your own Snowflake account.

### Dynamic Backends Size for BYODB Snowflake
For dynamic backends, you must have one Snowflake warehouse for each backend size. The sizes of these warehouses (small, medium, and large in Keboola) are independent and 
can vary (XSmall, Small, and XLarge). Setting up the warehouses with an [aggressive AUTO_SUSPEND value](https://docs.snowflake.com/en/user-guide/warehouses-considerations#automating-warehouse-suspension), 
possibly as low as [1 second](https://docs.snowflake.com/en/sql-reference/sql/alter-warehouse), is recommended. 

### Rules for Accessing Snowflake Objects Created by Keboola
* Do not modify grants of any resource prefixed with `KEBOOLA_` (`SAPI_` for `https://connection.keboola.com` stack), unless explicitly approved by Keboola on a case-by-case basis. 
* Do not modify the root role created when registering the backend.
* Do not modify the warehouse created when registering the backend.
* Do not modify the user created when registering the backend.
* Do not modify the project databases (`KEBOOLA_<PROJECT_ID>`).
  * Particularly, do not change ownership of the database or grant future permissions on objects in the database.
* Do not modify the schemas in a project database.
  * Particularly, do not change ownership of the schemas or grant future permissions on objects in those schemas.
* Do not modify the tables in schemas. 
* Do not grant future permissions on tables.
* If the dynamic backends feature is enabled, do not change the backends created when enabling the feature.
* If the read-only input mapping feature is enabled, the role name is `KEBOOLA_<PROJECT_ID>_RO`.
  * You can grant this role to any of your roles or users. They will get read-only access to the data stored in a project's storage.
  * Granting new tables and schemas and even linked buckets is handled automatically by Storage API.

### Schema of Objects in Snowflake Account Used as Keboola Backend

![Snowflake account schema](/storage/byodb/schema.png)

## BigQuery policy tags
If you protect columns with BigQuery policy tags, Keboola can keep that protection on the copies it makes within your
BigQuery backend, and you can set, change and remove a column's policy tag from Keboola. See
[BigQuery policy tags](/storage/byodb/bigquery-policy-tags/).

## BigQuery Limitations
Google Cloud Computing services, including BigQuery, have introduced several limitations on their services, impacting Keboola, especially for customers using their own BigQuery or
Google Cloud Storage as storage backends. These limitations require careful management.

Some limits are flexible (soft limits) and may be adjusted based on your contract with Google.

### Number of Projects
When you reach **20** projects, a ticket must be submitted to Google Support. They will then decide whether to increase the project limit or deny the request.

Keboola generates one GCP project per Keboola project, plus one main project for oversight, allowing up to 19 Keboola projects (+1 for management).

### Number of Service Accounts
Service accounts serve various purposes. Each project contains at least one service user. 

Each project typically has at least one service user, limiting the number of workspaces/sandboxes to 99 at a time. [Workspaces](/workspace/), 
essential for tasks like transformations in Keboola, are created and then deleted post-use, impacting the service account limit only during the transformation job runtime.

By default, you can have up to **100** service accounts per project to control resource access. You may request an increase in this quota if needed. For more information, see 
[Create service accounts  |  IAM Documentation  |  Google Cloud](https://cloud.google.com/iam/docs/service-accounts-create#:~:text=By%20default%2C%20each%20project%20can,a%20quota%20increase%20if%20necessary.).

----

Additional BigQuery backend limits can be found here: [BigQuery API Quotas and Limits](https://cloud.google.com/bigquery/quotas#api_request_quotas).

---

**Next:** [Connect your own BigQuery →](/storage/byobq/)
