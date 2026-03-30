import Section from "../../components/layout/Section";
import { Box, Grid } from "../../components/layout";
import { Text, Card, Icon } from "../../components/ui";

export default function SiembraTheory() {
  return (
    <>
      <Section id="intro" title="SIEMBRA" intro="Introducción general" layout="stack">
        <Text>
          La siembra es el momento en que se define gran parte del rendimiento futuro. Una semilla bien colocada, a la
          profundidad correcta y con el espacio adecuado, tiene más chances de germinar fuerte y sana.
        </Text>
      </Section>

      <Section id="objetivo" layout="stack">
        <Card variant={["panel-static", "content-flush"]}>
          <Grid className="grid--gap-md grid--align-center">
            <Box className="col-12 col-md-6">
              <img src="/images/teorico-siembra.jpg" alt="Siembra agrícola" className="grid__media" />
            </Box>
            <Box className="col-12 col-md-6 theory__text">
              <Text as="h2" className="theory__h2">
                ¿Qué buscamos con una buena siembra?
              </Text>
              <Text className="kicker">Intro en pantalla</Text>
              <Text>Cada semilla es una oportunidad. Colocarla bien es el primer paso para un buen cultivo.</Text>
              <Text>
                La <strong>siembra</strong> busca lograr una <strong>distribución uniforme</strong> de semillas, con
                buena cobertura y contacto con el suelo. Así germinan parejas y crecen sin competencia.
              </Text>
              <Text>
                Una siembra mal hecha puede afectar la población de plantas y, por tanto, el rendimiento final.
              </Text>
            </Box>
          </Grid>
        </Card>
      </Section>

      <Section
        id="tipos"
        title="Tipos de sembradoras y sus componentes"
        intro="Cada sembradora tiene su función. Conocerlas permite usarlas mejor."
        layout="stack">
        <Text>
          Las sembradoras pueden ser para <strong>grano grueso</strong> (como maíz o soja) o<strong> grano fino</strong>{" "}
          (como trigo o avena).
        </Text>

        <Grid className="features grid--gap-lg">
          <Card variant="panel-static" className="col-12 col-md-6 col-lg-3 feature">
            <Box className="feature__icon">
              <Icon name="sliders" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Dosificadores: regulan cuántas semillas se colocan</Text>
          </Card>
          <Card variant="panel-static" className="col-12 col-md-6 col-lg-3 feature">
            <Box className="feature__icon">
              <Icon name="scissors" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Cuchillas y surcadores: abren el suelo</Text>
          </Card>
          <Card variant="panel-static" className="col-12 col-md-6 col-lg-3 feature">
            <Box className="feature__icon">
              <Icon name="layer" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Tapadoras: cubren la semilla</Text>
          </Card>
          <Card variant="panel-static" className="col-12 col-md-6 col-lg-3 feature">
            <Box className="feature__icon">
              <Icon name="circle" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Ruedas compactadoras: aseguran contacto semilla-suelo</Text>
          </Card>
        </Grid>

        <Grid className="grid--gap-md">
          <Card variant="panel-static" className="col-12 col-md-6" id="tipo-grano-fino">
            <Text as="h4" className="theory__h2">
              <Icon name="seedling" className="icon--module" /> Sembradora de grano fino
            </Text>
            <Text>
              Para <strong>granos finos</strong> y <strong>semillas pequeñas</strong> (trigo, avena, zanahoria).
              Surcadores angostos y dosificación continua; logra <strong>siembras superficiales</strong> y uniformes.
            </Text>
          </Card>

          <Card variant="panel-static" className="col-12 col-md-6" id="tipo-grano-grueso">
            <Text as="h4" className="theory__h2">
              <Icon name="seedling" className="icon--module" /> Sembradora de grano grueso
            </Text>
            <Text>
              Para <strong>maíz, soja, girasol, sorgo</strong>. Dosificación por placa/monograno y espaciamiento entre
              semillas.
            </Text>
          </Card>

          <Card variant="panel-static" className="col-12 col-md-6" id="tipo-manual">
            <Text as="h4" className="theory__h2">
              <Icon name="circle" className="icon--module" /> Manual / al voleo
            </Text>
            <Text>
              Uso <strong>hortícola o pequeñas superficies</strong>. Menor precisión; requiere tapado/compactado
              posterior.
            </Text>
          </Card>

          <Card variant="panel-static" className="col-12 col-md-6" id="tipo-precision-maiz">
            <Text as="h4" className="theory__h2">
              <Icon name="gauge" className="icon--module" /> De precisión para maíz
            </Text>
            <Text>
              <strong>Monograno</strong> neumática/mecánica. Espaciamiento exacto; pensada para <strong>maíz</strong>{" "}
              (no para trigo).
            </Text>
          </Card>
        </Grid>
      </Section>

      <Section
        id="profundidad"
        title="Profundidad y espaciamiento"
        intro="Cada cultivo tiene su medida. Sembrar muy hondo o muy superficial puede ser un error."
        layout="stack">
        <Grid className="depth-grid grid--gap-lg">
          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Trigo
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 2–3 cm
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Cebada
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 2–3 cm
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Soja
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 3–5 cm
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Maíz
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 4–6 cm
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Sorgo
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 2–4 cm
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Zanahoria
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 0.5–1 cm
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Lechuga
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 0.5–1 cm
            </Text>
          </Card>
        </Grid>

        <Text>
          El espaciamiento entre hileras también varía según el cultivo. El objetivo es evitar competencia entre plantas
          y facilitar el uso de maquinaria posterior.
        </Text>
      </Section>

      <Section
        id="caudal"
        title="Caudal de semilla y calibración"
        intro="El caudal de semilla indica cuánta semilla se deposita por superficie. Un ajuste correcto garantiza una población uniforme."
        layout="stack">
        <Grid className="features grid--gap-md">
          <Card variant="panel-static" className="col-12 col-md-6">
            <Box className="feature__icon">
              <Icon name="sliders" className="icon--module icon--lg" />
            </Box>
            <Text>
              El <strong>caudal de semilla</strong> es el flujo que entregan los dosificadores de la sembradora. Se
              calibra según el cultivo, el tamaño de la semilla y la velocidad de avance.
            </Text>
          </Card>

          <Card variant="panel-static" className="col-12 col-md-6">
            <Box className="feature__icon">
              <Icon name="gauge" className="icon--module icon--lg" />
            </Box>
            <Text>
              <strong>Niveles típicos:</strong>
              <br />
              <strong>Bajo:</strong> pocas semillas, riesgo de baja población.
              <br />
              <strong>Medio:</strong> dosis adecuada y uniforme (la más usada).
              <br />
              <strong>Alto:</strong> exceso de semilla, competencia y desperdicio.
            </Text>
          </Card>
        </Grid>
      </Section>

      <Section
        id="condiciones"
        title="Condiciones ideales para sembrar"
        intro="Sembrar con el suelo húmedo, pero no empapado, ayuda a una buena emergencia."
        layout="stack">
        <Card variant="panel-static" className="callout-ideal">
          <Box className="fit-body">
            <Text className="theory__subtitle">
              <Icon name="circle-check" className="icon--module" /> Lo ideal
            </Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  Suelo con <strong>buena humedad en el perfil</strong>, sin estar empapado.
                </span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Sin lluvias recientes, para evitar encharcamientos.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Temperaturas adecuadas según el cultivo.</span>
              </li>
            </ul>

            <Text className="theory__subtitle">
              <Icon name="circle-xmark" className="icon--module" /> Evitá
            </Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Suelos <strong>muy fríos</strong> (retrasan la germinación).
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Suelos <strong>saturados de agua</strong> o compactados.
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Sembrar durante o inmediatamente después de lluvias.</span>
              </li>
            </ul>
          </Box>
        </Card>

        {/* === Cultivos de Invierno === */}
        <Card variant="panel-static" className="card-table season-block" id="cultivos">
          <Box className="fit-body">
            <Text className="theory__subtitle">
              <Icon name="snowflake" className="icon--module" /> Cultivos de invierno (mayo–julio)
            </Text>

            <table className="simple-table">
              <thead>
                <tr>
                  <th>Cultivo</th>
                  <th>Regiones más comunes</th>
                  <th>Tipo de suelo ideal</th>
                  <th>Notas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Trigo</td>
                  <td>Litoral oeste, sur</td>
                  <td>Franco-arcillosos profundos (argiudoles)</td>
                  <td>Requiere buena fertilidad y drenaje</td>
                </tr>
                <tr>
                  <td>Cebada</td>
                  <td>Sur y suroeste</td>
                  <td>Franco-livianos bien drenados</td>
                  <td>Más sensible al exceso de agua</td>
                </tr>
                <tr>
                  <td>Avena</td>
                  <td>Todo el país</td>
                  <td>Medianamente profundos</td>
                  <td>Usada para forraje o grano</td>
                </tr>
                <tr>
                  <td>Colza, Arveja, Lino</td>
                  <td>Zonas con buena rotación</td>
                  <td>Suelos fértiles</td>
                  <td>Cultivos alternativos o de cobertura</td>
                </tr>
              </tbody>
            </table>
          </Box>
        </Card>

        {/* === Cultivos de Primavera–Verano === */}
        <Card variant="panel-static" className="card-table season-block" id="verano">
          <Box className="fit-body">
            <Text className="theory__subtitle">
              <Icon name="sun" className="icon--module" /> Cultivos de primavera–verano (octubre–diciembre)
            </Text>

            <table className="simple-table">
              <thead>
                <tr>
                  <th>Cultivo</th>
                  <th>Regiones más comunes</th>
                  <th>Tipo de suelo ideal</th>
                  <th>Notas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Soja</td>
                  <td>Litoral oeste y norte</td>
                  <td>Franco-arcillosos fértiles</td>
                  <td>El más sembrado en Uruguay</td>
                </tr>
                <tr>
                  <td>Maíz</td>
                  <td>Litoral y centro del país</td>
                  <td>Suelos profundos con buena retención de agua</td>
                  <td>Requiere lluvias regulares</td>
                </tr>
                <tr>
                  <td>Sorgo</td>
                  <td>Zonas con menor régimen hídrico</td>
                  <td>Suelos livianos o menos fértiles</td>
                  <td>Resistente a la sequía</td>
                </tr>
                <tr>
                  <td>Girasol</td>
                  <td>Norte y este</td>
                  <td>Suelos francos o con buen perfil</td>
                  <td>Cultivo alternativo de verano</td>
                </tr>
              </tbody>
            </table>
          </Box>
        </Card>
      </Section>

      <Section
        id="errores"
        title="Errores frecuentes en la siembra"
        intro="Pequeños errores en la siembra pueden tener grandes efectos en la germinación."
        layout="stack">
        <Card variant="panel-static" className="risk-callout">
          <ul className="risk-list">
            <li>
              <Icon name="arrow-down" className="icon--module" /> Sembrar demasiado profundo o superficial.
            </li>
            <li>
              <Icon name="droplet" className="icon--module" /> Sembrar con el suelo encharcado o muy seco.
            </li>
            <li>
              <Icon name="ruler" className="icon--module" /> No revisar la profundidad de siembra.
            </li>
            <li>
              <Icon name="seedling" className="icon--module" /> No ajustar la densidad según el cultivo.
            </li>
          </ul>
        </Card>
      </Section>

      <Section id="reflexion" title="Preguntas para reflexionar" layout="stack">
        <Card variant="panel-static" className="reflection-block">
          <ul className="reflection-list">
            <li>
              <Icon name="question" className="icon--module" /> ¿Qué cosas miramos en el suelo antes de empezar a
              sembrar?
            </li>
            <li>
              <Icon name="question" className="icon--module" /> ¿Por qué es importante elegir bien el momento de
              siembra?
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
