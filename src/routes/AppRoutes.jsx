import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import MainLayout from "../layout/MainLayout";

import LoginPage from "../pages/auth/LoginPage";
import RegisterForm from "../pages/auth/RegisterForm";

import Intro from "../pages/intro/Intro";
import Room from "../pages/room/Room";
import TheoryPage from "../pages/theory/TheoryPage";

import ModulePanel from "../pages/panel/ModulePanel";
import PanelMain from "../pages/panel/components/PanelMain";

import Simulator from "../pages/simulation/Simulator";
import FeedbackPage from "../pages/feedback/Feedback";

import Profile from "../pages/user/Profile";
import NotFound from "../pages/common/NotFound";
import Progress from "../pages/Progress/Progress";

import { isLoggedIn } from "../utils";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={isLoggedIn() ? "/intro" : "/ingreso"} replace />} />

      <Route path="/ingreso" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterForm />} />

      {/* privadas */}
      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/intro" element={<Intro />} />
          <Route path="/sala" element={<Room />} />
          <Route path="/teoria/:slug" element={<TheoryPage />} />

          {/* rutas anidadas */}
          <Route path="/panel/:slug" element={<ModulePanel />}>
            <Route index element={<PanelMain />} />
            <Route path="teoria" element={<TheoryPage />} />
          </Route>

          <Route path="/resultado/:slug" element={<FeedbackPage />} />
          <Route path="/simulacion/:slug" element={<Simulator />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/progress" element={<Progress />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
