import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

/** Envuelve un componente y si no hay login te manda a /login */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}
