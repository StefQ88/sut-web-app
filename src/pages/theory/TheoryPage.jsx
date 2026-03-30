// src/pages/theory/TheoryPage.jsx
import { useEffect, useMemo, useState } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { Container, Box } from "../../components/layout";
import { Text, Button } from "../../components/ui";

// marcar la sección y ver el tiempo
import { SectionMarker } from "../../components/ui";
import TimerDisplay from "../../components/ui/TimerDisplay";
import { SECTIONS } from "../../context";
import { useTimer } from "../../hooks";

// Carga dinámica de la página de teoría
const theoryModules = import.meta.glob("/src/content/theory/*.jsx");

export default function TheoryPage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { switchSection } = useTimer();

  // ===========
  // CONTEXTO / RUTAS
  // ===========
  const qs = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const cameFrom = (qs.get("from") || location.state?.from || "sala").toLowerCase();

  const isUnderPanelRoute = location.pathname.startsWith(`/panel/${slug}/`);

  useEffect(() => {
    if (isUnderPanelRoute) {
      switchSection(SECTIONS.TEORICO);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUnderPanelRoute]);

  const showTopToolbar = isUnderPanelRoute || cameFrom === "panel";
  const showBottomCTA = !isUnderPanelRoute && cameFrom !== "panel";

  // ===========
  // CARGA DINÁMICA DE TEORÍA
  // ===========
  const theoryFilePath = `/src/content/theory/${slug}.jsx`;
  const importTheoryComponent = theoryModules[theoryFilePath];

  const [TheoryComponent, setTheoryComponent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setError(null);
    setTheoryComponent(null);

    if (!importTheoryComponent) {
      setError(`No existe el archivo de teoría para "${slug}" (${theoryFilePath}).`);
      return;
    }

    importTheoryComponent()
      .then((mod) => {
        if (!active) return;
        const Comp = mod?.default || mod;
        if (typeof Comp !== "function") {
          setError(`El módulo "${theoryFilePath}" no exporta un componente React por defecto.`);
          return;
        }
        setTheoryComponent(() => Comp);
      })
      .catch((e) => active && setError(e?.message || "Error cargando la teoría."));

    return () => {
      active = false;
    };
  }, [importTheoryComponent, theoryFilePath, slug]);

  // #ancla tras cargar el componente
  useEffect(() => {
    if (!TheoryComponent) return;
    const anchorId = location.hash?.slice(1);
    if (anchorId) {
      requestAnimationFrame(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [TheoryComponent, location.hash]);

  // Navegación de retorno (si estoy anidado, subo un nivel; si no, voy al panel)
  const panelHref = `/panel/${encodeURIComponent(slug)}`;
  const handleReturnToPanel = () => {
    if (isUnderPanelRoute) {
      switchSection(SECTIONS.PANEL);
      navigate("..", { relative: "path" });
    } else {
      switchSection(SECTIONS.PANEL);
      navigate(panelHref);
    }
  };

  return (
    <Container className="container--pad-x-sm theory" data-module={slug}>
      {showTopToolbar && <SectionMarker section={SECTIONS.TEORICO} />}

      {/* Barra superior: botón "Retornar al panel" + cronómetro en vivo */}
      {showTopToolbar && (
        <Box className="theory__toolbar" style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Text as="span" aria-live="polite" className="theory__timer">
            <TimerDisplay />
          </Text>

          <Button type="button" onClick={handleReturnToPanel} variant="solid" color="themed" size="sm">
            Retornar al panel
          </Button>
        </Box>
      )}

      {error && (
        <Text as="p" className="text-error">
          {error}
        </Text>
      )}

      {!TheoryComponent && !error ? (
        <Text as="p">Cargando…</Text>
      ) : (
        TheoryComponent && (
          <>
            {/* Render de teoría .jsx */}
            <TheoryComponent location={location} />

            {/* CTA inferior (cuando NO estoy viniendo del panel) */}
            {showBottomCTA && (
              <Box className="theory__footer-cta">
                <Box className="cta-buttons grid grid--gap-md grid--center">
                  <Button as={Link} to="/sala" variant="outline" size="md" className="btn--wide">
                    Volver a la sala
                  </Button>

                  <Button
                    as={Link}
                    to={panelHref}
                    state={{ from: "teoria" }}
                    variant="solid"
                    color="themed"
                    size="md"
                    className="btn--wide">
                    Comenzar módulo
                  </Button>
                </Box>
              </Box>
            )}
          </>
        )
      )}
    </Container>
  );
}
