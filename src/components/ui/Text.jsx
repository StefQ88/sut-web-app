const textElements = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  p: "p",
  div: "div",
  span: "span",
  b: "b",
  strong: "strong",
  label: "label",
};

function Text({ as = "p", className = "", ...props }) {
  const Tag = textElements[as] || "p";
  return <Tag className={["text", className].filter(Boolean).join(" ")} {...props} />;
}

export default Text;
