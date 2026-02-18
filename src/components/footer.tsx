import Link from "next/link";
import { Watch, Instagram, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    collection: [
      { label: "Heritage", href: "#" },
      { label: "Complications", href: "#" },
      { label: "Limited Editions", href: "#" },
      { label: "Bespoke", href: "#" },
    ],
    company: [
      { label: "About", href: "#" },
      { label: "Craftsmanship", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Careers", href: "#" },
    ],
    support: [
      { label: "Contact", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Warranty", href: "#" },
      { label: "Service", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Mail, href: "mailto:contact@atelierchronos.com", label: "Email" },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter Section */}
        <div className="mb-16 pb-16 border-b border-[#d4af37]/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-display font-semibold mb-2">
                Join Our World
              </h3>
              <p className="text-[#c0c0c0] font-body">
                Subscribe to receive exclusive insights into our latest creations
                and the art of fine watchmaking.
              </p>
            </div>
            <div>
              <form className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent border-[#d4af37] text-[#fafafa] placeholder:text-[#a3a3a3] focus:border-[#d4af37] focus:ring-[#d4af37]"
                  required
                />
                <Button className="bg-[#d4af37] text-[#1a1a1a] hover:bg-[#b8962e] font-light tracking-wide uppercase">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Watch className="size-6 text-[#d4af37]" />
              <span className="text-xl font-display font-semibold">
                Atelier Chronos
              </span>
            </Link>
            <p className="text-[#c0c0c0] text-sm font-body mb-4">
              Time, crafted into art. Handcrafted mechanical timepieces for
              discerning collectors.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-[#c0c0c0] hover:text-[#d4af37] transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Collection */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Collection
            </h4>
            <ul className="space-y-2">
              {footerLinks.collection.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#c0c0c0] hover:text-[#d4af37] transition-colors text-sm font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#c0c0c0] hover:text-[#d4af37] transition-colors text-sm font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#c0c0c0] hover:text-[#d4af37] transition-colors text-sm font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Visit Us
            </h4>
            <address className="text-[#c0c0c0] text-sm font-body not-italic">
              <p>Rue du Rhône 42</p>
              <p>1204 Geneva, Switzerland</p>
              <p className="mt-2">
                <a
                  href="tel:+41221234567"
                  className="hover:text-[#d4af37] transition-colors"
                >
                  +41 22 123 45 67
                </a>
              </p>
              <p>
                <a
                  href="mailto:contact@atelierchronos.com"
                  className="hover:text-[#d4af37] transition-colors"
                >
                  contact@atelierchronos.com
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#262626] flex flex-col md:flex-row justify-between items-center text-sm text-[#a3a3a3]">
          <p>&copy; {currentYear} Atelier Chronos. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="#"
              className="hover:text-[#d4af37] transition-colors font-body"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="hover:text-[#d4af37] transition-colors font-body"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="hover:text-[#d4af37] transition-colors font-body"
            >
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
