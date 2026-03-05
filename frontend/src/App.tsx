import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ShowreelSection from './components/ShowreelSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
    return (
        <div className="min-h-screen bg-brand-dark text-foreground">
            <Navigation />
            <main>
                <HeroSection />
                <ShowreelSection />
                <ServicesSection />
                <PortfolioSection />
                <AboutSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}
