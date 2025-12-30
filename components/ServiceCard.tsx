
import React from 'react';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    price: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, price }) => {
    return (
        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2 flex flex-col items-center text-center">
            <div className="bg-blue-100 text-blue-600 rounded-full p-4 mb-6">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 mb-4 flex-grow">{description}</p>
            <div className="text-3xl font-bold text-blue-600 mt-auto">
                <span className="text-xl align-top">$</span>{price}
            </div>
        </div>
    );
};

export default ServiceCard;
