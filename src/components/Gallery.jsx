// src/components/Gallery.jsx
import React from "react";
import "../styles/gallery.css";

function Gallery({ items }) {
  return (
    <div className="gallery-grid">
      {items.map((item) => (
        <article key={item.id} className="gallery-item">
          <div className="gallery-image-wrapper">
            <img src={item.imageUrl} alt={item.title} />
            <div className="gallery-overlay">
              <h3>{item.title}</h3>
              <p>{item.category}</p>
              <span className="gallery-date">
                {new Date(item.date).toLocaleDateString("es-AR")}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default Gallery;
