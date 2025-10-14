import React from "react";
// Importamos ProductCard: este componente se encargará de reutilizarlo.
import ProductCard from "./ProductCard";

// ProductGrid.jsx
// ID/Class Name: .product-grid

// Datos simulados de productos que se mostrarán.
const cinemaProducts = [
  { id: 1, name: "Funko Pop! (Spidey)", description: "Figura de colección de edición limitada.", price: "25.00", imageUrl: "/src/assets/product01.jpg" },
  { id: 2, name: "Poster: Galactic Wars", description: "Poster A3 de la nueva saga espacial.", price: "15.00", imageUrl: "/src/assets/product02.png" },
  { id: 3, name: "Boleto VIP de Cine", description: "Boleto con acceso a salas premium (2x1).", price: "30.00", imageUrl: "/src/assets/product03.jpg" },
  { id: 4, name: "Taza UWU Cinerama", description: "Taza promocional de la tienda de cines.", price: "10.00", imageUrl: "/src/assets/logo.jpg" },
];

// Este componente organiza la lista de productos en una cuadrícula.
function ProductGrid() {
  return (
    // Contenedor que define el layout de cuadrícula (vía CSS).
    <div className="product-grid">
      {/* Iteramos sobre el array de productos. */}
      {cinemaProducts.map((product) => (
        // Reutilizamos el componente ProductCard, pasándole las propiedades necesarias.
        <ProductCard
          key={product.id} // Clave única obligatoria para listas en React.
          name={product.name}
          description={product.description}
          price={product.price}
          imageUrl={product.imageUrl}
        />
      ))}
    </div>
  );
}

export default ProductGrid;