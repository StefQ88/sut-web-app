import { Text, Card, Button } from "../../../components/ui";
import { Box } from "../../../components/layout";

export default function Controls({ actions = [], onClose }) {
  const defaultActions = [
    { key: "E", desc: "Acoplar" },
    { key: "Q", desc: "Desacoplar" },
    { key: "X", desc: "Aumentar marcha" },
    { key: "Z", desc: "Disminuir marcha" },
    { key: "Esp", desc: "Freno de mano" },
    { key: "Cam", desc: "Click derecho + mouse" },
    { key: "C", desc: "Reiniciar vehículo" },
  ];

  const moduleActions = Array.isArray(actions) ? actions : [];
  const list = [...defaultActions, ...moduleActions];

  return (
    <Card variant={["panel-static", "centered"]} className="controls-panel">
      {onClose && (
        <button className="controls-panel__close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>
      )}

      {/* Movimiento */}
      <Text as="h3" className="controls-panel__keys">
        Movimiento
      </Text>

      <Box className="controls-panel__group">
        <Box className="controls-panel__keys">
          <Box className="controls-panel__row">
            <span className="key">W</span>
          </Box>
          <Box className="controls-panel__row">
            <span className="key">A</span>
            <span className="key">S</span>
            <span className="key">D</span>
          </Box>
        </Box>
      </Box>

      {/* Acciones */}
      <Box className="controls-panel__section">
        <Text as="h3" className="controls-panel__actions">
          Acciones
        </Text>

        {list.map((c) => (
          <Box key={c.key} className="controls-panel__action">
            <span className="key">{c.key}</span>
            <Text as="span">{c.desc}</Text>
          </Box>
        ))}
      </Box>
    </Card>
  );
}
