import AppRoutes from "./routes/AppRoutes";
import "./styles/main.scss";

import { TimerProvider, UnityProvider } from "./context";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <TimerProvider>
        <UnityProvider>
          <AppRoutes />
        </UnityProvider>
      </TimerProvider>
    </BrowserRouter>
  );
}

export default App;
