
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App: React.FC = () => {
    const handleScrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            // The offset is to account for the sticky header height
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="bg-white text-gray-900">
            <Header onNavigate={handleScrollTo} />
            <main>
                <HeroSection onNavigate={() => handleScrollTo('servicios')} />
                <ServicesSection />
                <LocationSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default App;
