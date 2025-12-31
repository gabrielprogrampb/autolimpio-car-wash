// =============================================================================
// Footer.tsx - Pie de Página
// =============================================================================
// Descripción: Componente del pie de página que muestra información de copyright
// y enlaces a redes sociales de la empresa.
// =============================================================================

import React from 'react';
import { FacebookIcon, InstagramIcon } from './icons'; // Iconos de redes sociales

/**
 * Componente Footer
 * Pie de página con copyright y redes sociales
 */
const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
                {/* Texto de copyright */}
                <p className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
                    © 2025 AutoLimpio. Todos los derechos reservados.
                </p>

                {/* Íconos de redes sociales */}
                <div className="flex space-x-6">
                    {/* Enlace a Facebook */}
                    <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
                        <FacebookIcon />
                    </a>

                    {/* Enlace a Instagram */}
                    <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-pink-500 transition-colors duration-300">
                        <InstagramIcon />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
