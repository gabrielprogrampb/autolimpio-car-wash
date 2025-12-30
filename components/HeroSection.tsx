
import React from 'react';

interface HeroSectionProps {
    onNavigate: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
    return (
        <section id="inicio" className="relative h-screen flex items-center justify-center text-white">
            <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
            <img src="https://picsum.photos/1600/900?image=1071" alt="Clean car at a car wash" className="absolute inset-0 w-full h-full object-cover"/>
            <div className="relative z-20 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                    Tu Auto, Impecable en Minutos.
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light">
                    Visita nuestro autoservicio y dale a tu vehículo el brillo que se merece. Rápido, fácil y económico.
                </p>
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
