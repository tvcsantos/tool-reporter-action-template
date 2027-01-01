import { jest } from '@jest/globals'

type ApiCall = (parameters: object) => Promise<{
  status: number
  data: unknown
}>

export const createCheck = jest.fn<ApiCall>()
export const updateCheck = jest.fn<ApiCall>()
export const listComments = jest.fn<ApiCall>()
export const createComment = jest.fn<ApiCall>()
export const deleteComment = jest.fn<ApiCall>()

export const context = {
  eventName: 'push',
  sha: 'merge-sha',
  ref: 'refs/heads/main',
  serverUrl: 'https://github.com',
  payload: {} as { pull_request?: { head: { sha: string } } },
  repo: { owner: 'owner', repo: 'repo' },
  issue: { owner: 'owner', repo: 'repo', number: 1 }
}

export const getOctokit = jest.fn(() => ({
  rest: {
    checks: { create: createCheck, update: updateCheck },
    issues: { listComments, createComment, deleteComment }
  }
}))
