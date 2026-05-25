import type { Metadata } from "next";
import Link from "next/link";
import ServiceCard from "@/components/service-card";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Six practice areas built around the real problems banks face — Banking Core Systems, Digital & AI Transformation, IT Architecture, Program Delivery, Cloud Infrastructure, and Wealth Management Advisory.",
  openGraph: {
    title: "Services | 3B Consulting SARL",
    description:
      "Six practice areas built around the real problems banks face — not service lines invented to win RFPs.",
  },
};

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl text-white mb-6">
              Six practice areas
            </h1>
            <p className="text-brand-gold/80 text-lg leading-relaxed">
              Built around the real problems banks face — not service lines
              invented to win RFPs.
            </p>
          </div>
        </div>
      </section>

      {/* Service cards — full descriptions */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                slug={service.slug}
                name={service.name}
                description={service.fullDescription}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="text-2xl lg:text-3xl text-brand-navy font-serif text-center sm:text-left">
            Not sure which practice area fits your situation?
          </h2>
          <Link
            href="/contact"
            className="flex-shrink-0 px-8 py-3.5 bg-brand-navy text-white text-sm font-semibold rounded hover:bg-brand-navy-light transition-colors"
          >
            Talk to us directly
          </Link>
        </div>
      </section>
    </>
  );
}
