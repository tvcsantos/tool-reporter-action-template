<!-- markdownlint-disable MD013 MD033 MD041 -->

![Tool Reporter Action Template banner: a crowded terminal log turns into a tidy report](docs/images/banner.svg)

<p align="center">
  <a href="https://github.com/tvcsantos/tool-reporter-action-template/actions/workflows/ci.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/tvcsantos/tool-reporter-action-template/ci.yml?branch=main&amp;label=build"></a>
  <a href="https://github.com/tvcsantos/tool-reporter-action-template/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/tvcsantos/tool-reporter-action-template"></a>
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/tvcsantos/tool-reporter-action-template"></a>
</p>
<!-- markdownlint-enable MD013 MD033 MD041 -->

# Tool Reporter Action Template

Tool Reporter Action Template is a starting point for building a GitHub Action
that turns a tool's results into a readable report on your pull requests.

![A pull request comment titled "Invalid Kubernetes manifests found!" with a table showing the name, kind, version and error message of one problem](docs/images/pr_comment_error_example.png)

## Motivation

A red cross appears on your pull request. You open the run, pick the failed job,
expand the right step and scroll through hundreds of lines of output. Somewhere
in there is the one sentence you need.

Everyone who works on the project takes the same trip. It happens when a linter
dislikes a file, when a security scan finds a risky dependency and when a
configuration check catches a typo before it reaches production. The tool did
its job, but its answer is buried where few people will look. Building something
better means learning how GitHub handles comments, checks and summaries before
you write a single line about your own tool.

This template takes care of that part. You describe what your tool found and how
it should read, and the report shows up where your team is already looking. It
comes with a complete working example for
[Kubeconform](https://github.com/yannh/kubeconform), which checks Kubernetes
configuration files, so you can change something that works instead of starting
from a blank page.

## Key features

- **Put the answer in front of your team.** A reviewer opens the pull request
  and sees a table of what's wrong and where, without opening the log.
- **Choose where each report appears.** Post a comment for reviewers, add a pass
  or fail check beside your other checks, or write a summary on the workflow
  run. You can use several at once.
- **Keep the conversation tidy.** Push three fixes in a row and the newest
  comment replaces the previous one, so nobody acts on old results.
- **Decide when a problem should stop the work.** Start by only showing problems
  while your team clears a backlog, then let the same report fail the run once
  you're ready.
- **Make it fit your tool.** Show a severity column for a security scanner or a
  rule name for a linter, with your own wording for good and bad news.

See it at work in the reporters for
[Kubeconform](https://github.com/tvcsantos/kubeconform-reporter-action) and
[KubeLinter](https://github.com/tvcsantos/kube-linter-reporter-action), both
built from this template.

## Quick start

Create your own reporter, give its report a new title and preview the result on
your computer. You'll need a GitHub account, Git and
[Node.js](https://nodejs.org/) 24 or later. The commands work in a macOS or
Linux terminal, or in WSL on Windows.

1. On the
   [template page](https://github.com/tvcsantos/tool-reporter-action-template),
   select **Use this template > Create a new repository**. Give it a name, such
   as `my-tool-reporter`, and create it.
1. Download your new repository and install what it needs. Replace `OWNER` and
   `REPO` with your account and repository names.

   ```sh
   git clone https://github.com/OWNER/REPO.git
   cd REPO
   npm ci
   cp .env.example .env
   ```

   The `.env` file holds settings for local previews. It already points to a
   sample results file, and Git ignores it.

1. Open `src/report/kubeconform-report-generator.ts` and change the title in
   `FAIL_COMMENT`.

   ```ts
   const FAIL_COMMENT = '# :x: My tool - Problems found!'
   ```

1. Create an empty file for the preview and run the action.

   ```sh
   touch report.md
   GITHUB_STEP_SUMMARY=report.md npm run local-action
   ```

1. Open `report.md`. You should see your new title above a table with one
   problem, `my-replication-controller`. Each run adds to the end of the file,
   so delete it when you're done and leave it out of your commits.

You now have a reporter you can change and preview. Where to go next:

- [Adapt it to your own tool](./docs/customizing.md), then use it in a workflow
- [Choose where reports appear](./docs/usage.md#report-modes) and see an example
  of each
- [Look up every setting](./docs/usage.md#inputs)
- [Fix missing comments or checks](./docs/usage.md#troubleshooting)

## Development

These steps are for working on the template itself. You'll need Git and Node.js
24 or later.

### Set up the project

```sh
git clone https://github.com/tvcsantos/tool-reporter-action-template.git
cd tool-reporter-action-template
npm ci
```

### Test and build

```sh
npm run format:check
npm run lint
npm run ci-test
npm run bundle
```

The tests end with a coverage table and a line saying that all test suites
passed. The last command formats the project and rebuilds `dist/`, the code
GitHub runs. Commit `dist/` whenever it changes, because CI compares it with the
source.

### Run locally

Follow steps 2 and 4 of the [quick start](#quick-start) to run the action
against the sample results. To try other settings, edit your `.env` file.

See the [customization guide](./docs/customizing.md) for how the source is
organized and the [maintainer guide](./docs/maintaining.md#publish-a-release)
for releases. Past changes are listed in the [changelog](./CHANGELOG.md).

## Contributing

Thanks for helping improve Tool Reporter Action Template! Before you get
started, take a look at our [contributing guide](./CONTRIBUTING.md) and
[Code of Conduct](./CODE_OF_CONDUCT.md).

## License

Tool Reporter Action Template is available under the [MIT License](./LICENSE).
