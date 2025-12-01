import React, { useState } from "react";
import MainNavbar from "./components/MainNavbar";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import GalleryPage from "./pages/GalleryPage";
import Catalogo from "./pages/Catalogo"; // 👈 nuevo

function App() {
  const [section, setSection] = useState("home");

  const renderSection = () => {
    switch (section) {
      case "home":
        return <Home />;
      case "blog":
        return <Blog />;
      case "GalleryPage":
        return <GalleryPage />;
      case "catalogo":       // 👈 nuevo
        return <Catalogo />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <MainNavbar activeSection={section} onChangeSection={setSection} />
      {renderSection()}
    </>
  );
}

export default App;

