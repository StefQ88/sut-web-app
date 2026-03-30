// Mantiene el estado del panel y “presta” datos/acciones a los hijos con <Outlet context={...}/>
import { useEffect } from "react";
import { useParams, useNavigate, Outlet } from "react-router-dom";
import { Container } from "../../components/layout";
import { SectionMarker } from "../../components/ui";

import { modules } from "../../configs/modules";
import { getModuleBySlug } from "../../api";

import { usePanelController } from "../../hooks"; //controlador del panel

import { useTimer } from "../../hooks";
import { SECTIONS } from "../../context";

import { getUserId } from "../../utils";
import { fetchTimerSeed } from "../../services";

export default function ModulePanel() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const mod = modules[slug]; // definición del módulo por slug

  const moduleId = getModuleBySlug(slug); // id numérico usado por el back

  // Cronometro
  const { isTimerRunning, start, getSnapshot, switchSection, reset } = useTimer();

  //Ultima seccion por modulo
  const lastSectionKey = (id) => `timer:${id}:lastSection`;
  const setLastSection = (id, section) => {
    try {
      sessionStorage.setItem(lastSectionKey(id), section);
    } catch {}
  };
  const getLastSection = (id, fallback) => {
    try {
      const v = sessionStorage.getItem(lastSectionKey(id));
      return v || fallback;
    } catch {
      return fallback;
    }
  };

  useEffect(() => {
    let cancelled = false;

    const ACTIVE_KEY = "timer:activeModuleId";
    const activeModuleId = sessionStorage.getItem(ACTIVE_KEY);
    const isSameActiveModule = String(activeModuleId) === String(moduleId);

    // Caso A: ya hay timer corriendo y es el mismo módulo → NO reiniciar; marcar PANEL
    if (isTimerRunning && isSameActiveModule) {
      // si entraste a la vista Panel, asegurá que la sección activa sea PANEL
      switchSection(SECTIONS.PANEL);
      setLastSection(moduleId, SECTIONS.PANEL);
      return () => {
        cancelled = true;
      };
    }

    // Caso B: no corre timer o venís de otro módulo → reset + start con SEED (si existe)
    (async () => {
      reset();

      // 1) Trae seed del backend (si hay)
      let seedTotalsMs = null;
      try {
        const usuarioId = getUserId();
        if (usuarioId) {
          const seedResp = await fetchTimerSeed({ usuarioId, moduloId: moduleId });
          if (!cancelled && seedResp?.seed) {
            seedTotalsMs = {
              [SECTIONS.PANEL]: seedResp.seed.panel ?? 0,
              [SECTIONS.TEORICO]: seedResp.seed.teorico ?? 0,
              [SECTIONS.SIMULACION]: seedResp.seed.simulacion ?? 0,
              [SECTIONS.EVALUACION]: seedResp.seed.evaluacion ?? 0,
            };
          }
        }
      } catch {
        /* ignorar errores de seed */
      }

      // 2) Determinar sección inicial (por defecto PANEL)
      const initialSection = getLastSection(moduleId, SECTIONS.PANEL);

      // 3) Arrancar el timer con la seed correcta y posicionar sección
      start(initialSection, seedTotalsMs || undefined);
      switchSection(initialSection);

      // 4) Persistir tracking
      setLastSection(moduleId, initialSection);
      sessionStorage.setItem(ACTIVE_KEY, String(moduleId));
    })();

    return () => {
      cancelled = true;
    };
  }, [moduleId, isTimerRunning, start, switchSection, reset]);

  // Controlador del panel
  const ctrl = usePanelController({ mod, slug, moduleId, getSnapshot, navigate });

  // Botón Enviar para validar parametros del panel
  const submitButtonText = ctrl.allMissionsComplete ? (ctrl.hasSubmitted ? "Enviar corrección" : "Enviar") : null;

  // Habilitación del botón Enviar
  const submitDisabled =
    ctrl.panelApproved ||
    !ctrl.allMissionsComplete ||
    (ctrl.hasSubmitted && !ctrl.panelApproved && !ctrl.isReadyForResubmit);

  // Cambio de sección centralizado: cambia timer + guarda última sección
  const goToSection = (section) => {
    switchSection(section);
    setLastSection(moduleId, section);
  };

  // Navegar a Simulación
  const goToSimulation = () => {
    goToSection(SECTIONS.SIMULACION);
    ctrl.goToSimulation();
  };

  // Contexto que leen los hijos con useOutletContext()
  const panelCtx = {
    slug,
    moduleId,
    moduleDefinition: mod,
    ctrl,
    submitButtonText,
    submitDisabled,
    goToSimulation,
    goToSection,
  };

  return (
    <Container data-module={mod.slug} className="container--pad-x-sm panel ">
      <SectionMarker section={SECTIONS.PANEL} />
      {/* Se dibuja PanelMain / TheoryPage según la URL */}
      <Outlet context={panelCtx} />
    </Container>
  );
}
