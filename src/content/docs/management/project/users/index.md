---
title: Project Users
lastUpdated: 2026-11-30
description: Invite users to a project, give them a role, change or remove their access, and set up sign-in with Google or multi-factor authentication.
slug: 'management/project/users'
search_keywords: [permissions, user permissions, roles, read only role, invite colleague]
redirect_from:
  - /management/users/
---



To be able to work with Keboola, each user needs to have the following:

- Platform-wide Keboola account
- Access to a specific project

Each user is, system-wide, **identified by their email address**.
This means that you need to enter correct email addresses for existing users.
Be especially careful about company aliases; from Keboola's point of view, they are different users.

What a user does in the project is recorded under their
[legacy storage token](/management/project/tokens/#legacy-storage-token). This is important for
[tracing operations](/management/project/tokens/#token-events) done by that user.

## User Roles

There are the following user roles available:

- **Share** – the user has full administrative access to the project, including sharing data in the [Data Catalog](/catalog/).
    _Note: The Share role can only be granted by an [organization member](/management/organization/)._
- **Admin** – the user has full administrative access to the project.
- **Guest** – the user can access all project data, but **cannot** 
    - change project settings _(name, description, etc.)_;
    - delete the project;
    - manage users;
    - manage [API tokens](/management/project/tokens/);
    - permanently remove configurations in [trash](/components/configurations/#delete-and-restore-a-configuration);
    - create an external authorization link; and
    - change the name, the schedule, and the disabled status of an existing flow.
- **ReadOnly** – the user can view all project data, but **cannot**
    - create, modify or delete configurations of [components](/components/), [flows](/flows/) and [transformations](/transformations/);
    - run any components, flows and transformations;
    - import and modify data in [Storage](/storage/);
    - use [Data Catalog](/catalog/);
    - change project settings _(name, description, etc.)_;
    - create an external authorization link;
    - delete the project;
    - manage users; and
    - manage [API tokens](/management/project/tokens/).
- **Developer** – the user can write to any development branch but **cannot edit** the production branch.
- **Reviewer** – the user extends the Developer role with the right to **approve** merge requests (except for their own requests).
- **Production Manager** – the user has the right to
    - **merge** the merge requests;
    - **manage** configuration state in the production branch;
    - **link/unlink**  a bucket;
    - **manage** production credentials (in variable storre);
    - **manage** triggers;
    - **run** jobs;
    - **manage** notifications (for flows). However, they
    - **cannot make changes** in development branches (edit configurations, etc.).

**Notes:**<br />*The ReadOnly role is currently available on all stacks for projects with feature `queuev2`.*<br />*The Developer, Reviewer and Production Manager roles are currently only available when the feature of Governed Change Management is active.*<br />*If the Production Manager is also an Organization Admin, they can invite new members to the project and assign them the Production Manager role.*

## Inviting User
If you want to add a new user to the project, go to **Project settings** → **Users** and
click the **Invite User** button:

![Project settings, Users page, with Invite User ringed](/management/project/users/users-invite.png)

Enter the user's email and grant them a role in the project.
The user is listed among the project users with a pending invitation.

If you delete an invitation before it is accepted by the invitee or if the invitee declines it, 
they will never become a member of the project.
The steps that follow an invitation differ depending on whether the user already exists or is new.

### New User
If the user does not have a platform-wide Keboola account yet, their name in the user list will be
labelled as `Not activated yet`.

They will receive an invitation email.
When they click the **Activate Your Account** button, they will be taken to the activation form.

After filling it in, the [login form](/management/project/users/#authentication) appears.
They can immediately login to Keboola and see their invitation to the project they have been invited to.
Once they accept it, you will see their chosen screen name in the user list.

### Existing User
If the added user already has a Keboola account, you will see their screen name in the user list right away.

***Note:** If you intend to invite an existing user, it is a good idea to verify the screen name.
If you see `Not activated yet` instead of the screen name, it means that there is no Keboola account associated with the email address.*

The user will receive an email invitation.
The link leads to the [account settings](/management/account/#invitations) where the user can see their pending invitations.
Invitations are also shown on the welcome screen with the project list.

Until the user accepts the invitation, they are not allowed to enter the project.
Once the invitation is accepted, the user becomes a member of the project.

## Changing User Role
You can change the role of an existing project member directly from the user list. Click the **Change role** icon
in the user's row:

![Project settings, Users page, with the Change role icon of a user row ringed](/management/project/users/users-change-role.png)

A modal dialog will appear, allowing you to select a new role from the available options. The available roles depend
on your project setup:

- **Standard projects** — Share, Admin, Guest, and Read Only.
- **Governed Change Management projects** — Production Manager, Developer, and Reviewer.

**Who can change roles:**

- In standard projects, users with the **Admin** or **Share** role can change roles of other users.
  The **Share** role can only be assigned by an [organization member](/management/organization/).
- In projects with Governed Change Management active,
  the **Production Manager** can change roles of other users.

*Note: Changing roles is not available when SAML-based role management is enabled.*

## Removing User
You may remove a user from a project by clicking the **Remove from project** icon (the trash can) in the user's row:

![Project settings, Users page, with the Remove from project icon of a user row ringed](/management/project/users/users-remove.png)

The user will receive a notification email about being removed from the project.
The removal is effective immediately. Any following operations will
be unauthorized, regardless of whether the user will be logged in at the moment or not.
Removing a user from a project has no effect on the data in it;
everything the particular user did there stays untouched.
You can also leave a project voluntarily by pressing the **Leave** button.

**Important:** However, you will not be able to re-join the project unless
someone invites you again or unless you are a member of the project [organization](/management/organization/).

## Who Can Access Project
It is important to understand the concept of [organizations](/management/organization/) to asses what persons might be able to
access a specific project. For a quick overview, here is a complete list of persons able to access a given project:

- Active users of the project (listed on the **Users** page of **Project settings**)
- Users invited to the project (listed on the **Users** page of **Project settings** with the note **Invited**)
- Users of the [organization](/management/organization/) to which the project belongs
- Users of the [maintainer](/management/organization/) to which the project organization belongs, provided that [**Auto Join**](/management/support/#require-approval-for-support-access) is **enabled**
- Keboola support staff, provided that [**Auto Join**](/management/support/#require-approval-for-support-access) is **enabled**

No other user can enter the project. If Auto Join is disabled, maintainer users and Keboola Support staff can
see the name of the project and request access which must be approved by a current member of the project.

## Authentication
There are three options for authenticating a Keboola account:

- Google account
- Combination of an email address and the associated password
- Combination of an email address and the associated password with multi-factor authentication

The options are described in detail below.

### Google Account
If you have a Google Account (Gmail), you can use it to authenticate to Keboola.
Click the respective button on the login page.

<!-- VERIFY(Nikita): picture missing. Add a ringed still of the Google sign-in button on the login page; it needs a signed-out browser, and the 2020 shot showed an old login page. -->

Then follow the Google instructions to authorize Keboola.
No configuration in Keboola is necessary to enable Google Account login.
Bear in mind, however, that the Google Account email must match the email you are using in Keboola.

### Multi-Factor Authentication
Enable multi-factor authentication (MFA) in your [account settings](/management/account/#multi-factor-authentication).
You can review the state of MFA for any user in the **MFA** column of the user list.

<!-- Checked 2026-12-09 in the production branch of the screenshot project at 1600 px: the Users list has the columns User, Role, MFA, Joined, Expires, Invited/Approved by and Actions. -->

## Authorization
All users listed on the **Users** page of **Project settings** are project administrators.
This means they can perform all operations within the project. If you need to limit authorization
to certain operations or data, there are two options to choose from:

1. Split the project into multiple projects.
2. Use [Storage Tokens](/management/project/tokens/) instead of full user accounts.
