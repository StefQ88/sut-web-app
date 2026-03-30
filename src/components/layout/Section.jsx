import React from "react";
import { Box } from "../layout";
import { Text } from "../ui";

export default function Section({ id, title, intro, layout = "stack", media, children, className = "", ...rest }) {
  const isIntro = id === "intro";
  const TitleTag = isIntro ? "h1" : "h2";
  const titleClass = isIntro ? "theory__h1" : "theory__h2";

  return (
    <Box as="section" id={id} className={`theory__section ${className}`.trim()} data-layout={layout} {...rest}>
      {title && (
        <Text as={TitleTag} className={titleClass}>
          {title}
        </Text>
      )}

      {intro && <Text className="theory__intro">{intro}</Text>}

      {layout === "split" ? (
        <Box className="theory__split">
          <Box as="figure" className="theory__media">
            {typeof media === "string" ? (
              <img src={media} alt="" loading="lazy" decoding="async" />
            ) : React.isValidElement(media) ? (
              media
            ) : null}
          </Box>
          <Box className="theory__content">{children}</Box>
        </Box>
      ) : (
        <Box className="theory__stack">{children}</Box>
      )}
    </Box>
  );
}
