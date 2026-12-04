import {createHash} from "node:crypto";
const token = /^[a-zA-Z0-9_-]{1,64}$/;
export function buildScenario({seed,runId,scenarioId,simulatedAt}) {
  if (![seed,runId,scenarioId].every(v=>typeof v==="string"&&token.test(v))) throw Error("INVALID_ID");
  if (!["quote-request","booking-request","audit-request"].includes(scenarioId)) throw Error("UNKNOWN_SCENARIO");
  if(typeof simulatedAt!=="string"||!Number.isFinite(Date.parse(simulatedAt))||new Date(simulatedAt).toISOString()!==simulatedAt) throw Error("INVALID_TIME");
  const key=createHash("sha256").update(JSON.stringify([seed,runId,scenarioId])).digest("hex");
  const subjects={"quote-request":"Solicitud ficticia de presupuesto","booking-request":"Solicitud ficticia de reserva","audit-request":"Solicitud ficticia de auditoría"};
  return {schemaVersion:1,scenarioId,seed,runId,correlationId:key,idempotencyKey:"synthetic:"+key,source:{kind:"synthetic",provider:"gmail",adapter:"gmail-sandbox"},simulatedAt,state:"planned",externalEffects:false,payload:{type:"email.received",data:{from:"fixture-"+key.slice(0,12)+"@example.invalid",to:"demo@example.invalid",subject:subjects[scenarioId],body:"Mensaje sintético para pruebas. No enviar."}}};
}
