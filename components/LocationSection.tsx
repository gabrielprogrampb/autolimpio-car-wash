// =============================================================================
// LocationSection.tsx - Sección de Ubicación
// =============================================================================
// Descripción: Muestra la ubicación del negocio con un mapa de Google Maps
// embebido y la información de contacto (dirección, horarios, teléfono).
// =============================================================================

import React from 'react';

/**
 * Componente LocationSection
 * Sección dividida en dos columnas: mapa e información de contacto
 */
const LocationSection: React.FC = () => {
    return (
        <section id="ubicacion" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                {/* Título de la sección */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                    Encuéntranos Fácilmente
                </h2>

                {/* Contenedor flex - Columnas en desktop, apilado en móvil */}
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    {/* Columna izquierda: Mapa de Google */}
                    <div className="md:w-1/2 w-full h-96">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d-75.567743985734!3d6.19474229551322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e44283b1b08be3d%3A0x64a3f5a54050b12a!2sParque%20El%20Poblado!5e0!3m2!1sen!2sco!4v1628189600123!5m2!1sen!2sco"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy" // Carga diferida para mejor rendimiento
                            title="Ubicación en Google Maps"
                            className="rounded-lg shadow-lg"
                        ></iframe>
                    </div>

                    {/* Columna derecha: Información de contacto */}
                    <div className="md:w-1/2 w-full text-left md:pl-8">
                        <div className="space-y-4 text-lg text-gray-600">
                            {/* Dirección física */}
                            <p>
                                <strong className="font-bold text-gray-900 block">Dirección:</strong>
                                Av. Siempre Viva 123, Ciudad
                            </p>

                            {/* Horarios de atención */}
                            <p>
                                <strong className="font-bold text-gray-900 block">Horarios:</strong>
                                Lunes a Domingo: 24 horas
                            </p>

                            {/* Número de teléfono */}
                            <p>
                                <strong className="font-bold text-gray-900 block">Teléfono:</strong>
                                +1 (555) 123-4567
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
