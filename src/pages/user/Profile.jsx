import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../../hooks";
import { deleteCurrentUser, updateCurrentUser } from "../../services/auth";
import { clearUser } from "../../utils/session";

import UserSidebar from "./components/UserSidebar";
import AccountSettings from "./components/AcountSettings";

import "../../styles/pages/_profile.scss";
import { Box, Container, Grid } from "../../components/layout";
import { Card, Text } from "../../components/ui";

export default function Profile() {
  const navigate = useNavigate();
  const { user, loading } = useCurrentUser();
  const [activeSection, setActiveSection] = useState("perfil");
  const [message, setMessage] = useState("");

  const handleDelete = async () => {
    if (!window.confirm("¿Seguro que quieres eliminar tu cuenta? Esta acción no se puede deshacer.")) return;
    try {
      await deleteCurrentUser();
      localStorage.removeItem("authToken");
      clearUser();
      sessionStorage.clear();
      navigate("/ingreso", { replace: true });
    } catch (error) {
      setMessage(error?.mensaje || "Error al eliminar la cuenta.");
    }
  };

  if (loading) return <div className="profile__loading">Cargando...</div>;
  if (!user) return <div>No hay usuario autenticado.</div>;

  return (
    <Container className="profile container--pad-x-sm container--full">
      <Card variant={["panel-static"]} className="profile__card">
        <Grid className="grid--gap-md profile__grid">
          {/* Columna izquierda*/}
          <Box className="col-12 col-lg-4 profile__sidebar">
            <UserSidebar className="user-sidebar" active={activeSection} onSelect={setActiveSection} />
          </Box>

          {/* Columna derecha*/}
          <Box className="col-12 col-lg-8 profile__content">
            <AccountSettings
              user={user}
              active={activeSection}
              onDelete={handleDelete}
              onNavigateProgress={() => navigate("/progress")}
              onMessage={setMessage}
            />

            {message && (
              <Text as="p" className="profile__message">
                {message}
              </Text>
            )}
          </Box>
        </Grid>
      </Card>
    </Container>
  );
}
