import loaderSvg from "../../assets/loader.svg";

export default function Loader({ text = "Cargando módulos...", size = "md", className = "" }) {
  const classes = ["loader", `loader--${size}`, className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <img src={loaderSvg} alt="Cargando..." className="loader__icon" />
      <p className="loader__text">{text}</p>
    </div>
  );
}
