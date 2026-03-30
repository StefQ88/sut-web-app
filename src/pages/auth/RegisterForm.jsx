// src/pages/RegisterPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button, Card, Text, Form } from "../../components/ui";
import { Box, Container, Grid, Section } from "../../components/layout";
import { useForm } from "../../hooks";
import { registerUser } from "../../services";
import { registerValidations } from "../../validations";

const registerInputs = [
  {
    name: "username",
    label: "Usuario",
    type: "text",
    placeholder: "Ej: juanperez_93",
    autoComplete: "username",
    helper: "Entre 3 y 20 caracteres. Solo letras, números, guion o guion bajo.",
    required: true,
  },
  {
    name: "firstName",
    label: "Nombre",
    type: "text",
    placeholder: "Ej: Juan",
    autoComplete: "given-name",
    helper: "Debe tener al menos 3 letras.",
    required: true,
  },
  {
    name: "surName",
    label: "Apellido",
    type: "text",
    placeholder: "Ej: Pérez",
    autoComplete: "family-name",
    helper: "Debe tener al menos 3 letras.",
    required: true,
  },
  {
    name: "email",
    label: "Correo electrónico",
    type: "email",
    placeholder: "Ej: usuario@dominio.com",
    autoComplete: "email",
    helper: "Usá un formato válido (nombre@dominio.com).",
    required: true,
  },
  {
    name: "password",
    label: "Contraseña",
    type: "password",
    placeholder: "********",
    autoComplete: "new-password",
    helper: "Mínimo 6 caracteres, con al menos una letra y un número.",
    required: true,
  },
];

const initialFormValues = {
  firstName: "",
  surName: "",
  username: "",
  email: "",
  password: "",
  remember: false,
};

export default function RegisterPage() {
  const navigate = useNavigate();

  //hook useFrom
  const { values, errors, onChange, onBlur, onSubmit, resetForm, setFieldErrors, showError } = useForm(
    initialFormValues,
    registerValidations
  );

  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Para QA automatizado: exponer el último código de error sin mostrarlo en UI
  const [lastErrorCode, setLastErrorCode] = useState(null);

  // limpiar mensaje al escribir
  useEffect(() => {
    if (feedbackMessage) {
      setFeedbackMessage("");
      setIsSuccess(false);
    }
  }, [values.firstName, values.surName, values.username, values.email, values.password]);

  const handleSubmit = (e) =>
    onSubmit(e, async (vals) => {
      if (isSubmitting) return;

      setIsSubmitting(true);
      setIsSuccess(false);
      setFeedbackMessage("");

      try {
        const resp = await registerUser(vals);

        const user = resp?.user ?? null;
        if (!user) {
          throw { code: "NO_USER", status: 0, message: "No se pudo completar el registro." };
        }

        // Éxito
        setIsSuccess(true);
        setFeedbackMessage(resp?.raw?.mensaje || "¡Usuario registrado correctamente!");

        // Navegar después de un pequeño delay
        setTimeout(() => {
          resetForm();
          navigate("/intro", { state: { user } });
        }, 1200);
      } catch (err) {
        //  normalizado por axios.js
        setLastErrorCode(err?.code || null);

        if (err?.code === "VALIDATION" && err?.fieldErrors && typeof err.fieldErrors === "object") {
          const map = {
            UserName: "username",
            FirstName: "firstName",
            SurName: "surName",
            LastName: "surName",
            Email: "email",
            Password: "password",
          };

          const fieldErrors = Object.fromEntries(
            Object.entries(err.fieldErrors).map(([k, v]) => {
              const name = map[k] || k;
              const msg = Array.isArray(v) ? String(v[0]) : String(v ?? "");
              return [name, msg];
            })
          );

          setFieldErrors(fieldErrors);
          setIsSuccess(false);
          setFeedbackMessage("");
        } else {
          // TIMEOUT, NETWORK, CONFLICT, SERVER, UNKNOWN, etc.
          const friendly =
            err?.code === "TIMEOUT"
              ? "La solicitud tardó demasiado (15 s). Revisá tu conexión o intentá nuevamente."
              : err?.message || "No pudimos procesar tu registro. Intentá nuevamente.";

          // Cualquier otro error normalizado (CONFLICT, SERVER, NETWORK, TIMEOUT, etc.)
          setIsSuccess(false);
          // setFeedbackMessage(err?.message || "No pudimos procesar tu registro. Intentá nuevamente.");

          setFeedbackMessage(friendly);
        }
      } finally {
        setIsSubmitting(false);
      }
    });

  return (
    <Container className="container--full auth auth--register">
      <Section id="register" layout="stack">
        <Card variant={["panel-static", "content-flush"]} className="card--floating auth-card" hideButton>
          <Grid as="section" className="grid grid--gap-md auth-grid">
            {/* Izquierda */}
            <Box className="col-12 col-lg-7 auth-media">
              <img src="/images/auth.jpg" alt="Workspace" className="auth-media__img" />
              <Box className="auth-card__sut">SUT</Box>
            </Box>

            {/* Derecha */}
            <Box className="col-12 col-lg-5 auth-card__right">
              <Text as="h2" className="auth-card__welcome">
                Crear cuenta
              </Text>

              <Box className="auth-card__form" onFocusCapture={() => feedbackMessage && setFeedbackMessage("")}>
                <Form
                  onSubmit={handleSubmit}
                  className="form"
                  values={values}
                  onChange={onChange}
                  onBlur={onBlur}
                  errors={errors}
                  showError={showError}
                  feedbackMessage={feedbackMessage}
                  isSuccess={isSuccess}
                  buttonText={isSubmitting ? "Creando..." : "Registrarme"}
                  inputsArray={registerInputs}
                  showGenericLabels={true}
                  submitProps={{
                    type: "submit",
                    variant: "solid",
                    color: "primary",
                    size: "md",
                    block: true,
                    className: "btn--block auth-card__submit",
                    disabled: isSubmitting,
                  }}
                />
              </Box>

              <Box className="auth-card__links">
                <Text as="p">¿Ya tenés cuenta?</Text>
                <Button variant="link" color="primary" size="md" type="button" onClick={() => navigate("/ingreso")}>
                  Iniciar sesión
                </Button>
              </Box>
            </Box>
          </Grid>
        </Card>
      </Section>
    </Container>
  );
}
