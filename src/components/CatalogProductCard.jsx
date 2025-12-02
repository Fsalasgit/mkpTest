// CatalogProductCard.jsx
import React from "react";
import { Card, Badge } from "react-bootstrap";

const FALLBACK_IMG = "/images/producto-default.jpg"; // opcional

function CatalogProductCard({ producto }) {
  const {
    nombre,
    descripcion,
    categoria,
    precio,
    stockActual,
    imagenDataUrl,
  } = producto;

  const hayStock = stockActual > 0;
  const src = imagenDataUrl || FALLBACK_IMG;

  return (
    <Card className="catalog-card">
      <div className="catalog-img-wrapper">
        <img
          src={src}
          alt={nombre}
          className="catalog-img-main"
        />
      </div>

      <Card.Body className="catalog-card-body">
        <div className="d-flex justify-content-between align-items-start mb-1">
          {categoria && (
            <Badge bg="secondary" className="catalog-badge">
              {categoria}
            </Badge>
          )}
          <Badge bg={hayStock ? "success" : "danger"}>
            {hayStock ? `Stock: ${stockActual}` : "Sin stock"}
          </Badge>
        </div>

        <Card.Title className="catalog-title">{nombre}</Card.Title>
        {descripcion && (
          <Card.Text className="catalog-desc">{descripcion}</Card.Text>
        )}
        <div className="catalog-price-row">
          <span className="catalog-price">
            {precio
              ? `$ ${precio.toLocaleString("es-AR")}`
              : "Consultar precio"}
          </span>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CatalogProductCard;
