// src/pages/LoginPage.jsx
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { Button, Card, Text, Form, Loader } from "../../components/ui";
import { Box, Container, Grid, Section } from "../../components/layout";
import { useForm } from "../../hooks";
import { loginUser } from "../../services";
import { loginValidations } from "../../validations";

const loginInputs = [
  {
    name: "emailOrUsername",
    label: "Usuario / Email",
    type: "text",
    required: true,
    placeholder: "Usuario / Email",
    autoComplete: "username",
    id: "emailOrUsername",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    required: true,
    placeholder: "Contraseña",
    autoComplete: "current-password",
    id: "password",
  },
  { name: "remember", label: "Recordar", type: "checkbox", id: "remember" },
];

const initialValues = { emailOrUsername: "", password: "", remember: false };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { values, errors, onChange, onBlur, onSubmit, resetForm, setValues, setFieldErrors, showError } = useForm(
    initialValues,
    loginValidations
  );

  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  // Mostrar mensaje si redirigió por sesión expirada
  useEffect(() => {
    const byState = location.state?.reason === "session";
    const byQuery = new URLSearchParams(location.search).get("reason") === "session";

    if (byState || byQuery) {
      setFeedbackMessage("Tu sesión no es válida o expiró. Iniciá sesión nuevamente.");
      setIsSuccess(false);
      window.history.replaceState({}, document.title, location.pathname);
    }
  }, [location.state, location.search, location.pathname]);

  // limpiar mensaje general al escribir
  useEffect(() => {
    if (feedbackMessage) {
      setFeedbackMessage("");
      setIsSuccess(false);
    }
  }, [values.emailOrUsername, values.password]);

  // Prefill “Recordar usuario”
  useEffect(() => {
    const remembered = localStorage.getItem("rememberedUser");
    if (remembered) setValues((v) => ({ ...v, emailOrUsername: remembered, remember: true }));
  }, [setValues]);

  // submit
  const handleSubmit = (e) =>
    onSubmit(e, async (vals) => {
      if (isSubmitting) return;

      setIsSubmitting(true);
      setIsSuccess(false);

      try {
        // ejecutar login (devuelve { ok, user, token, raw, identifier })
        const res = await loginUser(vals);
        const user = res?.user ?? null;
        if (!user) throw { code: "NO_USER", status: 0, message: "No se pudo iniciar sesión." };

        // ok
        setIsSuccess(true);
        setFeedbackMessage(res?.raw?.mensaje || "¡Inicio de sesión exitoso!");

        // recordar usuario si corresponde
        const identifier = res?.identifier || "";
        if (vals.remember && identifier) {
          localStorage.setItem("rememberedUser", identifier);
        } else {
          localStorage.removeItem("rememberedUser");
        }

        //mensaje de exito en el form
        await sleep(800);

        //overlay de “Redirigiendo…”
        setShowOverlay(true);

        setTimeout(() => {
          resetForm();
          navigate("/intro", { state: { user }, replace: true });
        }, 700);
      } catch (err) {
        // err viene normalizado por axios.js
        if (err?.code === "VALIDATION" && err?.fieldErrors && typeof err.fieldErrors === "object") {
          const map = {
            UserOrEmail: "emailOrUsername",
            Email: "emailOrUsername",
            UserName: "emailOrUsername",
            Usuario: "emailOrUsername",
            User: "emailOrUsername",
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
          // foco en el primer campo
          document.getElementById("emailOrUsername")?.focus();
        } else {
          // cualquier otro código (UNAUTHORIZED, CONFLICT, SERVER, NETWORK, TIMEOUT, NO_TOKEN, etc.)
          setIsSuccess(false);
          setFeedbackMessage(err?.message || "No se pudo iniciar sesión.");
          document.getElementById("emailOrUsername")?.focus();
        }
      } finally {
        setIsSubmitting(false);
      }
    });

  // Loader
  if (showOverlay) {
    return (
      <div className="overlay overlay--blocking" role="status" aria-live="polite" aria-label="Iniciando sesión">
        <Loader text="Redirigiendo..." size="md" />
      </div>
    );
  }

  return (
    <Container className="container--full auth auth--login">
      <Section id="login" layout="stack">
        <Card variant={["panel-static", "content-flush"]} className="card--floating auth-card" hideButton>
          <Grid as="section" className="grid grid--gap-md auth-grid">
            {/* Izquierda: imagen + SUT */}
            <Box className="col-12 col-lg-7 auth-media">
              <img src="/images/auth.jpg" alt="Workspace" className="auth-media__img" />
              <Box className="auth-card__sut">SUT</Box>
            </Box>

            {/* Derecha: formulario */}
            <Box className="col-12 col-lg-5 auth-card__right">
              <Text as="h2" className="auth-card__welcome">
                Iniciar sesión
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
                  buttonText={isSubmitting ? "Iniciando sesión..." : "Ingresar"}
                  inputsArray={loginInputs}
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
                <Text as="p">¿Aún no tenés cuenta?</Text>
                <Button variant="link" color="primary" size="md" type="button" onClick={() => navigate("/registro")}>
                  Crear cuenta
                </Button>
              </Box>
            </Box>
          </Grid>
        </Card>
      </Section>
    </Container>
  );
}
