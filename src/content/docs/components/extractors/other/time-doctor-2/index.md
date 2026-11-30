---
title: Time Doctor 2
lastUpdated: 2026-11-30
slug: 'components/extractors/other/time-doctor-2'
description: 'Import users, worklogs, edit time, time use, projects and tasks from Time Doctor 2 with a user email and password and a from and to time range.'
redirect_from:
    - /extractors/other/time-doctor-2/
---


The connector calls the [Time Doctor 2 API](https://api2.timedoctor.com/).

<!-- Reference-type page. Source: keboola/connection-docs history; classified 2026-10-13. -->

## Configuration
[Create a new configuration](/components/configurations/#create-a-configuration) of the **Time Doctor 2** connector.
You need to provide an email address and the password of a user with appropriate access rights.

![Screenshot - A Time Doctor 2 configuration with the Email field marked](/components/extractors/other/time-doctor-2/time-doctor-2-email.png)

To configure what data you want to extract, you can use the following parameters:

### Authorization

- `email` – [REQ] Email address of the user the API will be authenticated with
- `#password` – [REQ] Password of the user the API will be authenticated with
- `company_id` – [OPT] If not specified, the component will fetch data for the first company
that the companies endpoint will return.

### Time Range Settings

- `From` - [OPT] Enter the timestamp in `%Y-%m-%dT%H:%M:%S` format or a relative date of valid [dateparser](https://dateparser.readthedocs.io/en/latest/) format. Defaults to now if empty.
- `To` - [OPT] Enter the timestamp in `%Y-%m-%dT%H:%M:%S` format or a relative date of valid [dateparser](https://dateparser.readthedocs.io/en/latest/) format. Defaults to now if empty.

### Endpoints

 - `users` – [OPT] ***this endpoint is required for the processing worklog, edit-time and timeuse endpoints***
 - `worklog` – [OPT] fetches data from the [worklog](https://api2.timedoctor.com/#/Activity/getActivityWorklog) endpoint
 - `edit-time` – [OPT] fetches data from the [edit-time](https://api2.timedoctor.com/#/Activity/getActivityEditTime) endpoint
 - `timeuse` – [OPT] fetches data from the [timeuse](https://api2.timedoctor.com/#/Activity/getActivityTimeuse) endpoint
 - `projects` – [OPT] fetches data from the [projects](https://api2.timedoctor.com/#/Projects/projects) endpoint
 - `tasks` – [OPT] fetches data from the [tasks](https://api2.timedoctor.com/#/Tasks/tasks) endpoint

### Additional Settings

 - `users` - [OPT] If set to false, the component will truncate data in the existing Keboola tables.
 <!-- VERIFY(Nikita): this Additional Settings parameter is probably not named `users` (that is an endpoint above); check the name in the component's schema. -->

When done, **save** the configuration. 
