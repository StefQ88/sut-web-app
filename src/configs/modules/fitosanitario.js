export const fitosanitarioModule = {
  name: "Fitosanitarios",
  slug: "fitosanitario",
  unityKey: "Fitosanitario",
  label: "Fitosanitario",

  ui: {
    title: "Fitosanitarios",
    descriptionShort: "Selección del producto y aplicación",
    descriptionLarge: "Los productos fitosanitarios ayudan a proteger los cultivos de insectos, hongos y malezas.",
    image: "/images/icono-fitosanitario.png",
    button: { text: "Iniciar Fitosanitario" },
  },

  // ================== REQUERIMIENTOS DEL MODULO==================

  requirements: {
    coverageMin: 0.65,
    coverageScope: "per-mission",
    timeMaxMin: 12,
    approvedPanel: true,
  },

  // ================== MISIONES  ==================
  missions: {
    "soja-malezas": {
      label: "Misión 1 – Soja con malezas",
      context: "Lote de soja previo a la siembra. Malezas activas sobre suelo franco-arcilloso en clima templado.",
      fuel: "suficiente",
      tip: "Controlá malezas antes de implantar el cultivo y verificá deriva y clima.",
      correct: { producto: "herbicida-sistemico-glifosato", momento: "pre-siembra" },
      fields: ["producto", "momento"],
      fieldRequirements: { producto: true, momento: true },
      fieldOptions: {
        producto: [
          { value: "fungicida-cuprico", label: "Fungicida cúprico" },
          { value: "insecticida", label: "Insecticida" },
          { value: "herbicida-sistemico-glifosato", label: "Herbicida sistémico (glifosato)" },
          { value: "herbicida-selectivo-maiz", label: "Herbicida selectivo para maíz" },
        ],
        momento: [
          { value: "pre-siembra", label: "Pre-siembra" },
          { value: "postemergencia-tardia", label: "Postemergencia tardía" },
          { value: "durante-cosecha", label: "Durante cosecha" },
          { value: "con-lluvia-intensa", label: "Con lluvia intensa" },
        ],
      },
    },

    "trigo-con-roya": {
      label: "Misión 2 – Trigo con roya",
      context: "Trigo en clima lluvioso, suelo fértil y húmedo; aparecen pústulas anaranjadas en hoja.",
      fuel: "suficiente",
      tip: "La roya requiere tratamiento inmediato con fungicidas.",
      correct: { producto: "fungicida-triazoles", momento: "al-aparecer-sintomas" },
      fields: ["producto", "momento"],
      fieldRequirements: { producto: true, momento: true },
      fieldOptions: {
        producto: [
          { value: "fungicida-triazoles", label: "Fungicida (triazoles)" },
          { value: "herbicida-selectivo", label: "Herbicida selectivo" },
          { value: "insecticida", label: "Insecticida" },
          { value: "herbicida-sistemico", label: "Herbicida sistémico" },
        ],
        momento: [
          { value: "al-aparecer-sintomas", label: "Al aparecer síntomas" },
          { value: "pre-siembra", label: "Pre-siembra" },
          { value: "postcosecha", label: "Postcosecha" },
          { value: "en-plena-lluvia", label: "En plena lluvia" },
        ],
      },
    },

    "tomate-plaga": {
      label: "Misión 3 – Huerta de tomate con plaga",
      context: "Suelo liviano de horticultura, clima cálido y húmedo.",
      fuel: "suficiente",
      tip: "Confirmá la plaga, elegí el insecticida adecuado y evitá horas de viento o calor fuerte.",
      correct: { producto: "insecticida", momento: "al-detectar-plaga" },
      fields: ["producto", "momento"],
      fieldRequirements: { producto: true, momento: true },
      fieldOptions: {
        producto: [
          { value: "insecticida", label: "Insecticida" },
          { value: "fungicida-cuprico", label: "Fungicida cúprico" },
          { value: "herbicida", label: "Herbicida" },
          { value: "nutriente-foliar", label: "Nutriente foliar" },
        ],
        momento: [
          { value: "al-detectar-plaga", label: "Al detectar la plaga" },
          { value: "antes-de-sembrar", label: "Antes de sembrar" },
          { value: "postcosecha", label: "Postcosecha" },
          { value: "con-viento-fuerte", label: "Con viento fuerte" },
        ],
      },
    },
  },

  // ================== CAMPOS BASE ==================
  fields: {
    producto: {
      type: "select",
      label: "Producto",
      required: true,
      helper: "Elegí el producto acorde al problema (malezas, hongos, insectos) y al cultivo.",
    },

    momento: {
      type: "select",
      label: "Momento de aplicación",
      required: true,
      helper: "Elegí un momento que maximice eficacia y seguridad.",
    },
  },

  controls: [{ key: "T", desc: "Aplicación fitosanitaria" }],
};
