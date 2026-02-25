import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=90')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/50 to-stone-950/80" />

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-amber-400 font-medium tracking-[0.35em] uppercase text-sm mb-6 animate-fade-in">
          Est. 2009 &nbsp;·&nbsp; Fine Dining
        </p>

        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight animate-slide-up">
          Taste the Art of
          <br />
          <em className="text-amber-400">Fine Cuisine</em>
        </h1>

        <p className="text-white/80 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed animate-slide-up">
          An intimate dining experience where every plate is a masterpiece,
          crafted with passion and the finest seasonal ingredients.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <a
            href="#menu"
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-10 py-4 rounded-full text-lg transition-all duration-200 shadow-lg hover:shadow-amber-900/30 hover:scale-105"
          >
            View Our Menu
          </a>
          <a
            href="#reservations"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 font-semibold px-10 py-4 rounded-full text-lg transition-all duration-200 hover:scale-105"
          >
            Make a Reservation
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
