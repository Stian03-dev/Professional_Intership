import React, { useState, useEffect } from "react";

// DarkModeToggle.jsx
// ID/Class Name: .dark-mode-toggle
function DarkModeToggle() {
  // Estado para rastrear si el modo oscuro está activo
  const [isDark, setIsDark] = useState(false);

  // Efecto que se ejecuta cada vez que el estado 'isDark' cambia
  useEffect(() => {
    // Aplica o quita la clase 'dark-mode' al <body> para cambiar los estilos globales
    if (isDark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDark]); // El efecto depende del estado isDark

  // Función manejadora que alterna el estado de 'isDark'
  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  return (
    // El evento onClick en el botón dispara la función toggleDarkMode
    <button onClick={toggleDarkMode} className="dark-mode-toggle">
      {/* Muestra un texto/icono descriptivo basado en el estado actual */}
      {isDark ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
    </button>
  );
}

export default DarkModeToggle;