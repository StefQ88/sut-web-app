import React from "react";

import { Box } from "../layout";
import { Button, Text } from "../ui";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.MODE !== "production") {
      console.error("Error atrapado por ErrorBoundary:", error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box className="error-boundary" padding="md">
          <Text as="h2" variant="title">
            Oops, algo salió mal
          </Text>
          <Text as="p" variant="body">
            {this.state.error?.message || "Ha ocurrido un error inesperado."}
          </Text>
          <Button onClick={this.handleReset}>Reintentar</Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
