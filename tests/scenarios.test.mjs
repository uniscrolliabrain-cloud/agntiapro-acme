import {test} from "node:test";
import assert from "node:assert/strict";
import {buildScenario} from "../src/scenarios.mjs";
const args={seed:"s1",runId:"r1",scenarioId:"quote-request",simulatedAt:"2026-12-04T09:00:00.000Z"};
test("deterministic and synthetic only",()=>{const a=buildScenario(args);assert.deepEqual(a,buildScenario(args));assert.equal(a.state,"planned");assert.equal(a.externalEffects,false);assert.equal(a.source.kind,"synthetic");assert.ok(!("tenantId" in a));assert.match(a.payload.data.from,/@example\.invalid$/);});
test("different run has distinct key",()=>assert.notEqual(buildScenario(args).idempotencyKey,buildScenario({...args,runId:"r2"}).idempotencyKey));
test("invalid inputs rejected",()=>{for(const patch of [{seed:"../x"},{scenarioId:"real"},{simulatedAt:"bad"}])assert.throws(()=>buildScenario({...args,...patch}));});
