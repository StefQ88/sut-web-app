export default function Container({ as: Tag = "div", fluid = false, className = "", ...props }) {
  const classes = ["container", fluid && "container--fluid", className].filter(Boolean).join(" ");
  return <Tag className={classes} {...props} />;
}
