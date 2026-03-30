import axios from "axios";

const RAW_BASE = import.meta.env.VITE_API_BASE_URL;
if (!RAW_BASE) throw new Error("VITE_API_BASE_URL no está definido en .env");

const BASE_URL = RAW_BASE.replace(/\/+$/, "");

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, application/problem+json",
  },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

function normalizeAxiosError(error) {
  if (error.code === "ECONNABORTED") {
    return {
      code: "TIMEOUT",
      status: 0,
      message: "La solicitud tardó demasiado. Intentá nuevamente.",
    };
  }

  if (!error.response) {
    return {
      code: "NETWORK",
      status: 0,
      message: "No pudimos conectar con el servidor. Intentá más tarde.",
    };
  }

  const { status, data, config } = error.response;
  const url = config?.url || "";
  const isLogin = /\/auth\/login\b/i.test(url);

  if (isLogin && (status === 401 || status === 403)) {
    return {
      code: "INVALID_CREDENTIALS",
      status,
      message: "Usuario o contraseña incorrectos.",
    };
  }

  if (status === 401 && (data?.message || "").toLowerCase().includes("invalid")) {
    return {
      code: "INVALID_CREDENTIALS",
      status,
      message: "Usuario o contraseña incorrectos.",
    };
  }

  if (status === 401 || status === 403) {
    return {
      code: "UNAUTHORIZED",
      status,
      message: "Tu sesión no es válida o expiró. Iniciá sesión nuevamente.",
    };
  }

  if (status === 409) {
    const msg = data?.message || data?.mensaje || "Ya existe un registro con esos datos.";
    return {
      code: "CONFLICT",
      status,
      message: msg,
    };
  }

  if (status === 422 || status === 400) {
    const fieldErrors = data?.errors || data?.error?.details || data?.validationErrors || null;

    const msg = data?.message || data.mensaje || "Hay errores en el formulario.";
    return {
      code: "VALIDATION",
      status,
      message: msg,
      fieldErrors,
    };
  }

  if (status >= 500) {
    return {
      code: "SERVER",
      status,
      message: "No pudimos procesar tu solicitud. Intentá más tarde.",
    };
  }

  const msg = data?.message || data?.mensaje || "Ocurrió un error inesperado.";
  return {
    code: "UNKNOWN",
    status,
    message: msg,
  };
}

api.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(normalizeAxiosError(err))
);

export { api };
export default api;
