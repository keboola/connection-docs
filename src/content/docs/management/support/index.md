---
title: Keboola Support
lastUpdated: 2026-11-30
description: 'Get help from Keboola support from inside your project, control support users'' access to it, and what to do if you are locked out of Keboola.'
slug: 'management/support'
---



There are multiple ways to obtain support from within your project (if you cannot access your account at all, see [below](#locked-out-of-keboola)). 
First and foremost, click **Support & Help** at the bottom of the left navigation, select **Support & Feedback**, and fill in the form
to create a ticket to reach your maintainer. **My Support Requests** in the same menu lists the tickets you have sent.

![The Support & Help menu open, with Support & Feedback ringed](/management/support/support-feedback.png)

Secondly, if you happen to trigger a server error while working with Keboola, click **Contact Support**
in the error alert message.

<!-- The label comes from the 2019 screenshot support-error.png (removed because it showed a person's name and photo): a job detail with an error alert and a CONTACT SUPPORT button under the message. VERIFY(Nikita): check the button label in today's error alert. -->

## Keboola Support Users
In order to solve an issue or gain context regarding an application error, a technical support member
may require access to your project. By default, Keboola support staff [may join](/management/project/users/#who-can-access-project) your project when
requested, and they will appear in the member's list marked by the Keboola badge.

Keboola technical support users are marked with the **octopus badge**. Maintainer users are not marked.
Both will always have MFA enabled, their accounts always expire, and they are
required to have a reason to enter the project. They also do not count towards the project limits.

## Require Approval for Support Access
Some organizations may prefer to have a starker demarcation for their projects with regard to access by
the support team. To facilitate this transparency, we have introduced the option to require approval for
all temporary access by Keboola support accounts and maintainers.
The setting can be found in the [organization settings](/management/organization/#organization-settings).

<!-- Checked 2026-12-09 in the screenshot project: the user menu has no My Account & Organizations item (it lists Account Settings, User Features, Project Settings, Project Consumption, Organization Usage, Appearance, Leave Project, Logout), and Account Settings has no organizations section. VERIFY(Nikita): the path to the organization settings for an organization admin today; the account used is not an organization admin. -->

With Auto Join off, a joining support account will require approval by an existing project user in
order to gain access. When a support user requests access, each active project user will receive an
email notification.

The requesting user will appear in the user list. Any active project user can use
the links provided in the requesting user's row to either approve or reject the access request.

<!-- VERIFY(Nikita): picture missing. Add a ringed still of Approve in a pending access request's row on Project settings → Users; the screenshot project had no pending request on 2026-11-30, and the 2019 shot showed people's names. Also check the labels of the approve and reject links. -->

When the request is approved or rejected, the requester receives an email notification.
If the request is approved, the requester becomes a user of the project. The list then shows both the
reason stated in the request and also which project user approved the request.

### Organization Changes
When [Auto Join](#require-approval-for-support-access) is disabled, it limits
[who can access the projects](/management/project/users/#who-can-access-project) in the organization. It also means
that neither [the maintainer](/management/organization/), nor Keboola Support can join the organization itself.

In other words, when Auto Join is turned off for an organization, only the organization users and project users may
access its projects. Every new user of the organization must be explicitly invited. Every new user of any of its projects
must either be explicitly invited or be a user of the organization.

## Locked Out of Keboola?
If you happen to be locked out of Keboola and need to contact Keboola Support, please email [support@keboola.com](mailto:support@keboola.com) 
or use the **support form** available at the [Keboola Support Portal](https://keboola.atlassian.net/servicedesk/customer/portal/9).
