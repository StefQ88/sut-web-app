// src/hooks/useTimer.jsx
import { useContext } from "react";
import TimerContext from "../context/TimerContext";

const useTimer = () => {
  const ctx = useContext(TimerContext);
  if (ctx === null) {
    throw new Error("useTimer debe usarse dentro de <TimerProvider>");
  }
  return ctx;
};

export default useTimer;
