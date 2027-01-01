# Use the reporter

This guide uses the Kubeconform example that comes with the template. If you've
[built your own reporter](./customizing.md), replace the action name and inputs
with yours.

## Example workflow

Run your tool first and save its results to a file. Then pass that file to the
reporter.

```yaml
name: Validate manifests

on:
  pull_request:
  push:
    branches:
      - main

permissions:
  contents: read
  checks: write
  pull-requests: write

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      # Run Kubeconform here and save its JSON results

      - name: Report the results
        if: ${{ !cancelled() }}
        uses: tvcsantos/kubeconform-reporter-action@v3
        with:
          file: path/to/results.json
```

Many tools end with an error when they find a problem, which would normally skip
the steps after them. The `if` line makes sure the report still appears.

## Report modes

Use `modes` to choose where the report appears. List one per line to use
several.

```yaml
modes: |
  pr-comment
  summary
```

| Mode         | Where the report appears               | Permission needed      |
| ------------ | -------------------------------------- | ---------------------- |
| `pr-comment` | A comment on the pull request          | `pull-requests: write` |
| `check`      | A check beside the commit's other ones | `checks: write`        |
| `summary`    | The summary page of the workflow run   | None                   |

If you don't set `modes`, pull requests get a comment and a check, and
everything else gets a check.

### Pull request comment

A new report replaces the reporter's previous comment. Outside a pull request,
this mode is skipped with a warning. If it was the only mode, the action creates
a check instead.

![A pull request comment saying all Kubernetes manifests are valid](images/pr_comment_ok_example.png)

![A pull request comment with a table listing one invalid manifest](images/pr_comment_error_example.png)

### Check

The check passes when there are no problems and fails when there are. Reports
that exceed GitHub's size limit are shortened, with a note saying so.

![A passing check saying there are no invalid manifests](images/check_ok_example.png)

![A failing check with a table listing one invalid manifest](images/check_error_example.png)

### Summary

![A workflow run summary saying all Kubernetes manifests are valid](images/summary_ok_example.png)

![A workflow run summary with a table listing one invalid manifest](images/summary_error_example.png)

## Inputs

| Input                   | Required | Default                                     | Description                                             |
| ----------------------- | -------- | ------------------------------------------- | ------------------------------------------------------- |
| `file`                  | Yes      |                                             | Path to the Kubeconform JSON results file               |
| `modes`                 | No       | See [report modes](#report-modes)           | Where the report appears, one mode per line             |
| `show-filename`         | No       | `true`                                      | Show the name of the file each problem was found in     |
| `comment-pr-on-success` | No       | `true`                                      | Comment on the pull request even when nothing was found |
| `fail-on-error`         | No       | `false`                                     | Fail the workflow step when the report contains errors  |
| `token`                 | No       | The workflow's token, `${{ github.token }}` | Token used to post comments and checks                  |

The example has no outputs.

## Troubleshooting

### The comment or check is missing

Look for `Resource not accessible by integration` in the workflow log. It means
the token isn't allowed to write, so add the permissions from the
[example workflow](#example-workflow).

GitHub gives workflows a read-only token when a pull request comes from a fork.
Use the `summary` mode there, since it doesn't need write access.

### The workflow passes even though the report shows problems

Set `fail-on-error` to `true`. Without it, a failing check still appears in
`check` mode, but the workflow step itself succeeds.

### The local preview can't find `GITHUB_STEP_SUMMARY`

The `summary` mode needs an existing file to write to. Create one and pass its
path, as shown in the [quick start](../README.md#quick-start).
