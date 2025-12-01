// src/pages/Catalogo.jsx
import React, { useMemo, useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import { useCatalogoProductos } from "../hooks/useCatalogoProductos";
import CatalogProductCard from "../components/CatalogProductCard";
import "../styles/catalog.css";

function Catalogo() {
  const { productos, loading, error } = useCatalogoProductos();
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState("todas");

  const categorias = useMemo(
    () => [
      "todas",
      ...Array.from(
        new Set(
          productos
            .map((p) => p.categoria)
            .filter((c) => typeof c === "string" && c.trim() !== "")
        )
      ),
    ],
    [productos]
  );

  const productosFiltrados = productos.filter((p) => {
    const texto = search.toLowerCase().trim();

    const matchTexto =
      !texto ||
      p.nombre.toLowerCase().includes(texto) ||
      p.descripcion.toLowerCase().includes(texto);

    const matchCategoria =
      categoria === "todas" || p.categoria === categoria;

    return matchTexto && matchCategoria;
  });

  return (
    <section className="section" id="catalogo">
      <Container>
        <header className="section-header">
          <h2>Catálogo de productos</h2>
          <p>
            Explorá los productos, filtrá por categoría o buscá por nombre y descripción.
          </p>
        </header>

        <Row className="gy-3 mb-4">
          <Col xs={12} md={6}>
            <Form.Control
              type="text"
              size="lg"
              placeholder="Buscar por nombre o descripción..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-pill"
            />
          </Col>
          <Col xs={12} md={4}>
            <Form.Select
              size="lg"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="rounded-pill"
            >
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "todas" ? "Todas las categorías" : cat}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>

        {loading && <p className="text-center text-light">Cargando catálogo...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        {!loading && !error && productosFiltrados.length === 0 && (
          <p className="text-center text-light">No se encontraron productos.</p>
        )}

        {!loading && !error && productosFiltrados.length > 0 && (
          <Row className="g-4">
            {productosFiltrados.map((p) => (
              <Col key={p.id} xs={12} md={6} lg={4}>
                <CatalogProductCard producto={p} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}

export default Catalogo;

