import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { UnityContext } from "./UnityContext";

function UnityProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  const canvasRef = useRef(null);
  const unityRef = useRef(null);
  const isCreatingRef = useRef(false);

  const pendingStateRef = useRef(null);
  const pendingSceneRef = useRef(null);
  const sceneReadyRef = useRef(false);
  const sceneNameRef = useRef(null);

  const sendMessage = useCallback((goName, method, arg) => {
    const inst = unityRef.current;
    if (!inst || typeof inst.SendMessage !== "function") {
      console.error("[Unity] SendMessage no disponible.");
      return false;
    }
    try {
      inst.SendMessage(goName, method, arg);
      const sample = typeof arg === "string" && arg.length > 140 ? arg.slice(0, 140) + "…(" + arg.length + ")" : arg;
      console.log("[UnityProvider] SendMessage → ${goName}.${method}", sample ?? "");
      return true;
    } catch (e) {
      console.error("[UnityProvider] Error en SendMessage → ${goName}.${method}:", e);
      return false;
    }
  }, []);

  const flushStateToUnity = useCallback(
    (state) => {
      if (!sceneReadyRef.current) {
        pendingStateRef.current = state ?? null;
        return;
      }
      const payload = typeof state === "string" ? state : JSON.stringify(state ?? {});
      sendMessage("SimulacionManager", "LoadSceneState", payload);
    },
    [sendMessage]
  );

  useEffect(() => {
    window.__onUnitySceneReady = (sceneName) => {
      sceneReadyRef.current = true;
      sceneNameRef.current = sceneName || sceneNameRef.current;
      console.log("[Unity] Escena lista:", sceneNameRef.current);

      if (pendingStateRef.current) {
        flushStateToUnity(pendingStateRef.current);
        pendingStateRef.current = null;
      }
    };
    return () => {
      delete window.__onUnitySceneReady;
    };
  }, [flushStateToUnity]);

  // -------- cargar el loader de Unity una única vez ----------
  const loadUnityLoader = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (window.createUnityInstance) return resolve();
      const s = document.createElement("script");
      s.src = "/unity/Build/unity.loader.js?v=20250927";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("No se pudo cargar unity.loader.js"));
      document.body.appendChild(s);
    });
  }, []);

  // -------- crear instancia con guards de canvas ----------
  const createInstance = useCallback(async () => {
    const canvas = canvasRef.current;
    if (unityRef.current || !canvas || isCreatingRef.current) return;
    if (!canvas.isConnected) {
      setTimeout(createInstance, 0);
      return;
    }

    isCreatingRef.current = true;
    try {
      await loadUnityLoader();

      const instance = await window.createUnityInstance(
        canvas,
        {
          dataUrl: "/unity/Build/unity.data?v=20250927",
          frameworkUrl: "/unity/Build/unity.framework.js?v=20250927",
          codeUrl: "/unity/Build/unity.wasm?v=20250927",

          devicePixelRatio: window.devicePixelRatio || 1,
        },
        (p) => setProgress(p ?? 0)
      );

      unityRef.current = instance;
      window.__unity = instance;
      setReady(true);

      // si había una escena pendiente, cargarla
      if (pendingSceneRef.current) {
        const name = pendingSceneRef.current;
        pendingSceneRef.current = null;
        setTimeout(() => loadScene(name), 0);
      }
    } catch (e) {
      console.error("[Unity] createInstance error:", e);
      setError(e?.message || String(e));
    } finally {
      isCreatingRef.current = false;
    }
  }, [loadUnityLoader]);

  const attachCanvas = useCallback(
    (el) => {
      canvasRef.current = el || null;
      if (el) {
        if (!el.id) el.id = "unity-canvas";
        el.tabIndex = 1;
        setTimeout(createInstance, 0);
      }
    },
    [createInstance]
  );

  const loadScene = useCallback(
    (sceneName) => {
      const name = String(sceneName || "")
        .replace(/\.unity$/i, "")
        .trim();
      if (!name) return;

      sceneReadyRef.current = false;
      sceneNameRef.current = name;

      if (!unityRef.current) {
        pendingSceneRef.current = name;
        return;
      }
      sendMessage("SceneLoader", "LoadSceneByName", name);
    },
    [sendMessage]
  );

  // -------- cargar escena + estado ----------
  const loadSceneWithState = useCallback(
    (sceneName, state) => {
      const name = String(sceneName || "")
        .replace(/\.unity$/i, "")
        .trim();
      if (!name) return;

      sceneReadyRef.current = false;
      sceneNameRef.current = name;
      pendingStateRef.current = state ?? null;

      if (!unityRef.current) {
        pendingSceneRef.current = name;
        return;
      }

      sendMessage("SceneLoader", "LoadSceneByName", name);

      if (sceneReadyRef.current && sceneNameRef.current === name && pendingStateRef.current) {
        flushStateToUnity(pendingStateRef.current);
        pendingStateRef.current = null;
      }
    },
    [sendMessage, flushStateToUnity]
  );

  // -------- cerrar Unity ----------
  const disposeUnity = useCallback(async () => {
    try {
      if (unityRef.current?.Quit) await unityRef.current.Quit();
    } catch (e) {
      console.warn("[UnityProvider] Error al cerrar Unity:", e);
    } finally {
      unityRef.current = null;
      window.__unity = undefined;
      setReady(false);
      setProgress(0);
      sceneNameRef.current = null;
      sceneReadyRef.current = false;
      pendingStateRef.current = null;
      pendingSceneRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      try {
        unityRef.current?.Quit?.();
      } catch {}
      unityRef.current = null;
      window.__unity = undefined;
    };
  }, []);

  const value = useMemo(
    () => ({
      ready,
      progress,
      error,
      attachCanvas,
      loadScene,
      loadSceneWithState,
      disposeUnity,
      unityRef,
    }),
    [ready, progress, error, loadScene, loadSceneWithState, disposeUnity]
  );

  return <UnityContext.Provider value={value}>{children}</UnityContext.Provider>;
}

export default UnityProvider;
