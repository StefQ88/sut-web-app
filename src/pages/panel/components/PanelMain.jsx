import { useOutletContext } from "react-router-dom";
import { Box, Grid } from "../../../components/layout";
import { Button, Card, Text, TimerDisplay, Form, Icon } from "../../../components/ui";
import { PanelFeedback } from "../components";
import { objectivesFromRequirements, getModuleLongDescription } from "../utils/objetives";

export default function PanelMain() {
  const {
    slug, //llega de ModulePanel
    ctrl,
    moduleDefinition,
    submitButtonText,
    submitDisabled,
    goToSimulation,
  } = useOutletContext();

  // Objetivos del MÓDULO (panel de control)
  const moduleObjectives = objectivesFromRequirements(moduleDefinition.requirements);

  // Descripcion del modulo
  const moduleDescriptionLong = getModuleLongDescription(moduleDefinition);

  // Nº de misión activa (1-based) para el título del feedback
  const missionIndex =
    Math.max(
      0,
      ctrl.missionEntries.findIndex(([k]) => k === ctrl.activeMissionKey)
    ) + 1;

  return (
    <>
      {/* ===== Header ===== */}
      <Box as="header" className="panel__header">
        <Card variant={["themed", "centered"]}>
          <Box className="panel-header__top">
            <Text as="h1" className="panel-header__title">
              {moduleDefinition.name}
            </Text>
            <Box className="panel-header__actions">
              <TimerDisplay className="panel__timer-chip" />
            </Box>
          </Box>
          {moduleDescriptionLong && <Text className="panel-header__subtitle">{moduleDescriptionLong}</Text>}
        </Card>
      </Box>

      {/* Objetivos */}
      <Box as="section" className="panel__objectives">
        <Card variant="panel-static" className="objectives">
          <Text as="h2" className="objectives__title">
            Objetivos del Módulo
          </Text>

          <Grid className="objectives__grid grid--gap-md">
            {(moduleObjectives || []).map((label, i) => {
              const iconVariants = [
                { name: "check", className: "icon--ok" },
                { name: "layer", className: "icon--warn" },
                { name: "clock", className: "icon--bad" },
              ];
              const { name, className } = iconVariants[i] || { name: "circle-check", className: "icon--ok" };

              return (
                <Card key={i} variant="panel-static" className="objective col-12 col-sm-6 col-lg-4">
                  <Box className="objective__icon">
                    <Icon name={name} className={`icon--lg ${className}`} />
                  </Box>
                  <Text className="objective__label">{label}</Text>
                </Card>
              );
            })}
          </Grid>
        </Card>
      </Box>

      {/* Misiones */}
      <Box as="section" className="control">
        <Card variant="panel-static">
          <Text as="h2" className="control__title">
            Misiones
          </Text>

          {/* Dos párrafos hermanos (no anidados) */}
          <Text as="p" className="control__subtitle">
            Este módulo cuenta con <b>{ctrl.totalMissions}</b> misiones, cada una con su propio <b>contexto</b>,{" "}
            <b>tips</b> y <b>requerimientos</b>. Completá correctamente los <b>parámetros</b> en el panel para avanzar
            hacia la simulación.
          </Text>

          <Text as="p" className="control__subtitle">
            Si cometés un error al enviar, podrás revisar el <b>resultado</b> y corregirlo. Tené en cuenta que{" "}
            <b>el tiempo continúa corriendo</b>.
          </Text>

          {/* ===== Misiones ===== */}
          <Box as="section" className="missions">
            <Grid className="grid--gap-md">
              {ctrl.missionEntries.map(([key, def]) => {
                const done = ctrl.missionCompletionMap[key];
                const active = ctrl.activeMissionKey === key;

                return (
                  <Card
                    key={key}
                    variant="panel-static"
                    className={`mission col-12 col-md-6 col-lg-4 ${active ? "is-active" : ""}`}
                    onClick={() => ctrl.setActiveMissionKey(key)}
                    role="button"
                    aria-pressed={active}
                    aria-label={`${def.label}${done ? " (completada)" : ""}`}
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && ctrl.setActiveMissionKey(key)}>
                    <Text className="mission__label">{def.label}</Text>
                    {done ? <Icon name="circle-check" className="icon--ok" /> : null}
                  </Card>
                );
              })}
            </Grid>
          </Box>

          {/* ===== Detalle de la misión activa ===== */}
          <Box as="section" className="mission-detail">
            <Text as="h3" className="mission-detail__title">
              Misión activa
            </Text>

            <Grid className="grid--gap-md">
              {/* Contexto */}
              <Card variant="panel-static" className="mission-detail__block col-12 col-lg-4">
                <Box className="mission-detail__head">
                  <Icon name="layer-group" className="icon--md icon--info" />
                  <Text as="h3" className="mission-detail__subhead">
                    Contexto
                  </Text>
                </Box>
                <ul className="mission-detail__list">
                  {ctrl.activeMission?.context && (
                    <li>
                      <Icon name="seedling" className="icon--module icon--sm" /> {ctrl.activeMission.context}
                    </li>
                  )}
                  {ctrl.activeMission?.fuel && (
                    <li>
                      <Icon name="gas" className="icon--module icon--sm" /> Nafta {ctrl.activeMission.fuel}
                    </li>
                  )}
                </ul>
              </Card>

              {/* Tips */}
              <Card variant="panel-static" className="mission-detail__block col-12 col-lg-4">
                <Box className="mission-detail__head">
                  <Text as="h3" className="mission-detail__subhead">
                    Tips
                  </Text>
                </Box>
                <ul className="mission-detail__list">
                  <li>
                    <Icon name="lightbulb" className="icon--module icon--sm" /> {ctrl.activeMission.tip}
                  </li>
                </ul>
              </Card>

              {/* Para esta misión… */}
              <Card variant="panel-static" className="mission-detail__block col-12 col-lg-4">
                <Box className="mission-detail__head">
                  <Text as="h3" className="mission-detail__subhead">
                    Para esta misión completá
                  </Text>
                </Box>
                <ul className="mission-detail__list">
                  {ctrl.activeRequiredLabels.map((t, i) => (
                    <li key={i}>
                      <Icon name="circle-check" className="icon--module icon--sm" /> {t}
                    </li>
                  ))}
                </ul>
              </Card>
            </Grid>
          </Box>
        </Card>
      </Box>

      {/* PANEL */}
      <Box as="section" className="panel">
        {/* Card de sección con header temático */}
        <Card
          id="panel"
          title="Configuración del panel"
          variant={["panel-static", "with-header", "header-themed"]}
          className="panel__wrap">
          {/* Card interna con el contenido del panel */}
          <Card variant={["panel-static", "elevated", "content-flush"]} className="panel__card">
            <Grid className="panel__body grid--gap-md">
              {/* Columna izquierda: FORM */}
              <Box className="panel__col col-12 col-lg-8">
                {ctrl.activeMissionKey && (
                  <Form
                    className="form panel__form-grid"
                    inputsArray={ctrl.activeInputs}
                    values={ctrl.activeValues}
                    onChange={ctrl.handleChange}
                    onSubmit={ctrl.handleSubmit}
                    submitProps={{ className: "btn--themed btn--wide", disabled: submitDisabled }}
                    buttonText={submitButtonText}
                  />
                )}

                {!ctrl.allMissionsComplete &&
                  ctrl.nextIncompleteKey &&
                  ctrl.nextIncompleteKey !== ctrl.activeMissionKey && (
                    <Box className="panel__next-mission">
                      <Button size="sm" color="action" onClick={() => ctrl.setActiveMissionKey(ctrl.nextIncompleteKey)}>
                        Ir a la siguiente misión sin completar →
                      </Button>
                    </Box>
                  )}

                {ctrl.hasSubmitted &&
                  !ctrl.panelApproved &&
                  ctrl.nextMissionToCorrectKey &&
                  ctrl.nextMissionToCorrectKey !== ctrl.activeMissionKey && (
                    <Box className="panel__next-mission">
                      <Button
                        size="sm"
                        color="action"
                        onClick={() => ctrl.setActiveMissionKey(ctrl.nextMissionToCorrectKey)}>
                        Ir a la siguiente misión para corregir →
                      </Button>
                    </Box>
                  )}

                <Text
                  as="p"
                  className={`panel__mini-hint ${
                    !ctrl.hasSubmitted
                      ? "panel__mini-hint--info"
                      : ctrl.panelApproved
                      ? "panel__mini-hint--success"
                      : "panel__mini-hint--warning"
                  }`}>
                  {!ctrl.hasSubmitted ? (
                    <>
                      Debés completar las {ctrl.totalMissions} misiones para habilitar <b>Enviar</b>.
                    </>
                  ) : ctrl.panelApproved ? (
                    <>
                      ¡Panel aprobado! Todas las misiones están correctas. Podés ir a <b>Simulación</b>.
                    </>
                  ) : (
                    <>
                      Tuviste errores en <b>{ctrl.missionsWithErrorsCount}</b> de <b>{ctrl.totalMissions}</b> misiones.
                      Corregí los campos marcados en <b>Feedback</b> y luego presioná <b>Enviar corrección</b>.
                    </>
                  )}
                </Text>
              </Box>

              {/* Columna derecha: FEEDBACK */}
              <Box className="panel__aside col-12 col-lg-4">
                <PanelFeedback
                  missionNumber={missionIndex}
                  moduleSlug={slug}
                  moduleDef={moduleDefinition}
                  missionDef={ctrl.activeMission}
                  feedback={ctrl.activeFeedback}
                  hasSubmitted={ctrl.hasSubmitted}
                  panelApproved={ctrl.panelApproved}
                  onGoToSimulation={goToSimulation}
                />
              </Box>
            </Grid>
          </Card>
        </Card>
      </Box>
    </>
  );
}
