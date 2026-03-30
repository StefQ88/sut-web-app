import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Box, Container } from "../components/layout";
import { Button, Text } from "../components/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";

import useTimer from "../hooks/useTimer";
import { logoutService } from "../services/auth";

function Header() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { reset } = useTimer();

  useEffect(() => {
    const closeMenu = () => setIsUserMenuOpen(false);
    if (isUserMenuOpen) document.addEventListener("click", closeMenu);
    return () => document.removeEventListener("click", closeMenu);
  }, [isUserMenuOpen]);

  const handleLogout = async () => {
    try {
      reset();
      await logoutService();
      setIsUserMenuOpen(false);
      navigate("/ingreso", { replace: true });
    } catch (err) {
      console.error("[logout] error:", err);
    }
  };

  return (
    <Box as="header" className="header" role="banner">
      <Container className="header__container container--fluid">
        <NavLink to="/intro" className="header__brand" aria-label="Inicio SUT">
          <Text as="span" className="header__title">
            Sut
          </Text>
        </NavLink>

        <Box as="nav" className="header__nav" role="navigation">
          <ul>
            <li>
              <NavLink to="/intro" className={({ isActive }) => `header__link ${isActive ? "is-active" : ""}`}>
                Intro
              </NavLink>
            </li>
            <li>
              <NavLink to="/sala" className={({ isActive }) => `header__link ${isActive ? "is-active" : ""}`}>
                Sala
              </NavLink>
            </li>

            <li className="user-menu">
              <Button
                type="button"
                variant="link"
                className="header__link btn--inline"
                aria-haspopup="menu"
                aria-expanded={isUserMenuOpen}
                aria-controls="user-menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsUserMenuOpen((prev) => !prev);
                }}>
                <FontAwesomeIcon icon={faCircleUser} /> Perfil
              </Button>

              {isUserMenuOpen && (
                <Box className="user-dropdown" id="user-menu" role="menu" onClick={(e) => e.stopPropagation()}>
                  <ul>
                    <li role="menuitem">
                      <NavLink to="/perfil">Mis datos</NavLink>
                    </li>
                    <li role="menuitem">
                      <NavLink to="/progress">Mi progreso</NavLink>
                    </li>
                  </ul>
                </Box>
              )}
            </li>

            <li>
              <Button type="button" variant="link" className="header__link btn--inline" onClick={handleLogout}>
                Salir
              </Button>
            </li>
          </ul>
        </Box>
      </Container>
    </Box>
  );
}

export default Header;
