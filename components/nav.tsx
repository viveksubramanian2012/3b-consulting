"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent"
            : "bg-white border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex-shrink-0">
              <Logo inverted={isTransparent} />
            </Link>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors relative pb-0.5 group ${
                    isTransparent
                      ? "text-white hover:text-brand-gold"
                      : "text-brand-navy hover:text-brand-gold"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-brand-gold transition-all duration-200 ${
                      pathname.startsWith(link.href)
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
              <Link
                href="/contact"
                className="ml-2 px-5 py-2 bg-brand-gold text-white text-sm font-semibold rounded tracking-wide hover:bg-amber-600 transition-colors"
              >
                Talk to us
              </Link>
            </nav>

            {/* Mobile hamburger */}
            <button
              className={`md:hidden p-2 rounded ${
                isTransparent ? "text-white" : "text-brand-navy"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-brand-navy flex flex-col pt-20">
          <nav className="flex flex-col items-center justify-center flex-1 gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-2xl font-medium tracking-wide text-white hover:text-brand-gold transition-colors ${
                  pathname.startsWith(link.href) ? "text-brand-gold" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-4 px-8 py-3 bg-brand-gold text-white text-lg font-semibold rounded tracking-wide"
            >
              Talk to us
            </Link>
          </nav>
          <p className="text-center text-brand-gold/50 text-xs tracking-widest pb-8">
            Believe · Build · Become
          </p>
        </div>
      )}
    </>
  );
}

function Logo({ inverted }: { inverted: boolean }) {
  return (
    <div className="flex flex-col leading-none">
      <span
        className={`font-serif text-2xl font-bold ${
          inverted ? "text-white" : "text-brand-navy"
        }`}
      >
        3B{" "}
        <span
          className={`text-sm font-sans font-medium tracking-widest uppercase ${
            inverted ? "text-brand-gold" : "text-brand-gold"
          }`}
        >
          Consulting SARL
        </span>
      </span>
      <span
        className={`text-xs tracking-wider font-sans ${
          inverted ? "text-white/70" : "text-brand-navy/60"
        }`}
      >
        Believe · Build · Become
      </span>
    </div>
  );
}
