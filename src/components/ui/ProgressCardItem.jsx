import "../../styles/components/_progress-car-item.scss";
import oroImg from "../../assets/oro.png";
import plataImg from "../../assets/plata.png";
import bronceImg from "../../assets/bronce.png";

function normalizeText(str = "") {
  // quita acentos y pasa a minúsculas
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function inferModuloFromTitle(title = "") {
  const t = normalizeText(title);

  if (t.includes("arado") || t.includes("arador") || t.includes("aradura")) return "arado";
  if (t.includes("disquera")) return "disquera";
  if (t.includes("siembra") || t.includes("sembr") || t.includes("semilla")) return "siembra";
  if (t.includes("fitosanit") || t.includes("fumig") || t.includes("sanitario")) return "fitosanitario";
  if (t.includes("riego") || t.includes("irrig")) return "riego";

  return "generic";
}
function formatTime(seconds) {
  if (seconds == null || isNaN(seconds)) return "-";

  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;

  if (minutes > 0) return `${minutes}m ${sec.toString().padStart(2, "0")}s`;
  else return `${sec}s`;
}

function ProgressCardItem({
  title,
  estado = "No iniciado",
  mejorTiempoPanelControl = "-",
  mejorTiempoSimulacion = "-",
  mejorTiempoEvaluacion = "-",
  medalla,
  modulo,
}) {
  const moduleKey = modulo ? normalizeText(modulo) : inferModuloFromTitle(title);

  const renderMedalla = () => {
    switch (medalla?.toLowerCase()) {
      case "oro":
        return <img src={oroImg} alt="Oro" className="medalla-icon" />;
      case "plata":
        return <img src={plataImg} alt="Plata" className="medalla-icon" />;
      case "bronce":
        return <img src={bronceImg} alt="Bronce" className="medalla-icon" />;
      default:
        return <span className="sin-medalla">Sin medalla</span>;
    }
  };

  return (
    <div className={`progress-card-item modulo-${moduleKey}`}>
      <header className="progress-card-header">
        <h3>{title}</h3>
        {renderMedalla()}
      </header>

      <div className="progress-card-body">
        <span className={`estado-badge estado-${estado.toLowerCase()}`}>{estado}</span>

        <p>
          <strong>Tiempo de panel de control:</strong> {formatTime(mejorTiempoPanelControl)}
        </p>
        <p>
          <strong>Tiempo de Simulación:</strong> {formatTime(mejorTiempoSimulacion)}
        </p>
        <p>
          <strong>Tiempo de Evaluación:</strong> {formatTime(mejorTiempoEvaluacion)}
        </p>
      </div>
    </div>
  );
}

export default ProgressCardItem;
