import { useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { Box, Grid } from "../../../components/layout";
import { Card, Loader } from "../../../components/ui";
import { modules, moduleRoutes } from "../../../configs/modules";
import { useProgress } from "../../../hooks";
import { SLUG_TO_ID } from "../../../api";
import { STATUS, STATUS_LABEL_BY_CODE } from "../../../utils/status"; // <— importa desde status.js

function ModuleGrid({ userId }) {
  const navigate = useNavigate();

  const moduleList = useMemo(() => Object.values(modules || {}), []);
  const { loading, moduleStates } = useProgress(userId);

  const statesByModuleId = useMemo(() => {
    const dict = new Map();
    for (const p of moduleStates || []) {
      const id = Number(p.moduloId);
      if (Number.isFinite(id)) dict.set(id, p);
    }
    return dict;
  }, [moduleStates]);

  const isUnlocked = useCallback(
    (moduleId) => {
      if (moduleId === 1) return true;

      const current = statesByModuleId.get(moduleId);
      if (current?.unlocked) return true;

      const prev = statesByModuleId.get(moduleId - 1);
      return prev?.status === STATUS.APROBADO.code || prev?.status === STATUS.HISTORICO_APROBADO.code;
    },
    [statesByModuleId]
  );

  const handleStart = useCallback(
    (mod) => {
      const moduleId = SLUG_TO_ID[mod.slug];
      if (!Number.isFinite(moduleId)) return;
      if (!isUnlocked(moduleId)) return;

      const prog = statesByModuleId.get(moduleId) ?? null;
      const status = prog?.status ?? (moduleId === 1 ? STATUS.HABILITADO.code : STATUS.BLOQUEADO.code);
      const isAdvanced = prog?.simulationAdvanced === true;

      const needsSim = status === STATUS.PENDIENTE_SIMULACION.code || isAdvanced;
      if (needsSim) navigate(moduleRoutes.simulacion(mod.slug));
      else navigate(moduleRoutes.teoria(mod.slug));
    },
    [navigate, statesByModuleId, isUnlocked]
  );

  const deriveCardState = useCallback(
    (mod) => {
      const moduleId = SLUG_TO_ID[mod.slug];
      const prog = Number.isFinite(moduleId) ? statesByModuleId.get(moduleId) : null;

      const unlocked = Number.isFinite(moduleId) ? isUnlocked(moduleId) : false;
      const status =
        prog?.status ?? (Number.isFinite(moduleId) && moduleId === 1 ? STATUS.HABILITADO.code : STATUS.BLOQUEADO.code);

      const isAdvanced = prog?.simulationAdvanced === true;

      let buttonText = mod.ui?.button?.text || `Iniciar ${mod.ui?.title || mod.name || mod.slug}`;
      if (isAdvanced) buttonText = "Continuar simulación";
      else if (status === STATUS.PENDIENTE_SIMULACION.code) buttonText = "Iniciar simulación";

      const statusLabel = STATUS_LABEL_BY_CODE[status] || "";
      const practiceBadge = prog?.practiceBadge ?? null;

      return { unlocked, status, statusLabel, buttonText, practiceBadge };
    },
    [statesByModuleId, isUnlocked]
  );

  if (loading) {
    return (
      <Grid className="grid module-grid">
        <Loader size="lg" />
      </Grid>
    );
  }

  return (
    <Grid className="grid module-grid">
      {moduleList.map((mod) => {
        const { unlocked, status, statusLabel, buttonText, practiceBadge } = deriveCardState(mod);

        return (
          <Box key={mod.slug} className="module-grid__item">
            <Card
              status={status}
              statusLabel={statusLabel}
              practiceBadge={practiceBadge}
              image={mod.ui?.image}
              title={mod.ui?.title || mod.name}
              titlePosition="content"
              description={mod.ui?.descriptionShort}
              variant={["themed"]}
              className="card--module-grid"
              data-module={mod.slug}
              hideButton={false}
              buttonText={buttonText}
              buttonVariant="outline"
              buttonColor="white"
              buttonSize="md"
              disabled={!unlocked}
              onButtonClick={() => handleStart(mod)}
            />
          </Box>
        );
      })}
    </Grid>
  );
}

export default ModuleGrid;
