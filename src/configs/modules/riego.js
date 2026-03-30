export const riegoModule = {
  name: "Riego",
  slug: "riego",
  unityKey: "Riego",
  label: "Riego",

  ui: {
    title: "Riego",
    descriptionShort: "Programación eficiente del riego",
    descriptionLarge: "El agua es clave para el desarrollo de las plantas.",
    image: "/images/icono-riego.png",
    button: { text: "Iniciar Riego" },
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
    "lechuga-verano": {
      label: "Misión 1 – Lechuga en verano",
      context: "Huerta en verano muy caluroso. Suelo arenoso con buen drenaje; humedad superficial baja entre riegos.",
      fuel: "suficiente",
      tip: "En suelos livianos, controlá la humedad útil y evitá pérdidas por evaporación.",
      correct: { tipoRiego: "goteo", frecuencia: "diario", horario: "manana-o-atardecer" },
      fields: ["tipoRiego", "frecuencia", "horario"],
      fieldRequirements: { tipoRiego: true, frecuencia: true, horario: true },
      fieldOptions: {
        tipoRiego: [
          { value: "surco", label: "Surco" },
          { value: "goteo", label: "Goteo" },
          { value: "aspersion", label: "Aspersión" },
          { value: "manual-con-balde", label: "Manual con balde" },
        ],
        frecuencia: [
          { value: "diario", label: "Diario" },
          { value: "cada-6-dias", label: "Cada 6 días" },
          { value: "cada-10-dias", label: "Cada 10 días" },
          { value: "una-vez-por-semana", label: "Una vez por semana" },
        ],
        horario: [
          { value: "manana-o-atardecer", label: "Mañana o atardecer" },
          { value: "mediodia", label: "Mediodía" },
          { value: "medianoche", label: "Medianoche" },
          { value: "todo-el-dia", label: "Todo el día" },
        ],
      },
    },

    "trigo-invierno": {
      label: "Misión 2 – Trigo en invierno",
      context: "Sur en invierno frío y húmedo. Suelo arcilloso con buen contenido de agua y drenaje lento.",
      fuel: "suficiente",
      tip: "En invierno la demanda baja; ajustá el riego según textura y lluvias.",
      correct: { tipoRiego: "aspersion", frecuencia: "cada-10-dias" },
      fields: ["tipoRiego", "frecuencia"],
      fieldRequirements: { tipoRiego: true, frecuencia: true },
      fieldOptions: {
        tipoRiego: [
          { value: "goteo", label: "Goteo" },
          { value: "surco", label: "Surco" },
          { value: "aspersion", label: "Aspersión" },
          { value: "manual", label: "Manual" },
        ],
        frecuencia: [
          { value: "diario", label: "Diario" },
          { value: "cada-2-dias", label: "Cada 2 días" },
          { value: "cada-10-dias", label: "Cada 10 días" },
          { value: "cada-20-dias", label: "Cada 20 días" },
        ],
      },
    },

    "maiz-verano": {
      label: "Misión 3 – Maíz en verano",
      context: "Verano cálido y seco en suelo franco profundo, con buena retención de humedad y drenaje parejo.",
      fuel: "suficiente",
      tip: "Ajustá método y turno según textura y estadio del cultivo; buscá cobertura uniforme.",
      correct: { tipoRiego: "aspersion", frecuencia: "cada-4-5-dias" },
      fields: ["tipoRiego", "frecuencia"],
      fieldRequirements: { tipoRiego: true, frecuencia: true },
      fieldOptions: {
        tipoRiego: [
          { value: "surco", label: "Surco" },
          { value: "aspersion", label: "Aspersión" },
          { value: "goteo", label: "Goteo" },
          { value: "manual", label: "Manual" },
        ],
        frecuencia: [
          { value: "cada-10-dias", label: "Cada 10 días" },
          { value: "cada-2-dias", label: "Cada 2 días" },
          { value: "cada-4-5-dias", label: "Cada 4–5 días" },
          { value: "cada-20-dias", label: "Cada 20 días" },
        ],
      },
    },
  },

  // ================== CAMPOS BASE  ==================
  fields: {
    tipoRiego: {
      type: "select",
      label: "Tipo de riego",
      required: true,
      helper: "Elegí según cultivo, suelo, pendiente y disponibilidad de agua.",
    },

    frecuencia: {
      type: "select",
      label: "Frecuencia",
      required: true,
      helper: "Definí la frecuencia en función de demanda, suelo y clima.",
    },

    horario: {
      type: "select",
      label: "Horario",
      required: true,
      helper: "Priorizá horas de baja evaporación para mejorar la eficiencia.",
    },
  },

  controls: [{ key: "R", desc: "Gestión de riego" }],
};
