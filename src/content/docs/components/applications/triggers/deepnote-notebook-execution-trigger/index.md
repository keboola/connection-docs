---
title: Deepnote Notebook Execution Trigger
lastUpdated: 2026-11-30
description: 'Trigger a Deepnote notebook run from Keboola: create an API key, find the notebook and project IDs, and configure the trigger. It does not monitor the run.'
slug: 'components/applications/triggers/deepnote-notebook-execution-trigger'
---



[Deepnote](https://deepnote.com/) is a collaborative data science notebook. This component enables you to trigger the running of a specified notebook in Deepnote. 
The application only triggers the execution, but does not have the capability of monitoring the execution.

<!-- How-to-type page. Type declared in the 2026-11-19 section rework; the content is unchanged and was not re-checked against the component. -->

## Creating an API key

**Goal:** get the Deepnote API key that the trigger signs in with.

The API is only available to Team and Enterprise plans of Deepnote. 
If you have one of these plans, then generate the API key by following the steps described in the [Deepnote API documentation](https://deepnote.com/docs/deepnote-api).

**Result:** you have an API key to enter in the configuration.

## Finding your Notebook and Project IDs

**Goal:** find the IDs of the notebook to run and of the project it is in.

The Notebook and Project ID can be obtained via the URL path to the notebook, described in the [endpoint documentation](https://deepnote.com/docs/deepnote-api#execute-notebook). 
The project ID is a UUID with dashes (e.g. 25fcb3b2-cf3d-4c08-9b24-4306f1518caa) and the notebook ID is a UUID without dashes (e.g. abaf726ac4c34589961a588de29cd665).

**Result:** you have both IDs to enter in the configuration.

## Create New Configuration

**Goal:** run the notebook in Deepnote from Keboola.

[Create a new configuration](/components/configurations/#create-a-configuration) of the **Deepnote Notebook Trigger** application (its name in the component list).
<!-- Checked 2026-12-09: Developer Portal (apps-api.keboola.com/apps/kds-team.app-deepnote-notebook-trigger) names the component Deepnote Notebook Trigger and the field API Key. -->
Fill in your Deepnote **API Key**, the **Notebook ID** of the notebook you wish to execute and the **Project ID** of 
the project the notebook is in. Click **Save**, then click **Run Component** to run the trigger.

![Screenshot - API Key field of a Deepnote Notebook Trigger configuration](/components/applications/triggers/deepnote-notebook-execution-trigger/deepnote-config.png)

**Result:** running the configuration starts the notebook in Deepnote. The application does not monitor the run.




