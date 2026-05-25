import type { Metadata } from "next";
import Link from "next/link";
import { getServiceBySlug } from "@/lib/services";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "IT Architecture & Operating Model | 3B Consulting",
  description:
    "Architecture decisions that hold up in production. Target operating models that reflect how the bank actually works, not how a framework says it should.",
};

export default function ServicePage() {
  const service = getServiceBySlug("it-architecture-operating-model");
  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-4">
              Service
            </p>
            <h1 className="text-4xl sm:text-5xl text-white mb-6">
              {service.name}
            </h1>
            <p className="text-brand-gold text-base leading-relaxed">
              {service.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* The challenge */}
      <section className="py-20 bg-brand-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
              The challenge
            </p>
            <h2 className="text-2xl text-brand-navy mb-5">
              What banks are facing
            </h2>
            <p className="text-brand-text-muted text-sm leading-relaxed">
              {service.problem}
            </p>
          </div>
        </div>
      </section>

      {/* What 3B does */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
              Our approach
            </p>
            <h2 className="text-2xl text-brand-navy mb-5">What 3B does</h2>
            <p className="text-brand-text-muted text-sm leading-relaxed">
              {service.whatWeDo}
            </p>
          </div>
        </div>
      </section>

      {/* What good looks like */}
      <section className="py-20 bg-brand-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
              Target state
            </p>
            <h2 className="text-2xl text-brand-navy mb-5">
              What good looks like
            </h2>
            <p className="text-brand-text-muted text-sm leading-relaxed">
              {service.whatGoodLooksLike}
            </p>
          </div>
        </div>
      </section>

      {/* Why it matters now */}
      {service.whyItMattersNow &&
        !service.whyItMattersNow.startsWith("//") && (
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
                  Market context
                </p>
                <h2 className="text-2xl text-brand-navy mb-5">
                  Why it matters now
                </h2>
                <p className="text-brand-text-muted text-sm leading-relaxed">
                  {service.whyItMattersNow}
                </p>
              </div>
            </div>
          </section>
        )}

      {/* CTA */}
      <section className="py-16 bg-brand-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="text-2xl lg:text-3xl text-brand-navy font-serif text-center sm:text-left">
            Let&apos;s talk about your situation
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
