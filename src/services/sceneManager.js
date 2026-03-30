import api from "../api/axios";

export const saveScene = async (payload) => {
  const { data } = await api.post("/api/escena/", payload);
  return data;
};

export const getScene = async (usuarioId, moduloId) => {
  try {
    const { data } = await api.get(`/api/escena/${usuarioId}/${moduloId}`);
    return data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log("[getScene] Escena no encontrada  para el nuevo usuario (404).");
      return null;
    }
    console.error("[getScene] Error obteniendo la escena:", error);
    throw error;
  }
};

export const deleteScene = async (idUsuario, idModulo) => {
  const { data } = await api.delete(`/api/escena/${idUsuario}/${idModulo}`);
  return data;
};
