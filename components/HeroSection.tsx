// =============================================================================
// HeroSection.tsx - Sección Principal (Hero)
// =============================================================================
// Descripción: Primera sección visible de la página. Muestra una imagen de fondo
// a pantalla completa con un mensaje de bienvenida y un botón de llamada a la acción.
// 
// Props:
// - onNavigate: Función para navegar a la sección de servicios
// =============================================================================

import React from 'react';

/**
 * Propiedades del componente HeroSection
 */
interface HeroSectionProps {
    onNavigate: () => void; // Función para el botón de CTA
}

/**
 * Componente HeroSection
 * Sección de impacto visual con imagen de fondo y texto superpuesto
 */
const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
    return (
        // Sección a pantalla completa (h-screen)
        <section id="inicio" className="relative h-screen flex items-center justify-center text-white">
            {/* Overlay oscuro para mejorar legibilidad del texto */}
            <div className="absolute inset-0 bg-black opacity-50 z-10"></div>

            {/* Imagen de fondo - Auto en un car wash */}
            <img
                src="https://picsum.photos/1600/900?image=1071"
                alt="Auto limpio en un car wash"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Contenido principal superpuesto */}
            <div className="relative z-20 text-center px-4">
                {/* Título principal llamativo */}
                <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                    Tu Auto, Impecable en Minutos.
                </h1>

                {/* Subtítulo descriptivo */}
                <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light">
                    Visita nuestro autoservicio y dale a tu vehículo el brillo que se merece. Rápido, fácil y económico.
                </p>

                {/* Botón de llamada a la acción (CTA) */}
                <button
                    onClick={onNavigate}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg"
                >
                    Ver Nuestros Servicios
                </button>
            </div>
        </section>
    );
};

export default HeroSection;
