export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  icon: string; // lucide icon name as string
  problem: string;
  whatWeDo: string;
  whatGoodLooksLike: string;
  whyItMattersNow?: string;
}

export const services: Service[] = [
  {
    slug: 'banking-core-systems',
    name: 'Banking Core Systems Implementation',
    shortDescription: "Temenos Transact, Wealth Suite, and Digital — implementation, configuration, and upgrade projects done by people who've lived in the system.",
    fullDescription: "Core banking implementation is where programmes succeed or fail. We bring Temenos Transact, Wealth Suite, and Digital implementation experience from live programmes across retail, corporate, and private banking. Configuration, data migration, integration design, UAT support — with the system knowledge to spot problems before they become defects. We've held implementation responsibility, not just advisory roles.",
    icon: 'Server',
    problem: "Most core banking programmes fail not because of the technology but because of the gap between what the system can do and what the bank actually needs it to do. Configuration decisions made early compound into operational issues late. Data migration is underestimated. UAT is compressed. And the people running the programme often lack the system depth to challenge vendor assumptions.",
    whatWeDo: "We bring Temenos Transact, Wealth Suite, and Digital implementation experience from live programmes across retail, corporate, and private banking. Configuration, data migration, integration design, UAT support — with the system knowledge to spot problems before they become defects. We've held implementation responsibility on live banking programmes, not just advised on them.",
    whatGoodLooksLike: "A bank that goes live on time, with a team that understands what they've built, and a system configured for the bank's actual product set — not a vanilla install. Clean data migration with documented reconciliation. Integration points that are understood, not assumed. And a post-go-live support model that doesn't require the consultants to stay on site indefinitely.",
    whyItMattersNow: "// VIVEK REVIEW: verify regulatory accuracy — DORA and EBA outsourcing guidelines are raising the bar on documentation and governance for core system implementations in EU banks.",
  },
  {
    slug: 'digital-ai-transformation',
    name: 'Digital & AI Transformation',
    shortDescription: "From digital channel design to AI-augmented operations, we help banks build new capabilities without breaking the ones that work.",
    fullDescription: "Digital transformation in banking fails when it's treated as a technology project rather than a business change. We help banks design and deliver digital capabilities — customer-facing channels, back-office automation, and AI-augmented operations — with the implementation discipline to move from concept to production. Strategy is only useful when it becomes working software.",
    icon: 'Cpu',
    problem: "Most banks have a digital strategy document. Far fewer have a credible path from that document to a working system their customers will use. The gap between strategy and delivery is where transformation budgets disappear and where vendor promises meet operational reality.",
    whatWeDo: "We help banks design and deliver digital capabilities — customer-facing channels, back-office automation, and AI-augmented operations — with the implementation discipline to move from concept to production. We work across the full stack: requirements, vendor selection, architecture review, delivery oversight, and go-live support.",
    whatGoodLooksLike: "A bank that can ship digital product changes without a six-month IT project each time, and where AI is deployed in specific, measurable places — not announced as a strategy. Digital channels that customers actually use. Back-office processes that are faster, more auditable, and less dependent on individual heroics.",
    whyItMattersNow: "// VIVEK REVIEW: verify regulatory accuracy — EU AI Act obligations are beginning to crystallise for financial services. Banks that build AI governance into their deployment model now will be ahead of the compliance curve.",
  },
  {
    slug: 'it-architecture-operating-model',
    name: 'IT Architecture & Operating Model',
    shortDescription: "Architecture decisions that hold up in production. Target operating models that reflect how the bank actually works, not how a framework says it should.",
    fullDescription: "Architecture done under time pressure creates technical debt that compounds for years. Operating models designed in workshops often don't survive contact with the organisation. We design IT architectures and target operating models built around how the bank actually works — its real constraints, real vendor relationships, and real regulatory obligations. TOGAF-certified, but not enslaved to the framework.",
    icon: 'Layout',
    problem: "Architecture decisions made under project pressure tend to compound. Operating models designed in workshops tend not to survive contact with the organisation. The result is a gap between what the architecture says and what gets built, and between what the operating model describes and how work actually flows.",
    whatWeDo: "We design IT architectures and target operating models built around how the bank actually works — its real constraints, its real vendor relationships, its real regulatory obligations. TOGAF-certified, but not enslaved to the framework. We produce artefacts that people can actually use: architecture decision records, integration catalogues, and operating model descriptions that reflect what the organisation can realistically sustain.",
    whatGoodLooksLike: "An architecture that the next CIO can understand, and an operating model that the people who have to live in it have actually shaped. Clear ownership of integration points. Architecture decisions that are documented with their reasoning, not just their conclusions. An operating model with defined roles, clear escalation paths, and governance structures that match the bank's actual decision-making culture.",
    whyItMattersNow: "// VIVEK REVIEW: verify regulatory accuracy — DORA's ICT risk management requirements are pushing EU banks to formalise their architecture governance in ways that many smaller institutions haven't had to do before.",
  },
  {
    slug: 'program-delivery-management',
    name: 'Program & Delivery Management',
    shortDescription: "End-to-end programme leadership, business analysis, and process design for complex banking transformation initiatives.",
    fullDescription: "Banking transformation programmes are hard to run. The technology is complex, the stakeholders are many, and the tolerance for failure is low. We provide end-to-end programme leadership using PRINCE2 and Agile principles — not as methodologies to follow but as tools to adapt to the programme in front of us. Business analysis and process design embedded in delivery, not treated as a separate phase.",
    icon: 'ClipboardList',
    problem: "Banking transformation programmes are hard to run. The technology is complex, the stakeholders are many, and the tolerance for failure is low. Too many programmes are staffed with project managers who understand the methodology but not the domain, or business analysts who understand the process but not the system.",
    whatWeDo: "End-to-end programme leadership using PRINCE2 and Agile principles — not as methodologies to follow but as tools to adapt to the programme in front of us. Business analysis and process design embedded in delivery, not treated as a separate phase. We bring both the delivery rigour and the banking domain knowledge to run programmes that don't require constant escalation.",
    whatGoodLooksLike: "A programme that delivers its scope, manages its risks in the open, and leaves the bank with better documentation than it started with. Stakeholders who are informed rather than surprised. A governance model that makes decisions rather than deferring them. And a close-out that leaves the bank genuinely able to operate what was built.",
    whyItMattersNow: "The concentration of banking transformation programmes in Luxembourg — driven by Brexit relocation, fund administration growth, and regulatory change — has created a demand for experienced programme leadership that the local market doesn't fully supply.",
  },
  {
    slug: 'cloud-infrastructure',
    name: 'Cloud Migration & Infrastructure',
    shortDescription: "AWS-led cloud strategies, IT offshoring architecture, and offshore development centre design — with the governance model to make them work long-term.",
    fullDescription: "Cloud migration in banking is not a lift-and-shift exercise. Regulatory constraints, data residency requirements, and vendor dependencies make it one of the more complex architecture problems a bank faces. We design AWS-led cloud strategies around the bank's actual regulatory and operational context, and where offshoring is part of the model, we design the governance structures that make it sustainable.",
    icon: 'Cloud',
    problem: "Cloud migration in banking is not a lift-and-shift exercise. Regulatory constraints, data residency requirements, and vendor dependencies make it one of the more complex architecture problems a bank faces. And the offshoring models that promise cost reduction frequently deliver quality problems instead — because the governance model wasn't designed to survive the handoff.",
    whatWeDo: "AWS-led cloud strategies designed around the bank's actual regulatory and operational context. Where offshoring is part of the cost model, we design the governance structures — ODC inception, vendor management frameworks, quality gates — that make offshore delivery sustainable rather than just cheap. We've designed and stood up offshore development centres, not just recommended them.",
    whatGoodLooksLike: "A cloud migration with a clear compliance posture, and an offshore model where the bank retains control of its IP and its delivery quality. Data residency requirements documented and implemented, not assumed. An offshoring governance model with real teeth — defined SLAs, quality gates, escalation paths, and IP protection built into the contract structure.",
    whyItMattersNow: "// VIVEK REVIEW: verify regulatory accuracy — CSSF and EBA guidelines on cloud outsourcing and operational resilience are tightening. Banks need to be able to demonstrate that their cloud and offshore arrangements meet ICT risk and third-party risk management standards.",
  },
  {
    slug: 'wealth-management-advisory',
    name: 'Wealth Management Advisory',
    shortDescription: "Private banking and wealth management expertise, from platform selection to client journey design and regulatory alignment.",
    fullDescription: "Private banking and wealth management sit at the intersection of technology, regulatory complexity, and client relationship management. We bring platform selection, Temenos Wealth Suite implementation, client journey design, and regulatory alignment for wealth management organisations — understanding both the technology and the advisory model that sits on top of it.",
    icon: 'Briefcase',
    problem: "Private banking and wealth management are under pressure from both ends — commoditisation of basic products below, and rising client expectations for personalised advice above. The technology platforms that should enable personalisation are often configured for generic use, and the front-office teams that should be using them are often working around them instead.",
    whatWeDo: "Platform selection, Temenos Wealth Suite implementation, client journey design, and regulatory alignment for wealth management organisations. We understand both the technology and the advisory model. We've configured Temenos for wealth management contexts specifically — not retail banking with a wealth label applied.",
    whatGoodLooksLike: "A wealth platform configured for the bank's actual client segments, with a front-office team that can use it without calling IT. Client journey designs that reflect how the bank's advisers actually work, not how a process consultant thinks they should. Regulatory alignment — particularly around suitability, MiFID II obligations, and client reporting — built into the system configuration, not bolted on afterwards.",
    whyItMattersNow: "// VIVEK REVIEW: verify regulatory accuracy — MiFID II/MiFIR obligations and Luxembourg's specific private banking regulatory environment (CSSF circulars on wealth management) create a compliance context that requires both technology and regulatory expertise to navigate correctly.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug);
}
