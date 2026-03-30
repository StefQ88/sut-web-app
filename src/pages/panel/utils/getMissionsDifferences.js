import { normalizeCommon } from "../../../utils/normalizeCommon.js";

/**
 * Compara los valores actuales del form ("current")
 * contra las respuestas esperadas de la misión ("correct"),
 * y devuelve SOLO las diferencias.
 *
 * compara campo por campo
 */
export function diffAgainstCorrect(current = {}, correct = {}, labelByName = {}) {
  // Normalizamos lo que viene del form (minúsculas/trim/etc según tu normalizeCommon)
  const normalized = normalizeCommon(current);

  const diffs = [];
  const keys = Object.keys(correct); // solo se evalúan las claves esperadas por la misión

  for (const key of keys) {
    const expected = correct[key]; // string | string[]
    const userVal = normalized[key]; // valor del usuario normalizado
    const userStr = userVal == null ? "" : String(userVal);

    let matches;
    if (Array.isArray(expected)) {
      const expectedList = expected.map((x) => String(x));
      matches = expectedList.includes(userStr);
    } else {
      matches = userStr === String(expected);
    }

    // Si NO coincide, registramos un diff con info para feedback
    if (!matches) {
      diffs.push({
        field: key,
        label: labelByName[key] || key,
        current: userVal,
        correct: expected,
      });
    }
  }

  return diffs;
}
