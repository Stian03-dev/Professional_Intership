import React from "react";
// Logo.jsx
// ID/Class Name: .logo / .logo-img
// Importamos la imagen del logo desde la carpeta assets
import logo from "../../assets/logo.jpg";

function Logo() {
  return (
    // Contenedor principal con clase para CSS
    <div className="logo">
      {/* Elemento de imagen del logo, con alt text accesible */}
      <img src={logo} alt="Logo UWU Store" className="logo-img" />
      {/* Nota: No se usa onClick aquí, ya que el logo suele ser un link en el componente NavBar o Header superior */}
    </div>
  );
}

export default Logo;