const t = (slug, anchor) => `/teoria/${encodeURIComponent(slug)}?from=panel#${anchor}`;

export const theoryLinks = {
  arado: {
    tipoArado: t("arado", "tiposArado"),
    profundidad: t("arado", "profundidad"),
    condicionSuelo: t("arado", "condiciones"),
    objetivo: t("arado", "tiposArado"),
  },

  disquera: {
    tipoDisco: t("disquera", "tiposDiscos"),
    profundidad: t("disquera", "profundidad"),
    cultivoObjetivo: t("disquera", "cultivo"),
  },

  siembra: {
    tipoSembradora: t("siembra", "tipos"),
    profundidad: t("siembra", "profundidad"),
    caudalSemilla: t("siembra", "caudal"),
    cultivo: t("siembra", "cultivos"),
    condiciones: t("siembra", "condiciones"),
  },

  riego: {
    tipoRiego: t("riego", "metodos"),
    frecuencia: t("riego", "frecuencia"),
    horario: t("riego", "horario"),
  },

  /* =====================================================
     FITOSANITARIOS
  ===================================================== */
  fitosanitario: {
    producto: t("fitosanitarios", "producto"),
    momento: t("fitosanitarios", "momentos"),
  },
};
