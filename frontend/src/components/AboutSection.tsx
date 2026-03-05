import { Camera, MapPin, Award, Zap } from 'lucide-react';

const stats = [
    { value: '3+', label: 'Years of Experience', icon: Award },
    { value: '150+', label: 'Projects Completed', icon: Camera },
    { value: '10+', label: 'Cities Covered', icon: MapPin },
    { value: '4K', label: 'Ultra HD Quality', icon: Zap },
];

export default function AboutSection() {
    const scrollToContact = () => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="about" className="py-24 md:py-32 bg-brand-dark-card relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-dark-border to-transparent" />
            <div className="absolute -top-40 right-0 w-96 h-96 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Photo + Stats */}
                    <div className="relative">
                        {/* Profile Photo Placeholder */}
                        <div className="relative mx-auto lg:mx-0 w-full max-w-sm">
                            {/* Decorative frame */}
                            <div className="absolute -top-3 -left-3 w-full h-full border border-brand-orange/30 rounded-sm" />
                            <div className="absolute -bottom-3 -right-3 w-full h-full border border-brand-orange/10 rounded-sm" />

                            <div className="relative bg-brand-dark border border-brand-dark-border rounded-sm overflow-hidden aspect-[4/5]">
                                {/* Gradient placeholder for profile photo */}
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-dark-card to-brand-dark" />
                                <div
                                    className="absolute inset-0 opacity-20"
                                    style={{
                                        backgroundImage: 'linear-gradient(oklch(0.72 0.19 45 / 0.4) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.19 45 / 0.4) 1px, transparent 1px)',
                                        backgroundSize: '30px 30px',
                                    }}
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                                    <img
                                        src="/assets/generated/drone-logo.dim_256x256.png"
                                        alt="AyushFPV"
                                        className="w-24 h-24 object-contain opacity-60"
                                    />
                                    <div className="text-center">
                                        <p className="font-display text-3xl text-brand-orange tracking-widest">AYUSH</p>
                                        <p className="font-heading text-sm tracking-[0.3em] uppercase text-brand-dark-muted">Vishwakarma</p>
                                    </div>
                                </div>

                                {/* Orange accent corner */}
                                <div className="absolute top-0 left-0 w-12 h-12">
                                    <div className="absolute top-0 left-0 w-full h-0.5 bg-brand-orange" />
                                    <div className="absolute top-0 left-0 h-full w-0.5 bg-brand-orange" />
                                </div>
                                <div className="absolute bottom-0 right-0 w-12 h-12">
                                    <div className="absolute bottom-0 right-0 w-full h-0.5 bg-brand-orange" />
                                    <div className="absolute bottom-0 right-0 h-full w-0.5 bg-brand-orange" />
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-3 mt-6 max-w-sm mx-auto lg:mx-0">
                            {stats.map((stat) => {
                                const Icon = stat.icon;
                                return (
                                    <div
                                        key={stat.label}
                                        className="bg-brand-dark border border-brand-dark-border rounded-sm p-4 flex items-center gap-3"
                                    >
                                        <div className="p-2 bg-brand-orange/10 rounded-sm flex-shrink-0">
                                            <Icon size={16} className="text-brand-orange" />
                                        </div>
                                        <div>
                                            <div className="font-display text-2xl text-brand-orange leading-none">{stat.value}</div>
                                            <div className="font-heading text-xs text-brand-dark-muted mt-0.5 leading-tight">{stat.label}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Bio */}
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-px w-12 bg-brand-orange" />
                            <span className="font-heading text-xs tracking-[0.25em] uppercase text-brand-orange">
                                About Me
                            </span>
                        </div>

                        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-foreground mb-6">
                            MEET THE <span className="text-brand-orange">PILOT</span>
                        </h2>

                        <div className="space-y-4 text-brand-dark-muted leading-relaxed">
                            <p>
                                Hi, I'm <span className="text-foreground font-medium">Ayush Vishwakarma</span> — a passionate FPV drone pilot and cinematographer based in India. I specialize in capturing life's most extraordinary moments from perspectives that were once impossible.
                            </p>
                            <p>
                                With over <span className="text-brand-orange font-medium">3 years of experience</span> in aerial cinematography, I've had the privilege of shooting weddings, commercial campaigns, and real estate projects across India. My FPV drones allow me to create fluid, dynamic shots that traditional cameras simply cannot achieve.
                            </p>
                            <p>
                                Every project I take on is a new story waiting to be told. Whether it's the emotional first dance at a wedding, the grandeur of a luxury property, or the energy of a brand launch — I bring the same level of dedication, creativity, and technical precision to every frame.
                            </p>
                        </div>

                        {/* Skills */}
                        <div className="mt-8 space-y-3">
                            {[
                                { label: 'FPV Drone Piloting', level: 95 },
                                { label: 'Cinematic Editing', level: 88 },
                                { label: 'Aerial Photography', level: 92 },
                            ].map((skill) => (
                                <div key={skill.label}>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-heading text-xs tracking-widest uppercase text-foreground">{skill.label}</span>
                                        <span className="font-heading text-xs text-brand-orange">{skill.level}%</span>
                                    </div>
                                    <div className="h-1 bg-brand-dark-border rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-brand-orange to-brand-orange-light rounded-full"
                                            style={{ width: `${skill.level}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={scrollToContact}
                            className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-brand-orange text-brand-dark font-heading font-bold text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-brand-orange-light transition-all duration-200 shadow-orange-glow"
                        >
                            Work With Me
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
