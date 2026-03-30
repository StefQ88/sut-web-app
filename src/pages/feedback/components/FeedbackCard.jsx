
import { useEffect, useState } from "react";
import { getFeedback } from "../../../services/feedback";

import oroImg from "../../../assets/oro.png";
import plataImg from "../../../assets/plata.png";
import bronceImg from "../../../assets/bronce.png";

/**
 * Si no hay valor numérico, muestra "—" (no deja el hueco en blanco).
 */
function formatTime(seconds) {
  const n = Number(seconds);
  if (!Number.isFinite(n)) return "—";
  const total = Math.max(0, Math.floor(n));
  const minutes = Math.floor(total / 60);
  const sec = total % 60;
  return minutes > 0 ? `${minutes}m ${String(sec).padStart(2, "0")}s` : `${sec}s`;
}

const FeedbackCard = ({ userId, moduloId }) => {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);

  // Paleta translúcida por tipo de módulo (tailwind classes)
  const moduloColors = {
    arado: "from-green-500/25 to-green-900/25 border-green-400/40",
    disquera: "from-amber-600/25 to-yellow-900/25 border-amber-400/40",
    siembra: "from-yellow-400/25 to-yellow-800/25 border-yellow-400/40",
    riego: "from-blue-500/25 to-blue-900/25 border-blue-400/40",
    fitosanitario: "from-emerald-500/25 to-emerald-900/25 border-emerald-400/40",
    default: "from-slate-500/20 to-slate-800/30 border-slate-400/40",
  };

  useEffect(() => {
    const toBool = (v) =>
    typeof v === "boolean" ? v : String(v).toLowerCase() === "true" || Number(v) === 1; 
    const fetchFeedback = async () => {
      try {
        // Si no hay IDs válidos, evitamos llamar a la API.
        if (!userId || !moduloId) {
          setFeedback(null);
          return;
        }

        // 1) Llamamos al endpoint
        const apiData = await getFeedback(userId, moduloId);

        // 2) La API devuelve propiedades con Mayúscula inicial (Evaluacion, Modulo, etc.).
        const eva = apiData.Evaluacion ?? apiData.evaluacion ?? {};
        const sim = apiData.Simulacion ?? apiData.simulacion ?? {};
        const pan = apiData.PanelDeControl ?? apiData.panelDeControl ?? {};
        const mod = apiData.Modulo ?? apiData.modulo ?? {};
        const msg = apiData.Mensaje ?? apiData.mensaje ?? "";

        // 3) Normalizamos números y armamos fallbacks.
        const tiempoTotal = Math.round(Number(eva.TiempoTotal ?? eva.tiempoTotal ?? 0));
        const tiempoSim = Math.round(Number(sim.TiempoSimulacion ?? sim.tiempoSimulacion ?? 0));
        const tiempoEval = Math.round(Number(eva.TiempoEvaluacion ?? eva.tiempoEvaluacion ?? 0));
        const tiempoPanel =
          pan.TiempoPanelControl != null || pan.tiempoPanelControl != null
            ? Math.round(Number(pan.TiempoPanelControl ?? pan.tiempoPanelControl))
            : Math.max(0, tiempoTotal - tiempoSim - tiempoEval);
            
        const evalResultado = toBool (eva.EvaluacionResultado ?? eva.evaluacionResultado ?? false);

        // 4) Guardamos TODO en camelCase
        setFeedback({
          modulo: { id: mod.Id ?? mod.id, nombre: mod.Nombre ?? mod.nombre ?? "—" },
          evaluacion: {
            id: eva.EvaluacionId ?? eva.evaluacionId,
            tipoMedalla: eva.TipoMedalla ?? eva.tipoMedalla ?? "Sin Medalla",
            tiempoTotal,
            tiempoEvaluacion: tiempoEval,
            evaluacionResultado: evalResultado,
          },
          panelDeControl: {
            id: pan.PanelDeControlId ?? pan.panelDeControlId,
            tiempoPanelControl: tiempoPanel,
            aprobado: !!(pan.Aprobado ?? pan.aprobado),
            intentos: pan.Intentos ?? pan.intentos ?? 0,
          },
          simulacion: {
            id: sim.SimulacionId ?? sim.simulacionId,
            cobertura: !!(sim.Cobertura ?? sim.cobertura),
            tiempoSimulacion: tiempoSim,
          },
          mensaje: msg || "¡Módulo completado!",
        });
      } catch (error) {
        console.error("Error cargando el feedback:", error);
        setFeedback(null);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, [userId, moduloId]);

  if (loading) {
    return <div className="text-center text-gray-300 py-8 animate-pulse">Cargando feedback...</div>;
  }

  if (!feedback) {
    return <div className="text-center text-gray-400 py-8 italic">No hay feedback disponible.</div>;
  }

  // Determinar color del módulo (insensible a mayúsculas)
  const moduloNombre = feedback.modulo?.nombre?.toLowerCase() || "";
  const colorClasses = moduloColors[moduloNombre] || moduloColors.default;

  // Renderiza la medalla según el tipo
  const renderMedalla = (tipo) => {
    if (!tipo) return null;
    const t = String(tipo).toLowerCase();
    if (t.includes("oro")) return <img src={oroImg} alt="Oro" className="w-10 h-10" />;
    if (t.includes("plata")) return <img src={plataImg} alt="Plata" className="w-10 h-10" />;
    if (t.includes("bronce")) return <img src={bronceImg} alt="Bronce" className="w-10 h-10" />;
    return <span className="text-sm text-gray-300 italic">Sin medalla</span>;
  };

  return (
    <div
      className={`max-w-xl w-full mx-auto p-6 rounded-2xl shadow-xl border backdrop-blur-md bg-gradient-to-b ${colorClasses} transition-transform duration-300 hover:-translate-y-1`}>
      {/* Título y medalla */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white drop-shadow">{feedback.modulo?.nombre ?? "Módulo"}</h2>
        {renderMedalla(feedback.evaluacion?.tipoMedalla)}
      </div>

      {/* Bloque Evaluación */}
      {feedback.evaluacion && (
        <section className="mb-4 bg-white/10 p-3 rounded-lg border border-white/10">
          <h3 className="text-lg font-semibold text-yellow-300 mb-1">Evaluación</h3>
          <p className="text-gray-200">Tiempo total: {formatTime(feedback.evaluacion.tiempoTotal)}</p>
          <p className="text-gray-200">
            Estado:{" "}
            {feedback.evaluacion.evaluacionResultado ? (
              <span className="text-green-400 font-semibold">Aprobado</span>
            ) : (
              <span className="text-red-400 font-semibold">No aprobado</span>
            )}
          </p>
        </section>
      )}

      {/* Bloque Panel de Control */}
      {feedback.panelDeControl && (
        <section className="mb-4 bg-white/10 p-3 rounded-lg border border-white/10">
          <h3 className="text-lg font-semibold text-green-300 mb-1">Panel de Control</h3>
          <p className="text-gray-200">Tiempo realizado: {formatTime(feedback.panelDeControl.tiempoPanelControl)}</p>
        </section>
      )}

      {/* Bloque Simulación */}
      {feedback.simulacion && (
        <section className="mb-4 bg-white/10 p-3 rounded-lg border border-white/10">
          <h3 className="text-lg font-semibold text-purple-300 mb-1">Simulación</h3>
          <p className="text-gray-200">Tiempo realizado: {formatTime(feedback.simulacion.tiempoSimulacion)}</p>
        </section>
      )}

      {/* Mensaje final */}
      <div className="p-4 mt-4 rounded-xl bg-black/30 border-t border-white/10">
        <p className="text-center font-semibold text-white italic">“{feedback.mensaje}”</p>
      </div>
    </div>
  );
};

export default FeedbackCard;
