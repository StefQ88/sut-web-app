import { Box } from "../layout";
import { Button, Text } from "../ui";

export default function Card({
  image = "",
  title = "",
  titlePosition = "header",
  description = "",
  status = "",
  statusLabel = "",
  practiceBadge = null,
  disabled = false,
  className = "",
  variant = "",
  children,
  hideButton = true,
  buttonText = null,
  onButtonClick = undefined,
  buttonVariant = "solid",
  buttonColor = "primary",
  buttonSize = "md",
  buttonClassName = "",
  ...rest
}) {
  let classes = "card";

  const variants = Array.isArray(variant) ? variant : String(variant).trim().split(/\s+/).filter(Boolean);

  if (variants.length) {
    classes += " " + variants.map((v) => `card--${v}`).join(" ");
  }

  if (disabled) classes += " card--disabled";
  if (className) classes += ` ${className}`;

  const showAction = !hideButton && typeof onButtonClick === "function" && !!buttonText;

  const statusCode = typeof status === "string" ? status.trim().toLowerCase() : "";

  return (
    <Box className={classes} aria-disabled={disabled} {...rest}>
      {/* Badge de PRÁCTICA (izquierda) */}
      {practiceBadge?.label && (
        <span
          className="card__status card__status--left card__status--outline"
          data-variant={practiceBadge.code}
          title={practiceBadge.label}>
          {practiceBadge.label}
        </span>
      )}

      {/* Badge de ESTADO (derecha) */}
      {!!statusCode && (
        <span className="card__status card__status--right" data-status={statusCode} title={statusLabel || statusCode}>
          {statusLabel || statusCode}
        </span>
      )}

      <Box className="card__main">
        {!!title && titlePosition === "header" && (
          <Box className="card__header">
            <Text as="h3" className="card__title">
              {title}
            </Text>
          </Box>
        )}

        {!!image && (
          <Box className="card__media">
            <img className="card__image" src={image} alt={title || "Imagen"} loading="lazy" />
          </Box>
        )}

        {/* CONTENT */}
        <Box className="card__content">
          {!!title && titlePosition === "content" && (
            <Text as="h3" className="card__title">
              {title}
            </Text>
          )}
          {!!description && <Text className="card__description">{description}</Text>}
          {children}
        </Box>
      </Box>

      {showAction && (
        <Box className="card__actions">
          <Button
            variant={buttonVariant}
            color={buttonColor}
            size={buttonSize}
            className={buttonClassName}
            onClick={disabled ? undefined : onButtonClick}
            disabled={disabled}>
            {buttonText}
          </Button>
        </Box>
      )}
    </Box>
  );
}
