// =============================================================================
// ContactSection.tsx - Sección de Contacto
// =============================================================================
// Descripción: Formulario de contacto para que los usuarios puedan enviar
// mensajes al negocio. Incluye validación de campos antes del envío.
// 
// Campos del formulario:
// - Nombre (obligatorio)
// - Email (obligatorio, validación de formato)
// - Mensaje (obligatorio)
// =============================================================================

import React, { useState } from 'react';

/**
 * Componente ContactSection
 * Formulario de contacto con validación del lado del cliente
 */
const ContactSection: React.FC = () => {
    // Estados para los campos del formulario
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState(''); // Mensaje de error de validación

    /**
     * Valida el formato del email usando expresión regular
     * @param email - El email a validar
     * @returns true si el email tiene formato válido
     */
    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    /**
     * Maneja el envío del formulario
     * Valida todos los campos antes de procesar
     */
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validar que todos los campos estén completos
        if (!name || !email || !message) {
            setError('Todos los campos son obligatorios.');
            return;
        }

        // Validar formato del email
        if (!validateEmail(email)) {
            setError('Por favor, introduce un email válido.');
            return;
        }

        // Limpiar errores y mostrar confirmación
        setError('');
        alert('¡Mensaje enviado con éxito!');

        // Reiniciar el formulario
        setName('');
        setEmail('');
        setMessage('');
    };

    return (
        <section id="contacto" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6 text-center">
                {/* Título de la sección */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                    ¿Tienes Preguntas?
                </h2>

                <div className="max-w-2xl mx-auto">
                    {/* Formulario de contacto - noValidate para usar validación personalizada */}
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                        {/* Campo de nombre */}
                        <div>
                            <input
                                type="text"
                                placeholder="Nombre"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Campo de email */}
                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Campo de mensaje */}
                        <div>
                            <textarea
                                placeholder="Mensaje"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                rows={5}
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            ></textarea>
                        </div>

                        {/* Mensaje de error (si existe) */}
                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        {/* Botón de envío */}
                        <div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition duration-300 shadow-lg"
                            >
                                Enviar Mensaje
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
