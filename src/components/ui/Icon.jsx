import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleInfo,
  faCircleQuestion,
  faDroplet,
  faChartLine,
  faClock,
  faScissors,
  faRecycle,
  faLeaf,
  faLayerGroup,
  faSeedling,
  faRepeat,
  faRulerCombined,
  faArrowDown,
  faChartSimple,
  faShuffle,
  faHammer,
  faArrowUp,
  faCircle,
  faGear,
  faWaveSquare,
  faGauge,
  faSliders,
  faCircleCheck,
  faCircleXmark,
  faShield,
  faCheck,
  faGasPump,
  faLightbulb,
  faClose,
} from "@fortawesome/free-solid-svg-icons";

// Diccionario de íconos
const icons = {
  info: faCircleInfo,
  question: faCircleQuestion,
  droplet: faDroplet,
  chart: faChartLine,
  clock: faClock,
  scissors: faScissors,
  recycle: faRecycle,
  leaf: faLeaf,
  layer: faLayerGroup,
  seedling: faSeedling,
  repeat: faRepeat,
  ruler: faRulerCombined,
  arrow: faArrowDown,
  "chart-simple": faChartSimple,
  shuffle: faShuffle,
  hammer: faHammer,
  "arrow-up": faArrowUp,
  circle: faCircle,
  gear: faGear,
  "wave-square": faWaveSquare,
  gauge: faGauge,
  sliders: faSliders,
  "circle-check": faCircleCheck,
  "circle-xmark": faCircleXmark,
  shield: faShield,
  check: faCheck,
  gas: faGasPump,
  lightbulb: faLightbulb,
  close: faClose,
};

export default function Icon({ name, size = "md", themed = false, className = "", ...rest }) {
  const icon = icons[name];
  if (!icon) return null;

  const classes = ["icon", size && `icon--${size}`, themed && "icon--module", className].filter(Boolean).join(" ");

  return <FontAwesomeIcon icon={icon} className={classes} aria-hidden="true" {...rest} />;
}
