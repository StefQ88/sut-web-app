// src/hooks/useProgress.js
import { useEffect, useState } from "react";
import { loadModuleStatesByUser } from "../services";

export default function useProgress(userId) {
  const [loading, setLoading] = useState(true); // si está cargando
  const [moduleStates, setModuleStates] = useState([]); // datos que trae la API

  useEffect(() => {
    // si no hay usuario, no pedimos nada
    if (!userId) {
      setModuleStates([]);
      setLoading(false);
      return;
    }

    // si hay usuario, arrancamos la carga
    setLoading(true);

    // función interna asincrona para pedir los datos al back
    async function fetchData() {
      try {
        // pedimos los datos al back
        const data = await loadModuleStatesByUser(userId);

        // guarda en el estado de React
        setModuleStates(data);
      } catch (error) {
        // si hay error, dejamos la lista vacía
        setModuleStates([]);
      } finally {
        // en cualquier caso, terminamos de cargar
        setLoading(false);
      }
    }

    // ejecuta la función
    fetchData();

    // este efecto corre cada vez que cambia userId
  }, [userId]);

  // devolvemos los valores al componente
  return { loading, moduleStates };
}
