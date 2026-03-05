import { Heart, Clapperboard, Building2 } from 'lucide-react';

const services = [
    {
        id: 'wedding',
        icon: Heart,
        image: '/assets/generated/service-wedding.dim_400x400.png',
        title: 'Wedding Videography',
        subtitle: 'Cinematic Love Stories',
        description:
            'Transform your wedding day into an unforgettable cinematic experience. Our FPV drones capture sweeping aerial shots, intimate moments, and the grandeur of your venue from perspectives no traditional camera can reach.',
        features: ['Aerial ceremony coverage', 'Venue flyovers', 'Cinematic edits', 'Same-day highlights'],
    },
    {
        id: 'commercial',
        icon: Clapperboard,
        image: '/assets/generated/service-commercial.dim_400x400.png',
        title: 'Commercial Videography',
        subtitle: 'Brand Stories That Soar',
        description:
            'Elevate your brand with dynamic aerial footage that commands attention. From product launches to corporate events, our FPV cinematography delivers high-impact visuals that set your brand apart.',
        features: ['Brand campaigns', 'Product showcases', 'Event coverage', 'Social media content'],
    },
    {
        id: 'realestate',
        icon: Building2,
        image: '/assets/generated/service-realestate.dim_400x400.png',
        title: 'Real Estate Aerial',
        subtitle: 'Properties From Above',
        description:
            'Showcase properties in their full glory with stunning aerial photography and videography. Give potential buyers a complete perspective of the property, surroundings, and neighborhood from the sky.',
        features: ['Property flyovers', 'Neighborhood tours', 'Interior transitions', 'Virtual tours'],
    },
];

export default function ServicesSection() {
    return (
        <section id="services" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-dark-border to-transparent" />
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-16 md:mb-20">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px w-12 bg-brand-orange" />
                        <span className="font-heading text-xs tracking-[0.25em] uppercase text-brand-orange">
                            What I Offer
                        </span>
                    </div>
                    <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-foreground">
                        MY <span className="text-brand-orange">SERVICES</span>
                    </h2>
                    <p className="mt-4 text-brand-dark-muted max-w-xl leading-relaxed">
                        Professional FPV drone cinematography tailored to your vision. Every project is crafted with precision, creativity, and passion.
                    </p>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={service.id}
                                className="group relative bg-brand-dark-card border border-brand-dark-border rounded-sm overflow-hidden card-glow transition-all duration-300 hover:border-brand-orange/40"
                            >
                                {/* Service Image */}
                                <div className="relative h-52 overflow-hidden bg-brand-dark">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-card via-brand-dark-card/20 to-transparent" />
                                    {/* Number badge */}
                                    <div className="absolute top-4 right-4 font-display text-5xl text-brand-orange/20 leading-none">
                                        0{index + 1}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="p-2 bg-brand-orange/10 rounded-sm border border-brand-orange/20">
                                            <Icon size={18} className="text-brand-orange" />
                                        </div>
                                        <div>
                                            <p className="font-heading text-xs tracking-widest uppercase text-brand-orange">
                                                {service.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    <h3 className="font-display text-2xl text-foreground mb-3 tracking-wide">
                                        {service.title}
                                    </h3>

                                    <p className="text-brand-dark-muted text-sm leading-relaxed mb-5">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <ul className="space-y-2">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 text-xs text-brand-dark-muted">
                                                <span className="w-1 h-1 rounded-full bg-brand-orange flex-shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Bottom accent line */}
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
