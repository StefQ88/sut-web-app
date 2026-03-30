import { useState, useRef, useMemo } from "react";
import { Box } from "../layout";
import { Button, Text } from "../ui";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function Form({
  inputsArray,
  values,
  onChange,
  onBlur,
  onFocus,
  onSubmit,
  errors = {},
  showError,
  buttonText = "Enviar",
  feedbackMessage = "",
  isSuccess = false,
  showGenericLabels = false,
  submitProps = {}, //propiedades extras para el boton dentro del form
}) {
  // A) Estado local y refs
  const [showPasswords, setShowPasswords] = useState({});
  const inputRefs = useRef({});

  const focusOrder = useMemo(
    () => inputsArray.filter((i) => i.type !== "checkbox" && i.type !== "toggle").map((i) => i.name),
    [inputsArray]
  );

  // B) Helpers
  const handleKeyDown = (name) => (e) => {
    if (e.key !== "Enter") return;
    const idx = focusOrder.indexOf(name);
    if (idx < 0) return;
    const last = idx === focusOrder.length - 1;
    if (!last) {
      e.preventDefault();
      inputRefs.current[focusOrder[idx + 1]]?.focus();
    }
  };

  const togglePassword = (name) => setShowPasswords((prev) => ({ ...prev, [name]: !prev[name] }));

  const autoCompleteFor = (type, name) => {
    if (type === "password") return "current-password";
    const n = (name || "").toLowerCase();
    if (n.includes("email")) return "email";
    if (n.includes("username") || n.includes("usuario")) return "username";
    return "on";
  };

  const toOptions = (options = []) =>
    options.map((item) =>
      typeof item === "string" ? { value: item, label: item } : { value: item.value, label: item.label ?? item.value }
    );

  // C) Render map
  return (
    <form onSubmit={onSubmit} className="form form__container" noValidate>
      {inputsArray.map(
        ({
          name,
          type,
          autoComplete,
          placeholder,
          label,
          helper,
          autoFocus,
          options,
          required,

          min,
          max,
          step,
          unit,
        }) => {
          const t = type;

          // (1) SELECT
          if (t === "select") {
            const opts = toOptions(options);
            const placeholderText = placeholder ?? "— Seleccionar —";
            const visibleErrorText = showError ? (showError(name) ? errors[name] : "") : errors[name] || "";
            const hasError = !!visibleErrorText;
            const describedBy = hasError ? `${name}-error` : helper ? `${name}-helper` : undefined;

            return (
              <Box key={name} className="form__input-group">
                {label && (
                  <label htmlFor={name} className="form__label">
                    {label}
                  </label>
                )}

                <select
                  id={name}
                  name={name}
                  value={values[name] ?? ""}
                  onChange={onChange}
                  onBlur={onBlur}
                  className={`form__select ${hasError ? "form__select--error" : ""}`}
                  aria-invalid={hasError}
                  aria-describedby={describedBy}>
                  <option value="" disabled hidden>
                    {placeholderText}
                  </option>
                  {opts.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                {helper && !hasError && (
                  <Text as="span" id={`${name}-helper`} className="form__helper">
                    {helper}
                  </Text>
                )}

                <Text as="span" id={`${name}-error`} className="form__error">
                  {visibleErrorText || " "}
                </Text>
              </Box>
            );
          }

          // (2) CHECKBOX / TOGGLE
          if (t === "checkbox" || t === "toggle") {
            const visibleErrorText = showError ? (showError(name) ? errors[name] : "") : errors[name] || "";
            const hasError = !!visibleErrorText;

            return (
              <Box key={name} className="form__input-group form__input-group--checkbox">
                <label className="form__checkbox-label">
                  <input
                    type="checkbox"
                    id={name}
                    name={name}
                    checked={!!values[name]}
                    onChange={onChange}
                    className="form__checkbox"
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${name}-error` : undefined}
                  />
                  <span>{label || placeholder}</span>
                </label>

                {hasError && (
                  <Text as="span" id={`${name}-error`} className="form__error">
                    {visibleErrorText}
                  </Text>
                )}

                {helper && !hasError && (
                  <Text as="span" id={`${name}-helper`} className="form__helper">
                    {helper}
                  </Text>
                )}
              </Box>
            );
          }

          // (3) INPUTS GENÉRICOS: text | password | email | number
          const computedType = t === "password" && showPasswords[name] ? "text" : t;
          const value = values[name] ?? "";
          const visibleErrorText = showError ? (showError(name) ? errors[name] : "") : errors[name] || "";
          const hasError = !!visibleErrorText;
          const describedBy = hasError ? `${name}-error` : helper ? `${name}-helper` : undefined;

          return (
            <Box key={name} className="form__input-group">
              {/*label*/}
              {showGenericLabels && label && (
                <label
                  htmlFor={name}
                  className={`form__label${required ? " is-required" : ""}`}
                  aria-required={required || undefined}>
                  {label}

                  {/*campo obligatorio*/}
                  {required && (
                    <span className="form__required" aria-hidden="true">
                      *
                    </span>
                  )}
                </label>
              )}

              {/* WRAPPER relativo: input + icono/eye  */}
              <div className={`form__control ${t === "password" ? "form__control--float" : ""}`}>
                <input
                  id={name}
                  name={name}
                  ref={(el) => (inputRefs.current[name] = el)}
                  type={computedType}
                  value={value}
                  onChange={onChange}
                  onBlur={onBlur}
                  onFocus={onFocus ? () => onFocus(name) : undefined}
                  onKeyDown={handleKeyDown(name)}
                  autoFocus={autoFocus}
                  autoComplete={autoComplete || autoCompleteFor(t, name)}
                  placeholder={placeholder}
                  required={required}
                  aria-required={required}
                  min={min}
                  max={max}
                  step={step}
                  className={`form__input ${hasError ? "form__input--error" : ""}`}
                  aria-invalid={hasError}
                  aria-describedby={describedBy}
                />

                {/* Mostrar/ocultar password — alineado en el renglón */}
                {t === "password" && (
                  <Button
                    type="button"
                    onClick={() => togglePassword(name)}
                    className="form__toggle-password btn--icon"
                    variant="ghost"
                    aria-label={showPasswords[name] ? "Ocultar contraseña" : "Mostrar contraseña"}>
                    <FontAwesomeIcon icon={showPasswords[name] ? faEyeSlash : faEye} />
                  </Button>
                )}

                {/* Unidad visual para number */}
                {t === "number" && unit && (
                  <Text as="span" className="form__unit">
                    {unit}
                  </Text>
                )}
              </div>

              {helper && !hasError && (
                <Text as="span" id={`${name}-helper`} className="form__helper">
                  {helper}
                </Text>
              )}

              <Text as="span" id={`${name}-error`} className="form__error">
                {visibleErrorText || " "}
              </Text>
            </Box>
          );
        }
      )}

      {buttonText && ( //renderizado del boton del form por default , propiedades default del boton
        <Box className="form__actions">
          <Button {...submitProps} type="submit">
            <FontAwesomeIcon icon={faPaperPlane} /> {buttonText}
          </Button>
        </Box>
      )}
      {feedbackMessage && (
        <Text
          as="p"
          className={`form__server-error ${isSuccess ? "form__server-success" : ""}`}
          role="alert"
          aria-live="polite">
          {feedbackMessage}
        </Text>
      )}
    </form>
  );
}

export default Form;
