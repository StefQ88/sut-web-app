const KEY = "currentUser";

export function saveUser(userFromApi) {
  if (!userFromApi || typeof userFromApi !== "object") return;

  const id = Number(userFromApi.id);

  if (!Number.isFinite(id)) {
    console.warn("[session/saveUser] ID inválido:", userFromApi);
    return;
  }

  const toStore = {
    id,
    userName: userFromApi.userName,
    firstName: userFromApi.firstName,
    surName: userFromApi.surName,
    email: userFromApi.email,
  };

  try {
    localStorage.setItem(KEY, JSON.stringify(toStore));
  } catch (error) {
    console.error("[session/saveUser] error al guardar:", error);
  }
}

export function loadUser() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getUserId() {
  const user = loadUser();
  if (!user) return null;
  const id = Number(user.id);
  return Number.isFinite(id) ? id : null;
}

export function clearUser() {
  try {
    localStorage.removeItem(KEY);
  } catch (err) {
    console.error("[session/clearUser] error al eliminar:", err);
  }
}

export function isLoggedIn() {
  return getUserId() != null;
}
