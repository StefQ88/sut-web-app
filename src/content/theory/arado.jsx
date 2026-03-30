import Section from "../../components/layout/Section";
import { Box, Grid } from "../../components/layout";
import { Text, Card, Accordion, Icon } from "../../components/ui";

export default function AradoTheory() {
  return (
    <>
      <Section id="intro" title="ARADO" intro="Introducción general" layout="stack">
        <Text>
          El arado es la primera labor que se realiza para preparar el suelo antes de sembrar. Sirve para romper la capa
          superior del terreno, eliminar malezas, facilitar la aireación y mejorar la infiltración del agua. Su correcta
          ejecución es fundamental para un cultivo exitoso.
        </Text>
      </Section>

      <Section id="que-es" layout="stack">
        <Card variant={["panel-static", "content-flush"]}>
          <Grid className="grid--gap-md grid--align-center">
            <Box className="col-12 col-md-6">
              <img src="/images/teorico-arado.jpg" alt="Arado" className="grid__media" />
            </Box>
            <Box className="col-12 col-md-6 theory__text">
              <Text as="h2" className="theory__h2">
                ¿Qué es el arado y para qué se usa?
              </Text>
              <Text className="kicker">Intro en pantalla</Text>
              <Text>Antes de sembrar, el suelo necesita estar suelto y preparado.</Text>
              <Text>El arado es la herramienta que permite iniciar ese proceso.</Text>
            </Box>
          </Grid>
        </Card>
      </Section>

      <Section id="funcionalidades" title="Funcionalidades" layout="stack">
        <Grid className="features grid--gap-md">
          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="scissors" className="icon icon--lg" />
            </Box>
            <Text className="feature__label">Corta, voltea y afloja el suelo</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="recycle" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Entierra residuos de cosechas anteriores</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="leaf" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Elimina malezas superficiales</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="layer" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Mejora la estructura física del suelo</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="seedling" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Favorece el desarrollo de raíces</Text>
          </Card>

          <Card variant="panel-static" className="col-6 col-md-4 col-lg-2 feature">
            <Box className="feature__icon">
              <Icon name="droplet" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Facilita la absorción de agua y nutrientes</Text>
          </Card>
        </Grid>
      </Section>

      <Section
        id="tiposArado"
        title="Tipos de arado y cuándo usarlos"
        intro="No todos los arados sirven para lo mismo. Elegir el adecuado depende del tipo de suelo y del trabajo a realizar."
        layout="stack">
        <Accordion
          id="arado-vertedera"
          title="Arado de vertedera (reja y vertedera)"
          icon={<Icon name="repeat" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> corta, voltea y entierra la capa superficial del suelo.
          </Text>
          <Text as="h4">Usos frecuentes</Text>
          <ul>
            <li>Indicada para suelos franco-arcillosos o profundos con rastrojo</li>
            <li>Favorece la aireación y mezcla del perfil, ideal tras lluvias ligeras o humedad intermedia.</li>
            <li>Deja una superficie limpia, apta para la siembra de cultivos extensivos como soja o maíz.</li>
            <li>Funciona bien cuando se busca cortar, voltear y enterrar rastrojo en la capa superficial.</li>
            <li>Adecuada cuando el suelo está húmedo sin encharcamiento, evitando trabajar en barro.</li>
          </ul>
          <Text as="h4">Suelos típicos</Text>
          <Text>Argiudoles profundos del litoral oeste y campos de textura media a pesada.</Text>
          <Text as="h4">Cuidados</Text>
          <Text>
            Puede formar <em>suela de labor</em> si se usa repetidamente a la misma profundidad.
          </Text>
        </Accordion>

        <Accordion id="arado-cincel" title="Arado de cincel" icon={<Icon name="ruler" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> rompe el suelo sin voltearlo, manteniendo la cobertura vegetal.
          </Text>
          <Text as="h4">Usos frecuentes</Text>
          <ul>
            <li>Sequía prolongada o pos-sequía con endurecimiento superficial.</li>
            <li>Labranza reducida: romper compactación sin mezclar horizontes.</li>
            <li>Preparación mínima de suelo</li>
          </ul>
          <Text as="h4">Ventajas</Text>
          <Text>Reduce erosión y pérdida de humedad; mantiene rastrojo y estructura.</Text>
          <Text as="h4">Suelos típicos</Text>
          <Text>Arenosos o franco-arenosos del Norte; también franco-arcillosos con compactación superficial.</Text>
        </Accordion>

        <Accordion
          id="arado-discos"
          title="Arado de discos (no confundir con rastra de discos)"
          icon={<Icon name="layer" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> corta, levanta y mezcla el suelo en menor medida que el de vertedera.
          </Text>
          <Text as="h4">Usos frecuentes</Text>
          <ul>
            <li>Labores livianas y suelos con restos vegetales</li>
            <li>Acondicionamiento del terreno previo a la siembra</li>
          </ul>
          <Text as="h4">Suelos típicos</Text>
          <Text>Zonas de menor humedad o suelos más sueltos.</Text>
        </Accordion>

        <Accordion
          id="arado-liviano"
          title="Arado liviano o superficial"
          icon={<Icon name="seedling" className="icon--module" />}>
          <Text>
            <strong>Qué hace:</strong> realiza un trabajo superficial que afina el suelo sin profundizar.
          </Text>
          <Text as="h4">Usos frecuentes</Text>
          <ul>
            <li>Preparación en horticultura, semilleros y huertas</li>
            <li>Manejo de suelos livianos o poco profundos</li>
          </ul>

          <Text as="h4" id="arado-liviano-afinar">
            Objetivo
          </Text>
          <Text>
            Su objetivo principal es <strong>afinar el suelo para horticultura</strong>, dejando una cama de siembra
            pareja, aireada y con buena humedad superficial.
          </Text>
          <Text as="h4">Cultivos comunes</Text>
          <Text>Zanahoria, lechuga, cebolla, rúcula.</Text>
        </Accordion>
      </Section>

      <Section
        id="profundidad"
        title="Profundidad y dirección del arado"
        intro="Un buen arado no es el más profundo, sino el que se adapta al cultivo y al suelo."
        layout="stack">
        <Grid className="depth-grid grid--gap-md">
          {/* Arado superficial */}
          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-6" id="profundidad-10-15">
            <Text as="h4" className="depth-card__title">
              <Icon name="arrow-down" className="icon--module" /> Arado superficial
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 10–15 cm
            </Text>
            <ul className="conditions-list depth-card__note">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Usado en cultivos de raíces cortas.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Útil para control de malezas y refinado inicial.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Favorece un secado y aireación rápida del terreno después del arado profundo.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Ideal para camas hortícolas tras riego sin barro.</span>
              </li>
            </ul>
          </Card>

          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-6" id="profundidad-15-20">
            <Text as="h4" className="depth-card__title">
              <Icon name="arrow-down" className="icon--module" /> Cincel (no volteo)
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 15–20 cm
            </Text>
            <ul className="conditions-list depth-card__note">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Rompe endurecimiento superficial en suelos arenosos.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Conserva rastrojo y horizontes; menor riesgo de erosión.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Trabajar con mínima humedad para evitar polvo.</span>
              </li>
            </ul>
          </Card>

          {/* Arado profundo */}
          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-6" id="profundidad-20-30">
            <Text as="h4" className="depth-card__title">
              <Icon name="arrow-down" className="icon--module" /> Arado profundo
            </Text>
            <Text className="depth-card__value">
              <Icon name="ruler" className="icon--module" /> 20–30 cm
            </Text>
            <ul className="conditions-list depth-card__note">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Indicado para suelos endurecidos o con compactación.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Adecuado para cultivos exigentes en preparación profunda.</span>
              </li>

              <li>
                <Icon name="circle-check" className="ok" />
                <span>Rinde bien en suelos franco-arcillosos profundos con rastrojo superficial.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Trabajar con humedad intermedia (tras lluvia ligera), evitando barro o saturación.</span>
              </li>
            </ul>
          </Card>
        </Grid>

        {/* Dirección del trabajo */}
        <Card variant="panel-static" className="callout-ideal direction-tip" id="direccion">
          <Box className="fit-body">
            <Text className="theory__subtitle">
              <Icon name="chart" className="icon--module" /> Dirección del trabajo
            </Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Seguir curvas de nivel en pendientes para reducir la erosión.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Alternar la dirección entre campañas para evitar capas compactas.</span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Evitar trabajar en línea de máxima pendiente en suelos sueltos.</span>
              </li>
            </ul>
          </Box>
        </Card>

        <Text className="depth-footnote">
          Un arado demasiado profundo puede provocar compactación y mezclar horizontes no deseados. Ajustá la
          profundidad, velocidad y orientación según el cultivo y el estado del suelo.
        </Text>
      </Section>

      <Section
        id="condiciones"
        title="Condiciones ideales para arar"
        intro="El mejor momento para arar es cuando el suelo está húmedo, pero no saturado."
        layout="stack">
        <Card variant="panel-static" className="callout-ideal">
          <Box className="fit-body">
            {/* === Buenas prácticas === */}
            <Text className="theory__subtitle">
              <Icon name="circle-check" className="icon--module" /> Buenas prácticas
            </Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Trabajar con el suelo húmedo, pero no empapado (sin encharcamientos).</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>El suelo debe desmenuzarse fácilmente durante el arado.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Planificar la labor cuando haya estabilidad climática, sin lluvias inminentes.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>
                  Cincel: suelo seco con <strong>mínima humedad</strong> (no polvoriento) para mayor eficacia.
                </span>
              </li>
            </ul>

            {/* === Evitá === */}
            <Text className="theory__subtitle">
              <Icon name="circle-xmark" className="icon--module" /> Evitá
            </Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Arar con exceso de humedad o en barro, para no compactar ni pegar suelo al implemento.</span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Arar con el suelo muy seco, para evitar terrones y roturas innecesarias.</span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Arar en zonas muy inclinadas sin cobertura o terrazas de protección.</span>
              </li>

              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Cincelar con suelo totalmente seco (polvo): reduce el efecto y aumenta pérdidas.</span>
              </li>
            </ul>
          </Box>
        </Card>
      </Section>

      <Section
        id="consecuencias"
        title="Consecuencias de un mal uso"
        intro="Un arado mal hecho puede causar más daño que beneficio."
        layout="stack">
        <Card variant="panel-static" className="risk-callout">
          <Box className="fit-body">
            <ul className="risk-list">
              <li className="risk-item">
                <span className="risk-icon">
                  <Icon name="ruler" className="icon--module" />
                </span>
                <Box>
                  <Text as="h4" className="risk-title">
                    Profundidad excesiva
                  </Text>
                  <Text className="risk-text">Rompe estructuras útiles del suelo.</Text>
                </Box>
              </li>
              <li className="risk-item">
                <span className="risk-icon">
                  <Icon name="shuffle" className="icon--module" />
                </span>
                <Box>
                  <Text as="h4" className="risk-title">
                    Repetir siempre la misma dirección
                  </Text>
                  <Text className="risk-text">Genera “pisada de arado” que se compacta con el tiempo.</Text>
                </Box>
              </li>
              <li className="risk-item">
                <span className="risk-icon">
                  <Icon name="droplet" className="icon--module" />
                </span>
                <Box>
                  <Text as="h4" className="risk-title">
                    Arar con suelo muy húmedo
                  </Text>
                  <Text className="risk-text">Provoca barro, atascos y compactación.</Text>
                </Box>
              </li>
            </ul>
          </Box>
        </Card>
      </Section>

      <Section id="reflexion" title="Preguntas para reflexionar" layout="stack">
        <Card variant="panel-static" className="reflection-block">
          <ul className="reflection-list">
            <li>
              <Icon name="question" className="icon--module" /> ¿Cómo sabés si el suelo está en buen estado para ser
              arado?
            </li>
            <li>
              <Icon name="question" className="icon--module" /> ¿Qué puede pasar si arás seguido el mismo terreno?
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
