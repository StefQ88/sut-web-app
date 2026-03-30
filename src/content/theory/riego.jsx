import Section from "../../components/layout/Section";
import { Box, Grid } from "../../components/layout";
import { Text, Card, Accordion, Icon } from "../../components/ui";

export default function RiegoTheory() {
  return (
    <>
      <Section id="intro" title="RIEGO" intro="Introducción general" layout="stack">
        <Text>
          El agua es clave para el desarrollo de las plantas. Aprender a regar de forma eficiente permite cuidar el
          cultivo y ahorrar recursos.
        </Text>
      </Section>

      <Section id="por-que" layout="stack">
        <Card variant={["panel-static", "content-flush"]}>
          <Grid className="grid--gap-md grid--align-center">
            <Box className="col-12 col-md-6">
              <img src="/images/teorico-riego.jpg" alt="Sistema de riego agrícola" className="grid__media" />
            </Box>

            <Box className="col-12 col-md-6 theory__text">
              <Text as="h2" className="theory__h2">
                ¿Por qué regar?
              </Text>
              <Text className="kicker">Intro en pantalla</Text>
              <Text>Sin agua, no hay crecimiento. Pero regar de más también puede ser un problema.</Text>
              <Text>
                El riego complementa la lluvia cuando esta no alcanza. Las plantas necesitan agua para absorber
                nutrientes, realizar fotosíntesis y mantener su estructura.
              </Text>
              <Text>
                Regar correctamente mejora el desarrollo radicular, evita el estrés hídrico y potencia la producción.
              </Text>
            </Box>
          </Grid>
        </Card>
      </Section>

      <Section
        id="metodos"
        title="Métodos de riego"
        intro="Cada sistema tiene sus ventajas. Elegir bien es parte del trabajo."
        layout="stack">
        <Grid className="features grid--gap-lg">
          <Card variant="panel-static" className="col-12 col-md-4 depth-card">
            <Box className="feature__icon">
              <Icon name="droplet" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">
              <strong>Surcos:</strong> tradicional y simple, ideal para cultivos en hilera y suelos con buen drenaje.
            </Text>
          </Card>

          <Card variant="panel-static" className="col-12 col-md-4 depth-card">
            <Box className="feature__icon">
              <Icon name="droplet" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">
              <strong>Aspersión:</strong> imita la lluvia, eficiente en cultivos extensivos como trigo. Reparte el agua
              de forma uniforme en suelos arcillosos o climas frescos.
            </Text>
          </Card>

          <Card variant="panel-static" className="col-12 col-md-4 depth-card">
            <Box className="feature__icon">
              <Icon name="droplet" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">
              <strong>Goteo:</strong> preciso y ahorrador de agua, ideal para cultivos intensivos o de huerta. Mantiene
              humedad constante en suelos livianos y climas cálidos.
            </Text>
          </Card>
        </Grid>

        <Text className="theory__note">
          La elección del método depende del <strong>cultivo, tipo de suelo, pendiente y disponibilidad de agua</strong>
          .
        </Text>
      </Section>

      <Section
        id="frecuencia"
        title="Cuándo y cuánto regar"
        intro="No se riega por calendario, se riega cuando el cultivo lo necesita."
        layout="stack">
        <Text>
          Se debe regar cuando el suelo no tiene suficiente humedad útil. Se puede medir con tensiómetros, sondas o
          incluso observando síntomas en las plantas (hojas caídas, color apagado). El volumen depende del tipo de
          cultivo y del estado del suelo. Regar en exceso puede lavar nutrientes y asfixiar raíces.
        </Text>

        <Accordion
          id="riego-invierno"
          title="Frecuencia de riego en invierno"
          icon={<Icon name="snowflake" className="icon--module" />}>
          <Card variant="panel-static" className="card-table">
            <table className="simple-table">
              <thead>
                <tr>
                  <th>Cultivo</th>
                  <th>Franco-liviano</th>
                  <th>Arcilloso</th>
                  <th>Arenoso</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Lechuga</td>
                  <td>Cada 4 días</td>
                  <td>Cada 5 días</td>
                  <td>Cada 2–3 días</td>
                </tr>
                <tr>
                  <td>Zanahoria</td>
                  <td>Cada 5 días</td>
                  <td>Cada 7 días</td>
                  <td>Cada 3 días</td>
                </tr>
                <tr>
                  <td>Trigo</td>
                  <td>Cada 8–10 días</td>
                  <td>Cada 10 días</td>
                  <td>Cada 5–6 días</td>
                </tr>
              </tbody>
            </table>
          </Card>
        </Accordion>

        <Accordion
          id="riego-verano"
          title="Frecuencia de riego en verano"
          icon={<Icon name="sun" className="icon--module" />}>
          <Card variant="panel-static" className="card-table">
            <table className="simple-table">
              <thead>
                <tr>
                  <th>Cultivo</th>
                  <th>Franco-liviano</th>
                  <th>Arcilloso</th>
                  <th>Arenoso</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Lechuga</td>
                  <td>Cada 2 días</td>
                  <td>Cada 3–4 días</td>
                  <td>Diario</td>
                </tr>
                <tr>
                  <td>Zanahoria</td>
                  <td>Cada 3 días</td>
                  <td>Cada 5 días</td>
                  <td>Cada 2 días</td>
                </tr>
                <tr>
                  <td>Soja</td>
                  <td>Cada 5–6 días</td>
                  <td>Cada 6–7 días</td>
                  <td>Cada 3–4 días</td>
                </tr>
                <tr>
                  <td>Maíz</td>
                  <td>Cada 4–5 días</td>
                  <td>Cada 6 días</td>
                  <td>Cada 3 días</td>
                </tr>
                <tr>
                  <td>Trigo</td>
                  <td>Cada 6–8 días</td>
                  <td>Cada 8 días</td>
                  <td>Cada 4–5 días</td>
                </tr>
              </tbody>
            </table>
          </Card>
        </Accordion>
      </Section>

      <Section
        id="horario"
        title="Eficiencia y manejo del riego"
        intro="Cada gota cuenta. Usar bien el agua es clave para el futuro."
        layout="stack">
        <Grid className="grid--gap-lg">
          {/* ===== Buenas prácticas ===== */}
          <Card variant="panel-static" className="callout-ideal col-12 col-md-6" id="horarios">
            <Text as="h4">Buenas prácticas</Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  Regar en horarios de baja evaporación — <strong>mañana temprano o al atardecer</strong>.
                </span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Evitar pérdidas por escurrimiento o viento.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Adaptar la frecuencia al desarrollo del cultivo.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Evitar compactar el suelo por exceso de riego.</span>
              </li>
            </ul>
          </Card>

          {/* ===== Errores frecuentes ===== */}
          <Card variant="panel-static" className="callout-ideal col-12 col-md-6">
            <Text as="h4">Errores frecuentes</Text>
            <ul className="risk-list">
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Regar en exceso y provocar pudrición.</span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Regar en horas de <strong>sol fuerte (mediodía)</strong>.
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>No medir la humedad antes de regar.</span>
              </li>
            </ul>
          </Card>
        </Grid>
      </Section>

      <Section id="reflexion" title="Preguntas para reflexionar" layout="stack">
        <Card variant="panel-static" className="reflection-block">
          <ul className="reflection-list">
            <li>
              <Icon name="question" className="icon--module" /> ¿Cómo sabés si el cultivo necesita riego o si alcanza
              con la lluvia?
            </li>
            <li>
              <Icon name="question" className="icon--module" /> ¿Por qué conviene regar en la mañana o al atardecer?
            </li>
            <li>
              <Icon name="seedling" className="icon--module" /> Consultá el portal del INIA (
              <a href="https://www.inia.uy" target="_blank" rel="noopener noreferrer">
                www.inia.uy
              </a>
              ) y del MGAP (
              <a
                href="https://www.gub.uy/ministerio-ganaderia-agricultura-pesca/"
                target="_blank"
                rel="noopener noreferrer">
                www.gub.uy/ministerio-ganaderia-agricultura-pesca
              </a>
              ).
            </li>
          </ul>
        </Card>
      </Section>
    </>
  );
}
