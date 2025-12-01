// src/components/GalleryFilters.jsx
import React from "react";
import { ButtonGroup, Button } from "react-bootstrap";
import "../styles/gallery.css";

function GalleryFilters({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="gallery-filters mb-4">
      <ButtonGroup className="flex-wrap">
        {categories.map((cat) => (
          <Button
            key={cat}
            size="sm"
            variant={activeCategory === cat ? "light" : "outline-light"}
            className="mb-2 me-2 rounded-pill"
            onClick={() => onCategoryChange(cat)}
          >
            {cat === "todas" ? "Todas" : cat}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
}

export default GalleryFilters;
