import React from "react";
import "./ProductCard.css"; // Importa los estilos del componente

function ProductCard() {
  return (
    <div id="card-container">
      <div className="product-card">
        {/* Imagen del producto */}
        <img
          src="/GTASEX.jpg"
          alt="Imagen del producto"
          className="product-image"
        />

        {/* Título */}
        <h2 className="product-title">🎮 GTA V Edición UwU</h2>

        {/* Descripción */}
        <p className="product-description">
          Vive la experiencia definitiva del mundo abierto. 🚗💨  
          Potente, fluido y lleno de acción. ¡Ideal para gamers exigentes!
        </p>

        {/* Botón de compra */}
        <button className="product-button">💰 250 Soles</button>
      </div>
    </div>
  );
}

export default ProductCard;
