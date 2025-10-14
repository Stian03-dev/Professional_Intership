import React from "react";
// LandingPage.jsx

// Importamos el Header y el Footer.
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";




// Importamos el componente Body, que ahora contiene la cuadrícula de productos.
import Body from "../components/Body/Body"; 

// La página principal de la aplicación.
function LandingPage() {
  return (
    <div className="landing-page">
      {/* Se renderiza el encabezado */}
      <Header />

      {/* Contenido principal de la página */}
      <main className="main-content">
        <h1>🍿 ¡Bienvenidos al Cinerama UWU Store! 🎬</h1>
        <p className="subtitle">
          Explora nuestros productos más vendidos y los estrenos del mes.
        </p>
        
        {/* Usamos el componente Body, que renderiza ProductGrid y sus títulos */}
        <Body />
      </main>

      {/* Se renderiza el pie de página */}
      <Footer />
    </div>
  );
}

export default LandingPage;