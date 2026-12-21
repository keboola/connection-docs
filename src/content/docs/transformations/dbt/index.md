---
title: dbt Transformation
lastUpdated: 2026-11-30
description: 'How Keboola runs dbt: the prerequisites, and which dbt component fits each use case.'
slug: 'transformations/dbt'
---



[dbt™](https://www.getdbt.com/) is a transformation workflow that lets teams deploy analytics code quickly and collaboratively. It follows software engineering best practices like modularity, portability, CI/CD, and documentation. 
Now, anyone who knows SQL can build production-grade data pipelines.

Keboola brings dbt components to define, control, execute and schedule dbt in the context of the full data pipeline. This means that you can use dbt the same way you use other components. They are versioned, can be manually run and/or scheduled, controlled via CLI, and all actions are captured in the metadata layer.

## Prerequisites

You can either start with your existing dbt code project in a repository (private or public), or start with Keboola CLI to establish a development environment for creating a dbt project from scratch.

*   All **new PAYG projects** will have those features activated by default.

*   All **existing projects** can request the activation through a support request.


## Use Cases and Components

You can schedule and run dbt code in three environment types:

*   Run dbt within Keboola on Keboola storage.

*   Run dbt on an external DWH. In other words, execute remote jobs within their own DWH.

*   Orchestrate dbt Cloud jobs and extract details from the dbt Cloud API.


All dbt components can be added to a [flow](/flows/) like any other component, with a schedule and notifications, and orchestrated with the rest of your data pipeline.

<table data-layout="wide">
<tbody>
<tr>
    <th>
        <p style="text-align: center;">
            <strong>Keboola infrastructure</strong>
        </p>
    </th>
    <th>
        <p style="text-align: center;">
            <strong>Customer external DWH</strong>
        </p>
    </th>
    <th>
        <p style="text-align: center;">
            <strong>dbt Cloud</strong>
        </p>
    </th>
</tr>
<tr>
    <td>
        <p style="text-align: center;">
            <em>Keboola provisions all infrastructure automatically, including the development environment</em>
        </p>
    </td>
    <td>
        <p style="text-align: center;">
            <em>Customers use their own external infrastructure and development environments</em>
        </p>
    </td>
    <td>
        <p style="text-align: center;">
            <em>Development is provided by dbt Cloud and the execution is defined by users on their own infrastructure</em>
        </p>
    </td>
</tr>
<tr>
    <td style="vertical-align: top !important;">
        <p>Go to:</p>
        <ul>
            <li><strong>Transformations</strong></li>
            <li><strong>Create Transformation</strong></li>
            <li>dbt transformation</li>
            <li>Keboola Storage (default)</li>
        </ul>  
    </td>
    <td style="vertical-align: top !important;">
        <p>Go to:</p>
        <ul>
            <li><strong>Transformations</strong></li>
            <li><strong>Create Transformation</strong></li>
            <li>dbt transformation</li>
            <li>select your DWH type</li>
        </ul> 
    </td>
    <td style="vertical-align: top !important;">
        <p>Go to:</p>
        <ul>
            <li><strong>Components</strong></li>
            <li>search for "dbt"</li> 
        </ul>
        <p>See <a href="/transformations/dbt/cloud/">dbt Cloud</a>.</p>
    </td> 
</tr>
<tr>
    <td style="vertical-align: top !important;">
        <p>When defining a dbt transformation configuration, use the output mapping to define tables from the execution to be imported within Keboola storage.</p>
        <p>The execution engine stores artifacts and job run details in Keboola Metastore.</p>
        <p>Additionally, the transformation UI provides deeper insights (thanks to artifacts) into the execution run, such as Timeline visualization and dbt docs.</p>
    </td>
    <td style="vertical-align: top !important;">
        <p>Data is transformed in users’ DWH so no data is being transferred to the Keboola platform. However, the execution engine stores artifacts and job run details in Keboola Metastore.</p>
        <p>Additionally, the transformation UI provides deeper insights (thanks to artifacts) into the execution run, such as Timeline visualization and dbt docs.</p>
    </td>
    <td style="vertical-align: top !important;">
        <p>To <strong>trigger dbt Cloud jobs</strong>, use the <strong>dbt Cloud Job Trigger</strong> application (<code>kds-team.app-dbt-cloud-job-trigger</code>).</p>
        <p>You can opt to wait for results and store job artifacts and job run details in Keboola Metastore.</p>
        <p>To <strong>extract metadata from dbt Cloud</strong>, use the dbt Cloud API data source (<code>kds-team.ex-dbt-cloud-api</code>).</p>
    </td>
</tr>
</tbody>
</table>

<!-- VERIFY(Nikita): the New dbt Transformation dialog has no picture. The screenshot project (2026-11-30) offers only Snowflake SQL, Python, R and DuckDB under Create Transformation, so the dbt type and its Warehouse select could not be shot there; take a ringed still in a project with dbt enabled. -->

***Note:** Each component can have multiple configurations. They can differ by any configuration parameters. It is expected that users will have different configurations for different repositories. However, it is also possible for users to have different configurations for different branches (dev, prod, etc.), different run parameters (such as `tag: nighly`, model specification, etc.), or models to orchestrate portion of the dbt mono-repo.*

When using a dbt transformation on the Keboola infrastructure, you can additionally set up CLI with the local development environment against the provisioned infrastructure (workspace). Please see the dbt CLI section for more information.
