// src/components/CatalogProductCard.jsx
import React from "react";
import { Card, Badge } from "react-bootstrap";
import "../styles/catalog.css";

function CatalogProductCard({ producto }) {
  const {
    nombre,
    descripcion,
    categoria,
    precio,
    imagenes,
    stockActual,
  } = producto;

  const imagenPrincipal = imagenes[0] || null;
  const otrasImagenes = imagenes.slice(1, 4); // hasta 3 miniaturas

  const hayStock = stockActual > 0;

  return (
    <Card className="catalog-card">
      {imagenPrincipal && (
        <div className="catalog-img-wrapper">
          <img src="https://drive.google.com/drive/u/0/folders/1DjcvpOwciL8NlKEU4zoAm4Re61pyOGYp" />

          {otrasImagenes.length > 0 && (git 
            <div className="catalog-thumbs">
              {otrasImagenes.map((url, idx) => (
                <div key={idx} className="catalog-thumb">
                  <img src={url} alt={`${nombre} ${idx + 2}`} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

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
