import Link from "next/link";

const serviceLinks = [
  { href: "/services/banking-core-systems", label: "Banking Core Systems" },
  { href: "/services/digital-ai-transformation", label: "Digital & AI Transformation" },
  { href: "/services/it-architecture-operating-model", label: "IT Architecture & Operating Model" },
  { href: "/services/program-delivery-management", label: "Program & Delivery Management" },
  { href: "/services/cloud-infrastructure", label: "Cloud Migration & Infrastructure" },
  { href: "/services/wealth-management-advisory", label: "Wealth Management Advisory" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <p className="font-serif text-2xl text-white">
                3B{" "}
                <span className="text-brand-gold text-sm font-sans tracking-widest uppercase">
                  Consulting SARL
                </span>
              </p>
              <p className="text-white/50 text-xs tracking-wider mt-1">
                Believe · Build · Become
              </p>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Boutique banking technology consultancy based in Luxembourg.
              Senior practitioners delivering transformation programmes across
              the EU.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 text-sm hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                {/* PLACEHOLDER: confirm email */}
                <a
                  href="mailto:contact@3bconsulting.lu"
                  className="hover:text-brand-gold transition-colors"
                >
                  contact@3bconsulting.lu
                </a>
              </li>
              <li>
                {/* PLACEHOLDER: add LinkedIn URL */}
                <a
                  href="#"
                  className="hover:text-brand-gold transition-colors"
                >
                  LinkedIn — 3B Consulting SARL
                </a>
              </li>
              <li className="text-white/50">
                Luxembourg, Grand Duchy of Luxembourg
              </li>
            </ul>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-block px-5 py-2.5 border border-brand-gold text-brand-gold text-sm font-medium hover:bg-brand-gold hover:text-white transition-colors rounded"
              >
                Get in touch →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} 3B Consulting SARL. All rights reserved.
            Luxembourg RCS: {/* PLACEHOLDER: add company registration number */}
          </p>
          <nav className="flex gap-6">
            <Link
              href="/services"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              Services
            </Link>
            <Link
              href="/about"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              About
            </Link>
            <Link
              href="/insights"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              Insights
            </Link>
            <Link
              href="/contact"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
