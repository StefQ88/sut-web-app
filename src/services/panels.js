import api from "../api/axios";

export async function createPanels(payload) {
  const { data } = await api.post("/api/paneles-control", payload);
  return data;
}
