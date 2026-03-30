// src/pages/intro/IntroPage.jsx
import { useNavigate } from "react-router-dom";
import { Container, Box, Grid } from "../../components/layout";
import { Card, Button, Text } from "../../components/ui"; // <-- Importá Text también

const RAW_STEPS = [
  { id: "lobby", text: "Sala de espera — Visualizá los módulos y su estado de desbloqueo." },
  { id: "guia", text: "Guía — Consultá el material de referencia antes de configurar." },
  { id: "config", text: "Configurar — Definí parámetros en el panel de control." },
  { id: "simular", text: "Simular — Ejecutá el módulo con tu configuración." },
  { id: "finalizar", text: "Finalizar — Cerrá la práctica y guardá el intento." },
  { id: "resultados", text: "Resultados — Analizá métricas y revisá recomendaciones." },
  { id: "progresar", text: "Progresar — Regresá a la sala de espera y continuá con el siguiente módulo." },
];

export default function IntroPage() {
  const navigate = useNavigate();

  return (
    <Container className="container--pad-x-sm container--full intro">
      {/* Panel principal */}
      <Card variant={["outlined", "panel-static"]}>
        {/* Header */}
        <Box as="header" className="intro__head" aria-labelledby="intro-title">
          <Text as="span" className="intro__badge">
            Guía rápida
          </Text>
          <Text as="h1" id="intro-title" className="intro__title">
            BIENVENIDO
          </Text>
          <Text as="p" className="intro__subtitle">
            En estos pasos te mostramos el flujo completo de trabajo.
          </Text>
        </Box>

        {/* Steps */}
        <Grid className="grid--gap-md">
          {RAW_STEPS.map((step, i) => (
            <Card key={step.id} variant="panel-static" className="col-12 col-md-6 col-lg-4 step-card">
              <Box className="step-card__head">
                <Text as="span" className="step-card__number">
                  {String(i + 1).padStart(2, "0")}
                </Text>
                <Text as="span" className="step-card__label">
                  Paso {i + 1}
                </Text>
              </Box>

              <Box className="step-card__body">
                <Text as="p" className="step-card__desc">
                  {step.text}
                </Text>
              </Box>
            </Card>
          ))}
        </Grid>

        {/* CTA */}
        <Box as="footer" className="intro__actions" aria-label="Acciones">
          <Text as="p" className="intro__note">
            Tip: revisá la guía antes de configurar parámetros.
          </Text>
          <Button className="btn btn--solid btn--primary" onClick={() => navigate("/sala")}>
            Comenzar
          </Button>
        </Box>
      </Card>
    </Container>
  );
}
