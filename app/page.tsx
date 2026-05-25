import type { Metadata } from "next";
import Link from "next/link";
import ServiceCard from "@/components/service-card";
import CredentialBar from "@/components/credential-bar";
import { services } from "@/lib/services";
import { insights } from "@/content/insights";

export const metadata: Metadata = {
  title: "3B Consulting SARL | Banking Technology Consultancy, Luxembourg",
  description:
    "3B Consulting SARL is a boutique banking technology consultancy based in Luxembourg, specialising in Temenos implementation, digital transformation, and IT architecture for EU banks.",
  openGraph: {
    title: "3B Consulting SARL | Banking Technology Consultancy, Luxembourg",
    description:
      "Senior banking technology practitioners delivering transformation programmes across Luxembourg and the EU.",
  },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy min-h-[90vh] flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Banking transformation, delivered by people who&apos;ve done it.
            </h1>
            <p className="text-lg text-brand-gold/80 max-w-xl leading-relaxed mb-10">
              3B Consulting works with banks and financial institutions across
              Luxembourg and the EU to modernise core systems, redesign
              operating models, and build fit-for-purpose digital capabilities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-block px-8 py-3.5 bg-brand-gold text-white font-semibold text-sm rounded hover:bg-amber-600 transition-colors text-center"
              >
                Talk to us
              </Link>
              <Link
                href="/services"
                className="inline-block px-8 py-3.5 border border-white/40 text-white font-semibold text-sm rounded hover:border-white hover:bg-white/10 transition-colors text-center"
              >
                What we do
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Credential bar */}
      <CredentialBar />

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
            What we do
          </p>
          <h2 className="text-3xl lg:text-4xl text-brand-navy mb-14">
            Six practice areas. One firm that knows banking end to end.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                slug={service.slug}
                name={service.name}
                description={service.shortDescription}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why 3B */}
      <section className="py-24 bg-brand-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl text-brand-navy mb-14">
            Why a boutique, and why 3B specifically
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div>
              <h3 className="text-base font-semibold text-brand-navy mb-3">
                Practitioner depth, not slides
              </h3>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Every engagement is led by someone who has held implementation
                responsibility on live banking programmes. We&apos;ve made the
                calls that matter, not just advised on them.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-brand-navy mb-3">
                Boutique speed, no bench overhead
              </h3>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                You work directly with the person who sold you the engagement.
                No junior handoffs, no account management layers, no staff
                augmentation dressed up as consulting.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-brand-navy mb-3">
                Luxembourg and EU by design
              </h3>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                We understand CSSF expectations, DORA obligations, and the
                specific pressures facing EU banks. Our frame of reference is
                Continental Europe, not generic global best practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insights teaser */}
      <section className="py-24 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
            Insights
          </p>
          <h2 className="text-3xl lg:text-4xl text-white mb-12">
            Perspectives from the field
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {insights.map((post) => (
              <div
                key={post.id}
                className="border border-brand-gold/30 rounded p-6 flex flex-col bg-brand-navy-light"
              >
                <p className="text-white/80 text-sm leading-relaxed flex-1">
                  &ldquo;{post.excerpt}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-brand-text-muted text-xs">{post.date}</span>
                  <a
                    href={post.linkedinUrl}
                    className="text-brand-gold text-xs font-medium hover:text-amber-400 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read on LinkedIn →
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            {/* PLACEHOLDER: add LinkedIn URL */}
            <a
              href="#"
              className="inline-block px-6 py-3 border border-brand-gold text-brand-gold text-sm font-medium hover:bg-brand-gold hover:text-white transition-colors rounded"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on LinkedIn →
            </a>
          </div>
        </div>
      </section>

      {/* Footer CTA band */}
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
