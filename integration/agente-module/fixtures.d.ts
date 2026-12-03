export function createSyntheticLeadScenario(): {
  id: string
  version: number
  timezone: string
  events: Array<{
    id: string
    releaseAt: string
    provider: 'mock'
    operation: 'createRecord'
    payload: { name: string; email: string; status: string; synthetic: true }
  }>
}
