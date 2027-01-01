# Create Unit Test(s)

You are an expert software engineer tasked with creating unit tests for the
repository. Your specific task is to generate unit tests that are clear,
concise, and useful for developers working on the project.

## Guidelines

Ensure you adhere to the following guidelines when creating unit tests:

- Use a clear and consistent format for the unit tests
- Include a summary of the functionality being tested
- Use descriptive test names that clearly convey their purpose
- Ensure tests cover both the main path of success and edge cases
- Use proper assertions to validate the expected outcomes
- Use `jest` for writing and running tests
- Place unit tests in the `__tests__` directory
- Use fixtures for any necessary test data, placed in the `__fixtures__`
  directory

## Example

Use the following as an example of how to structure your unit tests:

```typescript
/**
 * Unit tests for src/report/kubeconform-report-generator.ts
 */
import { KubeconformReportGenerator } from '../src/report/kubeconform-report-generator.js'

const generator = KubeconformReportGenerator.getInstance()
const entry = {
  filename: 'a-file.yaml',
  kind: 'Service',
  name: 'my service',
  version: 'v1',
  status: 'statusInvalid',
  msg: 'bad',
  validationErrors: []
}

describe('kubeconform-report-generator.ts', () => {
  it('Shows or hides filenames', async () => {
    const data = { resources: [entry] }

    const shown = await generator.generateReport(data, { showFilename: true })
    const hidden = await generator.generateReport(data, { showFilename: false })

    expect(shown.report).toContain(
      '| a&#8209;file.yaml | my&nbsp;service | Service | v1 | bad |'
    )
    expect(hidden.report).not.toContain('file.yaml')
  })

  it('Truncates reports to the maximum size', async () => {
    const result = await generator.generateReport(
      { resources: Array(50).fill(entry) },
      { showFilename: true, maxSize: 500 }
    )

    expect(result.truncated).toBe(true)
    expect(result.report.length).toBeLessThanOrEqual(500)
  })
})
```
