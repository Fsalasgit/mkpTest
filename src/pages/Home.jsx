// src/pages/Home.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "../styles/hero.css";

function Home() {
  return (
    <section className="section section-hero" id="home">
      <Container>
        <Row className="align-items-center gy-4">
          <Col xs={12} lg={6}>
            <h1 className="hero-title">
              Maquillaje profesional, peinados y productos que potencian tu estilo.
            </h1>
            <p className="hero-subtitle">
              Tutoriales en video, blogs con transcripción y una galería de looks
              reales. Descubrí qué productos usamos y cómo recrear cada maquillaje.
            </p>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <Button
                href="#blog"
                variant="primary"
                className="rounded-pill"
              >
                Ver tips en el blog
              </Button>
              <Button
                href="#galeria"
                variant="outline-light"
                className="rounded-pill"
              >
                Ver galería de looks
              </Button>
            </div>
          </Col>
          <Col xs={12} lg={6}>
            <div className="hero-card shadow-lg">
              <div className="hero-badge">Nuevo</div>
              <h2 className="hero-card-title">
                Masterclass: labiales que levantan cualquier look
              </h2>
              <p className="hero-card-text">
                Aprende a combinar texturas, subtonos y acabados para labios
                prolijos, hidratados y con un color que dura.
              </p>
              <p className="hero-card-meta">
                Incluye guía descargable de productos recomendados.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
