import React, { useState } from "react";

// ProductCard.jsx
// ID/Class Name: .product-card
// Componente reutilizable para mostrar un solo artículo (producto o película).
function ProductCard({ name, description, price, imageUrl }) {
  // Estado interno para manejar si el usuario marca el artículo como favorito.
  const [liked, setLiked] = useState(false);

  // Función manejadora que se activa al hacer clic en el botón de favorito.
  const toggleFavorite = () => {
    setLiked(!liked);
    console.log(`Estado de favorito de ${name} cambiado a: ${!liked}`);
  };

  return (
    // Contenedor principal para aplicar estilos de tarjeta.
    <div className="product-card">
      {/* Muestra la imagen del artículo, cuya URL se pasa por props. */}
      <img src={imageUrl} alt={name} className="product-image" />
      
      {/* Título y descripción */}
      <h2 className="product-name">{name}</h2>
      <p className="product-description">{description}</p>
      
      {/* Muestra el precio solo si la prop 'price' está definida. */}
      {price && <span className="product-price">💲{price}</span>}
      <br />
      
      {/* Botón interactivo con el evento onClick. */}
      <button onClick={toggleFavorite} className="favorite-button">
        {/* El texto del botón cambia según el estado 'liked'. */}
        {liked ? "❤️ Favorito" : "🤍 Marcar favorito"}
      </button>
    </div>
  );
}

export default ProductCard;