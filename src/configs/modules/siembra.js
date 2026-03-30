export const siembraModule = {
  name: "Siembra",
  slug: "siembra",
  unityKey: "Sembradora",
  label: "Siembra",

  ui: {
    title: "Siembra",
    descriptionShort: "Colocación correcta de la semilla",
    descriptionLarge: "La siembra es el momento en que se define gran parte del rendimiento futuro.",
    image: "/images/icono-siembra.png",
    button: { text: "Iniciar Siembra" },
  },

  // ================== REQUERIMIENTOS DEL MODULO ==================

  requirements: {
    coverageMin: 0.7,
    coverageScope: "per-mission",
    timeMaxMin: 12,
    approvedPanel: true,
  },

  // ================== MISIONES  ==================
  missions: {
    "trigo-invierno": {
      label: "Misión 1 – Trigo en invierno",
      context:
        "Sur en invierno. Suelo franco-arcilloso húmedo sin charcos, con rastrojo fino y buena estructura para sembrar trigo.",
      fuel: "suficiente",
      tip: "Verificá contacto semilla-suelo y cierre del surco; evitá compactar en exceso.",
      correct: { tipoSembradora: "grano-fino", profundidad: "2-3", caudalSemilla: "medio" },
      fields: ["tipoSembradora", "profundidad", "caudalSemilla"],
      fieldRequirements: {
        tipoSembradora: true,
        profundidad: true,
        caudalSemilla: true,
      },
      fieldOptions: {
        tipoSembradora: [
          { value: "grano-grueso", label: "Grano grueso" },
          { value: "grano-fino", label: "Grano fino" },
          { value: "manual", label: "Manual" },
          { value: "precision-maiz", label: "De precisión para maíz" },
        ],
        profundidad: [
          { value: "6", label: "6 cm" },
          { value: "0.5", label: "0,5 cm" },
          { value: "2-3", label: "2–3 cm" },
          { value: "10", label: "10 cm" },
        ],
        caudalSemilla: [
          { value: "bajo", label: "Bajo" },
          { value: "medio", label: "Medio" },
          { value: "alto", label: "Alto" },
          { value: "muy-alto", label: "Muy alto" },
        ],
      },
    },

    "soja-verano": {
      label: "Misión 2 – Soja en verano",
      context:
        "Litoral en verano caluroso. Suelo franco-limoso con buena humedad superficial, sin costra ni encharcamientos. Rastrojo moderado en superficie.",
      fuel: "suficiente",
      tip: "Comprobá apertura del surco y cierre parejo; evitá trabajar con suelo costrado o muy seco.",
      correct: { tipoSembradora: "grano-grueso", profundidad: "3-5", cultivo: "soja" },
      fields: ["tipoSembradora", "profundidad", "cultivo"],
      fieldRequirements: {
        tipoSembradora: true,
        profundidad: true,
        cultivo: true,
      },
      fieldOptions: {
        tipoSembradora: [
          { value: "grano-fino", label: "Grano fino" },
          { value: "manual", label: "Manual" },
          { value: "grano-grueso", label: "Grano grueso" },
          { value: "de-riego", label: "De riego" },
        ],
        profundidad: [
          { value: "0.5", label: "0,5 cm" },
          { value: "3-5", label: "3–5 cm" },
          { value: "8", label: "8 cm" },
          { value: "10", label: "10 cm" },
        ],
        cultivo: [
          { value: "trigo", label: "Trigo" },
          { value: "cebada", label: "Cebada" },
          { value: "zanahoria", label: "Zanahoria" },
          { value: "soja", label: "Soja" },
        ],
      },
    },

    "huerta-zanahorias": {
      label: "Misión 3 – Huerta de zanahorias",
      context:
        "Huerta en suelo arenoso y húmedo tras riego ligero. Se busca una cama fina y firme para semillas pequeñas.",
      fuel: "suficiente",
      tip: "En hortalizas pequeñas, la profundidad de siembra es clave para una buena emergencia.",
      correct: { tipoSembradora: "grano-fino", profundidad: "0.5-1", caudalSemilla: "medio" },
      fields: ["tipoSembradora", "profundidad", "caudalSemilla"],
      fieldRequirements: {
        tipoSembradora: true,
        profundidad: true,
        caudalSemilla: true,
      },
      fieldOptions: {
        tipoSembradora: [
          { value: "grano-grueso", label: "Grano grueso" },
          { value: "manual", label: "Manual" },
          { value: "grano-fino", label: "Grano fino" },
          { value: "precision-soja", label: "De precisión para soja" },
        ],
        profundidad: [
          { value: "0.5-1", label: "0,5–1 cm" },
          { value: "5", label: "5 cm" },
          { value: "3", label: "3 cm" },
          { value: "8", label: "8 cm" },
        ],
        caudalSemilla: [
          { value: "bajo", label: "Bajo" },
          { value: "alto", label: "Alto" },
          { value: "medio", label: "Medio" },
          { value: "muy-alto", label: "Muy alto" },
        ],
      },
    },
  },

  // ================== CAMPOS BASE  ==================
  fields: {
    tipoSembradora: {
      type: "select",
      label: "Tipo de sembradora",
      required: true,
      helper: "Elegí según tamaño de semilla, objetivo y uniformidad buscada.",
    },

    profundidad: {
      type: "select",
      label: "Profundidad",
      required: true,
      helper: "Seleccioná profundidad acorde al tamaño de semilla y humedad del suelo.",
    },

    caudalSemilla: {
      type: "select",
      label: "Caudal de semilla",
      required: true,
      helper: "Ajustá el caudal para lograr densidad y distribución uniformes.",
    },

    cultivo: {
      type: "select",
      label: "Cultivo",
      required: true,
      helper: "Definí el cultivo para ajustar profundidad y dosificación.",
    },
  },

  controls: [{ key: "H", desc: "Configuración de siembra" }],
};
