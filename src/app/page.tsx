import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Watch, Gem, Award, Settings } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const features = [
    {
      icon: Watch,
      title: "Handcrafted Complications",
      description: "Each movement is assembled by master watchmakers, featuring intricate complications that showcase centuries of horological expertise.",
    },
    {
      icon: Gem,
      title: "Premium Materials",
      description: "Only the finest materials adorn our timepieces—sapphire crystal, precious metals, and ethically sourced gemstones.",
    },
    {
      icon: Award,
      title: "Limited Editions",
      description: "Every Atelier Chronos watch is a limited edition, with each piece numbered and accompanied by a certificate of authenticity.",
    },
    {
      icon: Settings,
      title: "Swiss Heritage",
      description: "Rooted in the Swiss watchmaking tradition, we honor the craft while pushing the boundaries of contemporary design.",
    },
  ];

  const testimonials = [
    {
      quote: "Atelier Chronos doesn't just make watches; they create heirlooms that will be treasured for generations. The attention to detail is simply extraordinary.",
      author: "Eleanor W.",
      title: "Collector, New York",
    },
    {
      quote: "The complexity and beauty of their complications reveal a level of craftsmanship rarely seen today. Each piece tells a story of dedication and passion.",
      author: "James C.",
      title: "Watch Enthusiast, Tokyo",
    },
    {
      quote: "Bespoke service at its finest. The team at Atelier Chronos brought my vision to life with unparalleled expertise and discretion.",
      author: "Isabella M.",
      title: "Private Client, Geneva",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1587876931567-564ce588bfbd?q=80&w=2000&auto=format&fit=crop')",
            }}
          >
            <div className="w-full h-full bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-[4.5rem] font-display font-semibold leading-tight text-white mb-6 drop-shadow-lg">
            Time, crafted into art.
          </h1>
          <p className="text-lg md:text-xl font-body text-[#d4af37] mb-10 max-w-2xl mx-auto">
            Limited edition mechanical masterpieces, where centuries-old Swiss
            craftsmanship meets contemporary design.
          </p>
          <Button
            size="lg"
            className="border-2 border-[#d4af37] bg-transparent text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a1a1a] transition-all duration-300 font-light tracking-wide uppercase px-8 py-6"
          >
            Explore the Collection
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-[#d4af37]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#1a1a1a] mb-4">
              What Sets Us Apart
            </h2>
            <div className="w-24 h-0.5 bg-[#d4af37] mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border border-[#e5e5e5] bg-white hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <Icon className="size-10 text-[#d4af37]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-[#1a1a1a] mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-[#6b6b6b] font-body leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#1a1a1a] mb-4">
              Voices of Distinction
            </h2>
            <div className="w-24 h-0.5 bg-[#d4af37] mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-2 -top-2 text-8xl text-[#d4af37]/10 font-display">
                  &
                </div>
                <blockquote className="relative z-10">
                  <p className="text-xl italic font-display text-[#1a1a1a] mb-4 leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <footer className="text-sm font-body">
                    <p className="font-semibold text-[#1a1a1a]">
                      {testimonial.author}
                    </p>
                    <p className="text-[#6b6b6b]">{testimonial.title}</p>
                  </footer>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-[#1a1a1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-white mb-4">
            Experience the Extraordinary
          </h2>
          <p className="text-lg text-[#c0c0c0] font-body mb-10 max-w-2xl mx-auto">
            We invite you to discover the world of Atelier Chronos. Schedule a
            private viewing at one of our ateliers and witness the artistry of
            fine watchmaking firsthand.
          </p>
          <Button
            size="lg"
            className="bg-[#d4af37] text-[#1a1a1a] hover:bg-[#b8962e] transition-colors font-light tracking-wide uppercase px-8 py-6"
          >
            Book a private viewing
          </Button>

          <div className="mt-12 pt-8 border-t border-[#262626] grid md:grid-cols-3 gap-8 text-sm text-[#a3a3a3] font-body">
            <div>
              <p className="font-semibold mb-2 text-[#d4af37]">Atelier Geneva</p>
              <p>Rue du Rhône 42</p>
              <p>1204 Geneva, Switzerland</p>
            </div>
            <div>
              <p className="font-semibold mb-2 text-[#d4af37]">Atelier New York</p>
              <p>520 Madison Avenue</p>
              <p>New York, NY 10022</p>
            </div>
            <div>
              <p className="font-semibold mb-2 text-[#d4af37]">Atelier Tokyo</p>
              <p>2-1-1 Otemachi</p>
              <p>Chiyoda-ku, Tokyo 100-0004</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
