import { useEffect, useState } from "react";
import { api } from "../api";

const readCachedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

export default function useCurrentUser() {
  const initialHasToken = !!localStorage.getItem("authToken");
  const [hasToken, setHasToken] = useState(initialHasToken);
  const [user, setUser] = useState(readCachedUser());
  const [loading, setLoading] = useState(initialHasToken);

  useEffect(() => {
    if (!hasToken) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const { data } = await api.get("/auth/me");
        if (data) {
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data));
        }
      } catch (err) {
        const status = err?.response?.status ?? 0;

        if (status === 401 || status === 403 || status === 0) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          setUser(null);
          setHasToken(false);
        }

        console.warn("/auth/me falló:", err?.message || status);
      } finally {
        setLoading(false);
      }
    })();
  }, [hasToken]);

  return { user, loading, hasToken };
}
