//src/pages/Progress/Progress.jsx
import {useEffect, useState } from "react";
import ProgressCardItem from "../../components/ui/ProgressCardItem";
import { Box, Container, Section, Grid } from "../../components/layout";
import { Card, Text } from "../../components/ui";
import { loadProgresDetail } from "../../services/progress";
import { getUserId } from "../../utils";

export default function Progress() {
    const [progressDetails, setProgressDetails] = useState([]);
    const userId = getUserId(); //leo el id del usuario guardado en sesión

    useEffect(() => {
        async function fetchProgressDetails() {
            const details = await loadProgresDetail(userId);
            setProgressDetails(details);
        }
        fetchProgressDetails();
    }, [userId]);
    return (
        // <Container as="section" className="room container--pad-x-sm" aria-labelledby="room-title">        
        //     {/* ---------- Título ---------- */}
        //     <Box>
        //     <Text as="h1" id="room-title" className="room__title">
        //         Tu progreso
        //     </Text>
        //     </Box>

        //     {/* ---------- Mensaje ---------- */}
        //     <Section id="secuencia" title="Progreso del simulador" layout="stack" className="room__section room__section--lead">
        //     <Card variant={["panel-static"]} className="room__info room__info--callout">
        //         <Text as="p" className="room__lead">
        //        Aca verás tu <strong>progreso</strong>. En donde se mostraran todos los modulos esten aprobados o no. 
        //        Cada módulo incluye <strong>el mejor tiempo del Panel de control</strong>, <strong>el mejor tiempo de la Simulación</strong>, 
        //        <strong>el mejor tiempo de la evaluacion</strong>, en conjunto con la <strong>mejor Medalla</strong> que se obtuvo. 
        //         </Text>
        //     </Card>
        //     </Section>
        //     <Grid className="grid module-grid">
        //         {progressDetails.map((m) => {
        //             return (
        //                 <Box key={m.moduloNombre} className="progress col-12 col-lg-5 col-xl-4">
        //                     <Card>
        //                         <ProgressCardItem
        //                             title={m.moduloNombre}
        //                             modulo={m.moduloNombre}
        //                             estado={m.estado}
        //                             mejorTiempoPanelControl={m.mejorTiempoPanelControl}
        //                             mejorTiempoSimulacion={m.mejorTiempoSimulacion}
        //                             mejorTiempoEvaluacion={m.mejorTiempoEvaluacion}
        //                             medalla={m.medalla}
        //                         />
        //                     </Card>
        //                     <Card>
        //                         <ProgressCardItem
        //                         title={m.moduloNombre}
        //                         estado={m.estado}
        //                         mejorTiempoPanelControl={m.mejorTiempoPanelControl}
        //                         mejorTiempoSimulacion={m.mejorTiempoSimulacion}
        //                         mejorTiempoEvaluacion={m.mejorTiempoEvaluacion}
        //                         medalla={m.medalla}
        //                     />
        //                     </Card>
                             
        //                 </Box>
        //             );
        //         })}
        //     </Grid>
        // </Container>
        <Container as="section" className="room container--pad-x-sm" aria-labelledby="progress-title">
      <Box>
        <Text as="h1" id="progress-title" className="room__title">
          Tu progreso
        </Text>
      </Box>

      <Section id="progress-info" title="Progreso del simulador" layout="stack">
        <Card variant={["panel-static"]}>
          <Text as="p" className="room__lead">
            A continuación verás tu <strong>progreso</strong> en cada módulo.  
            Se muestran tanto la <strong>mejor evaluación</strong> como la <strong>última evaluación</strong> aprobadas.  
            Solo se incluyen aquellas que obtuvieron una medalla de <em>oro</em>, <em>plata</em> o <em>bronce</em>.
          </Text>
        </Card>
      </Section>

      <Grid className="grid module-grid">
        {progressDetails.map((modulo) => (
          <Box key={modulo.moduloId} className="progress col-12 col-lg-5 col-xl-4">
            <Card className="p-4 mb-4">
              <h2 className="mb-3">{modulo.moduloNombre}</h2>

              {modulo.mejorEvaluacion?.medalla && modulo.mejorEvaluacion.medalla !== "Sin Medalla" && (
                <ProgressCardItem
                  title={`Mejor Evaluación`}
                  modulo={modulo.moduloNombre}
                  estado={modulo.mejorEvaluacion.estado}
                  mejorTiempoPanelControl={modulo.mejorEvaluacion.mejorTiempoPanelControl}
                  mejorTiempoSimulacion={modulo.mejorEvaluacion.mejorTiempoSimulacion}
                  mejorTiempoEvaluacion={modulo.mejorEvaluacion.mejorTiempoEvaluacion}
                  medalla={modulo.mejorEvaluacion.medalla}
                />
              )}

              {modulo.ultimaEvaluacion?.medalla && modulo.ultimaEvaluacion.medalla !== "Sin Medalla" && (
                <ProgressCardItem
                  title={`Última Evaluación`}
                  modulo={modulo.moduloNombre}
                  estado={modulo.ultimaEvaluacion.estado}
                  mejorTiempoPanelControl={modulo.ultimaEvaluacion.mejorTiempoPanelControl}
                  mejorTiempoSimulacion={modulo.ultimaEvaluacion.mejorTiempoSimulacion}
                  mejorTiempoEvaluacion={modulo.ultimaEvaluacion.mejorTiempoEvaluacion}
                  medalla={modulo.ultimaEvaluacion.medalla}
                />
              )}
            </Card>
          </Box>
        ))}
      </Grid>
    </Container>
    );
}

