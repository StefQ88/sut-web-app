import { useMemo, useState } from "react";

// 1) utils del panel
import {
  evaluatePanel,
  initMissionFormValues,
  missionFieldsToInputsArray,
  getMissionRequiredErrors,
} from "../pages/panel/utils";

// 2) Utilidades/constantes globales del proyecto
import { getUserId, getFieldLabels } from "../utils";
import { moduleRoutes } from "../configs/modules";
import { createPanels } from "../services";
import { SECTIONS } from "../context";

export function usePanelController({
  mod, // definición del módulo por slug
  slug,
  moduleId,
  getSnapshot,
  navigate,
}) {
  // --------------------------
  // MISIONES (estructuras base)
  // --------------------------

  // Pares [claveMision, definicionMision]
  const missionEntries = useMemo(() => Object.entries(mod.missions || {}), [mod.missions]);

  // Primera misión para inicializar estado
  const firstMissionKey = missionEntries[0]?.[0] ?? null;

  // --------------------------
  // ESTADO PRINCIPAL
  // --------------------------

  // Misión activa actual en el panel
  const [activeMissionKey, setActiveMissionKey] = useState(firstMissionKey);

  // Valores por misión (lo que el usuario va seteando)
  const [formValuesByMission, setFormValuesByMission] = useState(() => {
    const initial = {};
    for (const [missionKey] of missionEntries) {
      initial[missionKey] = initMissionFormValues(mod, missionKey);
    }
    return initial;
  });

  // Feedback por misión (se llena después de evaluar)
  const [feedbackByMission, setFeedbackByMission] = useState({});

  // Flags de UI
  const [hasSubmitted, setHasSubmitted] = useState(false); // ¿apretó Enviar alguna vez?
  const [panelApproved, setPanelApproved] = useState(false); // ¿todas ok?

  // Para detectar si corrigió lo que estaba mal
  const [valuesAtSubmitByMission, setValuesAtSubmitByMission] = useState({});
  const [diffFieldsByMission, setDiffFieldsByMission] = useState({});

  // --------------------------
  // DERIVADOS (para la vista)
  // --------------------------

  // Objeto de la misión activa
  const activeMission = activeMissionKey ? mod.missions[activeMissionKey] : null;

  // Valores actuales de la misión activa (con fallback seguro)
  const activeValues = formValuesByMission[activeMissionKey] || initMissionFormValues(mod, activeMissionKey);

  // Labels legibles por nombre de campo
  const labelByName = useMemo(() => getFieldLabels(mod.fields), [mod.fields]);

  // Inputs para el <Form /> según la misión activa
  const activeInputs = useMemo(
    () => (activeMissionKey ? missionFieldsToInputsArray(mod, activeMissionKey) : []),
    [mod, activeMissionKey]
  );

  // Lista de labels de requeridos (para el bloque "Para esta misión completá")
  const activeRequiredLabels = useMemo(
    () => activeInputs.filter((i) => i?.required).map((i) => labelByName[i.name] || i.label || i.name),
    [activeInputs, labelByName]
  );

  // Errores de requeridos de la misión activa (silenciosos)
  const activeRequiredErrors = useMemo(() => {
    if (!activeMissionKey) return {};
    return getMissionRequiredErrors(activeValues, mod, activeMissionKey, mod.validationMessages);
  }, [activeValues, mod, activeMissionKey, mod.validationMessages]);

  // Cantidad de requeridos pendientes
  const pendingFieldsCount = Object.keys(activeRequiredErrors).length;

  // Mapa misión → ¿completa requeridos?
  const missionCompletionMap = useMemo(() => {
    const completion = {};
    for (const [missionKey] of missionEntries) {
      const values = formValuesByMission[missionKey];
      const errs = getMissionRequiredErrors(values, mod, missionKey, mod.validationMessages);
      completion[missionKey] = Object.keys(errs).length === 0;
    }
    return completion;
  }, [missionEntries, formValuesByMission, mod, mod.validationMessages]);

  // ¿Todas las misiones completas?
  const allMissionsComplete = useMemo(
    () => missionEntries.every(([k]) => missionCompletionMap[k]),
    [missionEntries, missionCompletionMap]
  );

  // Primera misión incompleta (para guiar)
  const nextIncompleteKey = useMemo(() => {
    const pair = missionEntries.find(([k]) => !missionCompletionMap[k]);
    return pair ? pair[0] : null;
  }, [missionEntries, missionCompletionMap]);

  // Totales para progreso
  const totalMissions = missionEntries.length;
  const completedMissions = useMemo(
    () => missionEntries.reduce((acc, [k]) => acc + (missionCompletionMap[k] ? 1 : 0), 0),
    [missionEntries, missionCompletionMap]
  );

  // Feedback de la misión activa
  const activeFeedback = feedbackByMission[activeMissionKey];

  // ¿Cuántas misiones dieron error en el último envío?
  const missionsWithErrorsCount = useMemo(() => {
    if (!hasSubmitted) return 0;
    return Object.values(feedbackByMission).reduce((count, mf) => count + (mf && mf.ok === false ? 1 : 0), 0);
  }, [hasSubmitted, feedbackByMission]);

  // ¿Ya cambió TODOS los campos marcados con error?
  const isReadyForResubmit = useMemo(() => {
    if (!hasSubmitted || panelApproved) return false;
    for (const [missionKey] of missionEntries) {
      const diffNames = diffFieldsByMission[missionKey] || [];
      if (diffNames.length === 0) continue; // misión ya ok
      const before = valuesAtSubmitByMission[missionKey] || {};
      const now = formValuesByMission[missionKey] || {};
      const allChanged = diffNames.every((f) => before[f] !== now[f]);
      if (!allChanged) return false;
    }
    return true;
  }, [hasSubmitted, panelApproved, missionEntries, diffFieldsByMission, valuesAtSubmitByMission, formValuesByMission]);

  // Próxima misión con algo mal SIN corregir (para guiar)
  const nextMissionToCorrectKey = useMemo(() => {
    if (!hasSubmitted || panelApproved) return null;
    for (const [missionKey] of missionEntries) {
      const diffNames = diffFieldsByMission[missionKey] || [];
      if (diffNames.length === 0) continue;
      const before = valuesAtSubmitByMission[missionKey] || {};
      const now = formValuesByMission[missionKey] || {};
      const hasUnchanged = diffNames.some((f) => before[f] === now[f]);
      if (hasUnchanged) return missionKey;
    }
    return null;
  }, [hasSubmitted, panelApproved, missionEntries, diffFieldsByMission, valuesAtSubmitByMission, formValuesByMission]);

  // --------------------------
  // HANDLERS (eventos de UI)
  // --------------------------

  // onChange de cualquier input del <Form />
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValuesByMission((prev) => ({
      ...prev,
      [activeMissionKey]: { ...prev[activeMissionKey], [name]: value },
    }));
  };

  // onSubmit del <Form /> (Evaluación y persistencia)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1) Si hay misiones incompletas → NO evalúes. Guiá a la primera sin completar.
    if (!allMissionsComplete) {
      if (nextIncompleteKey && nextIncompleteKey !== activeMissionKey) {
        setActiveMissionKey(nextIncompleteKey);
      }
      setHasSubmitted(false);
      return;
    }

    // 2) A partir de acá sí se muestra feedback en pantalla
    setHasSubmitted(true);

    // 3) Tiempo de la sección PANEL (segundos) SIN resetear el cronómetro

    const { bySection } = getSnapshot();
    const panelMs = bySection?.[SECTIONS.PANEL] ?? 0;
    const teoricoMs = bySection?.[SECTIONS.TEORICO] ?? 0;
    const panelSeconds = +(panelMs / 1000).toFixed(2);
    const teoricoSeconds = +(teoricoMs / 1000).toFixed(2);

    //__________________________________________________console para ver que manda
    // react manda bien el tiempo
    console.log("[PANEL:SUBMIT] panelMs:", panelMs, "panelSeconds:", panelSeconds);
    console.log("[PANEL:SUBMIT] sections:", Object.keys(bySection || {}));

    console.log("[PANEL:SUBMIT] snapshot", {
      bySection,
      panelMs,
      panelSeconds,
      SECTIONS,
    });
    //__________________________________________________cierro console
    // persistir para otras pantallas
    try {
      sessionStorage.setItem(`panel:${moduleId}:seconds`, String(panelSeconds));
    } catch {}

    // 4) Evaluación completa del panel
    const attempt = evaluatePanel(formValuesByMission, mod, labelByName);
    setPanelApproved(attempt.approved);

    // 5) Armar feedback y lista de campos con error por misión
    const nextFeedback = {};
    const nextDiffFields = {};
    for (const [missionKey, r] of Object.entries(attempt.resultsByMission)) {
      nextFeedback[missionKey] = {
        requiredErrors: r.requiredErrors,
        diffs: r.diffs,
        total: r.total,
        score: r.score,
        ok: r.ok,
      };
      nextDiffFields[missionKey] = (r.diffs || []).map((d) => d.name).filter(Boolean);
    }
    setFeedbackByMission(nextFeedback);
    setDiffFieldsByMission(nextDiffFields);

    // 6) Guardar “foto” de valores al enviar (para detectar correcciones)
    setValuesAtSubmitByMission(JSON.parse(JSON.stringify(formValuesByMission)));

    // 7) Si NO aprobó, saltar a la primera misión con error (mejor UX)
    if (!attempt.approved) {
      const firstBadKey = Object.entries(attempt.resultsByMission).find(([, r]) => !r.ok)?.[0];
      if (firstBadKey && firstBadKey !== activeMissionKey) setActiveMissionKey(firstBadKey);
    }

    // 8) Envio a la API
    if (moduleId) {
      const payload = {
        UsuarioId: Number(getUserId()),
        ModuloId: Number(moduleId),
        Aprobado: Boolean(attempt.approved),
        TiempoPanelControl: panelSeconds + teoricoSeconds,
        //TiempoPanelControl: panelSeconds,
      };

      console.log("[PANEL:API] createPanels payload:", payload);

      try {
        await createPanels(payload);
      } catch (err) {
        console.error("No se pudo guardar el panel en la API:", err?.message || err);
      }
    }
  };

  // CTA: ir a simulación con datos mínimos
  const goToSimulation = () => {
    navigate(moduleRoutes.simulacion(slug), {
      state: {
        valuesByMission: formValuesByMission,
        completedMissions: Object.keys(mod.missions),
      },
    });
  };

  // --------------------------
  // API PÚBLICA del hook
  // --------------------------
  return {
    // Estado de misión activa y sus datos
    activeMissionKey,
    setActiveMissionKey,
    activeMission,
    activeValues,
    activeInputs,
    activeFeedback,
    activeRequiredLabels,
    pendingFieldsCount,

    // Progreso / navegación entre misiones
    missionEntries,
    missionCompletionMap,
    allMissionsComplete,
    nextIncompleteKey,
    nextMissionToCorrectKey,
    totalMissions,
    completedMissions,
    missionsWithErrorsCount,

    // Envío y reenvío
    hasSubmitted,
    panelApproved,
    isReadyForResubmit,

    // Acciones
    handleChange,
    handleSubmit,
    goToSimulation,
  };
}
