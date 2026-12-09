---
title: Create and manage configurations
lastUpdated: 2026-12-09
slug: 'components/configurations'
sidebar:
  label: Configurations
description: 'Create a component configuration, run it, describe it, compare and roll back its versions, copy it, and delete or restore it from Trash.'
---

To use a [component](/components/), you create a configuration of it and run it. This page has the steps for that and for the tasks that follow. Signing in to an external service is on [Authorize a component](/components/authorization/); editing the raw JSON is on [Debug mode](/components/debug-mode/).

<!-- How-to-type page. Source: the Components page as it was before the 2026-11-19 split. Text and screenshots carried over; facts not re-checked against the product. -->

## Create a configuration

**Goal:** add a component to your project and set its parameters.

1. In the sidebar, click **Components**.

   ![Screenshot - Components in the sidebar](/components/configurations-components.png)

2. The **Components** page lists the project's current configurations (e.g., data source connectors). To create a configuration of a new component,
   click **Add Component**.

   ![Screenshot - Add Component on the Components page](/components/configurations-add-component.png)

3. The **Add New Component** page lists the components as cards. Find the component you want to use (the Currency Rates data source connector, for example) and click **Create Configuration** on its card. A component with no configuration in the project shows **Add Component** there instead.

   ![Screenshot - Create Configuration on a component card](/components/configurations-create-configuration.png)

   <!-- VERIFY(Nikita): on 2026-11-30 (project 264) the card of a component that already has a configuration showed Create Configuration, and the card of one without showed Add Component. Still open: what Add Component opens (getting-started/load and getting-started/write describe a Connect To My Data step and a search box), and how to search the page (only Filters and a sort were visible at 760 px). -->

4. In the dialog, enter a name for the configuration. The name is unimportant if a component has a single configuration in your project. However, the names should meaningfully distinguish one configuration from another for components with multiple configurations (e.g., configured with different credentials). Then click **Create Configuration**.

5. The next page shows a form for configuring the component, this varies heavily between different components.
   Component configuration can range from trivial (as in the [Currency Rates data source connector](/components/extractors/other/currency-rates/)) to very complex ones
   (e.g., [Google Ads data source connector](/components/extractors/marketing-sales/google-ads/)). The configuration complexity badge shown in the component list gives you a rough idea of what to expect.

6. Set the parameters and **Save** them.

<!-- Checked 2026-11-20 in the UI of project 264: clicking the configuration name in the header opens the inline field Configuration name with Save and Cancel. Checked 2026-11-30 in the UI of project 264: Components is in the left sidebar, and the Components page has Add Component at the top right. -->

**Result:** the configuration is saved, and you can run the component.

## Run a configuration

**Goal:** run the component with the parameters you saved.

1. Open the saved configuration and click **Run Component** in its right-hand panel.

   ![Screenshot - Run Component in the right-hand panel](/components/configurations-run.png)

   <!-- Checked 2026-11-20: the configuration page's run button is Run Component (getting-started/load/05-run.png); debug mode's label is tracked on the Debug mode page. -->

2. When you run a component, a [job](/management/jobs/) is created and subsequently executed. The right panel shows the last executed jobs with an indication of their status:

   - Yellow – Running
   - Red – Failed
   - Green – Successful

3. You can click each job to view its [details](/management/jobs/), including the tables it reads from your project and
   the tables it produced in your project.

**Result:** the job does the work the configuration describes. Its active version (the one with the green tick mark) will be used when running the configuration.

## Describe a configuration

**Goal:** give the configuration a name and a description that say what it does.

After configuring the component, it is a good practice to describe what it does.

1. Open the configuration. While it has no description, the **Description** box offers two links.
2. Click the **Add description** link to write the description manually. You can also click the **Generate description** link to have our AI service write a suggestion for you that you can modify.

   ![Screenshot - Add description in the Description box](/components/configurations-description.png)

