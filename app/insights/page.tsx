import type { Metadata } from "next";
import { insights } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical commentary on banking technology, transformation, and the realities of delivery in EU financial services.",
  openGraph: {
    title: "Insights | 3B Consulting SARL",
    description:
      "Perspectives from the field — banking technology, transformation, and EU financial services.",
  },
};

export default function Insights() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl text-white mb-6">
              Perspectives from the field
            </h1>
            <p className="text-brand-gold/80 text-lg leading-relaxed">
              Practical commentary on banking technology, transformation, and
              the realities of delivery in EU financial services.
            </p>
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {insights.map((post) => (
              <div
                key={post.id}
                className="border border-gray-200 rounded p-8 flex flex-col"
              >
                <p className="text-brand-text-dark text-sm leading-relaxed flex-1">
                  &ldquo;{post.excerpt}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-brand-text-muted text-xs">{post.date}</span>
                  <a
                    href={post.linkedinUrl}
                    className="text-brand-gold text-xs font-medium hover:text-amber-600 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read on LinkedIn →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-brand-text-muted text-sm mb-6">
            These posts are published on LinkedIn. Follow for regular updates.
          </p>

          {/* PLACEHOLDER: add LinkedIn URL */}
          <a
            href="#"
            className="inline-block px-6 py-3 border border-brand-navy text-brand-navy text-sm font-medium hover:bg-brand-navy hover:text-white transition-colors rounded"
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow on LinkedIn →
          </a>
        </div>
      </section>

      {/* Coming soon note */}
      <section className="py-16 bg-brand-off-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-text-muted text-sm text-center">
            Long-form articles and case studies coming in Q3 2026.
          </p>
        </div>
      </section>
    </>
  );
}
