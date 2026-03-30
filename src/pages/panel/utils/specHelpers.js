// src/pages/panel/utils/specHelpers.js
// ÚNICA fuente de verdad para helpers del panel (form de misión + feedback).
// Mantiene consistentes: campos visibles, opciones normalizadas, valores iniciales,
// validación de requeridos y mapeos de labels para pintar la UI.

import { isEmptyValue } from "../../../utils/forms";

/* ------------------------------------------------------------------ */
/* Utilidad interna: normalizar opciones a { value, label }           */
/* ------------------------------------------------------------------ */
function normalizeToOptions(optionList = []) {
  return optionList.map((optionItem) =>
    typeof optionItem === "string" ? { value: optionItem, label: optionItem } : { ...optionItem }
  );
}

/* ------------------------------------------------------------------ */
/* Campos visibles para la misión                                      */
/* ------------------------------------------------------------------ */
/** Devuelve los "keys" de campos visibles para una misión */
export function getVisibleFieldKeys(moduleDef = {}, missionKey) {
  const missionDef = moduleDef?.missions?.[missionKey];
  if (Array.isArray(missionDef?.fields) && missionDef.fields.length) return missionDef.fields;
  return Object.keys(moduleDef?.fields || {});
}

/**
 * Devuelve definiciones visibles ya fusionadas con opciones de la misión (si existen)
 * en formato: [{ key, def }]
 */
export function getVisibleFieldDefs(moduleDef = {}, missionKey) {
  const missionDef = moduleDef?.missions?.[missionKey] || {};
  const fieldKeys = getVisibleFieldKeys(moduleDef, missionKey);

  return fieldKeys
    .map((fieldKey) => {
      const baseDefinition = moduleDef?.fields?.[fieldKey] || {};
      const missionOptions = missionDef.fieldOptions?.[fieldKey];

      const mergedDefinition = { ...baseDefinition };

      if (missionOptions) {
        // Opciones específicas de misión
        mergedDefinition.options = normalizeToOptions(missionOptions);
      } else if (Array.isArray(mergedDefinition.options)) {
        // Fallback: opciones del catálogo base del módulo
        mergedDefinition.options = normalizeToOptions(mergedDefinition.options);
      }

      return { key: fieldKey, def: mergedDefinition };
    })
    .filter((item) => item.def && item.def.type);
}

/* ------------------------------------------------------------------ */
/* Valores iniciales + adaptadores para <Form/>                        */
/* ------------------------------------------------------------------ */
export function initMissionFormValues(moduleDef = {}, missionKey) {
  const visibleDefs = getVisibleFieldDefs(moduleDef, missionKey);
  const initialValues = {};
  for (const { key } of visibleDefs) initialValues[key] = "";
  return initialValues;
}

export function missionFieldsToInputsArray(moduleDef = {}, missionKey) {
  const visibleDefs = getVisibleFieldDefs(moduleDef, missionKey);
  return visibleDefs.map(({ key, def }) => ({
    name: key,
    type: def.type,
    label: def.label,
    helper: def.helper,
    placeholder: def.placeholder,
    options: def.options || undefined,
    ui: def.ui || {},
    min: def.min,
    max: def.max,
    step: def.step,
    unit: def.unit,
    required: Boolean(def.required),
  }));
}

/* ------------------------------------------------------------------ */
/* Validación de requeridos SOLO sobre los visibles de la misión       */
/* ------------------------------------------------------------------ */
export function getMissionRequiredErrors(values = {}, moduleDef = {}, missionKey, moduleMessages = {}) {
  const visibleDefs = getVisibleFieldDefs(moduleDef, missionKey);
  const errorsByField = {};

  for (const { key, def } of visibleDefs) {
    if (def?.required && isEmptyValue(values?.[key])) {
      errorsByField[key] = def?.messages?.required || moduleMessages?.required || "Seleccioná una opción.";
    }
  }
  return errorsByField;
}

/* ------------------------------------------------------------------ */
/* Mapeos para UI en Feedback: campo→etiqueta y valor→etiqueta opción */
/* ------------------------------------------------------------------ */
/**
 * Crea funciones:
 *  - labelOf(fieldName):            "Tipo de arado"
 *  - valueLabelOf(fieldName,value): "40 cm" / "Superficial" / "—"
 *
 * Usa labels del catálogo base (moduleDef.fields) y opciones de la misión
 * (missionDef.fieldOptions). Si la misión no define, cae a moduleDef.fields.options.
 */
export function makeLabelFns(moduleDef = {}, missionDef = {}) {
  // Índice de etiquetas de campo (nombre → etiqueta)
  const fieldLabelsByName = Object.fromEntries(
    Object.entries(moduleDef?.fields || {}).map(([fieldName, fieldDefinition]) => [
      fieldName,
      fieldDefinition?.label ?? fieldName,
    ])
  );

  // Índice por campo: Map("valor" → "etiqueta de opción")
  const optionMapByField = {};

  // 1) Opciones específicas de la misión
  for (const [fieldName, missionOptions] of Object.entries(missionDef?.fieldOptions || {})) {
    const normalizedOptions = normalizeToOptions(missionOptions);
    optionMapByField[fieldName] = new Map(
      normalizedOptions.map((option) => [String(option.value), option.label ?? String(option.value)])
    );
  }

  // 2) Fallback: opciones del catálogo base
  for (const [fieldName, fieldDefinition] of Object.entries(moduleDef?.fields || {})) {
    const alreadyHasMissionOptions = Boolean(optionMapByField[fieldName]);
    if (!alreadyHasMissionOptions && Array.isArray(fieldDefinition?.options)) {
      const normalizedOptions = normalizeToOptions(fieldDefinition.options);
      optionMapByField[fieldName] = new Map(
        normalizedOptions.map((option) => [String(option.value), option.label ?? String(option.value)])
      );
    }
  }

  const labelOf = (fieldName) => fieldLabelsByName[fieldName] ?? fieldName;

  const valueLabelOf = (fieldName, rawValue) => {
    if (rawValue == null || rawValue === "") return "—";
    const normalizedValue = String(rawValue);
    const mapForField = optionMapByField[fieldName];
    return mapForField?.get(normalizedValue) ?? normalizedValue;
  };

  return { labelOf, valueLabelOf };
}
