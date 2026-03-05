import { Heart } from 'lucide-react';
import { SiInstagram, SiYoutube } from 'react-icons/si';

export default function Footer() {
    const year = new Date().getFullYear();
    const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'ayushfpv');

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-brand-dark-card border-t border-brand-dark-border">
            {/* Top section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 overflow-hidden flex-shrink-0">
                                <img
                                    src="/assets/generated/drone-logo.dim_256x256.png"
                                    alt="AyushFPV"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <span className="font-display text-xl tracking-widest">
                                AYUSH<span className="text-brand-orange">FPV</span>
                            </span>
                        </div>
                        <p className="text-brand-dark-muted text-sm leading-relaxed max-w-xs">
                            Professional FPV drone cinematography for weddings, commercials, and real estate across India.
                        </p>
                        {/* Social Links */}
                        <div className="flex items-center gap-3 mt-5">
                            <a
                                href="#"
                                className="p-2.5 bg-brand-dark border border-brand-dark-border rounded-sm text-brand-dark-muted hover:text-brand-orange hover:border-brand-orange/40 transition-colors"
                                aria-label="Instagram"
                            >
                                <SiInstagram size={16} />
                            </a>
                            <a
                                href="#"
                                className="p-2.5 bg-brand-dark border border-brand-dark-border rounded-sm text-brand-dark-muted hover:text-brand-orange hover:border-brand-orange/40 transition-colors"
                                aria-label="YouTube"
                            >
                                <SiYoutube size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-heading text-xs tracking-[0.25em] uppercase text-brand-orange mb-5">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: 'Home', id: 'home' },
                                { label: 'Services', id: 'services' },
                                { label: 'Portfolio', id: 'portfolio' },
                                { label: 'About', id: 'about' },
                                { label: 'Contact', id: 'contact' },
                            ].map((link) => (
                                <li key={link.id}>
                                    <button
                                        onClick={() => scrollTo(link.id)}
                                        className="text-brand-dark-muted text-sm hover:text-brand-orange transition-colors font-heading tracking-wide"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-heading text-xs tracking-[0.25em] uppercase text-brand-orange mb-5">
                            Services
                        </h4>
                        <ul className="space-y-2.5">
                            {['Wedding Videography', 'Commercial Videography', 'Real Estate Aerial', 'Event Coverage'].map((s) => (
                                <li key={s}>
                                    <button
                                        onClick={() => scrollTo('services')}
                                        className="text-brand-dark-muted text-sm hover:text-brand-orange transition-colors font-heading tracking-wide"
                                    >
                                        {s}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-brand-dark-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-brand-dark-muted text-xs font-heading tracking-wide">
                        © {year} AyushFPV · Ayush Vishwakarma. All rights reserved.
                    </p>
                    <p className="text-brand-dark-muted text-xs flex items-center gap-1.5">
                        Built with{' '}
                        <Heart size={12} className="text-brand-orange fill-brand-orange" />{' '}
                        using{' '}
                        <a
                            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-orange hover:text-brand-orange-light transition-colors"
                        >
                            caffeine.ai
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
