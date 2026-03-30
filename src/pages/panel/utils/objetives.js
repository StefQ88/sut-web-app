// src/pages/panel/utils/objetives.js

// Objetivos del módulo (panel de control)
export function objectivesFromRequirements(req) {
  const pct = Math.round(req.coverageMin * 100);
  const scope = req.coverageScope === "avg" ? "como promedio de las misiones" : "en cada misión";

  const out = [];
  if (req.approvedPanel) {
    out.push("Aprobar el panel configurando los parámetros correctos para cada misión.");
  }
  out.push(`Cubrir al menos el ${pct}% de la cobertura ${scope}.`);
  out.push(`Realizar ambas tareas en un tiempo máximo de ${req.timeMaxMin} minutos.`);
  return out;
}

// Devuelve los objetivos del módulo o de una misión específica,
export function getObjectives(mod, missionKey) {
  return mod.missions[missionKey].objetives;
}

// Devuelve la descripción  corta del módulo.

export function getModuleDescription(mod) {
  const d = mod?.ui?.description;
  return typeof d === "string" && d.trim() ? d.trim() : null;
}

// Devuelve la descripción larga del módulo (para subtítulo del panel).
export function getModuleLongDescription(mod) {
  return mod?.ui?.descriptionLarge ?? null;
}
