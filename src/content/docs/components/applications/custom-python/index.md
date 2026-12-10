---
title: Custom Python
lastUpdated: 2026-11-30
description: 'Run your own Python code in Keboola: pick the Python version, write code in the UI or load it from Git, and add dependencies and encrypted parameters.'
slug: 'components/applications/custom-python'
---



This component lets you run custom Python code directly in Keboola. Use it to call external APIs,
process files, push data to third-party systems, or build any integration that isn't covered by an existing connector —
all without leaving Keboola.

<!-- Reference-type page. Type declared in the 2026-11-19 section rework; the content is unchanged and was not re-checked against the component. -->

## When to Use Custom Python

| Scenario | Use |
|---|---|
| Transform or aggregate data already in Keboola Storage | [Python Transformation](/transformations/python-plain/) |
| Connect to an external API or service, download or push data | **Custom Python** |
| Store and use sensitive credentials (API keys, passwords, tokens) | **Custom Python** |
| Share logic across multiple Keboola projects | **Custom Python** |

## Key Features

- **Secure parameters** — Encrypt API keys, tokens, and passwords directly in the Keboola UI using the `#` prefix.
- **Flexible code source** — Write code in the Keboola UI, or load it from a Git repository.
- **Clean environment** — Each run uses an isolated container. Install only the packages you need.
- **Multiple Python versions** — Choose Python 3.12, 3.13, or 3.14.

## Configuration

[Create a new configuration](/components/configurations/#create-a-configuration) of the **Custom Python** application.

### Python Version

Select the Python version for your code under **Python Version & Environment Isolation**:

- **Python 3.14** *(recommended)*: isolated environment with only the packages you install.
- **Python 3.13**: isolated environment.
- **Python 3.12**: isolated environment.
- **Python 3.10**: shared environment with many pre-installed packages in legacy versions. It used to be the default. Not recommended, as it will be deprecated in the future.

<!-- Checked 2026-11-30 in the UI of the screenshot project: the options read Python 3.14 – Isolated environment (just the packages of your choice) – This is the recommended choice; Python 3.13 / 3.12 – Isolated environment; Python 3.10 – Shared environment (contains many pre-installed packages in legacy versions) – This used to be the default choice. The source options are Enter manually into text areas below and Get from Git repository. Checked 2026-12-09: the same labels are the venv and source enum_titles in the Developer Portal (apps-api.keboola.com/apps/kds-team.app-custom-python). -->

:::tip
Use an isolated environment (Python 3.12 or newer) to avoid package version conflicts and keep your code maintainable.
:::

### Source Code & Dependencies

Choose where your Python code comes from:

**Enter manually into text areas below** *(default)*

Write or paste your code directly in the Keboola UI. Use the **Python Packages** field to list any extra packages to install.

**Get from Git repository**

Load code from a public or private Git repository. See [Git Configuration](#git-configuration) below.

### User Parameters

Use **User Parameters** to pass configuration values to your code — for example an API base URL,
a target table name, or debug flags. Enter them as a JSON object:

```json
{
  "base_url": "https://api.example.com",
  "#api_key": "YOUR_API_KEY"
}
```

Any key starting with `#` (e.g., `#api_key`) will be **encrypted** when you save the configuration.
The decrypted value is available to your code at runtime via `CommonInterface`.

***Note:** Unlike [Python Transformations](/transformations/python-plain/), which store all code and parameters as plaintext, Custom Python encrypts any parameter whose key begins with `#`. Use Custom Python (or another component supporting `#`-encrypted parameters) to hold credentials — never a transformation.*

## Git Configuration

When using **Get from Git repository** as your code source, fill in the repository settings:

![Screenshot - Get from Git repository under Source Code & Dependencies](/components/applications/custom-python/custom-python-git.png)

- **Repository URL** — Supports both HTTPS and SSH formats.
- **Repository Visibility & Authentication** — Choose one of:
  - **None (public repository or organization GitHub App)** — No credentials stored. Use it for a public repository or with the organization GitHub App.
  - **Private – Personal Access Token** — The token is encrypted in Keboola Storage.
  - **Private – SSH Key** — The private key is encrypted in Keboola Storage.
- **Organization GitHub App** — Select **Use the organization's GitHub App** to clone a private GitHub repository
  through your organization's GitHub App, without storing credentials. Use an `https://` repository URL and set
  **Repository Visibility & Authentication** to **None (public repository or organization GitHub App)**.
  An organization admin has to [connect the GitHub organization](/management/organization/#connect-github) first.
- **Branch Name** — The branch to check out. Defaults to `main`. Use **List Branches** to pick from the repository.
- **Script Filename** — The Python file to run. Defaults to `main.py`. Use **List Files** to pick from the repository.

### Dependencies

Place your dependency file in the repository root:

- `pyproject.toml` + `uv.lock` *(recommended)* — Modern approach using [uv](https://docs.astral.sh/uv/).
- `requirements.txt` — Legacy approach.

If both are present, `pyproject.toml` + `uv.lock` takes precedence.

## Writing Your Code

Your code communicates with Keboola Storage and configuration via the
[`keboola-component`](https://pypi.org/project/keboola-component/) Python library and `CommonInterface`.

The following snippet is pre-filled in every new configuration and shows the basic pattern:

```python
from keboola.component import CommonInterface

ci = CommonInterface()
# Access user parameters defined in the configuration
print(ci.configuration.parameters)
```

For the full `CommonInterface` reference — including reading input tables, writing output tables,
working with files, state files, error handling, and logging — see the
[Developer Documentation](https://developers.keboola.com/extend/component/tutorial/).

## Using Kai to Configure Custom Python

[Kai](/kai/), Keboola's AI assistant, can help you set up and work with the Custom Python component directly
from the Keboola UI. Open Kai in your project and describe what you need — for example:

- *"Create a Custom Python configuration that fetches data from the Stripe API and saves it to Storage."*
- *"Help me set up a Custom Python component to push data from my orders table to a REST API."*
- *"Debug my Custom Python job — it's failing with a connection timeout."*

Kai understands the Custom Python component's configuration, the `CommonInterface` library,
and Keboola best practices. It can generate code snippets, configure user parameters with
encrypted credentials, set up Git repository integration, and troubleshoot failed jobs —
all within the chat.

:::tip
When asking Kai to build a Custom Python configuration, be specific about the external service,
authentication method, and which tables or files you want to read or write. The more context you provide, the better the result.
:::

## Example Repository

We have prepared a [simple example project](https://github.com/keboola/component-custom-python-example-repo-1)
to help you get started with running code from a Git repository. It can also serve as a template for your own projects.
