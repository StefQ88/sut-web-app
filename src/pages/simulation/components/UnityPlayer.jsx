import { useContext, useEffect, useRef, useCallback, use } from "react";
import { Box } from "../../../components/layout";
import { Text } from "../../../components/ui";
import { UnityContext } from "../../../context";

function UnityPlayer({ scene, userId, savedScene }) {
  // Traemos las funciones/estado del Provider.

  const { attachCanvas, ready, progress, loadScene, disposeUnity /*unityInstance*/ } = useContext(UnityContext);

  // Recordamos qué escena ya pedimos para no repetir envíos innecesarios.
  //const lastSceneLoaded = useRef(null);

  // Refs DOM para medir contenedor y referenciar el canvas.
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  // 1) Conectar el canvas al Provider una sola vez y aplicar estilos mínimos.
  //    Se usa useCallback para tener una referencia estable que React pueda usar como ref.
  const setCanvas = useCallback(
    (node) => {
      if (!node) return;
      canvasRef.current = node;
      // Queremos que el canvas ocupe todo el wrapper (posicionamiento absoluto).
      node.style.display = "block";
      node.style.position = "absolute";
      node.style.inset = "0";
      // Le damos el canvas al Provider; si no hay instancia la crea.
      attachCanvas(node);
    },
    [attachCanvas]
  );

  // 2) Mantener el canvas "responsive" al tamaño del wrapper.

  useEffect(() => {
    if (!wrapperRef.current || !canvasRef.current) return;

    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;

    const applySize = () => {
      const { width, height } = wrapper.getBoundingClientRect();
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      window.dispatchEvent(new Event("resize"));
    };

    const ro = new ResizeObserver(applySize);
    ro.observe(wrapper);
    applySize();

    return () => ro.disconnect();
  }, []);

  // 3) Cuando Unity está listo y la prop `scene` cambia, pedimos la nueva escena.

  // useEffect(() => {
  //   if (!ready || !scene) return;
  //   if (lastSceneLoaded.current === scene) return; // ya pedida esta misma escena

  //   lastSceneLoaded.current = scene;
  //   console.log(`[UnityPlayer] Cargando escena: ${scene}`);

  //   const id = requestAnimationFrame(() => {
  //     loadScene(scene);
  //     setTimeout(() => window.dispatchEvent(new Event("resize")), 0);
  //   });
  //   return () => cancelAnimationFrame(id);
  // }, [ready, scene, loadScene]);

  // 4.1) Enviar la escena guardada a Unity cuando esté listo.
  // NOTA: Por ahora esto no se usa, porque la restauración de la escena guardada
  // se hace desde el propio Unity cuando recibe el userId.
  // Lo dejamos comentado por si en el futuro queremos hacerlo desde aquí.
  //   useEffect(() => {
  //     //if (!ready || !savedScene) return;
  //     console.log("[UnityPlayer] SimulacionManager (Unity) listo, y hay una escena guardada para mandar.");

  //     const payload = typeof savedScene === "string" ? savedScene : JSON.stringify(savedScene);
  //     const handler = () => {
  //         console.log("[UnityPlayer] SimulacionManager listo, enviando userId:", userId);
  //         console.log("[UnityPlayer] Restaurando la escena guardada:", payload);
  //         const intance = unityInstance || window.__unity;
  //         if (intance && typeof unityInstance.SendMessage === "function") {
  //           instance.SendMessage("SimulacionManager", "LoadSceneState", payload);
  //           console.log("[UnityPlayer] Enviado RestaurarSimulacion a Unity");
  //         } else {
  //           console.warn("Unity no está inicializado, no se puede enviar RestaurarSimulacion");
  //         }
  //     };
  //     window.onSimulacionManagerReady = handler;
  //     window.onSimluacionManagerReady = handler;
  //     // Intentamos enviar el mensaje a Unity tras 5 segundos por si no llega el evento.
  //     return () => {
  //       window.onSimulacionManagerReady = () => {};
  //       window.onSimluacionManagerReady = () => {};
  //     };
  //   //Esperamos a que unityInstance tenga valor
  //   // const timeout = use( new Promise((resolve) => {
  //   //   if(unityInstance) return resolve();
  //   //   const interval = setInterval(() => {
  //   //     if(unityInstance) {
  //   //       clearInterval(interval);
  //   //       resolve();
  //   //     }
  //   //   }, 100);
  //   // } ));
  //   // const timeout = setTimeout(trySend, 5000); // fallback por si no llega el evento de ready
  //   // return () => clearTimeout(timeout);
  // }, [ready, savedScene, unityInstance, userId]);

  // useEffect(() => {
  //   if (!ready || !savedScene) return;

  //   const json = typeof savedScene === "string" ? savedScene : JSON.stringify(savedScene);
  //   console.log("[UnityPlayer] Restaurando la escena guardada:", json);

  //   const sendRestore = () => {
  //     try{
  //       if (window.__unity && typeof window.__unity.SendMessage === "function") {
  //         window.__unity.SendMessage("SimulacionManager", "RestaurarSimulacion", json);
  //         console.log("[UnityPlayer] Enviado RestoreScene a Unity");
  //       }else{
  //         console.warn("Unity no está inicializado, no se puede enviar RestoreScene");
  //       }
  //     }catch(e){
  //       console.error("Error enviando RestoreScene a Unity:", e);
  //     }
  //   };
  //   //
  //   const timeout = setTimeout(sendRestore, 5000); // fallback por si no llega el evento de ready
  //   return() => clearTimeout(timeout);
  // }, [ready, savedScene]);

  // 4) Callback global que Unity llama cuando "SimulacionManager" está listo.

  // useEffect(() => {
  //   const handler = () => {
  //     console.log("[UnityPlayer] SimulacionManager listo, enviando userId:", userId);
  //     if (window.__unity && typeof window.__unity.SendMessage === "function" && userId != null) {
  //       window.__unity.SendMessage("SimulacionManager", "SetUserId", String(userId));
  //     }
  //   };

  //   window.onSimulacionManagerReady = handler;
  //   window.onSimluacionManagerReady = handler;

  //   return () => {
  //     // Dejar "no-op" evita errores si Unity llama cuando ya salimos del simulador.
  //     window.onSimulacionManagerReady = () => {};
  //     window.onSimluacionManagerReady = () => {};
  //   };
  // }, [userId]);

  // 5) Al desmontar este Player (p.ej. al navegar a /feedback), apagamos Unity.

  useEffect(() => {
    return () => {
      disposeUnity?.();
    };
  }, [disposeUnity]);

  return (
    <Box className="unity-player">
      <div ref={wrapperRef} style={{ position: "absolute", inset: 0 }}>
        <canvas ref={setCanvas} className="unity-player__canvas" />
      </div>

      {/* Overlay simple mientras Unity no está listo */}
      {!ready && (
        <Box
          className="unity-player__loading"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
          }}>
          <Text>{`Cargando... ${Math.round((progress || 0) * 100)}%`}</Text>
        </Box>
      )}
    </Box>
  );
}

export default UnityPlayer;
