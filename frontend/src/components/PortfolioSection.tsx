import { useState } from 'react';
import { Play } from 'lucide-react';

type Category = 'all' | 'wedding' | 'commercial' | 'realestate';

interface PortfolioItem {
    id: number;
    title: string;
    category: Exclude<Category, 'all'>;
    location: string;
    gradient: string;
}

const portfolioItems: PortfolioItem[] = [
    { id: 1, title: 'Rooftop Wedding', category: 'wedding', location: 'Mumbai, MH', gradient: 'from-rose-900/60 to-brand-dark' },
    { id: 2, title: 'Villa Estate Tour', category: 'realestate', location: 'Pune, MH', gradient: 'from-sky-900/60 to-brand-dark' },
    { id: 3, title: 'Brand Launch', category: 'commercial', location: 'Delhi, DL', gradient: 'from-amber-900/60 to-brand-dark' },
    { id: 4, title: 'Garden Ceremony', category: 'wedding', location: 'Jaipur, RJ', gradient: 'from-pink-900/60 to-brand-dark' },
    { id: 5, title: 'Luxury Penthouse', category: 'realestate', location: 'Bangalore, KA', gradient: 'from-teal-900/60 to-brand-dark' },
    { id: 6, title: 'Product Campaign', category: 'commercial', location: 'Hyderabad, TS', gradient: 'from-orange-900/60 to-brand-dark' },
    { id: 7, title: 'Beach Wedding', category: 'wedding', location: 'Goa, GA', gradient: 'from-cyan-900/60 to-brand-dark' },
    { id: 8, title: 'Corporate Event', category: 'commercial', location: 'Chennai, TN', gradient: 'from-violet-900/60 to-brand-dark' },
    { id: 9, title: 'Township Aerial', category: 'realestate', location: 'Noida, UP', gradient: 'from-emerald-900/60 to-brand-dark' },
];

const filters: { label: string; value: Category }[] = [
    { label: 'All Work', value: 'all' },
    { label: 'Wedding', value: 'wedding' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Real Estate', value: 'realestate' },
];

const categoryLabels: Record<Exclude<Category, 'all'>, string> = {
    wedding: 'Wedding',
    commercial: 'Commercial',
    realestate: 'Real Estate',
};

const categoryColors: Record<Exclude<Category, 'all'>, string> = {
    wedding: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    commercial: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    realestate: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
};

export default function PortfolioSection() {
    const [activeFilter, setActiveFilter] = useState<Category>('all');

    const filtered = activeFilter === 'all'
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeFilter);

    return (
        <section id="portfolio" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-dark-border to-transparent" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 md:mb-16">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px w-12 bg-brand-orange" />
                        <span className="font-heading text-xs tracking-[0.25em] uppercase text-brand-orange">
                            My Work
                        </span>
                    </div>
                    <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-foreground">
                        PORTFOLIO <span className="text-brand-orange">GALLERY</span>
                    </h2>
                    <p className="mt-4 text-brand-dark-muted max-w-xl leading-relaxed">
                        A showcase of aerial cinematography projects across weddings, commercial productions, and real estate.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {filters.map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setActiveFilter(filter.value)}
                            className={`px-5 py-2 font-heading text-sm tracking-widest uppercase rounded-sm border transition-all duration-200 ${
                                activeFilter === filter.value
                                    ? 'bg-brand-orange text-brand-dark border-brand-orange font-bold'
                                    : 'bg-transparent text-brand-dark-muted border-brand-dark-border hover:border-brand-orange/50 hover:text-foreground'
                            }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {filtered.map((item) => (
                        <div
                            key={item.id}
                            className="group relative aspect-video bg-brand-dark-card border border-brand-dark-border rounded-sm overflow-hidden cursor-pointer card-glow transition-all duration-300 hover:border-brand-orange/40"
                        >
                            {/* Gradient background placeholder */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />

                            {/* Grid pattern overlay */}
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage: 'linear-gradient(oklch(0.72 0.19 45 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.19 45 / 0.3) 1px, transparent 1px)',
                                    backgroundSize: '40px 40px',
                                }}
                            />

                            {/* Drone icon watermark */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-10">
                                <img
                                    src="/assets/generated/drone-logo.dim_256x256.png"
                                    alt=""
                                    className="w-24 h-24 object-contain"
                                />
                            </div>

                            {/* Play overlay */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-brand-dark/40">
                                <div className="w-14 h-14 rounded-full bg-brand-orange flex items-center justify-center shadow-orange-glow">
                                    <Play size={20} className="text-brand-dark fill-brand-dark ml-1" />
                                </div>
                            </div>

                            {/* Info overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-transparent">
                                <div className="flex items-end justify-between">
                                    <div>
                                        <h3 className="font-heading font-bold text-foreground text-sm">{item.title}</h3>
                                        <p className="text-brand-dark-muted text-xs mt-0.5">{item.location}</p>
                                    </div>
                                    <span className={`text-xs px-2 py-0.5 rounded-full border font-heading tracking-wide ${categoryColors[item.category]}`}>
                                        {categoryLabels[item.category]}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-12 text-center">
                    <p className="text-brand-dark-muted text-sm mb-4">Want to see more of my work?</p>
                    <button
                        onClick={() => {
                            const el = document.getElementById('contact');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 border border-brand-orange/50 text-brand-orange font-heading text-sm tracking-widest uppercase rounded-sm hover:bg-brand-orange hover:text-brand-dark transition-all duration-200"
                    >
                        Get In Touch
                    </button>
                </div>
            </div>
        </section>
    );
}
