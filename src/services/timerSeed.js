import api from "../api/axios";

export async function fetchTimerSeed({ usuarioId, moduloId }) {
  try {
    const { data } = await api.get(`/api/evaluaciones/feedback/usuario/${usuarioId}/modulo/${moduloId}`);

    const tipoMedalla = data?.Evaluacion?.TipoMedalla;
    const panelMs = Math.max(0, (data?.PanelDeControl?.TiempoPanelControl ?? 0) * 1000);
    const simMs = Math.max(0, (data?.Simulacion?.TiempoSimulacion ?? 0) * 1000);
    const simAprobada = Boolean(data?.Simulacion?.Cobertura);

    if (tipoMedalla && tipoMedalla !== "Sin Medalla") {
      return { seed: null, reset: true };
    }

    if (panelMs > 0 && (!data?.Simulacion || (!simAprobada && simMs === 0))) {
      return { seed: { panel: panelMs, simulacion: 0, teorico: 0, evaluacion: 0 }, reset: false };
    }

    if (panelMs > 0 && !simAprobada && simMs > 0) {
      return { seed: { panel: panelMs, simulacion: simMs, teorico: 0, evaluacion: 0 }, reset: false };
    }

    return { seed: null, reset: true };
  } catch {
    return { seed: null, reset: true };
  }
}
