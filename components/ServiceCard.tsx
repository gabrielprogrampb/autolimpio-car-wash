// =============================================================================
// ServiceCard.tsx - Tarjeta de Servicio Individual
// =============================================================================
// Descripción: Componente reutilizable que muestra la información de un servicio
// en formato de tarjeta con efectos hover.
// 
// Props:
// - icon: Icono React representativo del servicio
// - title: Nombre del servicio
// - description: Descripción detallada del servicio
// - price: Precio del servicio en dólares
// =============================================================================

import React from 'react';

/**
 * Propiedades del componente ServiceCard
 */
interface ServiceCardProps {
    icon: React.ReactNode;   // Componente de icono SVG
    title: string;           // Título del servicio
    description: string;     // Descripción del servicio
    price: string;           // Precio (sin símbolo $)
}

/**
 * Componente ServiceCard
 * Tarjeta con animación de elevación al hacer hover
 */
const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, price }) => {
    return (
        // Tarjeta con efecto de elevación y sombra en hover
        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2 flex flex-col items-center text-center">
            {/* Contenedor del icono con fondo circular */}
            <div className="bg-blue-100 text-blue-600 rounded-full p-4 mb-6">
                {icon}
            </div>

            {/* Título del servicio */}
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>

            {/* Descripción del servicio */}
            <p className="text-gray-600 mb-4 flex-grow">{description}</p>

            {/* Precio destacado */}
            <div className="text-3xl font-bold text-blue-600 mt-auto">
                <span className="text-xl align-top">$</span>{price}
            </div>
        </div>
    );
};

export default ServiceCard;
