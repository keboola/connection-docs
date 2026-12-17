---
title: How change data capture works
lastUpdated: 2026-12-17
slug: 'components/extractors/database/cdc'
description: 'How Keboola database connectors capture changes: Debezium log-based CDC for MySQL and PostgreSQL, native CDC tables for SQL Server, and timestamp-based fetching elsewhere.'
---

<!-- Explanation-type page. Facts checked 2026-12-17 against the component list (apps-api.keboola.com), the ex-db-mssql component README (8.14.0), and the MySQL CDC and PostgreSQL CDC component descriptions. Moved here from the CDC section of the database connectors overview. -->

Change data capture (CDC) finds the rows in a source table that changed since the last run and loads only those changes into Storage.
Keboola has three ways to do this. The database decides which of them you can use, and MySQL, PostgreSQL and SQL Server each offer both a query-based connector and a CDC method.

## Which method each database uses

| Database | Method | Connector | Built on | Captures hard deletes | Follows schema changes |
|---|---|---|---|---|---|
| MySQL, MariaDB, Amazon RDS, Aurora MySQL | Log-based | [MySQL CDC](/components/extractors/database/mysql/#mysql-log-based-cdc) | Debezium, reading the binlog | Yes | Mostly, without a full sync |
| PostgreSQL 10+ (public beta) | Log-based | [PostgreSQL CDC](/components/extractors/database/postgresql/#postgresql-log-based-cdc) | Debezium, reading logical replication (`pgoutput`) | Yes | Mostly, without a full sync |
| Microsoft SQL Server, Azure SQL | Native CDC tables | [Microsoft SQL](/components/extractors/database/microsoft-sql/#cdc-change-data-capture-mode), with **CDC Mode** turned on | SQL Server's own CDC feature, not Debezium | Yes | No |
| Oracle and other query-based connectors | Timestamp-based | [Standard database connectors](/components/extractors/database/sqldb/) with [incremental fetching](/components/extractors/database/#incremental-fetching) | Queries on an ordering column | No, soft deletes only | Not applicable: each run queries the table as it is |

:::note
Whether Keboola CDC runs on Debezium depends on the database. The MySQL CDC and PostgreSQL CDC connectors use Debezium. SQL Server CDC does not; it reads the change tables that SQL Server maintains itself.
:::

## The three approaches

- **Timestamp-based**: the connector queries the table for rows whose ordering column (a last-updated timestamp or a rising ID) is newer than the last run.
- **Trigger-based**: database administrators add triggers that copy every INSERT, UPDATE and DELETE into a change table, which a connector then queries.
- **Log-based**: the connector reads the database's own transaction log and replays the changes.

| CDC type | Pros | Cons | Keboola implementation |
|---|---|---|---|
| [**Timestamp-based**](/components/extractors/database/#incremental-fetching) | Low cost.<br/>Simple to use. | May increase the load on the database.<br/>Sees soft deletes only, not DELETE statements.<br/>The source tables need a suitable column. | Incremental fetching in the [standard database connectors](/components/extractors/database/sqldb/). |
| **Trigger-based** | Captures deletes.<br/>Customizable. | Execution overhead and extra load on production.<br/>Implementation overhead.<br/>Events may need to be replayed in downstream logic. | Query the change tables with a [standard database connector](/components/extractors/database/sqldb/). |
| [**Log-based**](#log-based-connectors) | No query load on production.<br/>Captures hard deletes.<br/>Fast. | Higher cost.<br/>May be more than a small use case needs. | [MySQL CDC](/components/extractors/database/mysql/) and [PostgreSQL CDC](/components/extractors/database/postgresql/). |

All of these connectors run in micro-batches: they run on a schedule, for example every five minutes, and do not stream each change the moment it happens.
Most ETL tools work this way. It covers most use cases at a much lower cost than true streaming replication.

## Log-based connectors

The MySQL CDC and PostgreSQL CDC connectors are built on the open-source project [Debezium](https://debezium.io/).
They differ in configuration options and behavior, because each database implements its log differently.

In general, they work like this:

- You choose how often they run (for example, every five minutes), so they run in micro-batches.
- The first run is a full sync using chunked direct queries.
- Each later run reads the database log from where the previous run stopped.
- Load types:
    - Append modes (Incremental, Full) capture every change and append it to the destination table (or replace the table). The result may need further processing to match the source.
    - Deduplicated modes (Incremental, Full) keep only the latest event for each row in a batch and upsert it into the destination (or replace the table). The result is a replica of the source.
- Most of them handle schema changes without forcing a full sync.

## SQL Server native CDC

The [Microsoft SQL](/components/extractors/database/microsoft-sql/#cdc-change-data-capture-mode) connector has a **CDC Mode** for tables that have CDC enabled on the server.
In that mode, it reads net changes through SQL Server's `cdc.fn_cdc_get_net_changes_*` functions instead of querying the table itself.

SQL Server fills its change tables from the transaction log, so this is close to log-based CDC, but Keboola reads the change tables, not the log.

- CDC must be enabled on the server for each table. Such tables show a `[CDC]` prefix in the table list.
- Only the default capture instance, named `<schema>_<table>`, is supported; one created with a custom `@capture_instance` name is not.
- The first run is a full sync, the same as standard incremental fetching.
- Schema (DDL) changes made after CDC was set up are not followed.
- If the configuration does not run within the server's CDC retention window, some changes are already gone. The run then fails with the message `The CDC LSN range is not available for capture instance <schema>_<table>`. To recover, delete the output table, clear the table's stored last fetched value and run it again. Don't switch the table to non-incremental loading to get past the error: in CDC mode, that replaces the output table with the run's net changes only.

---

**Next:** [Incremental fetching →](/components/extractors/database/#incremental-fetching)
