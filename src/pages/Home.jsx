// src/pages/Home.jsx
import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import "../styles/hero.css";

const WHATSAPP_URL =
  "https://wa.me/543816220535?text=Hola%20Naty,%20quiero%20info%20sobre%20los%20cursos%20de%20maquillaje%20y%20peinados";

const cursos = [
  {
    id: 1,
    titulo: "Curso inicial de automaquillaje",
    descripcion:
      "Aprendé una rutina completa de maquillaje diario: piel, ojos y labios, con productos que puedas repetir en casa.",
    duracion: "2 encuentros · 2 hs c/u",
    nivel: "Nivel: Principiantes",
  },
  {
    id: 2,
    titulo: "Workshop intensivo de Novias",
    descripcion:
      "Técnicas para piel prolija, fijación de larga duración y diseño de mirada para novias y eventos especiales.",
    duracion: "1 jornada intensiva",
    nivel: "Nivel: Intermedio / Avanzado",
  },
  {
    id: 3,
    titulo: "Peinados exprés para eventos",
    descripcion:
      "Ondas, recogidos simples y semirecogidos que podés resolver en poco tiempo, ideales para complementar el maquillaje.",
    duracion: "3 encuentros · práctica en vivo",
    nivel: "Nivel: Todos los niveles",
  },
];

function Home() {
  return (
    <>
      {/* Logo flotando en el fondo de toda la página */}
      <div className="hero-logo-bg" aria-hidden="true" />

      {/* HERO */}
      <section className="section section-hero" id="home">
        <Container>
          <Row className="align-items-center gy-4">
            <Col xs={12} lg={6}>
              <h1 className="hero-title">
                Maquillaje profesional, peinados y productos que potencian tu
                estilo.
              </h1>
              <p className="hero-subtitle">
                Tutoriales en video, blogs con transcripción y una galería de
                looks reales. Descubrí qué productos usamos y cómo recrear cada
                maquillaje.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <Button href="#blog" variant="primary" className="rounded-pill">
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
                  Aprendé a combinar texturas, subtonos y acabados para labios
                  prolijos, hidratados y con un color que dura.
                </p>
                <p className="hero-card-meta">
                  Incluye guía descargable de productos recomendados.
                </p>
                <Button
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline-light"
                  className="rounded-pill w-100 mt-2"
                >
                  Consultar por WhatsApp
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SECCIÓN CURSOS */}
      <section className="section section-cursos" id="cursos">
        <Container>
          <Row className="mb-4">
            <Col xs={12} lg={8}>
              <h2 className="section-title">Cursos & Workshops</h2>
              <p className="section-subtitle">
                Formate con Naty en maquillaje y peinados. Grupos reducidos,
                práctica real y enfoque en looks que las clientas aman.
              </p>
            </Col>
          </Row>

          <Row className="gy-4">
            {cursos.map((curso) => (
              <Col xs={12} md={6} lg={4} key={curso.id}>
                <Card className="curso-card h-100">
                  <Card.Body>
                    <Card.Title className="curso-title">
                      {curso.titulo}
                    </Card.Title>
                    <Card.Text className="curso-desc">
                      {curso.descripcion}
                    </Card.Text>
                    <p className="curso-meta">{curso.duracion}</p>
                    <p className="curso-meta muted">{curso.nivel}</p>
                  </Card.Body>
                  <Card.Footer className="bg-transparent border-0 pt-0">
                    <Button
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      size="sm"
                      className="rounded-pill w-100 curso-btn"
                    >
                      Quiero info por WhatsApp
                    </Button>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Home;
