//src/pages/room/components/ProgressCards.jsx
import { use, useEffect, useState } from "react";
import { Card, Text } from "../../../components/ui";
import ProgressCardItem from "../../../components/ui/ProgressCardItem";
import { Box, Grid } from "../../../components/layout";
import { loadProgresDetail } from "../../../services/progress";

function ProgressCards({ userId }) {
  const [progressDetails, setProgressDetails] = useState([]);

  useEffect(() => {
    async function fetchProgressDetails() {
      const details = await loadProgresDetail(userId);
      setProgressDetails(details);
    }
    fetchProgressDetails();
  }, [userId]);
  return (
    <Grid className="progress-cards grid grid--gap-md">
      {progressDetails.map((m) => {
        return (
          <Box key={m.moduloNombre} className="progress-card col-12 col-md-6 col-lg-4">
            <ProgressCardItem
              title={m.moduloNombre}
              modulo={m.moduloNombre}
              estado={m.estado}
              intentosPanel={m.intentosPanel}
              mejorTiempoSimulacion={m.mejorTiempoSimulacion}
              mejorTiempoEvaluacion={m.mejorTiempoEvaluacion}
              medalla={m.medalla}
            />
          </Box>
        );
      })}
    </Grid>
  );
}

export default ProgressCards;
