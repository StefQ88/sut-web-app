import api from "../api/axios";

export const getFeedback = async (userId, moduloId) => {
  try {
    const response = await api.get(`/api/evaluaciones/feedback/usuario/${userId}/modulo/${moduloId}`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener feedback:", error);
    throw error;
  }
};
