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
