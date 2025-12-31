// =============================================================================
// index.tsx - Punto de Entrada de la Aplicación React
// =============================================================================
// Descripción: Este archivo inicializa la aplicación React y la monta en el DOM.
// Es el primer archivo que se ejecuta cuando se carga la aplicación.
// =============================================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Obtener el elemento raíz del DOM donde se montará la aplicación
const rootElement = document.getElementById('root');

// Validación: Asegurarse de que existe el elemento root en el HTML
if (!rootElement) {
  throw new Error("No se encontró el elemento 'root' para montar la aplicación");
}

// Crear la raíz de React y renderizar la aplicación
const root = ReactDOM.createRoot(rootElement);
root.render(
  // StrictMode ayuda a detectar problemas potenciales en la aplicación
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
