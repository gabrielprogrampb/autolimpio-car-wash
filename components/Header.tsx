
import React from 'react';

interface HeaderProps {
    onNavigate: (id: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    const navLinks = [
        { id: 'inicio', label: 'Inicio' },
        { id: 'servicios', label: 'Servicios' },
        { id: 'ubicacion', label: 'Ubicación' },
        { id: 'contacto', label: 'Contacto' }
    ];

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all duration-300">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#inicio" onClick={(e) => { e.preventDefault(); onNavigate('inicio'); }} className="text-2xl font-bold text-blue-600">
                    AutoLimpio
                </a>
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
                {/* Mobile menu could be added here */}
            </div>
        </header>
    );
};

export default Header;
