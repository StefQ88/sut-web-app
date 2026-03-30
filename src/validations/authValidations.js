import { isEmail, isUsername, isPassword, isValidName } from "../utils/validators";

// -----------------------------
// Validaciones para Login
// -----------------------------
export const loginValidations = {
  emailOrUsername: {
    validation: (value) => {
      if (!value || !value.trim()) return "Email o usuario obligatorio.";
      if (!(isEmail(value) || isUsername(value))) return "Ingresá un email o usuario válido.";
      return true;
    },
    errorText: "Email o usuario inválido.",
  },
  password: {
    validation: (value) => {
      if (!value) return "La contraseña es obligatoria.";
      return isPassword(value) || "Mínimo 6 caracteres, con letras y números.";
    },
    errorText: "Contraseña inválida.",
  },
};

// -----------------------------
// Validaciones para Registro
// -----------------------------
export const registerValidations = {
  username: {
    validation: (value) => {
      if (!value || !value.trim()) return "El usuario es obligatorio.";
      return isUsername(value) || "Entre 3 y 20 caracteres. Solo letras, números, . - _";
    },
    errorText: "Usuario inválido.",
  },

  //nombre
  firstName: {
    validation: (value) => {
      if (!value || !value.trim()) return "El nombre es obligatorio.";
      return isValidName(value) || "El nombre debe tener entre 3 y 20 letras, sin números ni símbolos.";
    },
    errorText: "Nombre inválido.",
  },

  //apellido
  surName: {
    validation: (value) => {
      if (!value || !value.trim()) return "El apellido es obligatorio.";
      return isValidName(value) || "El apellido debe tener entre 3 y 20 letras, sin números ni símbolos.";
    },
    errorText: "Apellido inválido.",
  },

  //email
  email: {
    validation: (value) => {
      if (!value || !value.trim()) return "El email es obligatorio.";
      return isEmail(value) || "Formato de email inválido.";
    },
    errorText: "Email inválido, usa formato válido.",
  },

  //contraseña
  password: {
    validation: (value) => {
      if (!value) return "La contraseña es obligatoria.";
      return isPassword(value) || "Mínimo 6 caracteres, con al menos una letra y un número, sin espacios.";
    },
    errorText: "Contraseña con formato inválido.",
  },
};
