---
title: Project Deletion
lastUpdated: 2026-11-30
description: 'Delete a Keboola project from the project settings, and what happens after you mark it for deletion. Export the project first if you need its data.'
slug: 'management/project/delete'
redirect_from:
  - /management/project-delete/
---

It is possible to entirely delete your project. However, consider [exporting the project](/management/project/export/) first.

To delete your project, go to **Project settings** → **Project** and click **Request removal**
in the **Delete this project** card. This marks your project for deletion, and, for some time, nothing else happens.

![Project settings, Project page, with Request removal ringed](/management/project/delete/delete-request-removal.png)

<!-- Checked 2026-12-09 in the production branch of the screenshot project: the Delete this project card reads "We'll keep a backup for 60 days. After 60 days, the project will be permanently deleted." The button was not clicked. VERIFY(Nikita): what Request removal does next (a confirmation dialog, or a request that someone approves). The button was not clicked on 2026-11-30; the old text said the Delete Project button marks the project for deletion at once. -->

Once marked, the project enters a **60-day grace period** during which

- the project cannot be accessed.
- all project operations, such as data loads and flows, are stopped.
- a request for **undeleting** the project can be sent to our [support team](mailto:support@keboola.com).

After the grace period expires, the deletion becomes **irreversible**, and the project along with any associated data
will be purged and gone for good.

Again, we strongly suggest you [**export your project**](/management/project/export/) before deleting it.

**Important**: Expiring projects will be deleted **automatically** when the expiration day is due.
You will receive a **notification** a week in advance.
When an expired project is deleted, the same grace period rules apply as if it was deleted manually.
