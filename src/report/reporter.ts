import { ReportResult } from '../model/report-result.js'

export interface Reporter {
  report(data: ReportResult): Promise<void>
  maxSize: number | null
}
