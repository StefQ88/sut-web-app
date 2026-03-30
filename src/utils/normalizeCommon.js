export function normalizeCommon(current = {}) {
  const out = { ...current };

  if (typeof out.profundidad === "number") {
    out.profundidad = out.profundidad <= 15 ? "10-15" : out.profundidad <= 20 ? "15-20" : "20-30";
  }
  if (typeof out.pasadas === "number") {
    out.pasadas = out.pasadas >= 3 ? "3+" : String(out.pasadas);
  }
  if (typeof out.frecuenciaUso === "number") {
    out.frecuenciaUso = out.frecuenciaUso >= 2 ? "2+" : String(out.frecuenciaUso);
  }
  if (typeof out.mantenerCobertura === "boolean") {
    out.mantenerCobertura = out.mantenerCobertura ? "si" : "no";
  }
  return out;
}
