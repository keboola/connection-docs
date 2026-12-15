---
title: Jobs
lastUpdated: 2026-11-30
slug: 'management/jobs'
description: Track component jobs in Keboola — the jobs log and search syntax, the job lifecycle and states, waiting and parallelism limits, and how to terminate a running job.
---



Most of the things done in Keboola run as background, asynchronous jobs.
For an overview of all jobs, running and finished, click **Jobs** in the left navigation:

![The Jobs page, with Jobs ringed in the left navigation](/management/jobs/jobs-open.png)

All jobs are logged and their tracked history is virtually unlimited. Click on a job to see details on 

- what tables were imported (created by the job and imported into your Storage).
- what tables were exported (read from your Storage by the job).
- how many [credits](/management/project/limits/#project-power--time-credits) were used by running the job.
- what events occurred during the job execution.
- what exact parameters were used for the job (this might be useful when working with the [API](/extend/jobs/#working-with-the-jobs-api)).

<!-- Reference-type page. Source: keboola/connection-docs history; classified 2026-10-13. -->

## Searching the jobs log

Filter the list with the fields above it: **Status**, **User**, **Component**, **Configuration**, a time range
(**All time** by default), **Duration**, **Job ID or Run ID** and **Row**.

<!-- Checked 2026-12-09 in the screenshot project (production branch): the Jobs page has the filters Status, User, Component, Configuration, a time range (All time), Duration, Job ID or Run ID and Row, and no free-text search box. VERIFY(Nikita): decide whether to move the query syntax below to the Jobs API page or remove it. -->

The query patterns below come from the earlier jobs log, which had a free-text search box.
<!-- VERIFY(Nikita): the Jobs page checked on 2026-12-09 has only the filter fields above and no free-text search box. Confirm whether these patterns still work anywhere (the Jobs API?) before keeping this section. -->

### Search attributes

| | Query |
|---|---|
| **Job status** | `status:success` |
| **User who created the job**   | `token.description:john.doe@company.com` |
| (Docker) **Component name**     | `params.component:keboola.ex-http` <br /> OR <br /> `component:docker params.component:keboola.ex-http` |
| **Config ID**       | `params.config:351711187` |
| **Duration**        | `durationSeconds:>120` |
| **Time started**   | `startTime:[2018-06-21 TO 2018-07-01]` |
| **Time finished**   | `endTime:[2018-06-21 TO 2018-07-01]` |
| **Component type**    | `component:transformation` <br /> *(possible values are `docker`, `transformation` and `orchestrator`)*  |

### Modifiers

| | Query |
|---|---|
| **Exclude some results**   | `-status:success` <br /> (Note the _minus sign_ before the query) |
| **Open ended time query**     | `endTime:[2018-06-21 TO *]` <br /> Show jobs after 21st June 2018. |

### Useful examples

| | Query |
|---|---|
| **Failed flows**  | `component:orchestrator status:error` |
| **Long running non-successful flows (more than 2 hours)**  | `component:orchestrator durationSeconds:>7200 -status:success` |
| **Flows which ended with warning**  | `component:orchestrator status:warning` |
| **Failed transformations**  | `component:transformation status:error`  |
| **Failed jobs from Docker component HTTP data source connector**  | `params.component:keboola.ex-http status:error` <br />  |
| **Jobs from either HTTP data source or Google Sheets data destination connector** | `params.component:(keboola.ex-http OR keboola.wr-google-sheets)` |
| **All non-successful jobs from either HTTP or Google Sheets writer** | `params.component:(keboola.ex-http OR keboola.wr-google-sheets) AND -status:success` |
  
For the API side of jobs (create, poll, debug, the job object), see [Jobs API](/extend/jobs/).

## Running Jobs
Jobs are either run [manually from any configuration](/getting-started/) or automatically by the 
[flow](/flows/) at a scheduled time. In either case, a job moves from `created` or `waiting` through `processing` to a final state; the full list of states and what each one means is on the [Jobs API](/extend/jobs/#job-status) page.

Until a job is finished (i.e., it is waiting or processing), it can be terminated with the **Terminate** button.

<!-- VERIFY(Nikita): picture missing. Add a ringed still of the Terminate button on a running job's detail; the screenshot project had no running job on 2026-11-30 (running one is not allowed for screenshots), and the 2019 shot showed an old UI with a person's name. -->

*Note that a job is not terminated immediately upon clicking the **Terminate** button. Its termination usually takes 
a few seconds.*

In some cases, a job can have **child jobs**. They are identified by having their `RunId` delimited with
a dot — e.g., `347371952.3473719650`. In this case, the job `3473719650` run is in fact a child
job to `347371952`. Terminating the parent job will automatically terminate the child job too. 
Terminating the child job will probably cause the parent to terminate or fail.

## Waiting Jobs
A job waits for reasons inside your project, above all the **project parallelism limits**. 
Either the same configuration of the same component is already being executed, or the overall limit
of concurrently running jobs within a project was exceeded. That means that a job will be in 
the waiting state under the following conditions:

- If the total number of running jobs in the project is greater or equal to **10**.
- If there is already a running job of the **same configuration**.
    - Unless it is a transformation job, in which case the same configuration is allowed to run, provided that it is executed by different [tokens](/management/project/tokens/).

If the platform itself cannot start a job, for instance during an outage, the job stays in `created` rather than `waiting`; see [job states](/extend/jobs/#job-status).

## Storage jobs

Component jobs are separate from **Storage jobs** — the low-level record of data loaded to and unloaded from Table Storage. For the Storage → Jobs view and its details, see [Storage jobs](/storage/jobs/).
