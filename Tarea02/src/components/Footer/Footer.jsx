import React from "react";
import "../../styles/Footer.css"; 

// Footer.jsx
// ID/Class Name: .main-footer
// Componente de pie de página para información legal y enlaces de contacto.
function Footer() {
  // Obtenemos el año actual del sistema para mostrar un copyright actualizado.
  const currentYear = new Date().getFullYear();

  // Función de ejemplo para manejar el clic en los enlaces del footer (sin navegación real).
  const handleFooterLinkClick = (linkName) => {
    console.log(`Clic en el enlace del Footer: ${linkName}`);
  };

  return (
    // Contenedor principal del pie de página.
    <footer className="main-footer">
      {/* Texto de copyright con el año dinámico */}
      <p className="footer-text">
        &copy; {currentYear} UWU-STORE Cinerama. Todos los derechos reservados.
      </p>
      
      {/* Contenedor de enlaces de navegación secundaria */}
      <div className="footer-links">
        {/* Usamos el evento onClick en cada enlace */}
        <a 
          href="/politica" 
          onClick={() => handleFooterLinkClick("Política de Privacidad")}
        >
          Política de Privacidad
        </a> 
        <span> | </span>
        <a 
          href="/terminos"
          onClick={() => handleFooterLinkClick("Términos de Uso")}
        >
          Términos de Uso
        </a> 
        <span> | </span>
        <a 
          href="/redes"
          onClick={() => handleFooterLinkClick("Redes Sociales")}
        >
          Síguenos en Redes
        </a>
      </div>
    </footer>
  );
}

export default Footer;