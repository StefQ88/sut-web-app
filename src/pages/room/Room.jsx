import { ModuleGrid } from "./components";
import { getUserId } from "../../utils";

import { Box, Container, Section, Grid } from "../../components/layout";
import { Card, Text } from "../../components/ui";

function WaitingRoom() {
  const userId = getUserId();

  return (
    <Container as="section" className="room container--pad-x-sm" aria-labelledby="room-title">
      {/* ---------- Título ---------- */}
      <Box as="header" className="room__header">
        <Text as="h1" id="room-title" className="room__title">
          Módulos
        </Text>
      </Box>

      {/* ---------- Mensaje ---------- */}
      <Section id="secuencia" layout="stack" className="room__section room__section--lead">
        <Card variant={["panel-static"]} className="room__info room__info--callout">
          <Text as="p" className="room__lead">
            Comenzá por el primer módulo habilitado. Al aprobarlo, se desbloquea el siguiente de forma secuencial. Cada
            módulo incluye Panel de control, Simulación y Feedback. Podes consultar tu progreso en el Perfil.
          </Text>
        </Card>
      </Section>

      <Grid className="module-grid">
        <ModuleGrid userId={userId} />
      </Grid>
    </Container>
  );
}

export default WaitingRoom;
