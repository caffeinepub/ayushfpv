import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Showreel', href: '#showreel' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);

            // Determine active section
            const sections = ['home', 'showreel', 'services', 'portfolio', 'about', 'contact'];
            for (const id of sections.reverse()) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActiveSection(id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        const id = href.replace('#', '');
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-brand-dark/95 backdrop-blur-md border-b border-brand-dark-border shadow-card-dark'
                    : 'bg-transparent'
            }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <button
                        onClick={() => handleNavClick('#home')}
                        className="flex items-center gap-3 group"
                    >
                        <div className="w-9 h-9 rounded-sm overflow-hidden flex-shrink-0">
                            <img
                                src="/assets/generated/drone-logo.dim_256x256.png"
                                alt="AyushFPV Logo"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <span className="font-display text-2xl tracking-widest text-foreground group-hover:text-brand-orange transition-colors">
                            AYUSH<span className="text-brand-orange">FPV</span>
                        </span>
                    </button>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex items-center gap-6 lg:gap-8">
                        {navLinks.map((link) => {
                            const id = link.href.replace('#', '');
                            const isActive = activeSection === id;
                            return (
                                <li key={link.href}>
                                    <button
                                        onClick={() => handleNavClick(link.href)}
                                        className={`font-heading text-sm tracking-widest uppercase transition-colors relative pb-1 ${
                                            isActive
                                                ? 'text-brand-orange'
                                                : 'text-brand-dark-muted hover:text-foreground'
                                        }`}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full" />
                                        )}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    {/* CTA Button - Desktop */}
                    <button
                        onClick={() => handleNavClick('#contact')}
                        className="hidden md:flex items-center gap-2 px-5 py-2 bg-brand-orange text-brand-dark font-heading font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-brand-orange-light transition-colors"
                    >
                        Book Now
                    </button>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 text-foreground hover:text-brand-orange transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden bg-brand-dark-card border-t border-brand-dark-border">
                        <ul className="py-4 px-4 space-y-1">
                            {navLinks.map((link) => {
                                const id = link.href.replace('#', '');
                                const isActive = activeSection === id;
                                return (
                                    <li key={link.href}>
                                        <button
                                            onClick={() => handleNavClick(link.href)}
                                            className={`w-full text-left px-4 py-3 font-heading tracking-widest uppercase text-sm rounded-sm transition-colors ${
                                                isActive
                                                    ? 'text-brand-orange bg-brand-orange/10'
                                                    : 'text-brand-dark-muted hover:text-foreground hover:bg-white/5'
                                            }`}
                                        >
                                            {link.label}
                                        </button>
                                    </li>
                                );
                            })}
                            <li className="pt-2">
                                <button
                                    onClick={() => handleNavClick('#contact')}
                                    className="w-full px-4 py-3 bg-brand-orange text-brand-dark font-heading font-bold tracking-widest uppercase text-sm rounded-sm hover:bg-brand-orange-light transition-colors"
                                >
                                    Book Now
                                </button>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}
