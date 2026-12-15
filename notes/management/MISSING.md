# Missing — what the Management section no longer carries

Content taken off the Management pages because nothing on today's product could
be checked against it, kept here so it is not lost (CLAUDE.md: removed
paragraphs get a new home or a logged deletion). Pattern from
`notes/getting-started/MISSING.md`. Each entry says where the text came from,
why it was removed, and what would bring it back.

---

## Open

| Gap | Why it matters | Where it belongs |
|---|---|---|
| Query syntax of the earlier jobs log | Removed from `management/jobs/` on 2026-12-15 (PR #1315 review). The Jobs page checked on 2026-12-09 has filter fields (**Status**, **User**, **Component**, **Configuration**, a time range, **Duration**, **Job ID or Run ID**, **Row**) and no free-text search box, so a reader had nowhere to type these queries. Nobody has checked whether the syntax works anywhere else, such as the Jobs API. The full text is below. `VERIFY(Nikita)` | `management/jobs/` or `extend/jobs/`, once a place that accepts the syntax is confirmed |

## Removed text

### Query syntax of the earlier jobs log

From `src/content/docs/management/jobs/index.md`, section *Searching the jobs
log*, as it stood on `main` before PR #1315. On `main` it was introduced by the
sentence "Using the search box and advanced patterns you can easily find job
based on various parameters." The tables are copied unchanged; the example dates
are from 2018.

#### Search attributes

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

#### Modifiers

| | Query |
|---|---|
| **Exclude some results**   | `-status:success` <br /> (Note the _minus sign_ before the query) |
| **Open ended time query**     | `endTime:[2018-06-21 TO *]` <br /> Show jobs after 21st June 2018. |

#### Useful examples

| | Query |
|---|---|
| **Failed flows**  | `component:orchestrator status:error` |
| **Long running non-successful flows (more than 2 hours)**  | `component:orchestrator durationSeconds:>7200 -status:success` |
| **Flows which ended with warning**  | `component:orchestrator status:warning` |
| **Failed transformations**  | `component:transformation status:error`  |
| **Failed jobs from Docker component HTTP data source connector**  | `params.component:keboola.ex-http status:error` <br />  |
| **Jobs from either HTTP data source or Google Sheets data destination connector** | `params.component:(keboola.ex-http OR keboola.wr-google-sheets)` |
| **All non-successful jobs from either HTTP or Google Sheets writer** | `params.component:(keboola.ex-http OR keboola.wr-google-sheets) AND -status:success` |
