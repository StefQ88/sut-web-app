export function normalizeInputs({ name, type, value, checked }) {
  const inputType = String(type || "text").toLowerCase();

  if (inputType === "checkbox" || inputType === "toggle") {
    return !!checked;
  }

  if (inputType === "number" || inputType === "range" || inputType === "slider") {
    if (value === "" || value === "null" || value === undefined) return "";
    const num = Number(value);
    return Number.isNaN(num) ? "" : num;
  }

  if (
    inputType === "radio" ||
    inputType === "select-one" ||
    inputType === "select" ||
    inputType === "password" ||
    inputType === "email" ||
    inputType === "text"
  ) {
    return value;
  }

  return value;
}
