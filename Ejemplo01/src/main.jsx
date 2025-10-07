// ✅ Importamos StrictMode, una herramienta de React que ayuda a detectar errores potenciales
import { StrictMode } from "react";

// ✅ Importamos la función createRoot para renderizar nuestra aplicación en el DOM
import { createRoot } from "react-dom/client";

// ✅ Importamos el componente principal de la aplicación (App.jsx)
import App from "./App.jsx";

// ✅ Importamos los estilos globales de la app (por convención, Main.css o index.css)
import "./Main.css";

// ✅ Buscamos en el HTML el elemento con id="root" (normalmente en index.html)
// y lo usamos como punto de montaje para nuestra aplicación React
createRoot(document.getElementById("root")).render(
  // ✅ StrictMode envuelve toda la app para detectar errores o malas prácticas durante el desarrollo
  <StrictMode>
    {/* ✅ Renderizamos el componente principal de nuestra app */}
    <App />
  </StrictMode>
);
