import React from 'react'; // Necesario para usar <React.StrictMode>
import ReactDOM from 'react-dom/client'; // Importamos la API de cliente de ReactDOM
import App from './App.jsx';
import './index.css'; // Importamos los estilos globales

// Obtenemos el elemento DOM donde montaremos la aplicación
const rootElement = document.getElementById('root');

// Montamos la aplicación React usando createRoot (el método moderno)
ReactDOM.createRoot(rootElement).render(
  // StrictMode: Herramienta para destacar problemas potenciales en desarrollo
  <React.StrictMode>
    <App /> {/* El componente principal de la aplicación */}
  </React.StrictMode>,
);