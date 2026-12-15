---
title: DynamoDB Streams
lastUpdated: 2026-11-30
slug: 'components/extractors/other/dynamodb-streams'
description: 'Download data from DynamoDB Streams with an AWS access key ID and secret, region and table name, in back-fill mode or incrementally using a state file.'
redirect_from:
    - /extractors/other/dynamodb-streams/
---


This data source connector downloads data from DynamoDB Streams. It supports back-fill mode and incremental fetching.
To fetch data in increments, it uses a state file.

<!-- Reference-type page. Source: keboola/connection-docs history; classified 2026-10-13. -->

## Prerequisites

1. Access Key ID
2. Secret Access Key

You can find more information on how to obtain these keys in the [AWS documentation](https://docs.aws.amazon.com/powershell/latest/userguide/pstools-appendix-sign-up.html).

## General Configuration
Fill in the following parameters:

- `accessKeyId` (required); Access Key ID for the account authorized to access Streams in row configuration
- `#secretAccessKey` (required); Secret Access Key ID for the account authorized to access Streams in row configuration
- `regionName` (required); AWS account Region Name
- `maxRuntime`(minutes)(optional); When the maximum runtime is reached, the component will not continue to fetch data on the next shard.


## Row Configuration
In the **Rows** section, click **Add row**, then fill in:

- **Table Name** (table) - [REQ] DynamoDB Table Name
- **Attributes** (attributes) - [OPT] Comma separated list of attributes

![Screenshot - A DynamoDB Streams configuration with Add row marked](/components/extractors/other/dynamodb-streams/dynamodb-streams-add-row.png)

When done, **save** the configuration. 

