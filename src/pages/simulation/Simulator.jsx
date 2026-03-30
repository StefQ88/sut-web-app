// src/pages/simulation/Simulator.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useState, useContext, useEffect, useRef } from "react";

import { Box, Container, Grid } from "../../components/layout";
import { Button, Card, Text, TimerDisplay, SectionMarker, DrawerMenu, Icon } from "../../components/ui";
import { UnityPlayer, Controls } from "./components";

import { getUserId } from "../../utils";
import { getModuleBySlug } from "../../api";
import { createSimulation, createEvaluation } from "../../services";
import { saveScene, deleteScene, getScene } from "../../services/sceneManager";

import { modules, moduleRoutes } from "../../configs/modules";
import { useTimer } from "../../hooks";
import { SECTIONS, UnityContext } from "../../context";
import { fetchTimerSeed } from "../../services/timerSeed";

export default function Simulator() {
  // -------- routing / módulo ----------
  const { slug } = useParams(); // /simulacion/:slug
  const navigate = useNavigate();
  const normalizedSlug = slug || "";

  // Config del módulo
  const moduleConfig = modules[normalizedSlug] || {};
  const moduleDisplay = moduleConfig.name;
  const unitySceneKey = moduleConfig.unityKey; // key que espera Unity
  const moduloId = getModuleBySlug(normalizedSlug); // id numérico para API

  const porcentaje = Math.round(moduleConfig?.requirements?.coverageMin * 100) || 0;
  const tiempoMax = moduleConfig?.requirements?.timeMaxMin || 0;

  // ==========================
  // Usuario / Unity / Timer
  // ==========================
  const authenticatedUserId = getUserId();
  const unityCtx = useContext(UnityContext);
  const { start, switchSection, finalize } = useTimer();

  // Al entrar a Simulación: garantizar que el cronómetro esté en SIMULACION
  // Llamamos start() (si ya corría, no hace nada) y forzamos sección SIMULACION.
  useEffect(() => {
    start(SECTIONS.SIMULACION);
    switchSection(SECTIONS.SIMULACION);
    // intencionalmente sin dependencias para correr una sola vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let mounted = true;
    const initTimer = async () => {
      try {
        const seedResp = await fetchTimerSeed({
          usuarioId: authenticatedUserId,
          moduloId,
        });

        if (!mounted) return;

        if (seedResp.reset) {
          console.log("[Timer] reinicio total (medalla obtenida o sin hitorial)");
          start(SECTIONS.SIMULACION);
        } else if (seedResp.seed) {
          const seedTotalsMs = {
            [SECTIONS.PANEL]: seedResp.seed.panel ?? 0,
            [SECTIONS.SIMULACION]: seedResp.seed.simulacion ?? 0,
            [SECTIONS.TEORICO]: seedResp.seed.teorico ?? 0,
            [SECTIONS.EVALUACION]: seedResp.seed.evaluacion ?? 0,
          };
          console.log("[Timer] Arrancando con la semilla:", seedTotalsMs);
          start(SECTIONS.SIMULACION, seedTotalsMs);
        } else {
          start(SECTIONS.SIMULACION);
        }
        switchSection(SECTIONS.SIMULACION);
      } catch (err) {
        console.warn("[Timer] Error al inicializar");
        start(SECTIONS.SIMULACION);
        switchSection(SECTIONS.SIMULACION);
      }
    };

    initTimer();
    return () => {
      mounted = false;
    };
  }, []);

  // ==========================
  // Estado local
  // ==========================
  const [savedScene, setSavedScene] = useState(null);
  const [isSubmittingEvaluation, setIsSubmittingEvaluation] = useState(false);

  //Drawer
  const [controlsOpen, setControlsOpen] = useState(false);

  // Coberturas y estado que manda Unity (ref: no re-render)
  const coverageRef = useRef({ c1: 0, c2: 0, c3: 0, terrenos: [] });

  // Helpers cobertura
  const toPercentage = (value) => {
    const n = Number(value);
    if (!Number.isFinite(n)) return 0;
    return Math.min(100, Math.max(0, n));
  };
  const pickNumber = (o, ...keys) => {
    for (const k of keys) {
      if (o?.[k] != null) return Number(o[k]);
    }
    return 0;
  };
  const isZeroTriplet = (o) => (Number(o?.c1) || 0) === 0 && (Number(o?.c2) || 0) === 0 && (Number(o?.c3) || 0) === 0;

  // ==========================
  // Cargar escena guardada (si existe)
  // ==========================
  useEffect(() => {
    let cancel = false;
    const fetchSavedScene = async () => {
      if (!authenticatedUserId || !moduloId) return;
      try {
        const data = await getScene(authenticatedUserId, moduloId);
        if (cancel) return;
        console.log("[API] Data escena recibida:", data);

        if (!data) {
          setSavedScene(null);
          return;
        }

        // Caso 1: backend guarda bajo "Estado" (string JSON)
        if (typeof data?.Estado === "string" && data.Estado.trim().startsWith("{")) {
          setSavedScene(data.Estado);
          return;
        }

        // Caso 2: backend guarda "estadoJson" (objeto o string)
        if (data?.estadoJson) {
          const jsonStr = typeof data.estadoJson === "string" ? data.estadoJson : JSON.stringify(data.estadoJson);
          setSavedScene(jsonStr);
          return;
        }

        // Caso 3: el objeto raíz ya contiene terrenos[]
        if (data?.terrenos?.length) {
          setSavedScene(data);
          return;
        }

        setSavedScene(null);
      } catch (e) {
        console.warn("[API] getScene warning:", e?.message || e);
        if (!cancel) setSavedScene(null);
      }
    };
    fetchSavedScene();
    return () => {
      cancel = true;
    };
  }, [authenticatedUserId, moduloId]);

  // ==========================
  // Handler que Unity llama con datos (coberturas / terrenos)
  // ==========================
  useEffect(() => {
    window.onUnitySendData = (jsonText) => {
      try {
        const data = JSON.parse(jsonText);
        const next = {
          c1: toPercentage(pickNumber(data, "c1", "cobertura1", "coverage1")),
          c2: toPercentage(pickNumber(data, "c2", "cobertura2", "coverage2")),
          c3: toPercentage(pickNumber(data, "c3", "cobertura3", "coverage3")),
          terrenos: data.terrenos ?? data.Terrenos ?? [],
        };

        // si Unity manda 0/0/0 y YA teníamos algo distinto de 0, lo ignoramos
        if (isZeroTriplet(next) && !isZeroTriplet(coverageRef.current)) return;

        coverageRef.current = next;
        console.log("[Unity] Datos recibidos:", next);
      } catch (e) {
        console.error("[Unity] JSON inválido:", e, jsonText);
      }
    };

    // Limpieza al desmontar
    return () => {
      window.onUnitySendData = null;
    };
    // no deps: es un handler global
  }, []);

  // Esperar el próximo mensaje de Unity (con timeout)
  const waitNextUnityData = (timeoutMs = 1500) =>
    new Promise((resolve) => {
      let done = false;
      const prev = window.onUnitySendData;
      const timer = setTimeout(() => {
        if (!done) {
          done = true;
          window.onUnitySendData = prev;
          resolve(false);
        }
      }, timeoutMs);

      window.onUnitySendData = (jsonText) => {
        if (done) return;
        try {
          const data = JSON.parse(jsonText);
          const next = {
            c1: toPercentage(pickNumber(data, "c1", "cobertura1", "coverage1")),
            c2: toPercentage(pickNumber(data, "c2", "cobertura2", "coverage2")),
            c3: toPercentage(pickNumber(data, "c3", "cobertura3", "coverage3")),
            terrenos: data.terrenos ?? data.Terrenos ?? [],
          };

          if (!isZeroTriplet(next)) {
            coverageRef.current = next;
            console.log("[Unity] Datos recibidos (wait):", next);
          } else {
            // ignorar mensaje vacío
            return;
          }
        } catch {
          // ignoramos parse errors aquí
        }
        clearTimeout(timer);
        done = true;
        window.onUnitySendData = prev;
        resolve(true);
      };
    });

  // ==========================
  // Cargar Unity (con o sin estado)
  // ==========================
  useEffect(() => {
    if (!unityCtx?.loadSceneWithState || !unitySceneKey) return;

    if (savedScene) {
      console.log("[React] Enviando escena guardada a Unity:", typeof savedScene);
      unityCtx.loadSceneWithState(unitySceneKey, savedScene);
    } else {
      console.log("[React] Cargando escena vacía:", unitySceneKey);
      unityCtx.loadScene(unitySceneKey);
    }
  }, [unityCtx, unitySceneKey, savedScene]);

  // ==========================
  // Finalizar simulación (guardar todo y navegar)
  // ==========================
  const handleFinish = async () => {
    if (isSubmittingEvaluation) return;
    setIsSubmittingEvaluation(true);

    try {
      // Guardias
      if (!(moduloId > 0)) {
        alert("Módulo inválido para la API.");
        return;
      }
      if (!authenticatedUserId || !Number.isFinite(+authenticatedUserId)) {
        console.error("[Finalizar] Usuario no válido:", authenticatedUserId);
        alert("Sesión expirada. Iniciá sesión nuevamente.");
        return;
      }

      // Pedimos a Unity el último estado (si está listo)
      if (unityCtx?.ready && unityCtx?.unityRef?.current?.SendMessage) {
        unityCtx.unityRef.current.SendMessage("SimulacionManager", "EnviarDatosSimulacion");
        await waitNextUnityData(1500);
      }

      // Cerrar cronómetro y leer tiempos
      const { totalMs, bySection } = finalize();
      const toSec = (ms) => Math.max(0, Math.floor((Number(ms) || 0) / 1000));
      const panelSeconds = toSec(bySection?.[SECTIONS.PANEL]);
      let simSeconds = toSec(bySection?.[SECTIONS.SIMULACION]);
      const evalSeconds = 0; // desde simulación, evaluación aquí es 0
      if (simSeconds <= 0) simSeconds = 1; // mínimo defensivo
      const totalSeconds = toSec(totalMs);

      console.log("[FINALIZE] tiempos", {
        bySection,
        totalSeconds,
        simSeconds,
        panelSeconds,
      });

      // Coberturas finales + aprobación
      const { c1, c2, c3 } = coverageRef.current;
      const aprobado = c1 >= porcentaje && c2 >= porcentaje && c3 >= porcentaje;

      console.log("[Finalizar] Coberturas finales:", coverageRef.current, "Aprobado:", aprobado);

      // Guardar escena si NO aprobó (para retomar), o eliminar si aprobó/vacía
      const payloadScene = {
        ModuloId: Number(moduloId),
        UsuarioId: Number(authenticatedUserId),
        Estado: JSON.stringify(coverageRef.current),
      };

      const isTerrainEmpty = (() => {
        const t = coverageRef.current?.terrenos;
        if (!Array.isArray(t)) return true;
        if (t.length === 0) return true;
        // si todos los heights son 0.5 (default) => vacío
        return t.every((terrain) => Array.isArray(terrain?.heights) && terrain.heights.every((h) => h === 0.5));
      })();

      const round2 = (n) => Math.round(Number(n || 0) * 100) / 100;
      const isCoverageDefault = round2(c1) < 1 && round2(c2) < 1 && round2(c3) < 1;
      const shouldSaveScene = !aprobado && !(isTerrainEmpty || isCoverageDefault);

      try {
        if (shouldSaveScene) {
          await saveScene(payloadScene);
          console.log("[Finalizar] Escena guardada en la API.");
        } else {
          await deleteScene(payloadScene.UsuarioId, payloadScene.ModuloId);
          console.log("[Finalizar] Escena eliminada de la API (aprobado o vacía).");
        }
      } catch (err) {
        if (err?.response?.status === 404) {
          console.log("[Finalizar] No había escena previa, nada que eliminar.");
        } else {
          console.error("[Finalizar] Error al guardar/eliminar escena:", err);
        }
      }

      // Guardar simulación
      const payloadSim = {
        ModuloId: Number(moduloId),
        UsuarioId: Number(authenticatedUserId),
        TiempoSimulacion: simSeconds,
        Cobertura1: Math.round(c1 || 0),
        Cobertura2: Math.round(c2 || 0),
        Cobertura3: Math.round(c3 || 0),
      };
      console.log("[API] createSimulation →", payloadSim);
      await createSimulation(payloadSim);

      // Guardar evaluación (panel + simulación)
      const payloadEval = {
        ModuloId: Number(moduloId),
        UsuarioId: Number(authenticatedUserId),
        TiempoPanel: panelSeconds,
        TiempoSimulacion: simSeconds,
        TiempoEvaluacion: evalSeconds,
        Cobertura1: Math.round(c1 || 0),
        Cobertura2: Math.round(c2 || 0),
        Cobertura3: Math.round(c3 || 0),
      };
      console.log("[API] createEvaluation →", payloadEval);
      await createEvaluation(payloadEval);

      // Cerrar Unity y navegar a feedback
      if (unityCtx?.disposeUnity) {
        try {
          await unityCtx.disposeUnity();
        } catch (e) {
          console.warn("[Unity] dispose warning:", e);
        }
      }

      navigate(moduleRoutes.feedback(normalizedSlug));
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.title ||
        error?.message ||
        "No se pudo finalizar la simulación.";
      console.error("[Finalizar] Error:", error);
      alert(msg);
    } finally {
      setIsSubmittingEvaluation(false);
    }
  };

  return (
    <Container data-module={moduleConfig?.slug} className="container--fluid container--pad-x-sm simulator">
      <SectionMarker section={SECTIONS.SIMULACION} />

      {/* HEADER compacto centrado */}
      <Box className="simulator__header" aria-labelledby="sim-title">
        {/* Fila 1: título + botón + timer */}
        <Box className="simulator__header-top">
          <Text as="h2" id="sim-title" className="simulator__title">
            Simulación – {moduleDisplay}
          </Text>

          <Button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setControlsOpen(true)}
            aria-haspopup="dialog"
            aria-controls="drawer-root"
            className="simulator__controls-btn">
            <Icon name="gear" className="icon--sm" /> Controles
          </Button>

          <Box className="simulator__timer">
            <TimerDisplay className="panel__timer-chip" />
          </Box>
        </Box>

        {/* Fila 2: subtítulo / indicaciones */}
        <Box className="simulator__subtitle">
          <ul className="simulator__chips">
            <li>
              <Icon name="layer" themed className="icon--sm" /> 3 terrenos
            </li>
            <li>
              <Icon name="chart-simple" themed className="icon--sm" /> {porcentaje}% cobertura cada uno
            </li>
            <li>
              <Icon name="clock" themed className="icon--sm" /> Tiempo Máx. {tiempoMax} minutos
            </li>
            <li>
              <Icon name="hammer" themed className="icon--sm" /> Cambiá la herramienta por terreno
            </li>
          </ul>
        </Box>
      </Box>

      {/* BODY */}
      <Grid className="grid grid--gap-md simulator__grid">
        <Box className="simulator__unity col-12">
          <Card className="card simulator__unity-card">
            <Box className="simulator__unity-frame">
              <div id="unity-focus-root" tabIndex={0} />
              <div id="drawer-root" />
              <UnityPlayer key={unitySceneKey} scene={unitySceneKey} userId={authenticatedUserId} />
            </Box>
          </Card>
        </Box>
      </Grid>

      {/* FOOTER debajo del canvas */}
      <Box className="simulator__footer">
        <Button
          variant="solid"
          size="sm"
          className="btn--themed simulator__finish-button"
          onClick={handleFinish}
          disabled={isSubmittingEvaluation}>
          Finalizar simulación
        </Button>
      </Box>

      {/* Drawer Controles */}
      <Box className="simulator__drawer-controls">
        <DrawerMenu open={controlsOpen} onClose={() => setControlsOpen(false)} side="right">
          <Controls actions={moduleConfig.controls} onClose={() => setControlsOpen(false)} />
        </DrawerMenu>
      </Box>
    </Container>
  );
}
