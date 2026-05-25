import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { Mail, ExternalLink, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with 3B Consulting SARL. If you're working through a banking technology decision, a transformation programme, or an operating model challenge — we're happy to have a direct conversation.",
  openGraph: {
    title: "Contact | 3B Consulting SARL",
    description:
      "Talk directly to a senior banking technology practitioner. No deck, no sales process.",
  },
};

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl text-white mb-6">
              Let&apos;s talk
            </h1>
            <p className="text-brand-gold/80 text-lg leading-relaxed">
              If you&apos;re working through a banking technology decision, a
              transformation programme, or an operating model challenge —
              we&apos;re happy to have a direct conversation. No deck, no sales
              process.
            </p>
          </div>
        </div>
      </section>

      {/* Form + details */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Contact details */}
            <div className="space-y-8">
              <div>
                <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-6">
                  Direct contact
                </p>
                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <Mail
                      className="text-brand-gold mt-0.5 flex-shrink-0"
                      size={16}
                    />
                    <div>
                      <p className="text-xs text-brand-text-muted mb-0.5">
                        Email
                      </p>
                      {/* PLACEHOLDER: confirm email */}
                      <a
                        href="mailto:contact@3bconsulting.lu"
                        className="text-sm text-brand-navy hover:text-brand-gold transition-colors font-medium"
                      >
                        contact@3bconsulting.lu
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <ExternalLink
                      className="text-brand-gold mt-0.5 flex-shrink-0"
                      size={16}
                    />
                    <div>
                      <p className="text-xs text-brand-text-muted mb-0.5">
                        LinkedIn
                      </p>
                      {/* PLACEHOLDER: add LinkedIn URL */}
                      <a
                        href="#"
                        className="text-sm text-brand-navy hover:text-brand-gold transition-colors font-medium"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        3B Consulting SARL
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="text-brand-gold mt-0.5 flex-shrink-0"
                      size={16}
                    />
                    <div>
                      <p className="text-xs text-brand-text-muted mb-0.5">
                        Location
                      </p>
                      <p className="text-sm text-brand-navy font-medium">
                        Luxembourg, Grand Duchy of Luxembourg
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="border-t border-gray-100 pt-8">
                <p className="text-brand-text-muted text-xs leading-relaxed">
                  We typically respond within one business day. If your enquiry
                  is time-sensitive, please indicate that in your message.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
