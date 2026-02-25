import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuGrid from "@/components/MenuGrid";
import Footer from "@/components/Footer";
import { menuSections } from "@/data/menuItems";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream-50">
      <Header />
      <Hero />

      {/* Menu Section */}
      <section id="menu" className="py-20 px-4 bg-cream-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-amber-600 font-medium tracking-[0.25em] uppercase text-sm mb-3">
              Explore
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-stone-900 mb-5">
              Our Menu
            </h2>
            <div className="section-divider max-w-sm mx-auto mb-6">
              <span className="text-amber-500 text-xl">✦</span>
            </div>
            <p className="text-stone-500 text-lg max-w-xl mx-auto leading-relaxed">
              Every dish is crafted with care, using seasonal ingredients
              sourced from local farms and trusted purveyors.
            </p>
          </div>

          {/* Menu Categories Nav */}
          <MenuGrid sections={menuSections} />
        </div>
      </section>

      {/* About Strip */}
      <section className="bg-stone-900 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-amber-400 font-medium tracking-[0.25em] uppercase text-sm mb-4">
            Our Philosophy
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-6 leading-tight">
            Food is how we express <em>love</em>
          </h2>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            La Maison was founded on a simple belief — that great food brings
            people together. Each plate tells a story of tradition, passion, and
            the finest seasonal produce.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { num: "15+", label: "Years of Excellence" },
              { num: "80+", label: "Seasonal Dishes" },
              { num: "3", label: "Michelin Stars" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-5xl text-amber-400 mb-2">
                  {stat.num}
                </div>
                <div className="text-stone-400 uppercase tracking-widest text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section
        id="reservations"
        className="py-24 px-4 bg-amber-600 text-white text-center"
      >
        <p className="font-medium tracking-[0.25em] uppercase text-sm mb-4 text-amber-100">
          Join Us
        </p>
        <h2 className="font-display text-4xl md:text-5xl mb-6">
          Reserve Your Table
        </h2>
        <p className="text-amber-100 text-lg max-w-md mx-auto mb-10">
          Secure your spot for an unforgettable dining experience. We look
          forward to welcoming you.
        </p>
        <a
          href="tel:+15551234567"
          className="inline-block bg-white text-amber-700 font-semibold px-10 py-4 rounded-full text-lg hover:bg-amber-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Call +1 (555) 123-4567
        </a>
        <p className="text-amber-200 text-sm mt-6">
          Open Tuesday – Sunday &nbsp;|&nbsp; 5:30 PM – 10:30 PM
        </p>
      </section>

      <Footer />
    </main>
  );
}
