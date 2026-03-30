import { useEffect, useState, useRef } from "react";
import { normalizeInputs } from "../utils/normalizeInputs";

// --- util local ---
const shallowEqual = (a = {}, b = {}) => {
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) if (a[k] !== b[k]) return false;
  return true;
};

const useForm = (
  initialValues = {},
  validations = {},
  {
    validateOnChange = false, //no se valida mientras escribe
    syncOnInitChange = true, //si cambia initialValues sincronizo
  } = {}
) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const runValidation = (fieldName, fieldValue, allValues) => {
    const rule = validations[fieldName];
    if (!rule) return "";
    const result = rule.validation(fieldValue, allValues);
    return result === true ? "" : result || rule.errorText || "";
  };

  // ------------------ sync de initialValues (editar/cargar) ------------------
  const initRef = useRef(initialValues);
  useEffect(() => {
    if (!syncOnInitChange) return;
    if (shallowEqual(initRef.current, initialValues)) return; // no cambió realmente
    initRef.current = initialValues;

    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  }, [initialValues, syncOnInitChange]);

  // ------------------ handlers ------------------
  const onChange = ({ target }) => {
    const { name, type, value, checked } = target;
    const newValue = normalizeInputs({ name, type, value, checked });
    const updatedValues = { ...values, [name]: newValue };
    setValues(updatedValues);

    // limpiar error del campo al escribir
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    //valida mientras escribe
    // if (validateOnChange && validations[name]) {
    //   const message = runValidation(name, newValue, updatedValues);
    //   setErrors((prev) => ({ ...prev, [name]: message }));
    // }
  };

  // validar al salir del campo
  const onBlur = ({ target }) => {
    const { name } = target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    if (validations[name]) {
      const message = runValidation(name, values[name], values);
      setErrors((prev) => ({ ...prev, [name]: message }));
    }
  };

  const setFieldValue = (fieldName, rawValue, type = "text") => {
    const newValue = normalizeInputs({ name: fieldName, type, value: rawValue, checked: !!rawValue });
    const updatedValues = { ...values, [fieldName]: newValue };
    setValues(updatedValues);

    // si el campo ya fue tocado, revalidar
    if (touched[fieldName] && validations[fieldName]) {
      const message = runValidation(fieldName, newValue, updatedValues);
      setErrors((prev) => ({ ...prev, [fieldName]: message }));
    }
  };

  const validateAll = () => {
    const newErrors = {};
    for (const fieldName in validations) {
      const { validation, errorText } = validations[fieldName];
      const result = validation(values[fieldName], values);
      if (result !== true) {
        newErrors[fieldName] = typeof result === "string" ? result : errorText;
      }
    }
    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    return { isValid, errors: newErrors };
  };

  const onSubmit = async (event, callback) => {
    event.preventDefault();

    // marcar todo como tocado para que se vean errores
    const allTouched = Object.keys(validations).reduce((acc, k) => ((acc[k] = true), acc), {});
    setTouched((prev) => ({ ...prev, ...allTouched }));
    setSubmitted(true);

    const { isValid, errors } = validateAll();
    if (!isValid) {
      const firstInvalid = Object.keys(errors)[0];
      const el = document.getElementById(firstInvalid);
      if (el?.focus) el.focus();
      return;
    }

    if (typeof callback === "function") {
      const result = await callback(values);
      return result;
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  //inyectar errores del back
  const setFieldErrors = (fieldErrors = {}) => {
    if (!fieldErrors || typeof fieldErrors !== "object") return;
    setErrors((prev) => ({ ...prev, ...fieldErrors }));
    // marcar como tocados los campos con error de backend
    const touchedFromServer = Object.keys(fieldErrors).reduce((acc, k) => ((acc[k] = true), acc), {});
    setTouched((prev) => ({ ...prev, ...touchedFromServer }));

    const firstInvalid = Object.keys(fieldErrors)[0];
    const el = document.getElementById(firstInvalid);
    if (el?.focus) el.focus();
  };

  // helper por si lo querés usar en el render
  const showError = (field) => !!((touched[field] || submitted) && errors[field]);

  return {
    values,
    errors,
    touched,
    submitted,
    onChange,
    onBlur,
    onSubmit,
    validateAll,
    resetForm,
    setValues,
    setFieldValue,
    setErrors,
    setFieldErrors,
    showError, //  “mostrar helper si no hay error visible”
  };
};

export default useForm;
