---
title: Buckets
lastUpdated: 2026-11-30
slug: 'storage/buckets'
description: Create a Storage bucket, pick its in or out stage, and open a bucket's details.
---

Buckets are containers for tables in Storage. They are further organized into the following two **stages**:

<!-- How-to-type page. Source: the Buckets page on main; body unchanged, checked against it 2026-11-19. Not yet in recipe form. -->

1. **in** — for input data (usually data source connector results)
2. **out** — for processed data (usually results of transformations or applications)

The distinction between the input and output stages is purely conventional differentiation between raw and processed data.
When creating a new bucket, select one of the stages. If the dialog also asks for a [database backend](/storage/#storage-backend-types-and-features), pick one based on its properties.
For information on how to load data into Storage, see the corresponding part of our [tutorial](/getting-started/load/).
<!-- VERIFY(Jordan Burger): the Create Bucket dialog in project 264 (2026-10-20) has only Name and Stage, no backend choice. Does a backend field appear in projects with more than one backend? If not, drop the backend sentence above. -->

To create a bucket, click **Create bucket** on the **Storage** page, enter a name, choose the stage, and click **Create bucket** in the dialog:

<video autoplay loop muted playsinline controls poster="/storage/buckets/create-bucket-poster.png" aria-label="The Storage page with the Create bucket button marked, then the Create Bucket dialog with the name my-tutorial-bucket, stage IN, and its Create bucket button marked (an example project: the bucket names, counts and dates vary)">
  <source src="/storage/buckets/create-bucket.mp4" type="video/mp4" />
</video>

To review information about an existing bucket, click its name in the list on **Storage → Tables & Buckets**. The bucket detail opens on the **Overview** tab: ID, name, backend, sharing, stage, created, last change, row count and data size, the bucket description, and the list of its tables. The **Events** tab lists what happened to the bucket.
<!-- Checked 2026-11-30 in the UI of project 264: the bucket name in the Storage list is a link to the bucket detail (tabs Overview and Events; buttons Create alias table and Add Table). Overview of a Snowflake bucket: ID, Name, Backend, Sharing, Schema, Stage, Created, Last change, Row count, Data size, Bucket Description, the table list; a BigQuery bucket shows Dataset Name instead of Schema (bucket-exposure/figures/bucket-detail.png). The 2019 screenshot bucket-info.png was removed. -->

Apart from being used for organizing tables, buckets can also be used for [sharing tables](/catalog/).

**Next:** [Files in Storage →](/storage/files/)
