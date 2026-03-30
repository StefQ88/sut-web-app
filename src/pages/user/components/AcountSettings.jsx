import { useState } from "react";
import { updateCurrentUser, changePassword } from "../../../services/auth";
import { Form, Button, Text } from "../../../components/ui";

export default function AccountSettings({ user, active, onDelete, onNavigateProgress, onMessage }) {
  const [formData, setFormData] = useState({
    firstName: user.firstName || "",
    surName: user.surName || "",
    userName: user.userName || "",
    email: user.email || "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitProfile = async (e) => {
    e.preventDefault();
    const hasChanges = Object.keys(formData).some((key) => {
      if(["oldPassword", "newPassword", "confirmPassword"].includes(key)) return false;
      const newValue = formData[key]?.trim() || "";
      const currentValue = (user[key] || "").trim();
      return newValue !== currentValue;
    });

    if (!hasChanges) {
      onMessage("No hay cambios para actualizar.");
      return;
    }
    try {
      await updateCurrentUser(formData);
      onMessage("Perfil actualizado con éxito.");
    } catch (error) {
      onMessage("Error al actualizar el perfil.");
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await changePassword({
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword,
        confirmPassword: formData.confirmPassword,
      });
      onMessage("Contraseña actualizada correctamente.");
      setFormData((prev) => ({
        ...prev,
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
    } catch (error) {
      onMessage(error.message);
    }
  };

  return (
    <div className="accountSettings">
      {active === "perfil" && (
        <>
          <h3>Actualizar Datos del Perfil</h3>
          <Form
            onSubmit={handleSubmitProfile}
            values={formData}
            onChange={handleChange}
            showGenericLabels={true}
            inputsArray={[
              { name: "firstName", type: "text", placeholder: "Nombre", label: "Nombre" },
              { name: "surName", type: "text", placeholder: "Apellido", label: "Apellido" },
              { name: "userName", type: "text", placeholder: "Usuario", label: "Usuario" },
              { name: "email", type: "email", placeholder: "Correo electrónico", label: "Correo" },
            ]}
            buttonText="Guardar Cambios"
          />
        </>
      )}

      {active === "password" && (
        <>
          <h3>Cambiar Contraseña</h3>
          <Form
            onSubmit={handleChangePassword}
            values={formData}
            onChange={handleChange}
            inputsArray={[
              { name: "oldPassword", type: "password", placeholder: "Contraseña actual" },
              { name: "newPassword", type: "password", placeholder: "Nueva contraseña" },
              { name: "confirmPassword", type: "password", placeholder: "Confirmar nueva contraseña" },
            ]}
            buttonText="Actualizar Contraseña"
          />
        </>
      )}

      {/* {active === "progress" && (
        <>
          <h3>Progreso del Usuario</h3>
          <Button color="primary" onClick={onNavigateProgress}>
            Ver progreso
          </Button>
        </>
      )} */}

      {active === "delete" && (
        <>
          <h3>Eliminar Cuenta</h3>
          <Text className="danger-text">Esta acción es irreversible.</Text>
          <Button color="danger" onClick={onDelete}>
            Eliminar mi cuenta
          </Button>
        </>
      )}
    </div>
  );
}
