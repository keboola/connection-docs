---
title: BigQuery policy tags
lastUpdated: 2026-11-19
slug: 'storage/byodb/bigquery-policy-tags'
description: Keep BigQuery column-level access control on the copies Keboola makes within your BigQuery backend, and set policy tags on columns from Keboola.
---

BigQuery [policy tags](https://cloud.google.com/bigquery/docs/column-level-security-intro) restrict who can read a column.
You attach them in BigQuery, or from Keboola once this feature is turned on.

Without this feature, Keboola copies a tagged column within your backend without its tag. The copy is unprotected, and
the only trace is a `storage.policyTagsNotPropagated` event in the project (see [Events](#events)).
This holds only when the project's service account can read the column: on a taxonomy that enforces fine-grained
access, a project without the Fine-Grained Reader gets `storage.backend.policyTagAccessDenied` instead, with or without
the feature.

With policy-tag support turned on, Keboola does four things:

- It keeps the policy tag when it pulls a protected table into a development branch, loads it into a workspace
  (clone or copy, including from a linked bucket), creates a table from it with the Storage API, or restores it with
  time travel. A Storage load into
  an existing tagged table keeps that table's tags. Other paths, such as transformation outputs, are listed in
  [What this feature does not cover](#what-this-feature-does-not-cover).
- When it cannot keep the tag on one of those copies, it refuses to make the copy.
- It reports each column's protection state in the table detail.
- It lets you set, change and remove the policy tag of a column of a Storage table, in the table detail or through the
  Storage API. See [Assigning policy tags](#assigning-policy-tags).

On a copy, Keboola keeps the tags that the source already carries. It never adds a tag to a copy whose source has none.
A column of a Storage table gets a new tag only when you set one. In a workspace, an
[incremental load](#incremental-loads-into-an-existing-workspace-table) can also add the source's tags to a table that
already exists.

The feature is available only on your own BigQuery backend ([BYODB](/storage/byodb/)). It is off by default. See
[Enable BigQuery policy tags](/storage/byodb/bigquery-policy-tags/enable/).

## Backend and projects

The feature is switched on at two levels, and Keboola support handles both on request:

- **The backend.** You grant one custom role on your taxonomy, and Keboola verifies the grant and enables the backend.
  This is done once per backend.
- **Each project.** Tags are carried over, and can be set from Keboola, only in projects where Keboola also turns on
  the project feature `bigquery-policy-tags`. The other projects on the backend keep the previous behavior: a copy loses its tag, and a
  `storage.policyTagsNotPropagated` event names the exposed columns, provided the project can read them (see above).
  You can start with one project and add more later; adding a project needs nothing on your side beyond asking for it.

For a linked bucket, the project that decides is the one that makes the copy, not the one that shares the data. Turning
the feature on in a project affects the next copy. Tables already copied without tags are not re-tagged, except a
workspace table that a later incremental load reaches (see
[Incremental loads into an existing workspace table](#incremental-loads-into-an-existing-workspace-table)).

## How it works

Keboola carries the tag over on these copies within your backend:

- pulling a table into a development branch;
- loading a table into a workspace, as a clone or a copy, including from a linked bucket;
- creating a table from another table with the Storage API (the
  [tables-definition endpoint](https://keboola.docs.apiary.io/#reference/tables/create-table-definition/create-new-table-definition)
  with a `source`);
- restoring a table with [time travel](/storage/tables/backups/#restore-a-table-with-time-travel). The new table gets
  the tags that the source carries now, on the columns that existed at the chosen time.

Other paths, such as snapshot restore, are listed in
[What this feature does not cover](#what-this-feature-does-not-cover). A new destination is created already protected,
before any row reaches it.

Columns are matched by name. A column renamed in an input mapping keeps its tag under the new name.

A workspace's service account can edit the tables in its workspace, but it does not own the workspace dataset. It
cannot remove a tag that Keboola carried over, or replace it with another one. Workspaces created before this role
was introduced are an exception; see [Known gaps](#known-gaps).

When Keboola cannot keep the protection, the job fails and names the affected columns. Nothing is copied, and a table the
job was about to replace stays as it was. The job fails as a user error, so Keboola does not retry it. Typical reasons:

- The tag sits on a field inside a `STRUCT`, or a column carries more than one tag.
- The tag comes from a taxonomy in another region, or from a taxonomy other than the one you named for the backend. BigQuery
  checks the project service account's permission on that tag's taxonomy, and the setter role is granted only on yours.
- The source is a view that renames, computes or joins a protected column, so Keboola cannot trace where the column
  comes from. A view that passes a protected column through under its own name is copied with the tag. An
  [alias](/storage/tables/#aliases) of a tagged table is copied with the tag as well. Creating a table from a filtered
  alias of a tagged table is refused, because the filter makes the alias such a view.
- Keboola cannot read the source, or the project's service account lacks a grant that the copy needs.

### Incremental loads into an existing workspace table

A workspace table that existed before the feature was switched on, or before its source was tagged, has no tags. The
next incremental load from a tagged source adds the source's tags to those columns before it adds any rows, and records
a `storage.workspacePolicyTagsAdded` event. The new rows land in a protected column, and the rows already in the table
are protected from then on. The tags stay even if the load then fails, for example because the project may not read
the tagged column.

Keboola never replaces an existing tag. If a column of the workspace table already carries a different tag than its
source, the load fails with `storage.workspace.policyTagMismatch` before it writes anything, and the project records a
`storage.workspacePolicyTagMismatch` event. This happens when the source's tag changed after an earlier load tagged the
workspace table, or when the tag was set on the workspace table directly. A workspace table that carries a tag its
source does not have is left alone, and the load proceeds.

## What you grant

You grant one custom role on the taxonomy that holds your tags. The role holds a single permission,
`datacatalog.taxonomies.get`, and you bind it to two principals:

| Principal | Why |
|---|---|
| The service account your backend is registered with | Keboola uses it to test the setup before it enables the backend. |
| `principalSet://cloudresourcemanager.googleapis.com/folders/{folder}/type/ServiceAccount`, the backend's folder | The service accounts of your Keboola projects use it to attach your tags to the tables they create. |

The folder principal set covers every service account in every project under the backend's folder, including projects
created later, so you make this binding once. Keboola makes no change to your taxonomy's access policy, neither at
enablement nor when projects are created or deleted, and it does not ask for the right to change that policy.

The role must be a custom role. Keboola refuses a predefined role, because the role reaches every service account in
the folder. Attaching a tag also needs the BigQuery permission `bigquery.tables.setCategory`, which project service
accounts already hold on their own data.

These grants do not let anyone read protected values. Reading a protected column is a separate grant, described in
[Fine-grained access](#fine-grained-access).

## Fine-grained access

If your taxonomy enforces fine-grained access control, BigQuery lets only principals with the Fine-Grained Reader role
(`roles/datacatalog.categoryFineGrainedReader`) read a tagged column. Keboola's copies run as the project's service
account, so the project needs that role to copy tagged data.

Without it, the project cannot:

- clone or copy a table with a tagged column, pull it into a development branch, or create a table from it;
- preview or export it;
- load it incrementally, because the merge reads the tagged column. Only a full load succeeds.

Each of these fails with the error `storage.backend.policyTagAccessDenied`. The error names the policy tag, the column
where BigQuery reports it, and the role to ask for. A job that fails this way is not retried.

A [time travel](/storage/tables/backups/#restore-a-table-with-time-travel) restore of a table with a tagged column needs
the role too, because it reads the column to fill the new table.

Neither enabling the backend nor turning on the project feature grants this role. They only let Keboola attach tags.
Which projects may see protected data is your decision: grant the role per project, on the taxonomy, to the principal set
of the project's data project, named by project number:

```
principalSet://cloudresourcemanager.googleapis.com/projects/{project number}/type/ServiceAccount
```

You can also bind the role on a single tag. A binding on a parent tag covers the tags below it.

When Keboola turns on `bigquery-policy-tags` in a project of an enforcing taxonomy, it checks this grant and warns when it
is missing. It still turns the feature on. The check reads the grant on the taxonomy's test tag, so a role bound per tag
rather than on the taxonomy can cause a warning that does not apply to your data tags. Binding on the taxonomy avoids
that.

## Assigning policy tags

In a project that has the feature turned on, you can set, change and remove the policy tag of a column of a Storage
table. Keboola writes the change to the BigQuery table as the project's service account. The tags you can choose are
the tags of the taxonomy you named for the backend.

### In the table detail

On the **Schema** tab of a BigQuery table, the **Policy tag** column shows the tag of each column: a shield icon and
the tag's name, a dash for a column without a tag, or **Unknown** when Keboola cannot state the column's protection
(see [Column protection in the table detail](#column-protection-in-the-table-detail)).

![Schema tab of a table with the Policy tag column: two columns without a tag offer Assign, and a tagged column shows its tag with the change and remove icons](/storage/byodb/bigquery-policy-tags/table-schema-policy-tag.png)

- **Assign** opens the tag picker for a column without a tag. The picker lists the taxonomy's tags and has a search
  box. Choose a tag and confirm with **Assign**.
- The pencil icon next to a tag opens the same picker to change the tag, with the current tag selected. Choose
  another tag and confirm with **Save**.
- The cross icon removes the tag, after a confirmation. Without the tag, everyone with access to the table can read
  the column.

The picker lists a tag that the project cannot read, but you cannot choose it. A tag that Keboola could not check
stays selectable, and the check runs when you confirm.

A column in the **Unknown** state offers only **Assign**, because Keboola does not know the column's current tag:

- If the column carries one tag in BigQuery, **Assign** replaces it. Keboola reads that tag before the change, but it
  neither refuses the change nor compares the two tags, so you can weaken the column's protection. The
  `storage.policyTagsChanged` event names the previous tag. Check the column in BigQuery before you assign, or refresh
  the bucket's table information so that the table detail shows its current tag.
- If the column carries several tags or a tag on a nested field, the request is refused (see [Errors](#errors)).

The Storage API behaves the same way: it replaces the existing tag without a warning in the response.

The controls appear only when the project has the feature turned on, you have write access to the bucket, and the
table is not an alias, a view or a table in an external bucket. The column itself is shown on every BigQuery table.

### Through the Storage API

The Storage API takes the tag as the column attribute `policyTag`, which holds the tag's full resource name:

```
projects/{project}/locations/{location}/taxonomies/{taxonomy}/policyTags/{tag}
```

You can send it when you create a table from a definition, add a column, or update a column or table definition. In a
definition update, `null` removes the tag. Creating a table from a file or a workspace takes a `policyTags` map of
column name to tag instead. A tag is always named for a top-level column. Each of these requests starts a Storage job.

`GET /v2/storage/policy-tags` lists the tags of the backend's taxonomy. Each tag reports `readable`: whether the
project can read data that the tag protects. It is `null` when Keboola could not find out; the check then runs when
you set the tag.

### What Keboola checks

Before it sets a tag that the column does not carry yet, Keboola checks that:

- the backend is enabled and the project has the feature;
- the tag belongs to the backend's taxonomy and exists there;
- on a taxonomy that enforces fine-grained access, the project can read data that the tag protects. The project's
  service account must hold the Fine-Grained Reader role on the tag itself, on any of its parent tags, or on the
  taxonomy. Without this check, setting the tag would lock the project out of its own column.

If a check fails, nothing is changed. Sending the tag that a column already carries changes nothing and records no
event.

Removing a tag needs the first check, but not the two checks of the tag itself. Keboola also refuses a removal when the
table cannot take tags (`storage.policyTags.assignmentNotAvailable`), when it cannot read the column's current tags
(`storage.policyTags.currentTagsNotVerified`), and when the column carries several tags or a tag on a nested field
(`storage.policyTags.unrepresentable`). See [Errors](#errors).

A table created with a tag, or a column added with one, carries the tag before any row exists.

### Errors

A refused request changes nothing, except where an item below says otherwise.

- **The tag is not in the taxonomy** (`storage.policyTags.unknownTag`). The tag does not belong to the backend's
  taxonomy, or it no longer exists there. Choose a tag from the taxonomy; the picker reloads its list.
- **The project cannot read the tag** (`storage.policyTags.readerMissing`). The taxonomy enforces fine-grained access
  and the project cannot read data that the tag protects. The error names the tag, the columns and the project's
  service account. Ask the owner of the taxonomy to grant the project the Fine-Grained Reader role, as described in
  [Fine-grained access](#fine-grained-access).
- **Tags cannot be set here** (`storage.policyTags.assignmentNotAvailable`). Either the backend is not enabled or the
  project does not have the feature, or the table is an alias, a view or a table in an external bucket. Ask Keboola to
  turn the feature on. For an alias, set the tag on its source table. For a view, set it on the tables the view reads.
  For an external bucket, set it in BigQuery.
- **Keboola cannot change the column's tag** (`storage.policyTags.unrepresentable`). The column carries several tags or
  a tag on a nested field, and you set or remove a tag: change these tags in BigQuery. Or you set a tag on a `RECORD`
  column, when you add or change it: a `RECORD` column cannot take a tag.
- **The tag could not be checked** (`storage.policyTags.existenceNotVerified`). Keboola could not check the tag, or
  one of its parent tags, with Google Data Catalog. Try again.
- **The current tags could not be read** (`storage.policyTags.currentTagsNotVerified`). Before it sets
  or removes a tag on an existing column, Keboola reads the column's current tags from BigQuery. That read failed. Try
  again.
- **The tags could not be listed** (`storage.policyTags.catalogUnavailable`). The list of tags could not be loaded
  from Google Data Catalog. Try again.
- **BigQuery refused the tag** (`storage.policyTags.assignmentFailed`). BigQuery refused the tag while the job ran,
  for example a tag on a `RECORD` column of a table created from a definition. A table that was being created does not
  exist, and a column that was being added is removed again. If the same request changed other attributes of the
  table, those changes were applied. The job is not retried. Read the BigQuery message in the job error, fix its cause,
  and send the tag again.

## Column protection in the table detail

Each column of a BigQuery table reports a `policyTagState` in the Storage API table detail (`definition.columns`). The
bucket listing does not carry it, and workspace tables report no state.

- `protected`: Keboola observed a policy tag on the column.
- `unprotected`: Keboola observed the column and it had no tag.
- `unknown`: Keboola has not observed the table yet, or the column's protection cannot be stated, for example a tag inside
  a `STRUCT`. Columns of a view are always `unknown`, because a view's own schema never carries a tag.

A `protected` column also reports the tag's resource name as `policyTag` and, when Keboola knows it, the tag's name as
`policyTagDisplayName`. Keboola reads the names of the tags from your taxonomy twice a day and whenever the tags are listed,
so a renamed tag shows its previous name until then.

The table's **Schema** tab in the Keboola UI shows the tag and the state in the **Policy tag** column.

The state reflects what Keboola last observed, not what BigQuery says right now. If you change a tag directly in
BigQuery, refresh the bucket's table information to update it. The refresh runs a small query that is billed to the
project.

## Events

Keboola records an event in the project when a policy tag affects a copy within your BigQuery backend, and when a tag
is set, changed or removed. Each event names the tables and the columns involved.

| Event | What happened | What to do |
|---|---|---|
| `storage.policyTagsNotPropagated` | A protected column was copied without its tag, because Keboola could not carry the protection over on this copy. Usually the backend is not enabled, or the project does not have the feature turned on. | Ask for the feature if copies must stay protected, and check who can read the copy. |
| `storage.policyTagPropagationFailed` | Keboola tried to keep the tag, failed, and copied nothing. | Read the error in the event, fix its cause, and run the job again. |
| `storage.workspacePolicyTagsAdded` | An incremental load added the source's tags to columns of an existing workspace table that had no tag. The tags stay even if the load that follows fails. | Nothing. The event records which columns are protected from now on. |
| `storage.workspacePolicyTagMismatch` | An incremental load was refused, because a column of the existing workspace table carries a different tag than its source. Keboola does not replace an existing tag. | Ask someone with the rights to change policy tags in your Google Cloud project to change or remove that tag on the workspace table, then run the load again. The workspace's own credentials normally cannot change a tag. See [Incremental loads into an existing workspace table](#incremental-loads-into-an-existing-workspace-table). |
| `storage.policyTagsChanged` | A tag was set, changed or removed on a column of a Storage table. The event names each column with its previous and its new tag. | Nothing. |
| `storage.policyTagAssignmentFailed` | A job could not apply a tag, usually because BigQuery refused it. | Read the error in the event, fix its cause, and send the tag again. See [Errors](#errors). |
| `storage.policyTagsRemovedFromTaxonomy` | A tag was deleted from your taxonomy in BigQuery. Keboola reports the columns that carried it as no longer protected, and their state is `unprotected`. | Check who can read those columns, and set another tag where they must stay protected. |

## What this feature does not cover

Policy-tag support keeps protection on the copies Keboola makes within your BigQuery backend. It does not cover:

- **Per-user access inside a project.** BigQuery sees each project's service account, not individual Keboola users. Every
  user with access to a project acts through the same account.
- **Loading into a Snowflake workspace.** A protected BigQuery table loaded into a Snowflake workspace carries no tag, and
  Keboola records no event.
- **Snapshot restore.** A table restored from a snapshot carries no tag.
- **Transformation outputs.** A table that a transformation or another component writes back to Storage through output
  mapping carries no tag, even when a column passes through unchanged, and Keboola records no event. Writing into an
  existing tagged Storage table keeps that table's tags. Tag new output tables yourself, in the table detail or in
  BigQuery.
- **Data Apps.** Data Apps are not covered.
- **Data leaving BigQuery.** Keboola does not stop protected values from leaving through components such as the Google
  Sheets writer, through a Storage API table export, or through the data preview in the UI, if the project service
  account can read them.
- **Approved access.** Granting a person access to protected data after a legal or compliance approval is not part of
  this feature.
- **Row-level security.** BigQuery row access policies are a separate mechanism from policy tags and are outside this
  feature. A clone-based copy keeps them; a copy Keboola has to rebuild (a source that cannot be cloned, or a COPY load
  into a workspace) does not.
- **Grants removed after enablement.** Keboola does not detect or prevent changes to the grants on your taxonomy. If you
  remove them, copies of protected columns fail.

## Known gaps

- **An older workspace can still remove or replace a tag on its own tables.** A workspace's service account used to own
  its workspace dataset, which let it remove a carried-over tag or replace it with another tag from your taxonomy. New
  workspaces get an editor role that cannot do either. Workspaces created before that change keep the owner role until
  Keboola migrates them on your backend; ask Keboola support for the migration. Until then, if your taxonomy enforces
  fine-grained access, such a workspace can remove the tag and then read that column of its copy. This exposes nothing
  beyond what the project could already read when the project holds the Fine-Grained Reader role, but the copy is no
  longer protected, for example when it is exported.
- **A time travel restore takes the tags the source carries now.** BigQuery keeps no history of tags, so Keboola
  cannot read the protection of the chosen time. A column whose tag was removed from the source since then, or a column
  that the source no longer has, is restored without a tag, and Keboola records no event.
- **Anyone allowed to read a tagged column can copy it without the tag.** A policy tag restricts reading, not copying.
  A principal that holds the Fine-Grained Reader role, inside or outside Keboola, can write the values to a new table that
  carries no tag. This is how BigQuery policy tags work, and Keboola cannot prevent it.

## Limits

- **One taxonomy per backend.** The project service accounts hold the setter role only on the taxonomy you named, and
  BigQuery checks that permission on the taxonomy of each tag. A copy that Keboola rebuilds with a tag from another
  taxonomy therefore fails. Keep every tag on data Keboola copies in that taxonomy. Support for several taxonomies on one
  backend is planned.
- **Tags are set on top-level columns only.** A request names a column, not a field inside a `STRUCT`. BigQuery tags
  only leaf fields, so a `RECORD` column cannot take a tag: Keboola refuses it when you add or change a column, and
  BigQuery refuses it when you create a table. Keboola cannot change a column that carries several tags or
  a tag on a nested field. Change those tags in BigQuery.
- **No tags on aliases, views and external buckets.** You cannot set a tag on them from Keboola. Set it on the source
  table of an alias or on the tables a view reads. For a table in an external bucket, set it in BigQuery.
- **Fine-grained access switched on later.** Keboola records whether your taxonomy enforces fine-grained access
  when it verifies the backend. If you switch enforcement on afterwards, tell Keboola support, so that the backend is
  verified again. Until then, Keboola may accept a tag that the project cannot read.
- **Keboola does not see BigQuery data masking.** When Keboola checks whether a project can read a tag, it looks for
  the Fine-Grained Reader role on the tag, its parent tags and the taxonomy. It does not read your
  [data policies](https://cloud.google.com/bigquery/docs/column-data-masking-intro). BigQuery evaluates roles starting
  at a column's tag and uses the first role it finds going up the tag hierarchy, so a Masked Reader role on a tag takes
  precedence over a Fine-Grained Reader role on its parent (see
  [authorization inheritance](https://cloud.google.com/bigquery/docs/column-data-masking-intro#auth-inheritance) in the
  BigQuery documentation). Where a data policy masks a tag for the project and the Fine-Grained Reader role is granted
  on a parent tag, Keboola reports the tag as readable and lets you set it, but BigQuery may return masked values when
  the project reads the column.

---

**Next:** [Enable BigQuery policy tags →](/storage/byodb/bigquery-policy-tags/enable/)
