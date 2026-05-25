import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "3B Consulting was founded to fill a specific gap — senior banking technology expertise, available directly, without the overhead of a large consultancy.",
  openGraph: {
    title: "About | 3B Consulting SARL",
    description:
      "Built from 19 years inside banking technology. Senior practitioners, not slides.",
  },
};

const credentials = [
  "TOGAF Certified",
  "PRINCE2 Practitioner",
  "PRINCE2 Agile",
  "AWS Cloud Practitioner",
  "19 Years Banking Technology",
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl text-white mb-6">
              Built from 19 years inside banking technology
            </h1>
            <p className="text-brand-gold/80 text-lg leading-relaxed">
              3B Consulting was founded to fill a specific gap — senior banking
              technology expertise, available directly, without the overhead of
              a large consultancy.
            </p>
          </div>
        </div>
      </section>

      {/* The 3B brand */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
              The firm
            </p>
            <h2 className="text-3xl text-brand-navy mb-12">
              Believe. Build. Become.
            </h2>
            <div className="space-y-10">
              <div className="border-l-2 border-brand-gold pl-6">
                <h3 className="text-base font-semibold text-brand-navy mb-2">
                  Believe
                </h3>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  We take on engagements we believe we can deliver. That means
                  turning work down when it isn&apos;t the right fit. Our clients
                  get the version of us that is fully committed, not stretched.
                </p>
              </div>
              <div className="border-l-2 border-brand-gold pl-6">
                <h3 className="text-base font-semibold text-brand-navy mb-2">
                  Build
                </h3>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  We build real things. Configured systems, designed
                  architectures, running programmes, documented processes. Not
                  reports that gather dust.
                </p>
              </div>
              <div className="border-l-2 border-brand-gold pl-6">
                <h3 className="text-base font-semibold text-brand-navy mb-2">
                  Become
                </h3>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  The goal isn&apos;t to stay on site indefinitely. We design
                  ourselves out of engagements by building capability in the
                  teams we work with.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24 bg-brand-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-1">
              {/* PHOTO PLACEHOLDER */}
              <div className="w-full aspect-square bg-brand-navy/10 rounded flex items-center justify-center border border-brand-navy/20 max-w-xs">
                <p className="text-brand-text-muted text-xs text-center px-4">
                  Photo placeholder — replace with professional headshot
                </p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
                Founder
              </p>
              <h2 className="text-3xl text-brand-navy mb-2">
                Vivek Subramanian
              </h2>
              <p className="text-brand-text-muted text-sm mb-6">
                Founder &amp; Principal Consultant
              </p>
              <div className="space-y-4 text-brand-text-muted text-sm leading-relaxed">
                <p>
                  Vivek Subramanian has spent 19 years in banking technology,
                  working across India, Africa, the Middle East, the Nordics,
                  and Western Europe. He has held every seat — business
                  analyst, project manager, solution architect, service
                  delivery manager, and consulting director — before founding
                  3B Consulting in Luxembourg.
                </p>
                <p>
                  His deepest specialisation is Temenos T24/Transact, with a
                  decade of hands-on implementation and upgrade experience. He
                  is TOGAF Certified, PRINCE2 Practitioner and Agile, and an
                  AWS Cloud Practitioner.
                </p>
                <p>
                  3B was built on a simple premise: banks deserve access to
                  practitioners, not just consultants.
                </p>
              </div>

              {/* Credential strip */}
              <div className="mt-8 flex flex-wrap gap-2">
                {credentials.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1.5 border border-brand-navy/20 rounded text-xs font-medium text-brand-navy bg-white"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxembourg and EU */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
              Base of operations
            </p>
            <h2 className="text-3xl text-brand-navy mb-6">
              Luxembourg as a deliberate choice
            </h2>
            <p className="text-brand-text-muted text-sm leading-relaxed">
              Luxembourg is one of the most significant financial centres in
              the European Union — home to a concentration of private banks,
              fund administrators, payment institutions, and insurance groups
              that require both deep technical expertise and precise regulatory
              understanding. Being based here means understanding the CSSF
              supervisory framework, the practical implications of DORA for
              EU-regulated entities, and the cross-border complexity that
              defines how most Luxembourg-based financial institutions operate.
              It also means being genuinely accessible to clients across the
              EU, with the regulatory frame of reference to be immediately
              useful rather than requiring orientation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="text-2xl lg:text-3xl text-brand-navy font-serif text-center sm:text-left">
            Ready to talk about your next transformation?
          </h2>
          <Link
            href="/contact"
            className="flex-shrink-0 px-8 py-3.5 bg-brand-navy text-white text-sm font-semibold rounded hover:bg-brand-navy-light transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
