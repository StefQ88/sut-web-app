import Section from "../../components/layout/Section";
import { Box, Grid } from "../../components/layout";
import { Text, Card, Accordion, Icon } from "../../components/ui";

export default function FitosanitariosTheory() {
  return (
    <>
      <Section id="intro" title="FITOSANITARIOS" intro="Introducción general" layout="stack">
        <Text>
          Los productos fitosanitarios ayudan a proteger los cultivos de insectos, hongos y malezas. Usarlos bien
          significa aplicarlos solo cuando hacen falta, en la dosis justa y con seguridad.
        </Text>
      </Section>

      <Section id="que-son" layout="stack">
        <Card variant={["panel-static", "content-flush"]}>
          <Grid className="grid--gap-md grid--align-center">
            <Box className="col-12 col-md-6">
              <img
                src="/images/teorico-fitosanitario.jpg"
                alt="Aplicación de fitosanitarios en cultivo"
                className="grid__media"
              />
            </Box>
            <Box className="col-12 col-md-6 theory__text">
              <Text as="h2" className="theory__h2">
                ¿Qué son los fitosanitarios?
              </Text>
              <Text className="kicker">Intro en pantalla</Text>
              <Text>
                Son insumos fitosanitarios —herbicidas, fungicidas, insecticidas y afines— destinados a proteger el
                cultivo. Se aplican únicamente ante presencia de plagas o riesgo comprobado.
              </Text>
              <Text>
                Un uso inadecuado puede favorecer la <em>resistencia</em>, contaminar el ambiente y dejar residuos en
                los alimentos.
              </Text>
            </Box>
          </Grid>
        </Card>
      </Section>

      <Section
        id="producto"
        title="Productos y usos frecuentes"
        intro="Cada producto tiene su objetivo, su momento y su forma de aplicación."
        layout="stack">
        <Accordion
          id="herbicida-sistemico"
          title="Herbicida sistémico (ej.: glifosato)"
          icon={<Icon name="recycle" className="icon--module" />}>
          <Text>
            <strong>Función:</strong> mata la planta entera (incluye raíces) al ser absorbido y transportado.
          </Text>
          <Text>
            <strong>Uso en Uruguay:</strong> muy común en soja, trigo, sorgo para barbecho químico.
          </Text>
          <Text>
            <strong>Cuándo:</strong> pre-siembra/barbecho.
          </Text>
          <Text>
            <strong>Ventaja:</strong> control total de malezas anuales y perennes.
          </Text>
          <Text>
            <em>Barbecho químico:</em> limpieza del lote antes de sembrar, usando herbicidas sistémicos.
          </Text>
        </Accordion>

        <Accordion
          id="herbicida-selectivo"
          title="Herbicida selectivo (ej.: metolacloro, atrazina)"
          icon={<Icon name="layer" className="icon--module" />}>
          <Text>
            <strong>Función:</strong> controla malezas específicas sin afectar el cultivo.
          </Text>
          <Text>
            <strong>Uso:</strong> maíz, sorgo y horticultura (zanahoria, cebolla).
          </Text>
          <Text>
            <strong>Cuándo:</strong> preemergencia o postemergencia temprana.
          </Text>
          <Text>
            <strong>Ventaja:</strong> protege el cultivo y reduce competencia.
          </Text>
        </Accordion>

        <Accordion
          id="fungicida-triazol"
          title="Fungicidas (triazoles, estrobilurinas)"
          icon={<Icon name="droplet" className="icon--module" />}>
          <Text>
            <strong>Función:</strong> previenen o controlan hongos en hojas, tallos o raíces.
          </Text>
          <Text>
            <strong>Uso:</strong> trigo, soja, cebada (climas húmedos).
          </Text>
          <Text>
            <strong>Cuándo:</strong> desde cierre de surco o al detectar manchas (según etiqueta).
            <Text>
              <strong>Ejemplos de enfermedades:</strong> <em>roya de la hoja</em> en trigo, mancha foliar.
            </Text>
          </Text>
          <Text>
            <strong>Ventaja:</strong> mayor sanidad de follaje.
          </Text>
        </Accordion>

        <Accordion
          id="insecticida"
          title="Insecticidas (ej.: lambda-cialotrina, clorpirifos)"
          icon={<Icon name="gauge" className="icon--module" />}>
          <Text>
            <strong>Función:</strong> control de insectos.
          </Text>
          <Text>
            <Text>
              <strong>Uso:</strong> soja y <strong>hortalizas (tomate)</strong>.
            </Text>
          </Text>
          <Text>
            <strong>Cuándo:</strong> <em>al detectar plaga</em> o en estadios sensibles del cultivo.
          </Text>
          <Text>
            <strong>Ventaja:</strong> acción rápida para emergencias.
          </Text>
        </Accordion>

        <Accordion
          id="fungicida-cuprico"
          title="Fungicida cúprico (ej.: oxicloruro de cobre)"
          icon={<Icon name="shield" className="icon--module" />}>
          <Text>
            <strong>Función:</strong> genera barrera superficial que impide el ingreso de hongos.
          </Text>
          <Text>
            <strong>Uso:</strong> tomate, papa, vid, citrus.
          </Text>
          <Text>
            <strong>Cuándo:</strong> preventivo en etapas vegetativas.
          </Text>
          <Text>
            <strong>Ventaja:</strong> bajo riesgo de resistencia.
          </Text>
        </Accordion>

        <Accordion
          id="herbicida-horticola"
          title="Herbicida para horticultura (ej.: pendimetalina)"
          icon={<Icon name="seedling" className="icon--module" />}>
          <Text>
            <strong>Función:</strong> inhibe germinación de malezas sin afectar cultivos de hoja o raíz.
          </Text>
          <Text>
            <strong>Uso:</strong> zanahoria, cebolla, ajo.
          </Text>
          <Text>
            <strong>Cuándo:</strong> post-siembra, <em>antes</em> de la emergencia de malezas.
          </Text>
          <Text>
            <strong>Ventaja:</strong> muy efectivo con suelo bien trabajado.
          </Text>
        </Accordion>
      </Section>

      <Section
        id="momentos"
        title="Momentos de aplicación"
        intro="Elegí el momento según el objetivo del control."
        layout="stack">
        <Grid className="grid--gap-md">
          {/* === 1. Antes de sembrar === */}
          <Card variant="panel-static" className="col-12 col-md-4" id="momento-pre-siembra">
            <Text as="h4">
              <Icon name="seedling" className="icon--module" /> Antes de sembrar / barbecho
            </Text>
            <Text>
              Limpieza del lote antes de implantar el cultivo. Ej.: <strong>herbicidas sistémicos</strong> (glifosato).
            </Text>
          </Card>

          {/* === 2. Preventivos === */}
          <Card variant="panel-static" className="col-12 col-md-4" id="momento-preemergencia">
            <Text as="h4">
              <Icon name="layer" className="icon--module" /> Preemergencia
            </Text>
            <Text>Después de sembrar y antes de que nazca el cultivo. Evita germinación de malezas.</Text>
          </Card>

          {/* === 3. Con el cultivo en pie === */}
          <Card variant="panel-static" className="col-12 col-md-4" id="momento-postemergencia">
            <Text as="h4">
              <Icon name="gauge" className="icon--module" /> Postemergencia
            </Text>
            <Text>
              Con el cultivo en pie, para <strong>corregir plagas u hongos</strong> visibles. Incluye aplicaciones{" "}
              <strong>al aparecer síntomas o al detectar plagas</strong>.
            </Text>
          </Card>
        </Grid>

        <Card variant="panel-static" className="callout-ideal" id="evitar-momentos">
          <ul className="risk-list">
            <li>
              <Icon name="circle-xmark" className="bad" /> Evitar <strong>durante cosecha</strong>.
            </li>
            <li>
              <Icon name="circle-xmark" className="bad" /> No aplicar con <strong>lluvia intensa</strong> o{" "}
              <strong>viento fuerte</strong>.
            </li>
          </ul>
        </Card>
      </Section>

      <Section
        id="equipos"
        title="Equipos de aplicación"
        intro="La herramienta es tan importante como el producto."
        layout="stack">
        <Grid className="depth-grid  grid--gap-lg">
          <Card variant="panel-static" className="depth-card col-12 col-md-6 col-lg-4 ">
            <Box className="feature__icon">
              <Icon name="ruler" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Calibrar caudal y tamaño de gota</Text>
          </Card>

          <Card variant="panel-static" className="depth-card  col-12 col-md-6 col-lg-4">
            <Box className="feature__icon">
              <Icon name="gear" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Revisar pérdidas y picos obstruidos</Text>
          </Card>

          <Card variant="panel-static" className="depth-card  col-12 col-md-6 col-lg-4 ">
            <Box className="feature__icon">
              <Icon name="gauge" className="icon--module icon--lg" />
            </Box>
            <Text className="feature__label">Ajustar presión y velocidad de avance</Text>
          </Card>
        </Grid>

        <Text className="theory__note">
          Una mala aplicación reduce la eficacia y aumenta riesgos de deriva, fitotoxicidad y residuos.
        </Text>
      </Section>

      <Section
        id="seguridad"
        title="Seguridad en el uso"
        intro="Protegerse no es opcional. Es parte del trabajo."
        layout="stack">
        <Grid className="grid--gap-lg">
          <Card variant="panel-static" className="callout-ideal col-12 col-md-6">
            <Text as="h4">Buenas prácticas</Text>
            <ul className="conditions-list">
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Usar ropa adecuada, guantes, lentes y mascarilla.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>No comer, beber ni fumar durante la aplicación.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Respetar tiempos de reingreso al lote.</span>
              </li>
              <li>
                <Icon name="circle-check" className="ok" />
                <span>Almacenar productos cerrados y etiquetados, lejos de alimentos.</span>
              </li>
            </ul>
          </Card>

          <Card variant="panel-static" className="callout-ideal col-12 col-md-6">
            <Text as="h4">Errores frecuentes</Text>
            <ul className="risk-list">
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Aplicar con mucho viento o en horas muy calurosas.</span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>Usar productos vencidos o sin receta.</span>
              </li>
              <li>
                <Icon name="circle-xmark" className="bad" />
                <span>No respetar el plazo de seguridad antes de cosecha.</span>
              </li>
            </ul>
          </Card>
        </Grid>
      </Section>

      <Section
        id="manejo"
        title="Manejo responsable"
        intro="El buen uso protege al aplicador, al ambiente y al consumidor."
        layout="stack">
        <Text>
          Aplicar <strong>solo lo necesario</strong>, en el <strong>momento justo</strong> y evitando derivas. Leer
          etiquetas, respetar dosis y capacitarse. Gestionar envases con <em>triple lavado</em> y entrega en{" "}
          <strong>centros habilitados</strong>.
        </Text>

        <Card variant="panel-static" className="card-table">
          <Text as="h4" className="theory__subtitle">
            Productos fitosanitarios: suelo, cultivo y aplicación
          </Text>
          <table className="simple-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cultivo común</th>
                <th>Suelos habituales</th>
                <th>Aplicación típica*</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Herbicida sistémico (glifosato)</td>
                <td>Soja, sorgo, trigo</td>
                <td>Franco-arcillosos o con cobertura</td>
                <td>1.5–2 L/ha antes de siembra</td>
              </tr>
              <tr>
                <td>Herbicida selectivo (metolacloro, atrazina)</td>
                <td>Maíz, sorgo</td>
                <td>Textura media</td>
                <td>2–3 L/ha postemergencia</td>
              </tr>
              <tr>
                <td>Fungicidas (triazoles, estrobilurinas)</td>
                <td>Trigo, cebada, soja</td>
                <td>Húmedos o baja rotación</td>
                <td>250–400 cc/ha al detectar síntomas</td>
              </tr>
              <tr>
                <td>Insecticidas (lambda-cialotrina, clorpirifos)</td>
                <td>Soja, hortalizas</td>
                <td>Con cobertura o residuos</td>
                <td>200–300 cc/ha cada 15–21 días</td>
              </tr>
              <tr>
                <td>Fungicida cúprico (oxicloruro de cobre)</td>
                <td>Tomate, papa, vid</td>
                <td>Livianos, buen drenaje</td>
                <td>2–4 kg/ha cada 7–10 días</td>
              </tr>
              <tr>
                <td>Herbicida horticultura (pendimetalina)</td>
                <td>Zanahoria, cebolla</td>
                <td>Suelos sueltos / refinados</td>
                <td>1.5–2 L/ha antes de emergencia</td>
              </tr>
            </tbody>
          </table>
          <Text className="theory__note">
            *Siempre verificar etiqueta y receta profesional. Dosis y momentos pueden variar por formulación y
            condiciones.
          </Text>
        </Card>
      </Section>

      <Section id="reflexion" title="Preguntas para reflexionar" layout="stack">
        <Card variant="panel-static" className="reflection-block">
          <ul className="reflection-list">
            <li>
              <Icon name="question" className="icon--module" /> ¿Qué revisarías antes de aplicar un fitosanitario?
            </li>
            <li>
              <Icon name="question" className="icon--module" /> ¿Por qué es importante aplicar con buen clima?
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
