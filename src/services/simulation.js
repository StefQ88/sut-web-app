import api from "../api/axios";

export const createSimulation = async (payload) => {
  const { data } = await api.post("/api/simulaciones/", payload);
  return data;
};
