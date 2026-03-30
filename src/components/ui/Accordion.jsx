import { useEffect, useId, useState } from "react";
import { Box } from "../layout";
import { Text, Button } from "../ui";

export default function Accordion({
  id,
  title,
  icon = null,
  defaultOpen = false,
  openOnHash = true,
  children,
  className = "",
}) {
  const [open, setOpen] = useState(defaultOpen);
  const generatedId = useId();
  const sectionId = id || `acc-${generatedId}`;

  // ancla (#)
  useEffect(() => {
    if (!openOnHash) return;
    const hash = window.location.hash.replace("#", "");
    if (hash === sectionId) {
      setOpen(true);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
    }
  }, [sectionId, openOnHash]);

  return (
    <Box
      as="section"
      id={sectionId}
      className={`accordion ${open ? "is-open" : ""} ${className}`.trim()}
      style={{ scrollMarginTop: "80px" }}>
      <Box className="accordion__header">
        <Button
          variant="ghost"
          size="lg"
          className="accordion__trigger"
          onClick={() => setOpen(!open)}
          aria-expanded={open}>
          {icon && <span className="accordion__icon">{icon}</span>}
          <Text as="h3" className="accordion__title">
            {title}
          </Text>
          <span className="accordion__arrow">{open ? "▴" : "▾"}</span>
        </Button>
      </Box>

      {open && <Box className="accordion__content">{children}</Box>}
    </Box>
  );
}
