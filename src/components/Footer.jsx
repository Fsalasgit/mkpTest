// src/components/Footer.jsx
import React from "react";
import { Container } from "react-bootstrap";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer mt-4">
      <Container className="text-center py-3">
        <small className="text-muted">
          © {new Date().getFullYear()} Makeup Studio · Maquillaje & peinados
        </small>
      </Container>
    </footer>
  );
}

export default Footer;
