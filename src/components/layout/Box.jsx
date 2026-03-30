import { createElement } from "react";

const boxElements = {
  div: "div",
  main: "main",
  aside: "aside",
  footer: "footer",
  nav: "nav",
  section: "section",
  header: "header",
  article: "article",
};

function Box({ as = "div", className = "", children, ...props }) {
  return createElement(
    boxElements[as] || "div",
    {
      ...props,
      className: `box ${className}`.trim(),
    },
    children
  );
}

export default Box;
