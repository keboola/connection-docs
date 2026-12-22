---
title: Pay As You Go (Free Plan)
lastUpdated: 2026-10-29
slug: 'management/payg-project'
search_keywords: [free tier, free plan, free tier pricing]
description: 'The limits of a Free Plan project, its free monthly minutes and how to buy more, how to upgrade it to a standard project, and when an inactive one is deleted.'
---



You can now start working with Keboola for free. Simply [sign up](https://connection.us-east4.gcp.keboola.com/wizard) on the website and create a free project.

Once you have one, [Getting started with Keboola](/getting-started/) walks you through your first steps in it.

## Free Plan Limits
Free Plan projects have the following limits:

- **Stack**: no option to choose a stack. The sign-up link above creates the project on Google Cloud **us-east4**, at `https://connection.us-east4.gcp.keboola.com`. If you signed up through that link, sign in later at that address, or pick **Google Cloud · United States · us-east4** in the stack picker on the sign-in page at `connection.keboola.com`. Read more about stacks [here](/overview/#stacks).
  <!-- VERIFY(Martin Matějka): are all new Free Plan projects created on us-east4, and since when? The page says only that the sign-up link above creates one there. The sign-in picker (read live 26 Oct 2026) marks two stacks PAY AS YOU GO: Google Cloud · United States · us-east4 and Azure north-europe. Do Free Plan projects live on north-europe, and should the page tell those readers to sign in there? The FAQ on keboola.com/pricing still says Free Plan projects are hosted in MS Azure in the EU, and connection.north-europe.azure.keboola.com/wizard answers 200. -->
- **Single project:** each account is limited to one project, so it is not feasible for [multi-project architecture](/catalog/multi-project/).
- **Data Catalog:** sharing & grouping data using the [data catalog](/catalog/) is not available. 
- **Transformations:** are limited to SQL, Python, and R.
- **Dynamic backend scaling:** possibility to choose the [backend size](/transformations/snowflake-plain/) for each transformation is not available. 
- **Performance:** is limited to an XSmall data warehouse (DWH) (half the speed of standard projects) and doesn’t allow for Python workspace sizing.
- **Storage:** is limited to 250 GB of data storage.
- **Time travel:** is not supported and there is no option to restore data if bucket or table has been accidentaly deleted.
- **Support:** while we strive to provide great support even under the Free Plan, there is no service-level agreement (SLA) and we will deal with the tickets on a best-effort basis. 

<!-- VERIFY(Nikita): a new Free Plan project (6375, us-east4, 2026-10-01) reported storage.dataSizeBytes = 50000000000 (50 GB) through /v2/storage/tokens/verify, read while Billing still asked to activate the account, against the 250 GB this page states. One of the two is wrong. -->

## DWH Backend
In Pay As You Go projects, only a Keboola-managed backend is available. You can use your own database ([Bring Your Own Database](/storage/byodb/)) within any of the subscription plans.

## Pricing & Purchasing Additional Minutes
Each Free Plan project receives up to 60 minutes of free runtime per month, limited to the actual usage from the previous month (for example, if a project used only 30 minutes last month, it will receive 30 free minutes this month). Minutes are used for running of any process 
(component jobs, active Python workspaces, SQL queries in Keboola-managed DWH, etc.). The only exceptions are Flow/Orchestration jobs,
which do not consume any minutes.

Additional minutes can be purchased within the platform by using a credit card to prevent your jobs being blocked after you have used
all your free minutes. There is no contract apart from the Free Plan Terms of Services. 

Unused free minutes do not roll over from one month to the next. Purchased minutes do not expire during the life of the project.

To purchase additional minutes for your project:
- On the top bar menu, select **Your profile icon > Billing**.
- Select **Top Up** additional minutes.
- Enter your billing and credit card details and click **Pay**.

After we process your payment, the extra minutes will be synced to your project.

## Troubleshooting

If your credit card is declined when purchasing more minutes, possible reasons include:
- The credit card details provided are incorrect.
- The credit card account has insufficient funds.
- You are using a virtual credit card and it has insufficient funds, or has expired.
- The transaction exceeds the credit limit.
- The transaction exceeds the credit card’s maximum transaction amount.

## Free Plan Project Upgrade
Any Free Plan project can be upgraded to a [standard Keboola project](/management/project/) upon the execution 
of our standard order form under the Master Software Subscription Agreement (MSSA).

## Project Deletion

If your project does not use any minutes for 30 days, we will mark it as inactive and scheduled for deletion. 
We will inform you about that, and send you several warning emails.

Next, 45 days after marking your project as inactive, we will check it one more time, to make sure that it is still inactive 
and that you have not requested the deletion to be canceled.

If, during those 45 days, there has been no new activity in your project and we have not received a request from you to cancel 
the deletion, we will then permanently delete the project.

**Next:** [Organizations](/management/organization/)
