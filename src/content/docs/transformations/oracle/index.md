---
title: Oracle Transformation
lastUpdated: 2026-11-30
description: 'Set up an Oracle transformation: an example SQL script that creates a user and schema with read and write privileges for Keboola.'
slug: 'transformations/oracle'
---



The [Oracle database](https://www.oracle.com/index.html) is a multi-model database management system produced and 
is marketed by Oracle Corporation.

## Example
After you create a configuration, configure the database credentials using the **Database Credentials** link.
<!-- VERIFY(Nikita): the ringed still of the Database Credentials link is missing: the screenshot project (2026-11-30) offers no Oracle transformation, so the link and its label could not be checked. The 2019 screenshot (a person's name and photo) was removed. -->

The following SQL code creates user `KEBOOLA_TRANSFORMATION`, a schema with the same name, and grants the user 
read/write privileges only to this schema.

```sql
CREATE USER KEBOOLA_TRANSFORMATION IDENTIFIED BY "secretPassword20" QUOTA UNLIMITED ON USERS;

GRANT CREATE SESSION TO KEBOOLA_TRANSFORMATION;
GRANT CREATE TABLE TO KEBOOLA_TRANSFORMATION;
```
 
Fill in the credentials to the database (**Hostname**, **Port**, **Username**, **Password**, **Database** and, optionally,
**Schema**). After testing the credentials, save them.
<!-- Checked 2026-12-09: keboola/oracle-transformation README: parameters.db has host, port, user, #password and database (required) and schema (optional). VERIFY(Nikita): the labels are from a 2019 screenshot (removed 2026-11-30); check them in an Oracle transformation. -->

After you save the credentials, follow these steps to create a simple Oracle transformation:

- Create a table in Storage by uploading the [sample CSV file](/transformations/source.csv).
- Create input mapping from that table, setting its destination to `source`.
- Create output mapping, setting its destination to a new table in your Storage.
- Copy & paste the below script into the transformation code.
- Save and run the transformation.
 
```sql
CREATE TABLE "result" AS SELECT * FROM "source";
```

You can organize the script into [blocks](/transformations/#writing-scripts).

Please keep in mind that this transformation, unlike the other transformations, runs on your Oracle Database server 
(it is not provisioned by Keboola). You must ensure a flawless course.
