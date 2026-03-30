// src/pages/panel/utils/evaluateMissions.js
import { getRequiredErrors } from "../../../utils/forms";
import { diffAgainstCorrect } from "./getMissionsDifferences";

/* Normalización mínima de diffs: sólo lo que necesitamos */
function normalizeDiffs(diffs) {
  if (!Array.isArray(diffs)) return [];
  return diffs
    .map((item) => ({
      // nombre de campo (única clave que usamos para correcciones)
      name: item?.name ?? item?.field ?? null,
      // valor elegido (opcional para mostrar en UI; NO mostramos respuesta correcta)
      got: item?.got ?? item?.value ?? item?.current ?? null,
    }))
    .filter((d) => !!d.name);
}

/* Evalúa UNA misión (usa sólo `mission.correct` del config) */
export function evaluateMission(values, mission, fields, moduleMessages) {
  const missionFieldNames = Array.isArray(mission?.fields)
    ? mission.fields
    : Object.keys(mission?.fieldRequirements || {});

  const fieldsSubset = Object.fromEntries(
    Object.entries(fields || {}).filter(([name]) => missionFieldNames.includes(name))
  );

  // 1) Requeridos de la misión
  const requiredErrors = getRequiredErrors(values || {}, fieldsSubset, moduleMessages || {});
  if (Object.keys(requiredErrors).length > 0) {
    const totalExpected = Object.keys(mission?.correct || {}).length;
    return { requiredErrors, diffs: [], ok: false, score: 0, total: totalExpected };
  }

  // 2) Diffs contra la solución definida en el config (mission.correct)
  const rawDiffs = diffAgainstCorrect(values || {}, mission?.correct || {});
  const diffs = normalizeDiffs(rawDiffs);

  const total = Object.keys(mission?.correct || {}).length;
  const score = total - diffs.length;
  const ok = diffs.length === 0;

  return { requiredErrors, diffs, ok, score, total };
}

/* Evalúa TODAS las misiones del módulo */
export function evaluatePanel(formValuesByMission, mod) {
  const resultsByMission = {};
  let approved = true;

  for (const [missionKey, missionDef] of Object.entries(mod?.missions || {})) {
    const userValues = formValuesByMission?.[missionKey] || {};
    const missionResult = evaluateMission(userValues, missionDef, mod?.fields || {}, mod?.validationMessages || {});

    resultsByMission[missionKey] = { selections: userValues, ...missionResult };
    if (!missionResult.ok) approved = false;
  }

  return {
    moduleLabel: mod?.label || mod?.name || mod?.slug,
    moduleSlug: mod?.slug,
    approved,
    resultsByMission,
    timestamp: Date.now(),
  };
}
