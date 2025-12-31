// =============================================================================
// Header.tsx - Componente de Navegación Superior
// =============================================================================
// Descripción: Barra de navegación sticky que permanece visible al hacer scroll.
// Contiene el logo de la empresa y los enlaces de navegación.
// 
// Props:
// - onNavigate: Función callback para manejar la navegación entre secciones
// =============================================================================

import React from 'react';

/**
 * Propiedades del componente Header
 */
interface HeaderProps {
    onNavigate: (id: string) => void; // Función para navegar a una sección por su ID
}

/**
 * Componente Header
 * Renderiza la barra de navegación principal con efecto glassmorphism
 */
const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    // Definición de los enlaces de navegación
    const navLinks = [
        { id: 'inicio', label: 'Inicio' },       // Sección Hero
        { id: 'servicios', label: 'Servicios' }, // Sección de servicios
        { id: 'ubicacion', label: 'Ubicación' }, // Sección del mapa
        { id: 'contacto', label: 'Contacto' }    // Sección de formulario
    ];

    return (
        // Header con efecto de transparencia y desenfoque (glassmorphism)
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all duration-300">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo de la empresa - También funciona como enlace a inicio */}
                <a href="#inicio" onClick={(e) => { e.preventDefault(); onNavigate('inicio'); }} className="text-2xl font-bold text-blue-600">
                    AutoLimpio
                </a>

                {/* Navegación principal - Oculta en móviles (hidden md:flex) */}
                <nav className="hidden md:flex space-x-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => onNavigate(link.id)}
                            className="text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium"
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>

                {/* TODO: Agregar menú hamburguesa para móviles */}
            </div>
        </header>
    );
};

export default Header;
