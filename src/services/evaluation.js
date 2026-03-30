import api from "../api/axios";

export async function createEvaluation(payload) {
  const { data } = await api.post("/api/evaluaciones", payload);
  return data;
}

export function buildEvaluationPayloadFromSnapshot({ snap, usuarioId, moduloId, sections }) {
  const ms = (key) => Math.max(0, Number(snap?.bySection?.[key] ?? 0));
  const toSec = (vMs) => Math.floor(vMs / 1000);

  return {
    UsuarioId: Number(usuarioId),
    ModuloId: Number(moduloId),
    TiempoPanel: toSec(ms(sections.PANEL)),
    TiempoSimulacion: toSec(ms(sections.SIMULACION)),
    TiempoEvaluacion: toSec(ms(sections.EVALUACION)),
  };
}
