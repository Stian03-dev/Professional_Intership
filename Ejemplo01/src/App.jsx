// ✅ App.jsx
import React from "react";

// 👇 Asegúrate de que las rutas sean correctas
import NavBar from "./COMPONENTES/NavBar.jsx";
import ProductCard from "./COMPONENTES/ProductCard.jsx";

function App() {
  return (
    <>
      {/* Barra de navegación */}
      <NavBar />

      {/* Tarjeta de producto */}
      <ProductCard />
    </>
  );
}

export default App;
