/**
 * Unit tests for the action's main functionality, src/main.ts
 *
 * To mock dependencies in ESM, you can create fixtures that export mock
 * functions and objects. For example, the core module is mocked in this test,
 * so that the actual '@actions/core' module is not imported.
 */
import { jest } from '@jest/globals'
import * as core from '../__fixtures__/core.js'
import * as github from '../__fixtures__/github.js'

// Mocks should be declared before the module being tested is imported.
jest.unstable_mockModule('@actions/core', () => core)
jest.unstable_mockModule('@actions/github', () => github)

// The module being tested should be imported dynamically. This ensures that the
// mocks are used in place of any actual dependencies.
const { run } = await import('../src/main.js')

const ERROR_FILE = './__fixtures__/kubeconform-result-error.json'
const OK_FILE = './__fixtures__/kubeconform-result-ok.json'
const PREFACE =
  '<!-- Comment automatically managed by kubeconform-reporter, do not remove this line -->'

function setInputs(
  file: string,
  modes: string[],
  options: { failOnError?: boolean; commentPrOnSuccess?: string } = {}
): void {
  const inputs: Record<string, string> = {
    file,
    token: 'token',
    'comment-pr-on-success': options.commentPrOnSuccess ?? ''
  }
  core.getInput.mockImplementation((name) => inputs[name] ?? '')
  core.getMultilineInput.mockReturnValue(modes)
  core.getBooleanInput.mockImplementation((name) =>
    name === 'fail-on-error' ? (options.failOnError ?? false) : true
  )
}

describe('main.ts', () => {
  beforeEach(() => {
    github.context.eventName = 'pull_request'
    github.context.payload = { pull_request: { head: { sha: 'head-sha' } } }

    github.createCheck.mockResolvedValue({ status: 201, data: { id: 42 } })
    github.updateCheck.mockResolvedValue({ status: 200, data: {} })
    github.listComments.mockResolvedValue({ status: 200, data: [] })
    github.createComment.mockResolvedValue({ status: 201, data: {} })
    github.deleteComment.mockResolvedValue({ status: 204, data: {} })
    core.summary.addRaw.mockReturnValue(core.summary)
  })

  it('Writes a summary', async () => {
    setInputs(ERROR_FILE, ['summary'])

    await run()

    expect(core.summary.addRaw).toHaveBeenCalledWith(
      expect.stringContaining('Invalid Kubernetes manifests found!')
    )
    expect(core.summary.write).toHaveBeenCalledTimes(1)
    expect(core.setFailed).not.toHaveBeenCalled()
  })

  it('Comments and creates a check by default on pull requests', async () => {
    setInputs(ERROR_FILE, [])

    await run()

    expect(github.createComment).toHaveBeenCalledTimes(1)
    expect(github.createCheck).toHaveBeenCalledWith(
      expect.objectContaining({ head_sha: 'head-sha' })
    )
    expect(github.updateCheck).toHaveBeenCalledWith(
      expect.objectContaining({ check_run_id: 42, conclusion: 'failure' })
    )
  })

  it('Falls back to a check outside of pull requests', async () => {
    github.context.eventName = 'push'
    setInputs(OK_FILE, ['pr-comment'])

    await run()

    expect(core.warning).toHaveBeenCalledTimes(2)
    expect(github.createComment).not.toHaveBeenCalled()
    expect(github.createCheck).toHaveBeenCalledWith(
      expect.objectContaining({ head_sha: 'merge-sha' })
    )
    expect(github.updateCheck).toHaveBeenCalledWith(
      expect.objectContaining({ conclusion: 'success' })
    )
  })

  it('Replaces only its own previous comment', async () => {
    github.listComments.mockResolvedValue({
      status: 200,
      data: [
        { id: 1, body: 'Someone else' },
        { id: 2, body: `${PREFACE}\r\nOld report` }
      ]
    })
    setInputs(ERROR_FILE, ['pr-comment'])

    await run()

    expect(github.deleteComment).toHaveBeenCalledTimes(1)
    expect(github.deleteComment).toHaveBeenCalledWith(
      expect.objectContaining({ comment_id: 2 })
    )
    expect(github.createComment).toHaveBeenCalledTimes(1)
  })

  it('Does not comment on success when disabled', async () => {
    setInputs(OK_FILE, ['pr-comment'], { commentPrOnSuccess: 'false' })

    await run()

    expect(github.createComment).not.toHaveBeenCalled()
  })

  it('Fails on report errors when fail-on-error is set', async () => {
    setInputs(ERROR_FILE, ['summary'], { failOnError: true })

    await run()

    expect(core.setFailed).toHaveBeenCalledWith(
      'Reporter exited with code 1, failing...'
    )
  })

  it('Cancels the check and fails when the file is not valid JSON', async () => {
    setInputs('./README.md', ['check'])

    await run()

    expect(github.updateCheck).toHaveBeenCalledWith(
      expect.objectContaining({ conclusion: 'cancelled' })
    )
    expect(core.setFailed).toHaveBeenCalledWith(expect.stringContaining('JSON'))
  })

  it('Fails on an invalid mode', async () => {
    setInputs(OK_FILE, ['nope'])

    await run()

    expect(core.setFailed).toHaveBeenCalledWith(
      expect.stringContaining("Invalid modes option 'nope'")
    )
  })
})
