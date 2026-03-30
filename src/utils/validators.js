export const isEmail = (value) => typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Username: 3–20 caracteres, letras/números/._-
export const isUsername = (value) => typeof value === "string" && /^[a-zA-Z0-9._-]{3,20}$/.test(value);

// Password: mínimo 6, con letras y números
export const isPassword = (value) => typeof value === "string" && /^(?=.*[A-Za-z])(?=.*\d)[^\s]{6,}$/.test(value);

export const isValidName = (value) => {
  if (!value) return false;

  const trimmed = value.trim();

  if (trimmed.length !== value.length) return false;

  if (trimmed.length < 3 || trimmed.length > 20) return false;

  const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+(?: [A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)*$/;

  return nameRegex.test(trimmed);
};
