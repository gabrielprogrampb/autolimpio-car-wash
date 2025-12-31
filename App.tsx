// =============================================================================
// App.tsx - Componente Principal de la Aplicación
// =============================================================================
// Descripción: Punto de entrada principal que ensambla todos los componentes
// de la landing page de AutoLimpio Car Wash.
// 
// Funcionalidades:
// - Maneja la navegación suave (smooth scroll) entre secciones
// - Organiza la estructura principal: Header, Secciones, Footer
// =============================================================================

import React from 'react';
import Header from './components/Header';           // Barra de navegación superior
import HeroSection from './components/HeroSection'; // Sección principal con imagen de fondo
import ServicesSection from './components/ServicesSection'; // Catálogo de servicios
import LocationSection from './components/LocationSection'; // Mapa y ubicación
import ContactSection from './components/ContactSection';   // Formulario de contacto
import Footer from './components/Footer';           // Pie de página

/**
 * Componente principal de la aplicación
 * Renderiza toda la estructura de la landing page
 */
const App: React.FC = () => {
    /**
     * Maneja la navegación suave hacia una sección específica
     * @param id - El ID del elemento HTML al que se quiere navegar
     */
    const handleScrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            // Offset para compensar la altura del header sticky
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            // Desplazamiento suave hacia la sección
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="bg-white text-gray-900">
            {/* Header con navegación - Recibe función para manejar clicks de navegación */}
            <Header onNavigate={handleScrollTo} />
            
            <main>
                {/* Sección Hero - La primera vista del usuario */}
                <HeroSection onNavigate={() => handleScrollTo('servicios')} />
                
                {/* Sección de Servicios - Muestra todos los servicios disponibles */}
                <ServicesSection />
                
                {/* Sección de Ubicación - Mapa y datos de contacto */}
                <LocationSection />
                
                {/* Sección de Contacto - Formulario para enviar mensajes */}
                <ContactSection />
            </main>
            
            {/* Footer con información de copyright y redes sociales */}
            <Footer />
        </div>
    );
};

export default App;
