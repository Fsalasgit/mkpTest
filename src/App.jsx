// src/App.jsx
import React, { useState } from "react";
import MainNavbar from "./components/MainNavbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import GalleryPage from "./pages/GalleryPage";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const renderSection = () => {
    switch (activeSection) {
      case "blog":
        return <Blog />;
      case "galeria":
        return <GalleryPage />;
      case "home":
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-root">
      <MainNavbar
        activeSection={activeSection}
        onChangeSection={(section) => {
          setActiveSection(section);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
      <main className="main-content">{renderSection()}</main>
      <Footer />
    </div>
  );
}

export default App;
