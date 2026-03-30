export const fieldsToInputsArray = (fields = {}) =>
  Object.entries(fields).map(([name, def]) => ({
    name,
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
  }));

export const initFormValues = (fields = {}) => {
  const out = {};
  for (const key of Object.keys(fields)) out[key] = "";
  return out;
};

export const getFieldLabels = (fields = {}) => {
  const labels = {};
  for (const [name, def] of Object.entries(fields)) labels[name] = def?.label ?? name;
  return labels;
};

export function isEmptyValue(val) {
  if (val == null) return true;
  if (typeof val === "string") return val.trim() === "";
  if (Array.isArray(val)) return val.length === 0;
  if (typeof val === "number") return Number.isNaN(val);
  return false;
}

export const getRequiredErrors = (values = {}, fields = {}, moduleMessages = {}) => {
  const errors = {};
  for (const [name, def] of Object.entries(fields)) {
    if (!def?.required) continue;
    const val = values?.[name];
    if (isEmptyValue(val)) {
      errors[name] = def?.messages?.required || moduleMessages?.required || "Seleccioná una opción.";
    }
  }
  return errors;
};

export function toOptions(options = []) {
  return options.map((it) =>
    typeof it === "string" ? { value: it, label: it } : { value: it.value ?? "", label: it.label ?? it.value, ...it }
  );
}
