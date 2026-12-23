---
title: API Tokens
lastUpdated: 2026-11-30
slug: 'management/project/tokens'
description: 'Learn what Keboola API tokens are, how the legacy storage token differs from limited ones, and how to create, refresh and share a token with restricted access.'
redirect_from:
  - /storage/tokens/
---



All operations in a Keboola project must be authorized. This is technically done using **API tokens**. 

Keboola is built using the [API-first approach](https://apigee.com/about/tags/api-first-0); almost every 
operation done in Keboola is in fact an API call and uses an API token. A token is valid only within 
a **single project**. 

Apart from API tokens, there are also [management tokens](/management/account/#tokens), which are used 
to perform operations outside individual projects.

Normally, when you use the Keboola user interface, you sign in and the server handles your credentials
automatically. Therefore you need to work with tokens only when working with Keboola programmatically 
(or if you need to limit a user's authorization to certain operations or data). 
To learn more about all the available programmatic approaches, please follow our 
[developers documentation](/overview/api/).

You manage tokens on the **API tokens** page: in **Project settings**, select **API tokens**
under **Developer settings** in the section list.

![Project settings with API tokens ringed under Developer settings](/management/project/tokens/tokens-open.png)

<!-- Explanation-type page. Source: keboola/connection-docs history; classified 2026-10-13. -->

## Legacy Storage Token
Each project member with one of the [user roles](/management/project/users/#user-roles) has one legacy storage token
in the project, by default described by their email address. On the **API tokens** page it is the row marked **Yours**.
You cannot share or delete it. It is deleted when the user is
[removed from the project](/management/project/users/#removing-user).

What the token may do follows your project role:

- The token of an Admin or Share member can create and manage other tokens.
- The token of a Developer or Reviewer can create and manage other tokens with limits: it cannot create tokens with the
  `canCreateJobs`, `canManageDevBranches` or `canManageProtectedDefaultBranch` permission, and it cannot delete or
  refresh other tokens that have `canCreateJobs`.
- The token of a Production Manager cannot create ordinary limited tokens. It can create tokens with the `canCreateJobs`
  or `canReadAllProjectEvents` permission. Of the other tokens, it can delete or refresh only those with
  `canCreateJobs`.
- The token of a Guest can create only tokens without access to buckets and components, and cannot manage other tokens.
- The token of a ReadOnly member cannot create or manage other tokens.

A personal access token that you create yourself follows the same rules, unless you made it read-only: then it cannot
create or manage tokens.

To see the value of your own token again, go to **Project settings → Account → Access Tokens**, open
**Legacy Storage tokens** and reveal it. If you can't reveal it there, [refresh the token](#refreshing-token) to get
a new value; the old value stops working immediately.

## Working with Tokens
API tokens are created

1. automatically when joining a project (legacy storage token).
2. automatically when creating a new configuration of certain components (for example, flows).
3. automatically when running a JupyterLab workspace.
4. automatically when using [external OAuth](/components/authorization/#ask-the-account-owner-to-authorize) authorization.
5. manually when needed.

The other automatically created tokens have the lowest possible permissions for their task and also set expiration if possible.
These are the typical reasons to manually create a new API token:

- You want to use the [APIs](/overview/api/); this includes all of the [Storage clients](https://developers.keboola.com/integrate/storage/#storage-api-clients).
- You need to limit access to certain data (for example, share a single table) or components.

Although tokens cannot be used to directly log in to the Keboola user interface, they do allow executing almost all 
operations in a Keboola project. As such, they must be treated as secret. The value of a limited token is shown only
when the token is created or refreshed. For your own token, see [Legacy Storage Token](#legacy-storage-token). You should 
immediately [refresh a token](#refreshing-token) in case there is a suspicion that the 
token string was revealed to unauthorized persons.

When creating a new token, the following rules apply:

- Tokens by default give **no access** to any of the Keboola component configurations.
- Token bearers can only access **permitted** Storage buckets via the [Storage API](http://developers.keboola.com/integrate/storage/) or
[Storage console](https://storage-api-console.keboola.com/). 
- A token can run only the components you allow it to use.
- Tokens **cannot** be used to create other tokens. Only a member's [legacy storage token](#legacy-storage-token) or personal access token can do that, if the member's role allows it.

You should never share the same token in multiple applications. The number of tokens is not 
limited in any way, and there are no charges associated with them. Therefore, every time you need to provide
someone with a Keboola token, create a new one.

## Token Events
Keboola also tracks all operations performed by each token. You can view the list of events from 
the token detail page. Click the token, then open its **Events** tab to see every operation it performed:

![A token detail page with the Events tab ringed](/management/project/tokens/tokens-events.png)

You can also see changes to the token itself (e.g., permission changes).

***Note:** The history of token operations is kept for **6 months**. If you are interested in 
events associated with a particular storage object, view the events in [Storage](/storage/).*

## Limited Tokens
To add users with access limited to only some of your data, click **New Token** on the **API tokens** page:

![The API tokens page with New Token ringed](/management/project/tokens/tokens-new.png)

Limit access of that token to a single Storage bucket, for instance, `in.c-csv-import`.
You can also limit the token validity.

You can see and copy the token only once — right after it was created. If you
need the token value later, [refresh the token](#refreshing-token) to get a new value. The old value stops
working immediately, so update every script and integration that uses it.

Token details can be accessed and updated on the token detail page anytime.

## Limited Access to Components
For production use, it is recommended not to give away your legacy storage token but to create **dedicated** tokens for
different uses, each with a description that names its tool or user (for example "kbagent - Jane").
This also simplifies refreshing tokens as it is clear for what each token is used.

For example, suppose that you need to trigger data extraction from a MySQL database from within your own environment.
You would then create a token that is authorized for running the **MySQL database source connector** (`keboola.ex-db-mysql` component) and
**write** access to the `in.c-csv-import` bucket (which is used as a destination in the particular configuration you want to run).

*Note: For historical reasons, specifying the Orchestrator component in component permissions is optional. 
This means that the token will also work if it has access to no components.*

You can then give the token to the person responsible for the database process and be 
sure that they can use only that particular component in that particular bucket. They will be even able to 
reconfigure it — e.g., update the extraction queries (but only via the API).
Also, writing to a limited set of buckets is a good way of preventing accidentally overwriting data.

You can also specify if a token is allowed to delete configurations in [Trash](/components/configurations/#delete-and-restore-a-configuration) by 
selecting **Full Access** for Trash. This is rarely needed.

## Refreshing Token
Every token except internal ones can be **refreshed**: a new token value (token string) is generated, and the old token becomes 
immediately invalid. That means you have to update all places where the token was used.

To refresh a token, click its **Refresh token** icon in the token list.

![The API tokens list with the Refresh token icon on the legacy storage token row ringed](/management/project/tokens/tokens-refresh.png)

<!-- Checked 2026-12-09 in the production branch of the screenshot project: every project admin's own token row has a Refresh token icon; internal tokens, such as the ones Scheduler creates, have only a Send via email icon in the list, and an internal token's detail has only Send via email plus the note "Internal token: Note that internal tokens cannot be modified by users in the UI". VERIFY(Nikita): where a regular (non-internal) limited token is refreshed; the screenshot project has none, so whether "Every token can be refreshed" holds in the UI is still open, and internal tokens look like an exception. -->

A confirmation dialog is displayed. When you click **Refresh**, the old token will become invalid.
A new token is generated. Copy the new value now. If you refresh another member's legacy storage token, only that member can get its value.

## Sharing Token
:::caution[Deprecated]
Sending a token via email (the **Send via email** button) is deprecated and will be removed on February 4, 2027.
To get a token value again, [refresh the token](#refreshing-token); the old value stops working immediately. See the
[announcement](https://changelog.keboola.com/sending-api-tokens-via-email-will-be-removed-on-february-4-2027/) for details.
:::

You can share a token that you created to an arbitrary email address (including yours). You can
share it by clicking the **Send via email** button on the token detail page (or its icon in the token list). Note that the legacy storage token cannot be shared. 

![A token detail page with Send via email ringed](/management/project/tokens/tokens-send.png)

A message can be added to the email.
The recipient gets an email with a link to a page that shows the token.

Only the buckets you made accessible will be accessible by the token. If you set the token to expire, 
it will get deleted automatically after the specified period. In addition to sharing sections of 
your data with selected users, the buckets can be also used for writing;
people can send data directly to your Keboola project instead of struggling with FTP or e-mail attachments.
To revoke the access, simply delete or refresh the token.

The token can then be used with the [Storage API](https://developers.keboola.com/integrate/) 
or [other APIs](/overview/api/). 

### Storage Console
Typical usecase of sharing a token with someone is giving them a partial access to your project storage. The 
project can be accessed via a **Storage API Console**. All that is needed to enter the console is 
a valid Token.

The Storage Console allows some basic operations with the project [Storage](/storage/) such as table or file uploads and downloads.

<!-- VERIFY(Nikita): whether the Storage API Console is still offered. Its old screenshots were removed (one showed a token string, the other e-mail addresses); signing in needs a token, so it was not reshot. -->

The link to the Storage API Console is available at the token retrieval page as it is different for each 
[region](/overview/api/):

- [AWS US Region](https://storage-api-console.keboola.com/?endpoint=https%3A%2F%2Fconnection.keboola.com)
- [AWS EU Region](https://storage-api-console.keboola.com/?endpoint=https%3A%2F%2Fconnection.eu-central-1.keboola.com)
- [Azure EU Region](https://storage-api-console.keboola.com/?endpoint=https%3A%2F%2Fconnection.north-europe.azure.keboola.com)

---

**Next:** [Limits & Project Power →](/management/project/limits/)
