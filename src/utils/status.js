// src/utils/status.js

export const STATUS = {
  APROBADO: { code: "aprobado", label: "Aprobado" },
  PENDIENTE_SIMULACION: { code: "pendiente-simulacion", label: "Pendiente simulación" },
  HABILITADO: { code: "habilitado", label: "Habilitado" },
  BLOQUEADO: { code: "bloqueado", label: "Bloqueado" },
  SIMULACION_AVANZADA: { code: "simulacion-avanzada", label: "Simulación avanzada" },
  HISTORICO_APROBADO: { code: "historico-aprobado", label: "Volviendo a practicar" },
};

// Mapa
export const STATUS_LABEL_BY_CODE = Object.values(STATUS).reduce((acc, s) => {
  acc[s.code] = s.label;
  return acc;
}, {});
