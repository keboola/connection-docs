---
title: Oracle
lastUpdated: 2026-10-14
slug: 'components/extractors/database/oracle'
description: 'The Oracle connector syncs data from an Oracle database into Keboola with queries, supports timestamp-based CDC and is set up like other database connectors.'
---



Keboola reads Oracle with a query-based connector. The log-based CDC connectors cover MySQL and PostgreSQL only; [How change data capture works](/components/extractors/database/cdc/) compares the methods per database.

## Query-Based connector

This is a [standard connector](https://components.keboola.com/components/keboola.ex-db-oracle) that performs queries against the source database to sync data. 
It is the simplest approach suitable for most use cases and allows for  [time-stamp based](/components/extractors/database/#incremental-fetching) CDC replication.

They are all [configured](/components/extractors/database/sqldb/#initial-setup) in the same way and 
have an [advanced mode](/components/extractors/database/sqldb/#advanced-mode). 

Their basic configuration is also part of [Load from a database](/getting-started/load/database/) in Getting Started.


