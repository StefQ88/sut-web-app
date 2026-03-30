import { useEffect } from "react";
import { useTimer } from "../../hooks";

const SectionMarker = ({ section }) => {
  const { switchSection } = useTimer();

  useEffect(() => {
    switchSection(section);
  }, []);

  return null;
};

export default SectionMarker;
