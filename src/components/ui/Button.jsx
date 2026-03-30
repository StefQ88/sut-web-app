export default function Button({
  as: As = "button",
  type = "button",
  variant = "solid",
  color = null,
  size = "md",
  block = false,
  className = "",
  ...rest
}) {
  const mods = [
    "btn",
    variant && `btn--${variant}`,
    color && `btn--${color}`,
    size && `btn--${size}`,
    block && "btn--block",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <As type={type} className={mods} {...rest} />;
}
