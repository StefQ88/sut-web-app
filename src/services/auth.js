import api from "../api/axios";
import { saveUser, clearUser } from "../utils";

const S = (v) => (v == null ? "" : String(v));
const s = (v) => S(v).trim();

// Normaliza errores de Axios
function toAppError(err, fallback = "Ocurrió un error. Intenta nuevamente.") {
  const msg = err?.response?.data?.message || err?.response?.data?.error || err?.message || err?.mensaje || fallback;

  const e = new Error(msg);
  e.status = err?.response?.status ?? 0;
  e.code = err?.code || err?.response?.data?.code || "APP_ERROR";
  e.raw = err;
  return e;
}

// Toma JWT del body o del header Authorization
function pickToken(data, headers) {
  const fromBody =
    (data &&
      (data.token ||
        data.accessToken ||
        data.jwt ||
        (data.result && data.result.token) ||
        (data.data && data.data.token))) ||
    "";
  const fromHeader = (headers && (headers.authorization || headers.Authorization)) || "";
  const fromHeaderClean = fromHeader.replace(/^Bearer\s+/i, "");
  return s(fromBody || fromHeaderClean);
}

// Intenta extraer un objeto usuario de la respuesta
function pickUser(data) {
  if (data && typeof data === "object") {
    if (data.user && typeof data.user === "object") return data.user;
    if (data.data && typeof data.data === "object") return data.data.user || data.data;
    return data;
  }
  return null;
}

// LOGIN
export async function loginUser({ emailOrUsername, userOrEmail, password }) {
  const rawId = emailOrUsername ?? userOrEmail ?? "";
  const identifier = s(rawId).toLowerCase();
  const payload = { userOrEmail: s(emailOrUsername ?? userOrEmail), password: S(password) };

  try {
    const { data, headers } = await api.post("/auth/login", payload);
    const token = pickToken(data, headers);
    if (!token) {
      const e = new Error("El login no devolvió token.");
      e.code = "NO_TOKEN";
      e.status = 0;
      throw e;
    }

    localStorage.setItem("authToken", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    const user = pickUser(data);
    if (user) saveUser(user);

    return { ok: true, user, token, raw: data, identifier };
  } catch (err) {
    throw toAppError(err, "No se pudo iniciar sesión. Verifica tus datos.");
  }
}

// OBTENER USUARIO ACTUAL
export async function getCurrentUser() {
  try {
    const { data } = await api.get("/auth/me");
    return data;
  } catch (err) {
    throw toAppError(err, "No se pudo obtener el usuario actual.");
  }
}

// REGISTRO
export async function registerUser(values = {}) {
  const usernameRaw = values.userName ?? values.username;
  const payload = {
    firstName: s(values.firstName ?? ""),
    surName: s(values.surName ?? ""),
    userName: s(usernameRaw ?? "").toLowerCase(),
    email: s(values.email ?? "").toLowerCase(),
    password: S(values.password ?? ""),
  };

  try {
    const { data, headers } = await api.post("/auth/register", payload);

    const token = pickToken(data, headers);
    if (token) {
      localStorage.setItem("authToken", token);
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    //guardo usuario
    const user = pickUser(data);
    if (user) saveUser(user);

    const identifier = payload.email || payload.userName || "";
    return { ok: true, user, token, raw: data, identifier };
  } catch (err) {
    throw toAppError(err, "No se pudo completar el registro.");
  }
}

// LOGOUT
export async function logoutService() {
  try {
    await api.post?.("/auth/logout").catch(() => {});
  } finally {
    try {
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      clearUser();
      delete api.defaults.headers.common["Authorization"];
      sessionStorage.clear();
    } catch {}
  }
}

// ACTUALIZAR PERFIL
export async function updateCurrentUser(values = {}) {
  const payload = {
    firstName: values.firstName ? values.firstName.trim() : undefined,
    surName: values.surName ? values.surName.trim() : undefined,
    userName: values.userName ? values.userName.trim() : undefined,
    email: values.email ? values.email.trim().toLowerCase() : undefined,
  };

  try {
    const { data } = await api.put("/auth/me", payload);
    if (data && data.user) saveUser(data.user);
    return data;
  } catch (err) {
    throw toAppError(err, "No se pudo actualizar el perfil.");
  }
}

// ELIMINAR CUENTA
export async function deleteCurrentUser() {
  try {
    const resp = await api.delete("/auth/me");
    return resp.data;
  } catch (err) {
    throw toAppError(err, "No se pudo eliminar la cuenta.");
  }
}

// CAMBIAR CONTRASEÑA
export async function changePassword(data) {
  try {
    const res = await api.put("/auth/change-password", data);
    return res.data;
  } catch (err) {
    throw toAppError(err, "No se pudo cambiar la contraseña.");
  }
}
