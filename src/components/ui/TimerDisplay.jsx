import { useEffect, useState } from "react";
import { useTimer } from "../../hooks";
import { Box } from "../layout";
import { Text } from "../ui";

// helper local para formatear mm:ss
function formatMs(ms) {
  const totalSec = Math.floor(ms / 1000);
  const mm = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const ss = String(totalSec % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export default function TimerDisplay({ className = "", size, labelText = "Tiempo", showLabel = true }) {
  const { isTimerRunning, getSnapshot } = useTimer();
  const [label, setLabel] = useState("00:00");
  const [lastTotal, setLastTotal] = useState(0); // evita renders innecesarios si no cambió

  useEffect(() => {
    // actualización inicial
    const snap = getSnapshot();
    setLabel(formatMs(snap.totalMs));
    setLastTotal(snap.totalMs);

    if (!isTimerRunning) return;

    const id = setInterval(() => {
      const s = getSnapshot();
      if (s.totalMs !== lastTotal) {
        setLabel(formatMs(s.totalMs));
        setLastTotal(s.totalMs);
      }
    }, 250);

    return () => clearInterval(id);
  }, [isTimerRunning, getSnapshot]);

  const sizeClass = size ? ` timer--${size}` : "";
  const rootClass = `timer${sizeClass}${className ? ` ${className}` : ""}`;

  return (
    <Box className={rootClass}>
      <Box className="timer__content">
        {showLabel && (
          <Text as="span" className="timer__label">
            {labelText}
          </Text>
        )}
        <Text as="span" className="timer__value">
          {label}
        </Text>
      </Box>
    </Box>
  );
}
