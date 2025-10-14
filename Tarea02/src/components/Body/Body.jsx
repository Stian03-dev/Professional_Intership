import React from "react";
// Importamos ProductGrid: el contenido principal de esta sección.
import ProductGrid from "./ProductGrid";
import "../../styles/Body.css"; 

// Body.jsx
// ID/Class Name: .body-container
// Este componente actúa como contenedor principal para toda la sección central de contenido.
function Body() {
  return (
    <div className="body-container">
      {/* Título y subtítulo para la sección */}
      <h2>🔥 Productos Destacados y Estrenos 🔥</h2>
      <p>¡No te pierdas lo más popular de nuestra tienda y cartelera!</p>
      
      {/* Se renderiza la cuadrícula completa con todos los productos dentro. */}
      <ProductGrid />
      {/* Aquí se podrían añadir otros componentes como barras laterales, banners, etc. */}
    </div>
  );
}

export default Body;