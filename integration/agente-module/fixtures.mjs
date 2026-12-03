import { readFileSync } from 'node:fs'

const scenario = JSON.parse(readFileSync(new URL('./scenarios/lead-airtable.json', import.meta.url), 'utf8'))

/** Produce the same synthetic scenario for the laboratory on every call. */
export function createSyntheticLeadScenario() {
  return structuredClone(scenario)
}
