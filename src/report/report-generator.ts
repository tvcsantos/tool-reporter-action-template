import { ReportResult } from '../model/report-result.js'
import { ReportProperties } from './report-properties.js'

export interface ReportGenerator<D> {
  generateReport(
    reportData: D,
    properties: ReportProperties
  ): Promise<ReportResult>
}
