import Link from "next/link";
import {
  Server,
  Cpu,
  Layout,
  ClipboardList,
  Cloud,
  Briefcase,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Server,
  Cpu,
  Layout,
  ClipboardList,
  Cloud,
  Briefcase,
};

interface ServiceCardProps {
  slug: string;
  name: string;
  description: string;
  icon: string;
  variant?: "default" | "compact";
}

export default function ServiceCard({
  slug,
  name,
  description,
  icon,
  variant = "default",
}: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Server;

  return (
    <div
      className={`group border border-gray-200 hover:border-brand-gold transition-colors duration-200 rounded bg-white flex flex-col ${
        variant === "compact" ? "p-6" : "p-8"
      }`}
    >
      <div className="mb-4">
        <Icon className="text-brand-gold" size={variant === "compact" ? 20 : 24} />
      </div>
      <h3
        className={`font-semibold text-brand-navy mb-3 ${
          variant === "compact" ? "text-base" : "text-lg"
        }`}
      >
        {name}
      </h3>
      <p className="text-brand-text-muted text-sm leading-relaxed flex-1">
        {description}
      </p>
      <Link
        href={`/services/${slug}`}
        className="mt-5 text-sm font-medium text-brand-gold hover:text-amber-600 transition-colors inline-flex items-center gap-1"
      >
        Learn more →
      </Link>
    </div>
  );
}
