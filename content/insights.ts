export interface Insight {
  id: string;
  excerpt: string;
  date: string;
  linkedinUrl: string; // PLACEHOLDER: add real LinkedIn post URLs
}

// TODO: replace with real LinkedIn post content
export const insights: Insight[] = [
  {
    id: '1',
    excerpt: "The most expensive assumption in a core banking programme is that the vendor's default configuration is a reasonable starting point. It rarely is. Banks have products; the system has parameters. Closing that gap is where the real work happens.",
    date: 'May 2026',
    linkedinUrl: '#', // PLACEHOLDER: add LinkedIn URL
  },
  {
    id: '2',
    excerpt: "DORA's ICT risk management requirements are not a compliance exercise you can delegate to IT. They require a level of architectural clarity about your third-party dependencies that most EU banks don't yet have. The gap between the obligation and the documentation is significant.",
    date: 'April 2026',
    linkedinUrl: '#', // PLACEHOLDER: add LinkedIn URL
  },
  {
    id: '3',
    excerpt: "Offshore development centres work when the governance model is designed before the centre is stood up — not after problems surface. The banks that struggle most with offshore quality are the ones who started with headcount and tried to add governance later.",
    date: 'March 2026',
    linkedinUrl: '#', // PLACEHOLDER: add LinkedIn URL
  },
];
