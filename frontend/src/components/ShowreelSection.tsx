import { useState } from 'react';
import { Play } from 'lucide-react';

// Set a YouTube video ID here to embed a real video.
// Leave empty to show the styled placeholder.
const YOUTUBE_VIDEO_ID = '';

export default function ShowreelSection() {
    const [playing, setPlaying] = useState(false);

    return (
        <section
            id="showreel"
            className="relative py-20 md:py-28 bg-brand-dark overflow-hidden"
        >
            {/* Subtle background accent */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-orange/5 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <div className="text-center mb-10 md:mb-14">
                    <p className="font-heading text-brand-orange tracking-[0.3em] uppercase text-sm mb-3">
                        Featured Work
                    </p>
                    <h2 className="font-display text-4xl md:text-6xl tracking-widest uppercase text-foreground">
                        Watch the <span className="text-brand-orange">Reel</span>
                    </h2>
                    <p className="mt-4 font-body text-brand-dark-muted text-base md:text-lg max-w-xl mx-auto">
                        Cinematic aerial footage captured from above — weddings, commercial projects, and breathtaking landscapes.
                    </p>
                </div>

                {/* Video Player */}
                <div className="relative w-full rounded-sm overflow-hidden shadow-card-dark border border-brand-dark-border group">
                    {/* 16:9 aspect ratio wrapper */}
                    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                        {YOUTUBE_VIDEO_ID && playing ? (
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                                title="AyushFPV Showreel"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        ) : (
                            /* Placeholder / Thumbnail */
                            <div className="absolute inset-0 bg-brand-dark-card flex items-center justify-center">
                                {/* Cinematic grid overlay */}
                                <div
                                    className="absolute inset-0 opacity-10"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                                        backgroundSize: '60px 60px',
                                    }}
                                />

                                {/* Drone silhouette / decorative lines */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-5">
                                    <div className="w-64 h-64 border border-brand-orange rounded-full" />
                                    <div className="absolute w-48 h-48 border border-brand-orange rounded-full" />
                                    <div className="absolute w-32 h-32 border border-brand-orange rounded-full" />
                                </div>

                                {/* Corner accents */}
                                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-brand-orange opacity-60" />
                                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-brand-orange opacity-60" />
                                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-brand-orange opacity-60" />
                                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-brand-orange opacity-60" />

                                {/* Play button */}
                                <button
                                    onClick={() => YOUTUBE_VIDEO_ID && setPlaying(true)}
                                    aria-label="Play showreel"
                                    className="relative z-10 flex flex-col items-center gap-4 group/play"
                                >
                                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-brand-orange/10 border-2 border-brand-orange flex items-center justify-center transition-all duration-300 group-hover/play:bg-brand-orange group-hover/play:scale-110 group-hover/play:shadow-orange-glow">
                                        <Play
                                            size={32}
                                            className="text-brand-orange group-hover/play:text-brand-dark transition-colors ml-1"
                                            fill="currentColor"
                                        />
                                    </div>
                                    <span className="font-heading text-sm tracking-[0.25em] uppercase text-brand-dark-muted group-hover/play:text-foreground transition-colors">
                                        {YOUTUBE_VIDEO_ID ? 'Play Reel' : 'Reel Coming Soon'}
                                    </span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom label */}
                <div className="mt-6 flex items-center justify-center gap-3">
                    <div className="h-px flex-1 max-w-[80px] bg-brand-dark-border" />
                    <span className="font-heading text-xs tracking-[0.3em] uppercase text-brand-dark-muted">
                        AyushFPV · Aerial Cinematography
                    </span>
                    <div className="h-px flex-1 max-w-[80px] bg-brand-dark-border" />
                </div>
            </div>
        </section>
    );
}
