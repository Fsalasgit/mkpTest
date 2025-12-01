// src/components/MainNavbar.jsx
import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "../styles/navbar.css";
import logo from "../assets/logo.png";

function MainNavbar({ activeSection, onChangeSection }) {
  const handleClick = (section, e) => {
    e.preventDefault();
    onChangeSection(section);
  };

  return (
    <Navbar expand="lg" bg="dark" variant="dark" className="custom-navbar">
      <Container>
        <Navbar.Brand
          href="#home"
          onClick={(e) => handleClick("home", e)}
          className="d-flex align-items-center brand-wrapper"
        >
          {/* CAJA CON BACKGROUND EN VEZ DE IMG */}
          <div
            className="brand-logo"
            style={{ backgroundImage: `url(${logo})` }}
          />

          {/* TEXTO SOLO EN PANTALLAS ≥ sm */}
          <span className="brand-text d-none d-sm-inline ms-2">
            Naty Salles · mkp & peinados
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link
              href="#home"
              onClick={(e) => handleClick("home", e)}
              className={activeSection === "home" ? "active" : ""}
            >
              Inicio
            </Nav.Link>
            <Nav.Link
              href="#blog"
              onClick={(e) => handleClick("blog", e)}
              className={activeSection === "blog" ? "active" : ""}
            >
              Blog & Tips
            </Nav.Link>
            <Nav.Link
              href="#galeria"
              onClick={(e) => handleClick("galeria", e)}
              className={activeSection === "galeria" ? "active" : ""}
            >
              Galería
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MainNavbar;
