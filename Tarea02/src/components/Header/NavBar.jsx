import React from "react";

// NavBar.jsx
// ID/Class Name: .nav-bar / .nav-link
// Lista de enlaces de navegación (simulada). En un proyecto real, se usaría un router.
const navLinks = [
  { name: "Cartelera", url: "/cartelera" },
  { name: "Próximos Estrenos", url: "/estrenos" },
  { name: "Tienda (UWU Store)", url: "/tienda" },
  { name: "Contacto", url: "/contacto" },
];

function NavBar() {
  // Función de ejemplo para manejar la navegación o el clic en un enlace.
  const handleNavClick = (linkName) => {
    // Aquí iría la lógica de navegación (ej: usando React Router)
    console.log(`Navegando a: ${linkName}`);
  };
  
  return (
    <nav className="nav-bar">
      <ul className="nav-list">
        {/* Mapeamos los enlaces para crear elementos de lista dinámicamente */}
        {navLinks.map((link) => (
          <li key={link.name} className="nav-item">
            {/* Usamos onClick para simular una acción al hacer clic */}
            <a 
              href={link.url} 
              className="nav-link"
              onClick={() => handleNavClick(link.name)}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;