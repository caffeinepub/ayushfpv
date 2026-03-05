import { ArrowDown, Play } from 'lucide-react';

export default function HeroSection() {
    const scrollToContact = () => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToPortfolio = () => {
        const el = document.getElementById('portfolio');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/generated/hero-bg.dim_1920x1080.png"
                    alt="Aerial FPV Drone Shot"
                    className="w-full h-full object-cover"
                />
                {/* Dark overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-brand-dark/50 to-brand-dark" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/60 via-transparent to-brand-dark/40" />
            </div>

            {/* Decorative orange line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-orange to-transparent z-10" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-brand-orange/40 rounded-full mb-8 bg-brand-orange/10 backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse-orange" />
                    <span className="font-heading text-xs tracking-[0.2em] uppercase text-brand-orange">
                        FPV Drone Cinematography
                    </span>
                </div>

                {/* Brand Name */}
                <h1 className="font-display text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] leading-none tracking-widest mb-2">
                    <span className="text-foreground">AYUSH</span>
                    <span className="text-brand-orange">FPV</span>
                </h1>

                {/* Owner Name */}
                <p className="font-heading text-lg sm:text-xl md:text-2xl tracking-[0.3em] uppercase text-brand-dark-muted mb-6">
                    Ayush Vishwakarma
                </p>

                {/* Tagline */}
                <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                    Capturing life's most precious moments from breathtaking heights.
                    <br className="hidden sm:block" />
                    <span className="text-brand-orange font-medium">Weddings · Commercials · Real Estate</span>
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={scrollToContact}
                        className="group flex items-center gap-3 px-8 py-4 bg-brand-orange text-brand-dark font-heading font-bold text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-brand-orange-light transition-all duration-200 shadow-orange-glow hover:shadow-orange-glow-lg"
                    >
                        Book a Shoot
                        <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
                    </button>
                    <button
                        onClick={scrollToPortfolio}
                        className="group flex items-center gap-3 px-8 py-4 border border-foreground/30 text-foreground font-heading font-bold text-sm tracking-[0.15em] uppercase rounded-sm hover:border-brand-orange hover:text-brand-orange transition-all duration-200 backdrop-blur-sm"
                    >
                        <Play size={16} className="fill-current" />
                        View Portfolio
                    </button>
                </div>

                {/* Stats Row */}
                <div className="mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-16">
                    {[
                        { value: '3+', label: 'Years Experience' },
                        { value: '150+', label: 'Projects Completed' },
                        { value: '3', label: 'Service Categories' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="font-display text-4xl sm:text-5xl text-brand-orange">{stat.value}</div>
                            <div className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
                <span className="font-heading text-xs tracking-widest uppercase text-brand-dark-muted">Scroll</span>
                <ArrowDown size={16} className="text-brand-orange" />
            </div>
        </section>
    );
}
