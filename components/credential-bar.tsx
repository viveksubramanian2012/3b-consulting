interface Stat {
  value: string;
  label: string;
  sub?: string;
}

const stats: Stat[] = [
  { value: "19+", label: "Years in Banking Technology" },
  { value: "3", label: "Continents of delivery experience" },
  { value: "TOGAF · PRINCE2 · AWS", label: "Certifications" },
  { value: "Luxembourg", label: "EU · Middle East · Africa · Nordics", sub: "Geographies served" },
];

export default function CredentialBar() {
  return (
    <div className="bg-brand-off-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat) => (
            <div key={stat.value} className="text-center lg:text-left lg:border-r lg:border-gray-200 lg:last:border-r-0 lg:px-8 lg:first:pl-0">
              <p className="text-brand-navy font-semibold text-lg lg:text-xl font-sans">
                {stat.value}
              </p>
              <p className="text-brand-text-muted text-xs mt-1 leading-tight">
                {stat.label}
              </p>
              {stat.sub && (
                <p className="text-brand-text-muted text-xs font-medium mt-0.5">
                  {stat.sub}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
