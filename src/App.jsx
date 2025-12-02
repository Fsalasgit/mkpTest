// src/App.jsx
import React, { useState } from "react";
import MainNavbar from "./components/MainNavbar";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import GalleryPage from "./pages/GalleryPage";
import Catalogo from "./pages/Catalogo";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";

function App() {
  const [section, setSection] = useState("home");

  const renderSection = () => {
    switch (section) {
      case "home":
        return <Home />;
      case "blog":
        return <Blog />;
      case "gallery":
        return <GalleryPage />;
      case "catalogo":
        return <Catalogo />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <MainNavbar activeSection={section} onChangeSection={setSection} />
      {renderSection()}
      {/* Botón flotante de WhatsApp visible en TODAS las páginas */}
      <WhatsAppFloatingButton />
    </>
  );
}

export default App;
