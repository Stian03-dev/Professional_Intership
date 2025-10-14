import React from 'react';
// App.jsx
import './App.css';
// Importamos la página principal, que ya contiene Header, Body y Footer
import LandingPage from './pages/LandingPage';

function App() {
  return (
    // App.jsx solo se encarga de mostrar el componente de la página de inicio
    <LandingPage />
  );
}

export default App;