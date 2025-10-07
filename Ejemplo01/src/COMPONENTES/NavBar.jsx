import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* 🔹 Sección del logo y nombre */}

      <div className="navbar-logo">

        <img src="/LOGO-SEX.jpg" alt="Logo de la tienda" className="logo-img" />

        <h1 className="navbar-title">Mi Tienda</h1>

      </div>

      {/* 🔹 Menú de navegación */}

      <ul className="navbar-menu">

        <li><a href="#">Inicio</a></li>
        <li><a href="#">Productos</a></li>
        <li><a href="#">Servicios</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
