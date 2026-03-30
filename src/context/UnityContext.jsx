import { createContext } from "react";

export const UnityContext = createContext({
  ready: false,
  progress: 0,
  error: null,
  attachCanvas: () => {},
  loadScene: () => {},
  disposeUnity: () => {},
  unityRef: { current: null },
});
