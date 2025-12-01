// src/components/InstagramEmbed.jsx
import { useEffect } from "react";
import "../styles/instagram.css";

function InstagramEmbed({ url }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [url]);

  return (
    <div className="ig-embed-frame">
      {/* Capa clickeable que SIEMPRE abre Instagram */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="ig-click-overlay"
        aria-label="Ver en Instagram"
      >
        <span className="ig-overlay-button">Ver en Instagram</span>
      </a>

      {/* Embed real de Instagram debajo */}
      <div className="ig-embed-wrapper">
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
        />
      </div>
    </div>
  );
}

export default InstagramEmbed;

