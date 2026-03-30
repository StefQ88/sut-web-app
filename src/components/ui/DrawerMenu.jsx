import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Box from "../layout/Box";
import Text from "../ui/Text";

export default function DrawerMenu({ open = false, onClose, title = "", side = "right", children }) {
  const drawerRef = useRef(null);
  const lastFocusRef = useRef(null);

  // bloquea scroll y maneja foco
  useEffect(() => {
    if (open) {
      lastFocusRef.current = document.activeElement;
      drawerRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      const unityFocus = document.getElementById("unity-focus-root");
      unityFocus?.focus();
      document.body.style.overflow = "";
    }
  }, [open]);

  // ESC para cerrar
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const sideClass = side === "left" ? "drawer--left" : "drawer--right";

  if (!open) return null;

  const mount = document.getElementById("drawer-root") || document.body;

  return createPortal(
    <>
      <Box className={`drawer-overlay ${open ? "is-open" : ""}`} onClick={onClose} aria-hidden={!open} />

      <Box
        as="aside"
        ref={drawerRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        className={`drawer ${sideClass} ${open ? "is-open" : ""}`}>
        <Box as="header" className="drawer__header">
          <Text as="h3" className="drawer__title">
            {title}
          </Text>
        </Box>

        <Box className="drawer__content">{children}</Box>
      </Box>
    </>,
    mount
  );
}
