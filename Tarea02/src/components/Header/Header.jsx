import React from "react";
// Header.jsx
// ID/Class Name: .main-header

// Importamos todos los subcomponentes
import Logo from "./Logo";
import NavBar from "./NavBar";
import SearchBar from "./SearchBar";
import DarkModeToggle from "./DarkModeToggle";
import "../../styles/Header.css";

function Header() {
  return (
    // Contenedor principal del encabezado
    <header className="main-header">
      {/* Sección superior del header: Logo y Navegación */}
      <div className="header-top">
        <Logo />
        <NavBar />
      </div>
      {/* Sección inferior del header: Búsqueda y Toggle de Modo Oscuro */}
      <div className="header-bottom">
        <SearchBar />
        <DarkModeToggle />
      </div>
    </header>
  );
}

export default Header;