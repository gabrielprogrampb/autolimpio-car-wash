
import React from 'react';
import { FacebookIcon, InstagramIcon } from './icons';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
                <p className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
                    © 2025 AutoLimpio. Todos los derechos reservados.
                </p>
                <div className="flex space-x-6">
                    <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
                        <FacebookIcon />
                    </a>
                    <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-pink-500 transition-colors duration-300">
                        <InstagramIcon />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
