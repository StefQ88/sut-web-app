import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Box } from "../../../components/layout";
import { Text, Button } from "../../../components/ui";
import { theoryLinks } from "../../../mappings/theoryLinks";
import { makeLabelFns } from "../utils/specHelpers";

import useTimer from "../../../hooks/useTimer";

export default function PanelFeedback({
  missionNumber,
  moduleSlug,
  moduleDef,
  missionDef,
  feedback = null, // { ok, score, total, diffs: [{ name, got }] }
  hasSubmitted = false,
  panelApproved = false,
  onGoToSimulation,
}) {
  const navigate = useNavigate();
  const { switchSection, SECTIONS } = useTimer();

  // 1) FEEDBACK seguro
  const diffs = Array.isArray(feedback?.diffs) ? feedback.diffs : [];
  const total = feedback?.total ?? 0;
  const score = feedback?.score ?? 0;
  const ok = Boolean(feedback?.ok);

  // 2) Helpers de labels
  const effectiveModuleDef = moduleDef || { fields: {} };
  const { labelOf, valueLabelOf } = useMemo(
    () => makeLabelFns(effectiveModuleDef, missionDef),
    [effectiveModuleDef, missionDef]
  );

  // 3) Link hacia teoría (ruta hija + hash)
  const theoryHrefFor = (slug, field) => {
    const full = theoryLinks?.[slug]?.[field]; // ej: "/teoria/arado#arado-cincel"
    if (!full) return "teoria?from=panel";
    return full.replace(/^\/teoria\/[^?#]*/, "teoria"); // "teoria?...#anchor"
  };

  const getTheoryLink = (slug, field, value) => {
    const byOpt = theoryLinks?.[slug]?.byOption?.[field];
    if (byOpt && value != null && byOpt[value]) {
      return byOpt[value].replace(/^\/teoria\/[^?#]*/, "teoria");
    }
    return theoryHrefFor(slug, field);
  };

  // Cambiar a TEORICO antes de navegar (evita que se cuelen segundos en PANEL)
  const goToTheory = (href) => {
    const rel = href.startsWith("./") ? href : `./${href}`;
    switchSection(SECTIONS.TEORICO);
    navigate(rel, { relative: "path", state: { from: "panel" } });
  };

  // 4) Flags
  const showProgress = !hasSubmitted;
  const showCorrection = hasSubmitted && !panelApproved;
  const showApproved = hasSubmitted && panelApproved;

  // 5) Render
  return (
    <Box className="panel__feedback" role="region" aria-labelledby="panel-feedback-title">
      <Text as="h2" id="panel-feedback-title" className="panel__feedback-title">
        Resultado
      </Text>

      {showProgress && (
        <Text as="p" className="panel__feedback-note">
          No hay datos de feedback para mostrar.
        </Text>
      )}

      {showCorrection && (
        <>
          {ok ? (
            <Box className="panel__feedback-status panel__feedback-status--ok" role="status" aria-live="polite">
              <Text as="p">Esta misión está correcta.</Text>
            </Box>
          ) : (
            <Box className="panel__feedback-status panel__feedback-status--errors" role="status" aria-live="polite">
              <Text as="h3" className="panel__feedback-heading">
                Correcciones{missionNumber ? ` — Misión ${missionNumber}` : ""}
              </Text>

              {diffs.length > 0 ? (
                <ul className="panel__feedback-list" aria-label="Campos con correcciones">
                  {diffs.map(({ name, got }) => {
                    const fieldLabel = labelOf(name);
                    const chosenLabel = valueLabelOf(name, got);
                    const href = getTheoryLink(moduleSlug, name, got);

                    return (
                      <li key={name} className="panel__feedback-item">
                        <Box className="panel__feedback-text">
                          <strong>{fieldLabel}</strong>{" "}
                          {got != null ? (
                            <>
                              — <em>{chosenLabel}</em> no es correcto.
                            </>
                          ) : (
                            <>— Falta completar.</>
                          )}
                        </Box>

                        <Button
                          size="sm"
                          variant="link"
                          className="panel__feedback-action"
                          onClick={() => goToTheory(href)}>
                          Ver teoría
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <Text as="p" className="panel__feedback-note">
                  No se detectaron campos para corregir.
                </Text>
              )}

              {total > 0 && (
                <Text as="p" className="panel__feedback-score">
                  Puntaje: {score}/{total}
                </Text>
              )}
            </Box>
          )}

          {diffs.length === 0 && (
            <Button variant="outline" className="panel__feedback-cta" onClick={() => goToTheory("teoria?from=panel")}>
              Consultar teórico
            </Button>
          )}
        </>
      )}

      {showApproved && (
        <Box className="panel__feedback-status panel__feedback-status--ok">
          <Text as="p">
            ¡Todas las misiones están correctas! Podés continuar a <b>Simulación</b>.
          </Text>
          <Button type="button" onClick={onGoToSimulation} variant="outline" color="themed" size="sm">
            Ir a la simulación
          </Button>
        </Box>
      )}
    </Box>
  );
}
