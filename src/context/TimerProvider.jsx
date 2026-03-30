import { useRef, useState, useCallback, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";

import TimerContext from "../context/TimerContext";

export const SECTIONS = {
  PANEL: "panel",
  TEORICO: "teorico",
  SIMULACION: "simulacion",
  EVALUACION: "evaluacion",
};

const now = () => Date.now();

export function TimerProvider({ children }) {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [currentSection, setCurrentSection] = useState(null);
  const { pathname } = useLocation();

  const isRunningRef = useRef(isTimerRunning);
  const currentSectionRef = useRef(currentSection);

  useEffect(() => {
    isRunningRef.current = isTimerRunning;
  }, [isTimerRunning]);
  useEffect(() => {
    currentSectionRef.current = currentSection;
  }, [currentSection]);

  const startRef = useRef(null);
  const lastRef = useRef(null);
  const totalRef = useRef({
    [SECTIONS.PANEL]: 0,
    [SECTIONS.TEORICO]: 0,
    [SECTIONS.SIMULACION]: 0,
    [SECTIONS.EVALUACION]: 0,
  });

  const start = useCallback((initialSection = SECTIONS.PANEL, seedTotalsMs = null) => {
    if (startRef.current !== null || isRunningRef.current) return;

    const t = now();
    startRef.current = t;
    lastRef.current = t;

    const norm = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : 0);

    totalRef.current = {
      [SECTIONS.PANEL]: norm(seedTotalsMs?.[SECTIONS.PANEL]),
      [SECTIONS.TEORICO]: norm(seedTotalsMs?.[SECTIONS.TEORICO]),
      [SECTIONS.SIMULACION]: norm(seedTotalsMs?.[SECTIONS.SIMULACION]),
      [SECTIONS.EVALUACION]: norm(seedTotalsMs?.[SECTIONS.EVALUACION]),
    };

    setCurrentSection(initialSection);
    setIsTimerRunning(true);
    currentSectionRef.current = initialSection;
    isRunningRef.current = true;
  }, []);

  const switchSection = useCallback((next) => {
    const t = now();

    if (currentSectionRef.current === next) {
      if (!isRunningRef.current || startRef.current === null) {
        startRef.current = t;
        lastRef.current = t;
        setIsTimerRunning(true);
        isRunningRef.current = true;
      } else {
        lastRef.current = t;
      }
      return;
    }

    if (!isRunningRef.current || startRef.current === null) {
      startRef.current = t;
      lastRef.current = t;
      setIsTimerRunning(true);
      isRunningRef.current = true;

      setCurrentSection(next);
      currentSectionRef.current = next;
      return;
    }

    const curr = currentSectionRef.current;
    if (curr && lastRef.current != null) {
      const delta = t - lastRef.current;
      if (Number.isFinite(delta) && delta > 0) totalRef.current[curr] += delta;
    }

    lastRef.current = t;
    setCurrentSection(next);
    currentSectionRef.current = next;
  }, []);

  const getSnapshot = useCallback(() => {
    if (startRef.current === null) {
      return { totalMs: 0, bySection: { ...totalRef.current } };
    }

    const t = now();
    const copy = { ...totalRef.current };

    if (isRunningRef.current && currentSectionRef.current && lastRef.current != null) {
      const delta = t - lastRef.current;
      if (delta > 0) copy[currentSectionRef.current] += delta;
    }

    const totalMs =
      (copy[SECTIONS.PANEL] ?? 0) +
      (copy[SECTIONS.TEORICO] ?? 0) +
      (copy[SECTIONS.SIMULACION] ?? 0) +
      (copy[SECTIONS.EVALUACION] ?? 0);

    return { totalMs, bySection: copy };
  }, []);

  //guard para reiniciar cronometro cuando sale de rutas anidadas
  useEffect(() => {
    const inModule =
      pathname.startsWith("/panel/") ||
      pathname.startsWith("/simulacion/") ||
      pathname.startsWith("/teoria/") ||
      pathname.startsWith("/resultado/");

    if (!inModule) {
      // reset total a cero y estado neutro
      startRef.current = null;
      lastRef.current = null;

      totalRef.current = {
        [SECTIONS.PANEL]: 0,
        [SECTIONS.TEORICO]: 0,
        [SECTIONS.SIMULACION]: 0,
        [SECTIONS.EVALUACION]: 0,
      };
      setIsTimerRunning(false);
      setCurrentSection(null);
      isRunningRef.current = false;
      currentSectionRef.current = null;
    }
  }, [pathname]);

  const reset = useCallback(() => {
    startRef.current = null;
    lastRef.current = null;
    totalRef.current = {
      [SECTIONS.PANEL]: 0,
      [SECTIONS.TEORICO]: 0,
      [SECTIONS.SIMULACION]: 0,
      [SECTIONS.EVALUACION]: 0,
    };

    setIsTimerRunning(false);
    setCurrentSection(null);
    isRunningRef.current = false;
    currentSectionRef.current = null;
  }, []);

  const finalize = useCallback(() => {
    if (startRef.current === null) {
      return { totalMs: 0, bySection: { ...totalRef.current } };
    }

    const t = now();
    if (isRunningRef.current && currentSectionRef.current && lastRef.current != null) {
      const delta = t - lastRef.current;
      if (delta > 0) totalRef.current[currentSectionRef.current] += delta;
    }

    const bySectionCopy = { ...totalRef.current };
    const totalMs =
      (bySectionCopy[SECTIONS.PANEL] ?? 0) +
      (bySectionCopy[SECTIONS.TEORICO] ?? 0) +
      (bySectionCopy[SECTIONS.SIMULACION] ?? 0) +
      (bySectionCopy[SECTIONS.EVALUACION] ?? 0);

    const result = { totalMs, bySection: bySectionCopy };
    reset();
    return result;
  }, [reset]);

  const value = useMemo(
    () => ({
      isTimerRunning,
      currentSection,
      SECTIONS,
      start,
      switchSection,
      getSnapshot,
      reset,
      finalize,
    }),
    [isTimerRunning, currentSection, start, switchSection, getSnapshot, reset, finalize]
  );

  return <TimerContext.Provider value={value}>{children}</TimerContext.Provider>;
}
