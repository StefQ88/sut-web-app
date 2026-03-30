export const aradoModule = {
  name: "Arado",
  slug: "arado",
  unityKey: "Arado",

  ui: {
    title: "Arado",
    descriptionShort: "Preparación primaria del suelo",
    descriptionLarge: "El arado es la primera labor que se realiza para preparar el suelo antes de sembrar.",
    image: "/images/icono-arado.png",
    button: { text: "Iniciar Arado" },
  },

  // ================== REGLAS GENERALES DEL MODULO ==================

  requirements: {
    coverageMin: 0.55,
    coverageScope: "per-mission",
    timeMaxMin: 15,
    approvedPanel: true,
  },

  // ================== MISIONES  ==================
  missions: {
    // ------------------ Misión 1 ------------------
    "litoral-vertedera": {
      label: "Misión 1 – Litoral Oeste tras lluvia ligera",
      context:
        "Suelo franco-arcilloso con rastrojo. Tras lluvia ligera, firme y con humedad intermedia. Se busca limpiar y mezclar sin generar barro.",
      fuel: "suficiente",
      tip: "En humedad intermedia, priorizá buena mezcla y entierro de rastrojo. Evitá profundidades extremas y trabajar si el suelo está muy mojado o muy seco.",

      // Respuesta correcta esperada por campo
      correct: {
        tipoArado: "vertedera",
        profundidad: "20-30",
        condicionSuelo: "humedo-no-encharcado",
      },

      // Campos que se evalúan en la misión
      fields: ["tipoArado", "profundidad", "condicionSuelo"],

      // campos son obligatorios
      fieldRequirements: { tipoArado: true, profundidad: true, condicionSuelo: true },

      // OPCIONES ESPECÍFICAS DE ESTA MISIÓN
      fieldOptions: {
        tipoArado: [
          { value: "cincel", label: "Cincel" },
          { value: "vertedera", label: "Vertedera" },
          { value: "superficial", label: "Superficial" },
          { value: "rotativo-huerta", label: "Rotativo de huerta" },
        ],
        profundidad: [
          { value: "20-30", label: "20–30 cm" },
          { value: "10-15", label: "10–15 cm" },
          { value: "40", label: "40 cm" },
          { value: "5", label: "5 cm" },
        ],
        condicionSuelo: [
          { value: "humedo-no-encharcado", label: "Suelo húmedo pero no encharcado" },
          { value: "muy-seco", label: "Con suelo muy seco" },
          { value: "barro", label: "En pleno barro" },
          { value: "helado", label: "Con suelo helado" },
        ],
      },
    },

    // ------------------ Misión 2 ------------------
    "norte-cincel": {
      label: "Misión 2 – Norte en sequía prolongada",
      context:
        " Zona Norte tras varias semanas sin lluvia. Suelo arenoso y endurecido, con mínima humedad. Se busca descompactar sin volteo ni pérdida de cobertura.",
      fuel: "suficiente",
      tip: "El cincel descompacta sin volteo; cuidá la cobertura.",

      correct: {
        tipoArado: "cincel",
        profundidad: "15-20",
        condicionSuelo: "seco-minima-humedad",
      },

      fields: ["tipoArado", "profundidad", "condicionSuelo"],
      fieldRequirements: { tipoArado: true, profundidad: true, condicionSuelo: true },

      fieldOptions: {
        tipoArado: [
          { value: "superficial", label: "Superficial" },
          { value: "cincel", label: "Cincel" },
          { value: "vertedera", label: "Vertedera" },
          { value: "arado-pesado", label: "Arado pesado" },
        ],
        profundidad: [
          { value: "15-20", label: "15–20 cm" },
          { value: "30", label: "30 cm" },
          { value: "5", label: "5 cm" },
          { value: "40", label: "40 cm" },
        ],
        condicionSuelo: [
          { value: "seco-minima-humedad", label: "Seco pero con mínima humedad" },
          { value: "encharcado", label: "Totalmente encharcado" },
          { value: "congelado", label: "Congelado" },
          { value: "barroso", label: "Muy barroso" },
        ],
      },
    },

    // ------------------ Misión 3 ------------------
    "sur-horticola-superficial": {
      label: "Misión 3 – Zona hortícola de Canelones",
      context:
        "Canelones hortícola luego de riego. Franco-limoso, húmedo sin charcos; se desmenuza fácil y deja huella leve.",
      fuel: "suficiente",
      tip: "En suelos finos y húmedos, evitá mezclar horizontes y cuidá la estructura superficial.",

      correct: {
        tipoArado: "superficial",
        profundidad: "10-15",
        objetivo: "afinar-horticultura",
      },

      fields: ["tipoArado", "profundidad", "objetivo"],
      fieldRequirements: { tipoArado: true, profundidad: true, objetivo: true },

      fieldOptions: {
        tipoArado: [
          { value: "vertedera", label: "Vertedera" },
          { value: "superficial", label: "Superficial" },
          { value: "cincel", label: "Cincel" },
          { value: "arado-pesado", label: "Arado pesado" },
        ],
        profundidad: [
          { value: "5", label: "5 cm" },
          { value: "10-15", label: "10–15 cm" },
          { value: "25", label: "25 cm" },
          { value: "40", label: "40 cm" },
        ],
        objetivo: [
          { value: "romper-profundo", label: "Romper suelo profundo" },
          { value: "enterrar-rastrojos", label: "Enterrar rastrojos" },
          { value: "afinar-horticultura", label: "Afinar suelo para horticultura" },
          { value: "compactar-superficie", label: "Compactar la superficie" },
        ],
      },
    },
  },

  // ================== CAMPOS BASE (catálogo  helpers + warnings) ==================
  fields: {
    tipoArado: {
      type: "select",
      label: "Tipo de arado",
      required: true,
      helper: "Elegí la herramienta según el objetivo y el nivel de remoción.",
    },

    profundidad: {
      type: "select",
      label: "Profundidad",
      required: true,
      helper: "Elegí la profundidad: define impacto en raíces y estructura del suelo.",
    },

    condicionSuelo: {
      type: "select",
      label: "Condición del suelo",
      required: true,
      helper: "Elegí la condición observada. Buscá suelo húmedo al tacto, sin charcos ni barro.",
    },

    objetivo: {
      type: "select",
      label: "Objetivo",
      required: true,
      helper: "Definí el objetivo principal de la intervención.",
    },
  },

  controls: [{ key: "F", desc: "Uso de arado" }],
};
