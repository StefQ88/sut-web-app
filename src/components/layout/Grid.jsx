import { Box } from "../layout";

function Grid({ children, className = "", ...rest }) {
  return (
    <Box className={`grid ${className}`} {...rest}>
      {children}
    </Box>
  );
}

export default Grid;
