// src/pages/GalleryPage.jsx
import React, { useMemo, useState } from "react";
import { Container } from "react-bootstrap";
import galleryItems from "../data/galleryItems";
import Gallery from "../components/Gallery";
import GalleryFilters from "../components/GalleryFilters";
import "../styles/gallery.css";

function GalleryPage() {
  const [category, setCategory] = useState("todas");

  const categories = [
    "todas",
    ...new Set(galleryItems.map((i) => i.category).filter(Boolean)),
  ];

  const sortedItems = useMemo(
    () =>
      [...galleryItems].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      ),
    []
  );

  const filteredItems = sortedItems.filter((item) =>
    category === "todas" ? true : item.category === category
  );

  return (
    <section className="section" id="galeria">
      <Container>
        <header className="section-header">
          <h2>Galería de looks</h2>
          <p>
            Peinados, maquillajes sociales y novias, ordenados por fecha para
            que siempre veas primero los trabajos más recientes.
          </p>
        </header>

        <GalleryFilters
          categories={categories}
          activeCategory={category}
          onCategoryChange={setCategory}
        />

        <Gallery items={filteredItems} />
      </Container>
    </section>
  );
}

export default GalleryPage;
