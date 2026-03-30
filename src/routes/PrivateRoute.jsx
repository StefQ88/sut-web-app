import { Navigate, Outlet } from "react-router-dom";
import useCurrentUser from "../hooks/useCurrentUser";

export default function PrivateRoute({ redirectTo = "/ingreso" }) {
  const { loading, hasToken } = useCurrentUser();

  if (loading) return null;

  return hasToken ? <Outlet /> : <Navigate to={redirectTo} replace state={{ reason: "session" }} />;
}
