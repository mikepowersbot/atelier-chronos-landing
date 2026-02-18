import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function BrandGuidelines() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-semibold text-[#1a1a1a] mb-4">
              Brand Guidelines
            </h1>
            <p className="text-lg text-[#6b6b6b] font-body max-w-2xl mx-auto">
              A comprehensive guide to the Atelier Chronos visual identity,
              ensuring consistency across all touchpoints.
            </p>
            <div className="w-24 h-0.5 bg-[#d4af37] mx-auto mt-6" />
          </div>

          {/* Brand Identity */}
          <section className="mb-20">
            <div className="bg-white rounded-lg border border-[#e5e5e5] p-8 md:p-12 shadow-sm">
              <h2 className="text-2xl font-display font-semibold text-[#1a1a1a] mb-6 flex items-center gap-3">
                <span className="text-[#d4af37]">01.</span> Brand Identity
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-semibold text-[#1a1a1a] mb-1">
                    Brand Name
                  </h3>
                  <p className="text-2xl font-display text-[#d4af37]">
                    Atelier Chronos
                  </p>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-[#1a1a1a] mb-1">
                    Tagline
                  </h3>
                  <p className="text-xl font-display italic text-[#1a1a1a]">
                    &ldquo;Time, crafted into art.&rdquo;
                  </p>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-[#1a1a1a] mb-2">
                    Business Purpose
                  </h3>
                  <p className="text-[#6b6b6b] font-body leading-relaxed">
                    A high-end luxury watch manufacturer specializing in limited
                    edition mechanical watches with complex complications and
                    custom designs for discerning collectors. Each timepiece is
                    both a precise instrument and a work of art that tells a
                    story through time.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Color Palette */}
          <section className="mb-20">
            <h2 className="text-2xl font-display font-semibold text-[#1a1a1a] mb-6 flex items-center gap-3">
              <span className="text-[#d4af37]">02.</span> Color Palette
            </h2>

            <div className="bg-white rounded-lg border border-[#e5e5e5] p-8 shadow-sm">
              <p className="text-[#6b6b6b] font-body mb-8">
                Our color palette embodies sophistication and luxury. The
                contrast between charcoal and gold creates an unmistakable
                premium feel, while silver accents add refinement.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Primary Colors */}
                <div className="space-y-6">
                  <h3 className="font-display font-semibold text-[#1a1a1a] border-b border-[#e5e5e5] pb-2">
                    Primary Colors
                  </h3>

                  <div className="space-y-4">
                    <ColorSwatch
                      color="#1a1a1a"
                      name="Charcoal"
                      usage="Primary brand color for text, backgrounds, and emphasis"
                    />
                    <ColorSwatch
                      color="#d4af37"
                      name="Gold"
                      usage="Accent color for CTAs, highlights, and premium details"
                    />
                    <ColorSwatch
                      color="#c0c0c0"
                      name="Silver"
                      usage="Secondary accent for subtle elements and metallic finishes"
                    />
                  </div>
                </div>

                {/* Backgrounds & Text */}
                <div className="space-y-6">
                  <h3 className="font-display font-semibold text-[#1a1a1a] border-b border-[#e5e5e5] pb-2">
                    Backgrounds & Text
                  </h3>

                  <div className="space-y-4">
                    <ColorSwatch
                      color="#fafafa"
                      name="Off-White"
                      usage="Primary background—clean, gallery-like"
                      isDarkText
                    />
                    <ColorSwatch
                      color="#ffffff"
                      name="Pure White"
                      usage="Cards, overlays, and light surfaces"
                      isDarkText
                    />
                    <ColorSwatch
                      color="#0a0a0a"
                      name="Deep Black"
                      usage="Dark mode backgrounds and standout sections"
                      isLightText
                    />
                  </div>
                </div>
              </div>

              {/* Color Combinations */}
              <div className="mt-8 pt-8 border-t border-[#e5e5e5]">
                <h3 className="font-display font-semibold text-[#1a1a1a] mb-4">
                  Color Combinations
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-[#1a1a1a] text-white p-4 rounded">
                    <p className="font-display font-semibold mb-1">
                      Primary on Charcoal
                    </p>
                    <p className="text-sm text-[#c0c0c0]">
                      White text on dark background
                    </p>
                  </div>
                  <div className="bg-[#d4af37] text-[#1a1a1a] p-4 rounded">
                    <p className="font-display font-semibold mb-1">
                      Gold CTA Button
                    </p>
                    <p className="text-sm text-[#1a1a1a]/80">
                      Gold with dark text
                    </p>
                  </div>
                  <div className="bg-[#fafafa] text-[#1a1a1a] p-4 rounded border border-[#e5e5e5]">
                    <p className="font-display font-semibold mb-1">
                      Light Background
                    </p>
                    <p className="text-sm text-[#6b6b6b]">
                      Dark text on off-white
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Typography */}
          <section className="mb-20">
            <h2 className="text-2xl font-display font-semibold text-[#1a1a1a] mb-6 flex items-center gap-3">
              <span className="text-[#d4af37]">03.</span> Typography
            </h2>

            <div className="bg-white rounded-lg border border-[#e5e5e5] p-8 shadow-sm">
              <p className="text-[#6b6b6b] font-body mb-8">
                Typography is the voice of our brand. Playfair Display conveys
                elegance and heritage, while Lato provides clarity and
                readability for body text.
              </p>

              <div className="space-y-8">
                {/* Playfair Display */}
                <div>
                  <h3 className="font-display font-semibold text-[#1a1a1a] mb-4">
                    Primary Font: Playfair Display
                  </h3>
                  <p className="text-sm text-[#6b6b6b] mb-4 font-body">
                    Used for headings, hero text, navigation, and the logo.
                    Google Fonts link:
                  </p>
                  <code className="block bg-[#1a1a1a] text-[#d4af37] p-3 rounded text-sm mb-4 font-mono">
                    @import
                    url(&apos;https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap&apos;);
                  </code>
                  <div className="border border-[#e5e5e5] p-6 rounded">
                    <p className="text-4xl font-display text-[#1a1a1a] mb-2">
                      Aa Bb Cc Dd Ee
                    </p>
                    <p className="text-[#6b6b6b] text-sm font-body">
                      Playfair Display - Regular 400
                    </p>
                  </div>
                </div>

                {/* Lato */}
                <div>
                  <h3 className="font-display font-semibold text-[#1a1a1a] mb-4">
                    Secondary Font: Lato
                  </h3>
                  <p className="text-sm text-[#6b6b6b] mb-4 font-body">
                    Used for body copy, buttons, captions, and form elements.
                    Google Fonts link:
                  </p>
                  <code className="block bg-[#1a1a1a] text-[#d4af37] p-3 rounded text-sm mb-4 font-mono">
                    @import
                    url(&apos;https://fonts.googleapis.com/css2?family=Lato:wght@300;400;500;700&display=swap&apos;);
                  </code>
                  <div className="border border-[#e5e5e5] p-6 rounded">
                    <p className="text-lg font-body text-[#1a1a1a]">
                      Aa Bb Cc Dd Ee
                    </p>
                    <p className="text-[#6b6b6b] text-sm mt-2">
                      Lato - Regular 400
                    </p>
                  </div>
                </div>

                {/* Type Scale */}
                <div>
                  <h3 className="font-display font-semibold text-[#1a1a1a] mb-4">
                    Type Scale
                  </h3>
                  <div className="border border-[#e5e5e5] rounded overflow-hidden">
                    {[
                      { name: "Hero Heading", size: "text-[4.5rem] md:text-[4.5rem] text-5xl md:text-6xl", css: "72px / 4.5rem" },
                      { name: "H1", size: "text-3xl md:text-[3rem]", css: "48px / 3rem" },
                      { name: "H2", size: "text-2xl md:text-[2rem]", css: "32px / 2rem" },
                      { name: "Body", size: "text-base md:text-[1.125rem]", css: "18px / 1.125rem" },
                      { name: "Caption", size: "text-sm md:text-[0.875rem]", css: "14px / 0.875rem" },
                      { name: "Button", size: "text-sm md:text-sm", css: "16px / 1rem" },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between py-4 px-6 border-b border-[#f5f5f5] last:border-b-0"
                      >
                        <span className="text-[#6b6b6b] font-body text-sm w-32">
                          {item.name}
                        </span>
                        <span className={`font-display ${item.size} text-[#1a1a1a]`}>
                          Sample {item.name}
                        </span>
                        <span className="text-[#c0c0c0] font-mono text-sm w-32 text-right">
                          {item.css}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Voice & Tone */}
          <section className="mb-20">
            <h2 className="text-2xl font-display font-semibold text-[#1a1a1a] mb-6 flex items-center gap-3">
              <span className="text-[#d4af37]">04.</span> Voice & Tone
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg border border-[#e5e5e5] p-8 shadow-sm">
                <h3 className="font-display font-semibold text-[#1a1a1a] mb-4">
                  Core Principles
                </h3>
                <ul className="space-y-4 text-[#6b6b6b] font-body">
                  <li className="flex items-start gap-3">
                    <span className="text-[#d4af37] text-lg leading-none mt-1">•</span>
                    <span>
                      <strong className="text-[#1a1a1a]">Elegant and authoritative:</strong> Speak with confidence and sophistication, never pretentious.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#d4af37] text-lg leading-none mt-1">•</span>
                    <span>
                      <strong className="text-[#1a1a1a]">Speak like a master craftsman:</strong> Use precise language that reflects deep expertise and passion for the craft.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#d4af37] text-lg leading-none mt-1">•</span>
                    <span>
                      <strong className="text-[#1a1a1a]">Precision and artistry in every word:</strong> Balance technical accuracy with poetic sensibility.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg border border-[#e5e5e5] p-8 shadow-sm">
                <h3 className="font-display font-semibold text-[#1a1a1a] mb-4">
                  Do&apos;s and Don&apos;ts
                </h3>
                <ul className="space-y-3 text-[#6b6b6b] font-body">
                  <li className="flex items-start gap-3">
                    <span className="text-[#22c55e] text-lg">✓</span>
                    <span>Use generous whitespace</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#22c55e] text-lg">✓</span>
                    <span>Feature high-quality imagery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#22c55e] text-lg">✓</span>
                    <span>Emphasize heritage and craftsmanship</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#22c55e] text-lg">✓</span>
                    <span>Use subtle gold accents sparingly</span>
                  </li>
                  <li className="flex items-start gap-3 pt-2 border-t border-[#f5f5f5]">
                    <span className="text-[#ef4444] text-lg">✗</span>
                    <span>Use bright, playful colors</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#ef4444] text-lg">✗</span>
                    <span>Use casual or slang language</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#ef4444] text-lg">✗</span>
                    <span>Overcrowd layouts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#ef4444] text-lg">✗</span>
                    <span>Use non-serif fonts for headings</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Logo Concept */}
          <section className="mb-20">
            <h2 className="text-2xl font-display font-semibold text-[#1a1a1a] mb-6 flex items-center gap-3">
              <span className="text-[#d4af37]">05.</span> Logo Concept
            </h2>

            <div className="bg-white rounded-lg border border-[#e5e5e5] p-8 shadow-sm">
              <div className="md:flex items-center gap-12">
                <div className="mb-8 md:mb-0">
                  <div className="bg-[#fafafa] border border-[#e5e5e5] p-8 rounded text-center">
                    <p className="text-3xl font-display font-semibold text-[#1a1a1a]">
                      Atelier Chronos
                    </p>
                    <div className="w-16 h-0.5 bg-[#d4af37] mx-auto mt-3" />
                  </div>
                </div>
                <div className="flex-1 text-[#6b6b6b] font-body space-y-4">
                  <p>
                    The Atelier Chronos wordmark uses Playfair Display in regular
                    or medium weight, accompanied by a subtle gold underline or
                    dividing line. The logo should always appear in either:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Charcoal (#1a1a1a) on light backgrounds</li>
                    <li>White (#ffffff) on dark backgrounds</li>
                    <li>Gold (#d4af37) for special applications</li>
                  </ul>
                  <p>
                    The logo should always have clear space around it equal to
                    the height of the letter &quot;A&quot; in the wordmark. Do not
                    distort, rotate, or modify the logo in any way.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

interface ColorSwatchProps {
  color: string;
  name: string;
  usage: string;
  isDarkText?: boolean;
  isLightText?: boolean;
}

function ColorSwatch({
  color,
  name,
  usage,
  isDarkText = true,
  isLightText = false,
}: ColorSwatchProps) {
  return (
    <div className="flex items-start gap-4">
      <div
        className="w-16 h-16 rounded border border-[#e5e5e5] flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-display font-semibold text-[#1a1a1a]">{name}</p>
          <code className="text-xs bg-[#1a1a1a] text-[#d4af37] px-2 py-0.5 rounded font-mono">
            {color.toUpperCase()}
          </code>
        </div>
        <p className={`text-sm ${isDarkText ? "text-[#6b6b6b]" : "text-[#c0c0c0]"} font-body`}>
          {usage}
        </p>
        <div
          className={`mt-2 py-1 px-2 rounded text-xs font-mono ${isDarkText ? "text-[#1a1a1a] bg-[#f5f5f5]" : "text-[#fafafa] bg-[#1a1a1a]"}`}
        >
          {isLightText ? "Light text on dark" : "Dark text on light"}
        </div>
      </div>
    </div>
  );
}
