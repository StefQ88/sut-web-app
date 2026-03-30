import { useParams, useNavigate } from "react-router-dom";
import { getUserId } from "../../utils";
import { getModuleBySlug } from "../../api";

import { Container } from "../../components/layout";
import { Button } from "../../components/ui";

import FeedbackCard from "./components/FeedbackCard";

const FEEDBACK_TEXTS = {
  arado: "¡Felicitaciones! Has completado el módulo de Arado.",
  disquera: "¡Buen trabajo! Terminaste la Disquera.",
  siembra: "¡Genial! Completaste el módulo de Siembra.",
  riego: "¡Excelente! Finalizaste el módulo de Riego.",
  fitosanitario: "¡Muy bien! Culminaste el módulo de Fitosanitario.",
};

function Feedback() {
  const { slug } = useParams();
  const normalizedSlug = (slug ?? "").trim().toLowerCase();
  const navigate = useNavigate();
  const userId = getUserId();

  // -------- ids para API ----------
  const moduloId = getModuleBySlug(normalizedSlug);

  return (
    <Container as="main" className="feedback">
      <div className="feedback__panel">
        <h1 className="feedback__title">Feedback</h1>
        <FeedbackCard userId={userId} moduloId={moduloId} />
        <Button onClick={() => navigate("/sala")}>Volver a la sala de espera</Button>
      </div>
    </Container>
  );
}

export default Feedback;
