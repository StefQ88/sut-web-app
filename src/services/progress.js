import api from "../api/axios";
import { ID_TO_SLUG } from "../api/moduleIds";
import { STATUS } from "../utils/status";

const toBool = (v) => {
  if (v === true || v === false) return v;
  if (v === 1 || v === "1") return true;
  if (v === 0 || v === "0") return false;
  if (v == null) return false;
  return String(v).trim().toLowerCase() === "true";
};

function normalizeStatus({ approved, unlocked, panelApproved, simulationApproved, advanced, historicalApproved }) {
  if (advanced) return STATUS.SIMULACION_AVANZADA.code;
  if (panelApproved && !simulationApproved) return STATUS.PENDIENTE_SIMULACION.code;
  if (approved) return STATUS.APROBADO.code;
  if (!unlocked) return STATUS.BLOQUEADO.code;
  if (historicalApproved && !approved) return STATUS.HISTORICO_APROBADO.code;
  return STATUS.HABILITADO.code;
}

export async function loadModuleStatesByUser(userId) {
  if (!userId) return [];
  const { data } = await api.get(`/api/progreso/usuario/${userId}`);
  const rows = Array.isArray(data) ? data : [];

  return rows.map((r) => {
    const moduloId = Number(r.moduloId ?? r.ModuloId);

    const unlocked = toBool(r.desbloqueado ?? r.Desbloqueado ?? moduloId === 1);
    const approved = toBool(r.aprobado ?? r.Aprobado);
    const panelApproved = toBool(r.panelAprobado ?? r.PanelAprobado);
    const simulationApproved = toBool(r.simulacionAprobada ?? r.SimulacionAprobada);
    const simulationAdvanced = toBool(r.simulacionAvanzada ?? r.SimulacionAvanzada ?? false);
    const historicalApproved = toBool(r.historicoAprobado ?? r.HistoricoAprobado ?? false);

    const lockedReason = r.motivoBloqueo ?? r.MotivoBloqueo ?? null;

    const status = normalizeStatus({
      approved,
      unlocked,
      panelApproved,
      simulationApproved,
      advanced: simulationAdvanced,
      historicalApproved,
    });

    let practiceBadge = null;
    if (historicalApproved === true) {
      practiceBadge = approved
        ? { code: "volver-a-practicar", label: "Volver a practicar" }
        : { code: "practica-retomada", label: "Práctica retomada" };
    }

    return {
      moduloId,
      slug: ID_TO_SLUG[moduloId],
      unlocked,
      approved,
      panelApproved,
      simulationApproved,
      simulationAdvanced,
      historicalApproved,
      status,
      lockedReason,
      practiceBadge,
    };
  });
}

// detalle del progreso
export async function loadProgresDetail(userId) {
  if (!userId) return [];
  const { data } = await api.get(`/api/progreso/detalle/${userId}`);
  return Array.isArray(data) ? data : [];
}
