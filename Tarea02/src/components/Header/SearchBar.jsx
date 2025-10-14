import React, { useState } from "react";

// SearchBar.jsx
// ID/Class Name: .search-bar / .search-button
function SearchBar() {
  // Estado para capturar el texto ingresado por el usuario
  const [searchTerm, setSearchTerm] = useState("");

  // Maneja el cambio en el campo de texto y actualiza el estado
  const handleInputChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Maneja el envío del formulario de búsqueda (ejecutado al presionar Enter o click en el botón)
  const handleSearch = (event) => {
    event.preventDefault(); // Previene el comportamiento predeterminado de recargar la página
    // Aquí iría la lógica real para buscar películas o productos
    console.log(`Iniciando búsqueda de: ${searchTerm}`);
    alert(`Buscando: ${searchTerm}`);
  };

  return (
    // El evento onSubmit se asocia al formulario
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Buscar Películas, Actores o Productos..."
        value={searchTerm}
        onChange={handleInputChange} // Captura la entrada del usuario
        className="search-input"
      />
      {/* El botón de tipo submit activa el evento onSubmit del formulario */}
      <button type="submit" className="search-button">
        🔍
      </button>
    </form>
  );
}

export default SearchBar;