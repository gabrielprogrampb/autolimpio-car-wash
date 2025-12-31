// =============================================================================
// ServicesSection.tsx - Sección de Servicios
// =============================================================================
// Descripción: Muestra todos los servicios disponibles en el car wash.
// Cada servicio se presenta en una tarjeta con icono, descripción y precio.
// 
// Servicios incluidos:
// - Lavado a Presión
// - Aspirado Profundo
// - Cera Protectora
// - Espuma Activa
// =============================================================================

import React from 'react';
import ServiceCard from './ServiceCard'; // Componente de tarjeta individual
import { WaterDropIcon, VacuumIcon, WaxIcon, CarWashIcon } from './icons'; // Iconos SVG

/**
 * Componente ServicesSection
 * Renderiza una grilla de tarjetas con los servicios ofrecidos
 */
const ServicesSection: React.FC = () => {
    // Definición de los servicios disponibles
    const services = [
        {
            icon: <WaterDropIcon />,
            title: "Lavado a Presión",
            description: "Elimina la suciedad más difícil con nuestros potentes chorros de agua a alta presión.",
            price: "5"
        },
        {
            icon: <VacuumIcon />,
            title: "Aspirado Profundo",
            description: "Interiores impecables. Nuestras aspiradoras de alto rendimiento dejarán tu auto como nuevo por dentro.",
            price: "3"
        },
        {
            icon: <WaxIcon />,
            title: "Cera Protectora",
            description: "Aplica una capa de cera de alta calidad para un brillo duradero y protección contra los elementos.",
            price: "4"
        },
        {
            icon: <CarWashIcon />,
            title: "Espuma Activa",
            description: "Una capa de espuma densa que ablanda la suciedad para un lavado más fácil y efectivo.",
            price: "2"
        }
    ];

    return (
        <section id="servicios" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6 text-center">
                {/* Título de la sección */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
                    Nuestros Servicios
                </h2>

                {/* Grilla de tarjetas de servicios - Responsiva */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            icon={service.icon}
                            title={service.title}
                            description={service.description}
                            price={service.price}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