3. You can also change the configuration's name and description at any time. To rename it, click the configuration name in the header, edit it in the **Configuration name** field and click **Save**.
   The configuration description supports rich text formatting using [Markdown](https://www.markdownguide.org/cheat-sheet/).

:::caution
Note that the configuration will be sent to the Microsoft Azure OpenAI service when using the [AI service](/overview/#ai-assistance). Even though the contents are not used to train the model, as a best practice,
you should not store unencrypted secrets such as API keys and passwords in the configuration (for example, in Python transformation code). Variables and encrypted configuration parameters are automatically
obfuscated.
:::

<!-- VERIFY(Nikita): which AI provider Generate description sends the configuration to. This page says Microsoft Azure OpenAI; other pages name a different provider for Kai. -->

**Result:** the name and the description show on the configuration.

## See the version history

**Goal:** find the list of versions of a configuration.

Configuration parameters can be changed at any time. Every change to a configuration is recorded
in the history of **versions**.

1. Open the configuration.
2. Open the **Versions** tab, which lists the configuration versions. Use the list to

   - copy any version.
   - compare any two successive versions.
   - roll back to an older version.

   ![Screenshot - Versions tab of a configuration](/components/configurations-versions-tab.png)

**Result:** you see every recorded change. The version list is unlimited. Configuration versions are also created when the configurations are manipulated
programmatically using [the API](/overview/api/). In other words, all configuration modifications are recorded.

All of the operations can be [accessed via an API](https://api.keboola.com/?service=storage#post-/v2/storage/branch/-branchId-/components/-componentId-/configs).
The [Component Configurations API](/storage/api/configurations/) page explains how to work with configurations.

**Important**: Component configurations do not count towards your project quota.

## Compare two versions

**Goal:** see what changed between two versions of a configuration.

1. On the **Versions** tab, click **Compare with previous** (the arrows icon) in a version's row to compare it with the version before it.

   ![Screenshot - Compare with previous in a version row](/components/configurations-compare.png)

2. Read the differences in the dialog.

**Result:** the differences between the raw JSON configurations are displayed when you compare the two versions.

## Roll back to an earlier version

**Goal:** return a configuration to the state of an older version.

If you need to return to an older version of the configuration, you can also roll back to it (the other option is to make its copy).
Rolling back a configuration version means that a new configuration version is created (and marked as active)
with the contents of the selected version. A rollback is, therefore, quite a safe operation.

1. On the **Versions** tab, click **Restore this version** in the row of the version you want to return to.

   ![Screenshot - Restore this version in a version row](/components/configurations-restore-version.png)

2. Confirm the rollback.

**Result:** when you roll back a configuration, a new version is created. This means you never lose any version of
a configuration, and there is always an option to get back to it.

The new version records when the rollback happened and who did it, not when and by whom the restored version was
created. The same applies to rows: rolling back a configuration or a single [configuration row](/components/#configuration-rows-versions)
creates new row versions that show the time of the rollback and the user or token that performed it.

## Copy a configuration

**Goal:** create an independent copy of a configuration from one of its versions.

1. On the **Versions** tab, click the **Copy to new configuration** icon at the end of a version's row to create a **copy of the configuration** from that version. To copy the current version, you can also click **Copy configuration** in the right-hand panel of the configuration.

   ![Screenshot - Copy to new configuration in a version row](/components/configurations-copy-version.png)

2. In the **Version Copy** dialog, set **New configuration name** and optionally a **Folder**, then click **Copy configuration**.

   <!-- Checked 2026-11-20 in the UI of project 264: the Versions row icon Copy to new configuration opens the dialog Version Copy with New configuration name and Folder (optional), confirmed by Copy configuration. The row also has Show raw configuration, Compare with previous and Restore this version. -->

**Result:** the copy of the configuration is created as a new isolated configuration—i.e., there is no link
between the original configuration and the copy, and changes to one have no effect on the other.
The new configuration is completely independent of the old one. You may modify or delete
either of them without affecting the other one.

## Delete and restore a configuration

**Goal:** move a configuration to Trash, and bring it back or remove it for good.

1. To delete a configuration (move it to Trash), open it and click **Delete configuration** in its right-hand panel.

   ![Screenshot - Delete configuration in the right-hand panel](/components/configurations-delete.png)

   <!-- VERIFY(Nikita): the page also said the configuration list has a bin icon; on 2026-11-30 the list rows in project 264 had More actions (⋮) instead. Check whether that menu offers a delete item. -->

   Each configuration moved to Trash acts as deleted: it is removed from flows, cannot be run, and is not displayed.

2. You can undo the delete operation immediately, or you can restore the configuration from Trash: in the sidebar, click **Trash**. The **Recently Deleted** page opens, with the filters **All** and **Created by me**.

   ![Screenshot - Trash in the sidebar](/components/configurations-trash.png)

3. In a configuration's row, click **Restore Configuration** to restore it, or **Delete Forever** to remove it permanently (confirm with **Delete**). To act on several at once, select them and use **Restore** or **Delete Forever** in the bulk bar; **Empty Trash** (top right) removes everything. Once deleted from Trash, no configuration can be recovered.
   If your Trash is filled with many configurations and you want to quickly find the one you need to restore or permanently remove,
   use the filter and search options in the upper part of the page.

   <!-- Checked 2026-11-20 in the UI of project 264: the sidebar item Trash opens Recently Deleted (filters All and Created by me, button Empty Trash); rows have Restore Configuration and Delete Forever, the bulk bar has Restore and Delete Forever, and the Delete Forever dialog has Cancel and Delete. -->

**Result:** restoring a configuration creates a new version of it, so its versions keep the complete history.

Deleted conditional flows can be restored from Trash like any other configuration. Legacy flows are listed in Trash in their own **Flow** section, but they cannot be restored: **Restore Configuration** is disabled there, because legacy flows can no longer be created in the project, and the section's bulk bar offers only **Delete Forever**.

<!-- Checked 2026-11-20: live in project 264, a keboola.flow configuration deleted with the API was listed in Trash and restored with the API. In the UI of project 264, the legacy Flow section of Trash has Restore Configuration disabled, with the tooltip "Legacy Flows can no longer be created in this project, so a deleted one cannot be restored.", and its bulk bar has only Delete Forever. -->

---

**Next:** [Authorize a component →](/components/authorization/)
