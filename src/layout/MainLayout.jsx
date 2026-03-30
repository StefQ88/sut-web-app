import { Outlet } from "react-router-dom";
import { Box } from "../components/layout";
import Header from "./Header";

export default function MainLayout() {
  return (
    <Box className="site-wrapper">
      <Box as="header" className="site-header">
        <Header />
      </Box>

      <Box as="main" id="main-content">
        <Outlet />
      </Box>

      <Box as="footer" className="site-footer" />
    </Box>
  );
}
