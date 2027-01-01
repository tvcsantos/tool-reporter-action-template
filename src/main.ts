import * as core from '@actions/core'
import { ActionOrchestrator } from './action/action-orchestrator.js'
import { gatherInputs } from './input/inputs.js'

/**
 * The main function for the action.
 *
 * @returns Resolves when the action is complete.
 */
export async function run(): Promise<void> {
  try {
    const inputs = gatherInputs()
    const exitCode = await new ActionOrchestrator().execute(inputs)
    if (exitCode !== 0) {
      core.setFailed(`Reporter exited with code ${exitCode}, failing...`)
    }
  } catch (error) {
    // Fail the workflow run if an error occurs
    if (error instanceof Error) core.setFailed(error.message)
  }
}
