# Customize the template

Turn the Kubeconform example into a reporter for your own tool. Start with the
[quick start](../README.md#quick-start) so you have a repository and a working
local preview.

Every place you're likely to change is marked with a `TODO` comment. List them
with this command.

```sh
git grep -n TODO -- action.yml src
```

## Describe your tool's results

1. Save a real results file from your tool in `__fixtures__/`, along with one
   that has no problems. Remove anything private first.
1. Replace the types in `src/model/kubeconform.ts` with the structure of your
   tool's results.
1. If the results aren't JSON, change `parseReport` in
   `src/action/action-orchestrator.ts` to read your format.

## Design the report

1. List the columns you want in `src/model/report-line.ts`.
1. In `src/report/kubeconform-report-generator.ts`, update the titles, the table
   header and the code that fills in each row.
1. In the same file, decide what counts as a failure. The example treats every
   entry in `resources` as a problem, so filter out passing entries if your tool
   lists those too.
1. Change the short pass and fail messages in `src/report/check-reporter.ts`.

If you rename the Kubeconform files or classes, update their imports in
`src/action/action-orchestrator.ts`.

## Name your action

1. Set the name, description and inputs in `action.yml`. Keep
   `src/input/inputs.ts` in step with any inputs you add, rename or remove.
1. Set both names in `src/action/constants.ts`. `APPLICATION_NAME` is how the
   action recognizes its own earlier comments, so give each reporter a different
   one. Two reporters sharing a name would delete each other's comments.
1. Update the project details in `package.json`, then replace the `README.md`,
   changelog, license holder, `CODEOWNERS` and repository links with your own.

## Check your changes

1. Point `INPUT_FILE` in your `.env` file at your sample results. Add any new
   inputs there too, then run the local preview again.
1. Update the tests in `__tests__/` and the sample filenames in
   `.github/workflows/ci.yml` and `.github/workflows/test.yml`.
1. Run the [tests and build](../README.md#test-and-build), then commit
   everything, including `dist/`.

## Use it in a workflow

Push your changes to `main`, then refer to your repository in a workflow. The
[usage guide](./usage.md#example-workflow) has a complete example to adapt.

```yaml
- uses: OWNER/REPO@main
```

Once you [publish a release](./maintaining.md#publish-a-release), switch to a
version tag so that later changes don't reach your workflows unexpectedly.
