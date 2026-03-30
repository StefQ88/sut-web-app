// src/content/theory/disquera.jsx
import Section from "../../components/layout/Section";
import { Box, Grid } from "../../components/layout";
import { Text, Card, Accordion, Icon } from "../../components/ui";

export default function DisqueraTheory() {
  return (
    <>
      <Section id="intro" title="DISQUERA" intro="Introducción general" layout="stack">
        <Text>
          Después del arado, los discos se usan para desmenuzar el suelo, dejarlo más parejo y facilitar la siembra.
          También ayudan a incorporar residuos y a nivelar pequeñas irregularidades del terreno.
        </Text>
      </Section>

      <Section id="funcion" layout="stack">
        <Card variant={["panel-static", "content-flush"]}>
          <Grid className="grid--gap-lg grid--align-center">
            <Box className="col-12 col-md-6 ">
              <img src="/images/teorico-disquera.jpg" alt="Rastra de discos trabajando" className="grid__media" />
            </Box>
            <Box className="col-12 col-md-6 theory__text">
              <Text as="h2" className="theory__h2">
                ¿Qué es la rastra de discos y para qué se usa?
              </Text>
              <Text className="kicker">Intro en pantalla</Text>
              <Text>
                La rastra de discos es una herramienta agrícola que se utiliza después del arado para refinar y nivelar
                el suelo.
              </Text>
              <Text>
                Su objetivo es dejar una superficie más pareja y suelta, incorporando los residuos del cultivo anterior
                y preparando la cama de siembra.
              </Text>
            </Box>
          </Grid>
        </Card>
      </Section>

      <Section id="funcionalidades" title="Funcionalidades" layout="stack">
        <Grid className="features grid--gap-md">
          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="seedling" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Mejora la calidad de la cama de siembra</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="hammer" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Rompe los terrones grandes</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="recycle" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Mezcla residuos vegetales con el suelo</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="layer" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Mejora la textura superficial</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="ruler" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Deja el terreno uniforme y facilita la siembra</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="arrow-up" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Mejora la emergencia del cultivo</Text>
          </Card>
        </Grid>
      </Section>

      <Section
        id="tiposDiscos"
        title="Tipos de rastras y discos"
        intro="No todos los suelos requieren la misma herramienta. Hay distintas configuraciones según el trabajo."
        layout="stack">
        <Accordion id="disco-liso" title="Disco liso" icon={<Icon name="circle" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> desmenuza y nivela suavemente sin remover en exceso.
          </Text>

          <Text as="h4">Usos frecuentes</Text>
          <ul>
            <li>Labores livianas o superficiales.</li>
            <li>Etapa final de preparación antes de la siembra.</li>
            <li>Particularmente adecuado para suelos livianos y bien estructurados.</li>
          </ul>
        </Accordion>

        <Accordion id="disco-dentado" title="Disco dentado" icon={<Icon name="gear" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> penetra mejor en suelos duros o con restos de cultivo.
          </Text>
          <Text as="h4">Usos y características</Text>
          <ul>
            <li>Rompe los rastrojos y favorece su incorporación al suelo.</li>
            <li>Actúa de forma más agresiva que el disco liso, facilitando el trabajo en suelos firmes.</li>
            <li>Ideal para suelos de textura media a pesada, como los franco-arcillosos.</li>
            <li>Recomendado en climas templados y secos, donde se requiere mayor penetración del implemento.</li>
          </ul>
        </Accordion>

        <Accordion
          id="disco-ondulado"
          title="Disco ondulado"
          icon={<Icon name="wave-square" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> combina acción de corte y mezcla. Menos agresivo que el dentado.
          </Text>
          <Text as="h4">Usos recomendados</Text>
          <ul>
            <li>Frecuentemente utilizado en cultivos hortícolas.</li>
            <li>Adecuado para suelos mullidos o bien trabajados.</li>
            <li>Requiere condiciones de humedad intermedia.</li>
          </ul>
        </Accordion>

        <Accordion
          id="disco-pesado"
          title="Disco pesado o grande"
          icon={<Icon name="layer" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> permite una labor más profunda y rotura inicial en suelos compactados.
          </Text>
          <Text as="h4">Usos recomendados</Text>
          <ul>
            <li>Indicada para la renovación de praderas en suelos arcillosos o compactados.</li>
            <li>Utilizada en la preparación de cultivos de verano donde se requiere rotura inicial del terreno.</li>
            <li>También útil para nivelar y airear suelos pesados antes de labores más finas.</li>
          </ul>
        </Accordion>

        <Accordion
          id="disco-liviano"
          title="Discos livianos o rastra fina"
          icon={<Icon name="seedling" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> realiza una acción superficial y poco agresiva.
          </Text>
          <Text as="h4">Usos recomendados</Text>
          <ul>
            <li>Empleados para afinar y nivelar la superficie del suelo.</li>
            <li>Especialmente útiles en la preparación de semilleros.</li>
            <li>Recomendados para siembras hortícolas.</li>
          </ul>
        </Accordion>
      </Section>

      <Section
        id="regulacion"
        title="Regulación y profundidad de trabajo"
        intro="La clave está en encontrar el equilibrio entre profundidad y velocidad."
        layout="stack">
        <Grid className="grid--gap-md">
          {/* ===== DISQUERA — REGULACION ===== */}
          <Card variant="panel-static" className="col-12 col-md-6" id="profundidades">
            <Text className="theory__subtitle">
              <Icon name="circle-check" className="icon--module" /> Lo ideal
            </Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  Trabajar entre <strong>8–15 cm</strong> para desmenuzar y mezclar sin afectar los horizontes
                  inferiores.
                </span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  Mantener una <strong>velocidad</strong> que permita a los discos <strong>cortar sin rebotar</strong>.
                </span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  Ajustar el <strong>ángulo de corte</strong>: <em>más cerrado</em> en suelos livianos;{" "}
                  <em>más abierto</em> en suelos pesados.
                </span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  <strong>Humedad intermedia</strong> en el perfil trabajado para favorecer penetración y corte de
                  rastrojo.
                </span>
              </li>
            </ul>
          </Card>
          <Card variant="panel-static" className="col-12 col-md-6">
            <Text className="theory__subtitle">
              <Icon name="circle-xmark" className="icon--module" /> Evitá
            </Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Superar los <strong>15 cm</strong>: aumenta el riesgo de <strong>compactación</strong> en capas
                  inferiores.
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  <strong>Velocidades excesivas</strong> que generen salto del implemento y mal corte del rastrojo.
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Usar un <strong>ángulo inadecuado</strong> que entierre en exceso o deje residuos sin cortar.
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Trabajar con suelo <strong>muy seco</strong> (pobre penetración) o <strong>muy húmedo</strong>{" "}
                  (embarrado/mazacote).
                </span>
              </li>
            </ul>
          </Card>
        </Grid>
      </Section>

      <Section
        id="profundidad"
        title="Profundidad y usos por cultivo"
        intro="La disquera se ajusta según el tipo de cultivo y las condiciones del suelo. Una profundidad adecuada evita compactación y favorece la preparación del terreno."
        layout="stack">
        <Grid className="depth-grid grid--gap-md">
          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Soja
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 10–15 cm
            </Text>
            <Text className="depth-card__note">
              Nivelar y desmenuzar terrones <em>post-arado</em>; incorporar rastrojo superficial.
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Maíz
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 10–15 cm
            </Text>
            <Text className="depth-card__note">
              Rompe rastrojos y deja la superficie uniforme para la siembra posterior.
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Hortícolas de raíz
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 8–12 cm
            </Text>
            <Text className="depth-card__note">
              Afina la cama de siembra y evita compactación superficial para buen desarrollo radicular.
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Hortalizas de hoja
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 6–10 cm
            </Text>
            <Text className="depth-card__note">
              Empareja la superficie y mezcla <em>compost o enmiendas</em> de manera uniforme.
            </Text>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4">
            <Text as="h4" className="depth-card__title">
              <Icon name="seedling" className="icon--module" /> Pasturas
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 8–15 cm
            </Text>
            <Text className="depth-card__note">
              Incorpora rastrojos y empareja el terreno previo a siembra o resiembra.
            </Text>
          </Card>
        </Grid>

        <Text>
          Una labor demasiado profunda puede provocar <strong>compactación</strong>, mientras que una superficial deja
          residuos sin incorporar. Ajustá la <em>profundidad y el ángulo de corte</em> según textura y humedad del
          suelo.
        </Text>
      </Section>

      <Card variant="panel-static" className="card-table depth-block" id="cultivo">
        <Box className="fit-body">
          <Text className="theory__subtitle">
            <Icon name="ruler" className="icon--module" /> Profundidades técnicas y cultivos frecuentes
          </Text>

          <table className="simple-table">
            <thead>
              <tr>
                <th>Tipo de disco</th>
                <th>Suelos más adecuados</th>
                <th>Cultivos frecuentes</th>
                <th>Profundidad típica</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Disco liso</td>
                <td>Franco-livianos o arenosos, bien estructurados</td>
                <td>Hortalizas de hoja, soja, maíz en siembra directa</td>
                <td>8–10 cm</td>
              </tr>
              <tr>
                <td>Disco dentado</td>
                <td>Franco-arcillosos con cobertura densa o rastrojo superficial</td>
                <td>Soja, sorgo, maíz con rastrojo</td>
                <td>10–15 cm</td>
              </tr>
              <tr>
                <td>Disco ondulado</td>
                <td>Suelos húmedos y mullidos</td>
                <td>Zanahoria, cebolla, acelga</td>
                <td>6–12 cm</td>
              </tr>
              <tr>
                <td>Discos grandes o pesados</td>
                <td>Vertisoles o suelos compactados</td>
                <td>Pasturas, maíz, rotaciones forrajeras</td>
                <td>15–18 cm</td>
              </tr>
              <tr>
                <td>Discos livianos o de refinado</td>
                <td>Livianos o ya trabajados, con buena estructura</td>
                <td>Lechuga, rúcula, zanahoria</td>
                <td>5–8 cm</td>
              </tr>
            </tbody>
          </table>

          <Text className="table-note">
            Evitá superar los <strong>15 cm</strong> salvo en roturas iniciales, ya que puede generar{" "}
            <strong>compactación</strong>. Ajustá la velocidad y el ángulo de corte según la textura y la humedad del
            suelo.
          </Text>
        </Box>
      </Card>

      <Section
        id="problemas"
        title="Problemas comunes y cómo evitarlos"
        intro="Una mala regulación puede traer más problemas que beneficios."
        layout="stack">
        <Card variant="panel-static" className="risk-callout">
          <Box className="fit-body">
            <ul className="risk-list">
              <li className="risk-item">
                <span className="risk-icon">
                  <Icon name="droplet" className="icon--module" />
                </span>
                <Box>
                  <Text as="h4" className="risk-title">
                    Suelo muy húmedo
                  </Text>
                  <Text as="p">Genera barro, apelmazamiento y compactación.</Text>
                </Box>
              </li>
              <li className="risk-item">
                <span className="risk-icon">
                  <Icon name="gauge" className="icon--module" />
                </span>
                <Box>
                  <Text as="h4" className="risk-title">
                    Velocidad excesiva
                  </Text>
                  <Text as="p">Provoca rebotes y reduce la penetración de los discos.</Text>
                </Box>
              </li>
              <li className="risk-item">
                <span className="risk-icon">
                  <Icon name="gear" className="icon--module" />
                </span>
                <Box>
                  <Text as="h4" className="risk-title">
                    Desgaste de discos
                  </Text>
                  <Text as="p">Disminuye la capacidad de corte y el trabajo uniforme.</Text>
                </Box>
              </li>
            </ul>
          </Box>
        </Card>

        <Card variant="panel-static" className="callout-ideal" id="consejos">
          <Box className="fit-body">
            <Text className="theory__subtitle">
              <Icon name="circle-check" className="icon--module" /> Buenas prácticas
            </Text>

            <ul className="conditions-list">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  Trabajar con <strong>humedad intermedia</strong>: el suelo debe permitir penetración sin formar
                  terrones.
                </span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  En suelos <strong>livianos</strong>, preferí discos <strong>lisos o livianos</strong> para evitar
                  remover en exceso.
                </span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  En suelos <strong>pesados o con rastrojo</strong>, elegí discos <strong>dentados o pesados</strong>{" "}
                  para mejorar el corte.
                </span>
              </li>
            </ul>

            <Text className="theory__subtitle">
              <Icon name="circle-xmark" className="icon--module" /> Evitá
            </Text>

            <ul className="conditions-list">
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Usar la disquera con el suelo <strong>demasiado seco o endurecido</strong>: genera rebote y mal corte.
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Trabajar con el suelo <strong>muy húmedo</strong>: se forman mazacotes y se pierde estructura.
                </span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>
                  Superar los <strong>15 cm</strong> de profundidad salvo en roturas iniciales, por riesgo de
                  compactación.
                </span>
              </li>
            </ul>
          </Box>
        </Card>
      </Section>

      <Section id="reflexion" title="Preguntas para reflexionar" layout="stack">
        <Card variant="panel-static" className="reflection-block">
          <ul className="reflection-list">
            <li>
              <Icon name="question" className="icon--module" /> ¿En qué tipo de suelos el uso de discos resulta más
              útil?
            </li>
            <li>
              <Icon name="question" className="icon--module" /> ¿Qué problema puede traer usar discos de más?
            </li>
            <li>
              <Icon name="question" className="icon--module" /> ¿Dónde podés consultar más?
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
