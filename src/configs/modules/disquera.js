export const disqueraModule = {
  name: "Disquera",
  slug: "disquera",
  unityKey: "Disquera",
  label: "Disquera",

  ui: {
    title: "Disquera",
    descriptionShort: "Desmenuzar y emparejar",
    descriptionLarge:
      "Después del arado, los discos se usan para desmenuzar el suelo, dejarlo más parejo y facilitar la siembra.",
    image: "/images/icono-disquera.png",
    button: { text: "Iniciar Disquera" },
  },

  // ================== REQUERIMIENTOS DEL MODULO ==================

  requirements: {
    coverageMin: 0.55,
    coverageScope: "per-mission",
    timeMaxMin: 15,
    approvedPanel: true,
  },

  // ================== MISIONES (según teórico de Discos) ==================
  missions: {
    "litoral-soja": {
      label: "Misión 1 – Preparando soja en litoral",
      context:
        "Lote con rastrojo superficial tras arado; suelo franco-arcilloso, humedad intermedia y clima templado-seco.",
      fuel: "suficiente",
      tip: "En suelos franco-arcillosos con rastrojo superficial, conviene un disco que corte y penetre bien sin compactar.",
      correct: { tipoDisco: "dentado", profundidad: "10-15", cultivoObjetivo: "soja" },
      fields: ["tipoDisco", "profundidad", "cultivoObjetivo"],
      fieldRequirements: { tipoDisco: true, profundidad: true, cultivoObjetivo: true },
      fieldOptions: {
        tipoDisco: [
          { value: "liso", label: "Liso" },
          { value: "ondulado", label: "Ondulado" },
          { value: "dentado", label: "Dentado" },
          { value: "liviano", label: "Liviano" },
        ],
        profundidad: [
          { value: "10-15", label: "10–15 cm" },
          { value: "5", label: "5 cm" },
          { value: "2", label: "2 cm" },
          { value: "25", label: "25 cm" },
        ],
        cultivoObjetivo: [
          { value: "lechuga", label: "Lechuga" },
          { value: "soja", label: "Soja" },
          { value: "zanahoria", label: "Zanahoria" },
          { value: "trigo", label: "Trigo" },
        ],
      },
    },

    "hortalizas-raiz": {
      label: "Misión 2 – Hortalizas de raíz",
      context: "Lote hortícola con suelo arenoso y mullido, buena humedad y clima húmedo estable.",
      fuel: "suficiente",
      tip: "En suelos sueltos y húmedos conviene una labor superficial y pareja, que no compacte el terreno.",
      correct: { tipoDisco: "ondulado", profundidad: "6-12", cultivoObjetivo: "zanahoria" },
      fields: ["tipoDisco", "profundidad", "cultivoObjetivo"],
      fieldRequirements: { tipoDisco: true, profundidad: true, cultivoObjetivo: true },
      fieldOptions: {
        tipoDisco: [
          { value: "pesado", label: "Pesado" },
          { value: "dentado", label: "Dentado" },
          { value: "ondulado", label: "Ondulado" },
          { value: "liviano", label: "Liviano" },
        ],
        profundidad: [
          { value: "1", label: "1 cm" },
          { value: "6-12", label: "6–12 cm" },
          { value: "18", label: "18 cm" },
          { value: "20", label: "20 cm" },
        ],
        cultivoObjetivo: [
          { value: "zanahoria", label: "Zanahoria" },
          { value: "maiz", label: "Maíz" },
          { value: "soja", label: "Soja" },
          { value: "sorgo", label: "Sorgo" },
        ],
      },
    },

    "pastura-pesado": {
      label: "Misión 3 – Pastura en suelos pesados",
      context: "Lote con suelo arcilloso compactado tras lluvias; clima húmedo y necesidad de renovar pastura.",
      fuel: "suficiente",
      tip: "Cuando el suelo está compacto, se requiere una labor profunda que permita desmenuzar las capas endurecidas.",
      correct: { tipoDisco: "pesado", profundidad: "15-18", cultivoObjetivo: "pastura" },
      fields: ["tipoDisco", "profundidad", "cultivoObjetivo"],
      fieldRequirements: { tipoDisco: true, profundidad: true, cultivoObjetivo: true },
      fieldOptions: {
        tipoDisco: [
          { value: "liso", label: "Liso" },
          { value: "liviano", label: "Liviano" },
          { value: "pesado", label: "Pesado" },
          { value: "ondulado", label: "Ondulado" },
        ],
        profundidad: [
          { value: "2", label: "2 cm" },
          { value: "8", label: "8 cm" },
          { value: "15-18", label: "15–18 cm" },
          { value: "25", label: "25 cm" },
        ],
        cultivoObjetivo: [
          { value: "pastura", label: "Pastura" },
          { value: "lechuga", label: "Lechuga" },
          { value: "tomate", label: "Tomate" },
          { value: "avena", label: "Avena" },
        ],
      },
    },
  },

  // ================== CAMPOS BASE  ==================
  fields: {
    tipoDisco: {
      type: "select",
      label: "Tipo de disco",
      required: true,
      helper:
        "Elegí el disco según residuo en superficie, textura del suelo y objetivo de la labor; buscá equilibrio entre corte y penetración.",
    },

    profundidad: {
      type: "select",
      label: "Profundidad",
      required: true,
      helper:
        "Regulá para afinar y nivelar sin pulverizar ni sobrerroturar; evitá exceder lo necesario para el objetivo del cultivo.",
    },

    cultivoObjetivo: {
      type: "select",
      label: "Cultivo objetivo",
      required: true,
      helper: "Seleccioná el cultivo a preparar; condiciona el tipo de labor y la regulación (disco y profundidad).",
    },
  },

  controls: [{ key: "G", desc: "Trabajo con disquera" }],
};
