export type CompetencyCategory =
  | 'all'
  | 'leadership'
  | 'ai'
  | 'web3'
  | 'policy'
  | 'industrial';

export type ExperienceEra = 'all' | 'frontier' | 'media' | 'industrial';

export interface CompetencyItem {
  id: string;
  category: Exclude<CompetencyCategory, 'all'>;
  domain: string;
  scope: string;
  impact: string;
}

export interface ExperienceItem {
  id: string;
  era: Exclude<ExperienceEra, 'all'>;
  role: string;
  organization: string;
  url?: string;
  period: string;
  location: string;
  summary?: string;
  highlights: {
    label: string;
    detail: string;
  }[];
}

export interface EcosystemLayer {
  id: string;
  layerName: string;
  platform: string;
  url: string;
  summary: string;
  mechanisms: string[];
}

export interface CaseStudyItem {
  id: string;
  domain: string;
  partner: string;
  bottleneck: string;
  solution: string;
  impact: string;
  keyMetrics: {
    value: string;
    label: string;
  }[];
}

export interface SanbaLayer {
  layer: string;
  entities: string;
  function: string;
}

export interface GrantItem {
  id: string;
  institution: string;
  category: string;
  amount: string;
  entity: string;
  mandate: string;
  proof: string;
  logoUrl: string;
  logoBg: 'light' | 'lime';
}

export type AchievementCategory = 'all' | 'pilot' | 'award' | 'conference';

export interface AchievementItem {
  id: string;
  category: Exclude<AchievementCategory, 'all'>;
  year: string;
  typeLabel: string;
  title: string;
  summary: string;
}

export interface ConferenceMediaItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
}

export interface TechStackCategory {
  id: string;
  domain: string;
  items: string[];
}

export const PROFILE_META = {
  fullName: 'Gugulethu (Gugu) Nyathi',
  shortName: 'Gugu Nyathi',
  location: 'Johannesburg, Gauteng, South Africa',
  regionScope: 'South Africa · SADC · United Arab Emirates',
  headline: 'Global Enterprise Technologist & Forward-Deployed Engineer',
  leadSummary:
    'Serial entrepreneur and institutional advisor with nearly three decades of cross-sector execution across South Africa, the SADC region, and the United Arab Emirates, synthesizing industrial production, B2B media commercialization, sovereign government policy advisory, and frontier AI and Distributed Ledger architecture.',
  extendedBio:
    "Notably advised South Africa's National Government on public health blockchain frameworks, directly catalyzing the establishment of the state-funded South African National Blockchain Alliance (SANBA). His strategic mandate bridges complex institutional requirements with accessible digital infrastructure, unlocking decentralized health data financing, automating municipal service delivery, and pioneering agentic commerce protocols across emerging markets.",
  portraitUrl: '/src/assets/images/gugu_nyathi_portrait_retouched_1796290238946.jpg',
  cvPdfUrl: '/assets/aistudio/Gugu_Nyathi_CV_Nov_2026_6ea2b0a5.pdf',
  cvFilename: 'Gugu_Nyathi_CV_Nov_2026.pdf',
  emails: [
    'gugu@autocomm.xyz',
    'gugu@ribbonprotocol.org',
    'gugu@signaldesk.co.za',
  ],
  socials: [
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/gugunyathi',
      url: 'https://linkedin.com/in/gugunyathi',
    },
    {
      label: 'X (Twitter)',
      handle: '@gwess',
      url: 'https://x.com/gwess',
    },
    {
      label: 'GitHub',
      handle: 'github.com/gugunyathi',
      url: 'https://github.com/gugunyathi',
    },
    {
      label: 'Luma Archive',
      handle: 'luma.com/user/gugu',
      url: 'https://luma.com/user/gugu',
    },
    {
      label: 'YouTube Streams',
      handle: 'youtube.com/@gugunewman/streams',
      url: 'https://youtube.com/@gugunewman/streams',
    },
  ],
  portals: [
    { name: 'autocomm.xyz', url: 'https://autocomm.xyz', role: 'Agentic Proximity Commerce' },
    { name: 'ribbonprotocol.org', url: 'https://ribbonprotocol.org', role: 'Decentralized Health & UBI' },
    { name: 'signaldesk.co.za', url: 'https://signaldesk.co.za', role: 'Civic AI Infrastructure' },
    { name: 'civicrewards.co.za', url: 'https://civicrewards.co.za', role: 'Tokenized Municipal Bonds' },
  ],
};

export const HERO_KPI_METRICS = [
  {
    value: '30 Yrs',
    label: 'Cross-Sector Execution',
    context: '1996 – Present across SADC & UAE',
  },
  {
    value: '1,500+',
    label: 'Engineers Onboarded',
    context: 'Base L2 & AI stacks in Southern Africa',
  },
  {
    value: '~$100K',
    label: 'Open Source Software Grants',
    context: 'Consensys & Worldcoin Foundation',
  },
  {
    value: '5 Languages',
    label: 'Multilingual Fluency',
    context: 'Boardroom to grassroots SADC delivery',
  },
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    id: 'comp-leadership',
    category: 'leadership',
    domain: 'Executive Leadership & Venture Acceleration',
    scope:
      'Board governance, venture capitalization, regulatory alignment, cross-border operations, B2B commercial scaling.',
    impact:
      'Bootstrapped and directed multi-tier venture portfolios across AI infrastructure, Web3, biotech, and international trade.',
  },
  {
    id: 'comp-ai',
    category: 'ai',
    domain: 'Forward Deployed Engineering & AI/ML',
    scope:
      'Enterprise AI strategy, agentic workflow orchestration, multilingual NLP, voice/messaging gateway architecture.',
    impact:
      "Architected Signal Desk's Civic Rewards system, economics, and tokenized municipal bonds system.",
  },
  {
    id: 'comp-web3',
    category: 'web3',
    domain: 'Web3 Architecture & Data Tokenization',
    scope:
      'DLT platform design, smart contract deployment, sovereign health data tokenization, yield-bearing municipal debt models.',
    impact:
      'Architected Ribbon Protocol data-backed UBI engines; secured competitive grants from Consensys and Worldcoin.',
  },
  {
    id: 'comp-policy',
    category: 'policy',
    domain: 'Sovereign Policy & Institutional Building',
    scope:
      'Sovereign government consulting, regulatory sandboxes, academic talent funnel engineering, Developer Relations (DevRel).',
    impact:
      'Co-created the South African National Blockchain Alliance (SANBA); established direct developer pipelines across top South African universities.',
  },
  {
    id: 'comp-industrial',
    category: 'industrial',
    domain: 'Industrial Manufacturing & B2B Media',
    scope:
      'Enterprise Resource Planning (ERP) design, factory production management, B2B publishing, C-suite sponsorship sales.',
    impact:
      'Managed factory operations at Tedco, systems administration at Vitafoam, and led B2B advertising portfolios across SADC and the UAE.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-autocomm',
    era: 'frontier',
    role: 'Founder & Chief Executive Officer',
    organization: 'Autocomm',
    url: 'https://autocomm.xyz',
    period: 'August 2026 – Present',
    location: 'Johannesburg, South Africa',
    summary:
      'Architected and launched Autocomm, an autonomous agentic commerce protocol designed to convert physical proximity into closed real-time retail transactions, bridging local proximity shopping with global digital marketplaces.',
    highlights: [
      {
        label: 'System Design & Agentic Architecture',
        detail:
          "Architected a bidirectional agent-to-agent protocol allowing a user's personal AI shopping agent to communicate natively with merchant agents within a 20-to-50-meter proximity of physical retail stores, smart billboards, and ambient digital surfaces.",
      },
      {
        label: 'Cross-Surface Deployment',
        detail:
          'Engineered transaction interfaces operating seamlessly across five distinct hardware surfaces, including smartphones, smartwatches, dedicated pocket devices, Augmented Reality (AR) glasses, Apple CarPlay, and Android Auto.',
      },
      {
        label: 'Programmatic Negotiation & Settlement',
        detail:
          'Built the core financial engine operating on an average 1.5% take rate, automating live programmatic bargaining for deep consumer discounts on food, fuel, fashion, and luxury goods, settled cryptographically via WebAuthn passkeys.',
      },
    ],
  },
  {
    id: 'exp-civic-rewards',
    era: 'frontier',
    role: 'Co-Founder',
    organization: 'Civic Rewards',
    url: 'https://civicrewards.co.za',
    period: 'May 2026 – Present',
    location: 'Johannesburg, South Africa',
    summary:
      'Co-founded Civic Rewards, an institutional-grade civic technology platform that converts crowdsourced municipal issue reporting and active community participation into tangible local economic value.',
    highlights: [
      {
        label: 'Product & Infrastructure Strategy',
        detail:
          'Designed digital user experiences that enable residents to log municipal service delivery outages (potholes, water leaks, power failures), auto-validating reports and tracking resolution progress.',
      },
      {
        label: 'Public-Private Sponsorship Integration',
        detail:
          'Structured commercial frameworks linking corporate enterprise sponsors, municipal contractors, and local retail merchants. Merchant partners fund reward pools, allowing citizens to earn redeemable points and rebates.',
      },
      {
        label: 'Tokenized Municipal Bond Integration',
        detail:
          'Innovated a financial model enabling accumulated civic reward points to be claimed or converted into fractionalized, yield-bearing tokenized Municipal, Energy, and Infrastructure Bonds, driving local financial inclusion and municipal debt liquidity.',
      },
    ],
  },
  {
    id: 'exp-signal-desk',
    era: 'frontier',
    role: 'Co-Founder & Chief Information Officer (CIO) / Forward Deployed Engineer',
    organization: 'Signal Desk (Pty) Ltd',
    url: 'https://signaldesk.co.za',
    period: 'May 2026 – Present',
    location: 'Johannesburg, South Africa',
    summary:
      'Serving as Co-Founder, CIO, and Forward Deployed Engineer alongside co-founder Thami Nyathi, leading information architecture and monetization strategy to deliver AI communication infrastructure for cities, state utilities, and heavy industries.',
    highlights: [
      {
        label: 'Civic Rewards Architecture',
        detail:
          "Architected Signal Desk's Civic Rewards system, economics, and tokenized municipal bonds system.",
      },
    ],
  },
  {
    id: 'exp-ribbon',
    era: 'frontier',
    role: 'Founder & Chief Executive Officer',
    organization: 'Ribbon Protocol / Ribbon Blockchain',
    url: 'https://ribbonprotocol.org',
    period: 'Feb 2018 / Oct 2023 – Present',
    location: 'Johannesburg, South Africa',
    summary:
      'Conceptualized, founded, and scaled Ribbon Protocol, a decentralized Web3 and AI public health information and financing system.',
    highlights: [
      {
        label: 'Sovereign Health Data Tokenization',
        detail:
          'Designed a protocol that turns anonymized health data into a liquid asset class engineered for AI model training, enabling citizens to retain data ownership while unlocking collateral for healthcare financing and universal health coverage.',
      },
      {
        label: 'Dynamic Socioeconomic Score & UBI Engine',
        detail:
          'Built an engine that calculates hyper-localized Socioeconomic Scores mapping living conditions, nutrition, local crime rates, and medical access, cross-referencing CPI metrics to distribute data-backed Universal Basic Income (UBI).',
      },
      {
        label: 'Global Competitive Grant Wins',
        detail:
          'Secured funding and recognition from top global Web3 ecosystem foundations, winning the Consensys Social Impact Grant Wave 2 (Ethereum) and the Worldcoin Wave 0 Grant (World Chain).',
      },
      {
        label: 'Multi-Chain Integration',
        detail:
          'Executed technical integrations across Internet Computer Protocol (ICP), Ethereum Layer-2 networks, Base, and custom identity primitives.',
      },
    ],
  },
  {
    id: 'exp-easyshare',
    era: 'media',
    role: 'Advisor',
    organization: 'Easyshare',
    period: 'Jan 2021 – Oct 2021',
    location: 'Remote',
    highlights: [
      {
        label: 'Strategic Advisory',
        detail:
          'Provided strategic advisory on growth playbooks, marketing channels, and operational optimization for digital asset sharing platforms.',
      },
    ],
  },
  {
    id: 'exp-newman',
    era: 'media',
    role: 'Founder & Chief Executive Officer',
    organization: 'Newman Holdings International',
    period: 'Dec 2013 – Jan 2018',
    location: 'Johannesburg, South Africa',
    highlights: [
      {
        label: 'B2B Publishing Operations',
        detail:
          'Established and managed B2B magazine publishing operations, directing editorial policy, commercial strategy, publishing timelines, and B2B client acquisition.',
      },
    ],
  },
  {
    id: 'exp-succeed-bdm',
    era: 'media',
    role: 'Business Development Manager',
    organization: 'Succeed Magazine / Essential Publishing SA',
    period: 'Jan 2010 – Dec 2013',
    location: 'Johannesburg, South Africa',
    highlights: [
      {
        label: 'Enterprise Partnerships & Growth',
        detail:
          'Led strategic enterprise partnerships, editorial direction, and regional sales expansion, driving corporate publishing revenue growth.',
      },
    ],
  },
  {
    id: 'exp-itp',
    era: 'media',
    role: 'Sales Manager',
    organization: 'ITP Publishing',
    period: 'Aug 2008 – Jan 2010',
    location: 'Dubai, United Arab Emirates',
    highlights: [
      {
        label: 'Gulf Banking & Finance Portfolios',
        detail:
          'Managed sponsorship and advertising sales for high-value Banking & Finance B2B publications across the Gulf region.',
      },
      {
        label: 'Digital Media & ICT Monetization',
        detail:
          'Drove digital media monetization, event sponsorships, and ICT publication portfolios in Dubai.',
      },
    ],
  },
  {
    id: 'exp-iqpc',
    era: 'media',
    role: 'Sponsorship Manager',
    organization: 'IQPC South Africa',
    period: 'Jan 2008 – Jul 2008',
    location: 'Sandton, South Africa',
    highlights: [
      {
        label: 'Government & Corporate Conferences',
        detail:
          'Formulated B2B sponsorship strategies for high-level government and corporate industry conferences, opening new regional business pipelines.',
      },
    ],
  },
  {
    id: 'exp-succeed-ad',
    era: 'media',
    role: 'Advertising Sales Executive',
    organization: 'Succeed Magazine / Essential Publishing SA & The Concrete Jungle',
    period: 'Jan 2004 – Dec 2007',
    location: 'Johannesburg, South Africa',
    highlights: [
      {
        label: 'Multi-Channel Advertising Sales',
        detail:
          'Drove advertising sales portfolios across print, online, and city tourism publications (Joburg City Tourism).',
      },
    ],
  },
  {
    id: 'exp-vitafoam',
    era: 'industrial',
    role: 'Research Designer / Systems Administrator',
    organization: 'Vitafoam',
    period: 'Jan 1999 – Dec 2004',
    location: 'South Africa',
    highlights: [
      {
        label: 'Systems & Infrastructure Administration',
        detail:
          'Designed research data collection systems, managed IT infrastructure, and administered local area networks (LAN) and database management frameworks.',
      },
    ],
  },
  {
    id: 'exp-tedco',
    era: 'industrial',
    role: 'Production Manager & Trainee Apprentice',
    organization: 'Tedco Industries',
    period: 'Jan 1996 – Dec 1999',
    location: 'Zimbabwe / South Africa',
    highlights: [
      {
        label: 'Accredited Production Apprenticeship',
        detail: 'Completed a 3-year accredited production management apprenticeship.',
      },
      {
        label: 'Factory Operations & ERP',
        detail:
          'Directed factory floor production management, metal working, industrial fabrication, and supported the implementation of Enterprise Resource Planning (ERP) systems across a multi-factory manufacturing group.',
      },
    ],
  },
];

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  {
    id: 'layer-trust',
    layerName: 'Trust & Data/Income Layer',
    platform: 'Ribbon Protocol',
    url: 'https://ribbonprotocol.org',
    summary:
      'Verifies unique human identity, rewards anonymized wellness data, and distributes personalized Universal Basic Income.',
    mechanisms: [
      'Sovereign health data tokenization for AI model training',
      'Hyper-localized Socioeconomic Score engine cross-referencing CPI metrics',
      'Multi-chain settlement across World Chain, Ethereum L2s, Base, and ICP',
    ],
  },
  {
    id: 'layer-commerce',
    layerName: 'Proximity Commerce Layer',
    platform: 'Autocomm',
    url: 'https://autocomm.xyz',
    summary:
      'Enables personal AI agents to bargain programmatically for hyper-local discounts on food, fuel, and essentials within physical proximity of merchants.',
    mechanisms: [
      'Bidirectional 20–50m proximity agent-to-agent negotiation protocol',
      'Cross-surface execution across mobile, wearables, AR glasses, CarPlay & Android Auto',
      'Cryptographic settlement via WebAuthn passkeys at a 1.5% average take rate',
    ],
  },
  {
    id: 'layer-civic',
    layerName: 'Municipal & Living Space OS',
    platform: 'Signal Desk & Moja',
    url: 'https://signaldesk.co.za',
    summary:
      'Captures localized civic data, automates municipal outage triage, and routes infrastructure restoration based on real human presence.',
    mechanisms: [
      'Multilingual Telegram & WhatsApp intake with automated address validation',
      'SLA escalation and direct municipal department routing',
      'Civic Rewards conversion into fractionalized Municipal & Infrastructure Bonds',
    ],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'case-joburg',
    domain: 'Municipal AI Operations',
    partner: 'City of Johannesburg (Ward 115 Pilot)',
    bottleneck:
      '6-year manual triage bottleneck processing 10,173 repetitive resident messages per year across fragmented groups.',
    solution:
      'Deployed an AI civic operations layer across 5 community Telegram groups (~6,000 residents) and a direct Mini App. Automated intake, address validation, and municipal department routing.',
    impact:
      'Processed 577 verified reports in 6 weeks with zero silent losses. Cut first-response time from 4.2 hours to 12 seconds at an AI compute cost of $0.02 per report.',
    keyMetrics: [
      { value: '12 sec', label: 'First-Response (from 4.2h)' },
      { value: '577', label: 'Verified Reports in 6 Weeks' },
      { value: '$0.02', label: 'AI Compute Cost / Report' },
      { value: '0', label: 'Silent Losses' },
    ],
  },
  {
    id: 'case-picknpay',
    domain: 'Omnichannel Retail Logistics',
    partner: 'TM Pick n Pay Zimbabwe (58-Store Network)',
    bottleneck:
      'Inability to serve low-resource local shoppers and diaspora buyers in the UK, US, and South Africa.',
    solution:
      'Architected a click-to-door omnichannel delivery system. Integrated real-time WhatsApp ordering in Shona, isiNdebele, and isiZulu with shared collaborative carts and multi-gateway payments.',
    impact:
      'Integrated cross-border payment rails (Stripe, Paystack, EcoCash) enabling split diaspora contributions and instant store dispatch across 58 retail stores.',
    keyMetrics: [
      { value: '58', label: 'Retail Stores Dispatched' },
      { value: '3', label: 'Local Languages (WhatsApp)' },
      { value: '3', label: 'Cross-Border Payment Rails' },
      { value: 'UK/US/SA', label: 'Diaspora Split-Pay Reach' },
    ],
  },
  {
    id: 'case-autocomm',
    domain: 'Autonomous Proximity Commerce',
    partner: 'Autocomm Network Protocol',
    bottleneck:
      'Friction in traditional e-commerce apps and wasted retail media impressions on passive web browsers.',
    solution:
      'Built a 20-50m agent-to-agent proximity negotiation protocol across wearables, AR glasses, mobile devices, and Android Auto.',
    impact:
      'Enabled ambient, programmatic bargaining and passkey cryptographic settlement with an average 1.5% take rate.',
    keyMetrics: [
      { value: '20–50m', label: 'Physical Proximity Radius' },
      { value: '5', label: 'Hardware Surfaces' },
      { value: '1.5%', label: 'Average Take Rate' },
      { value: 'WebAuthn', label: 'Passkey Settlement' },
    ],
  },
];

export const SANBA_LAYERS: SanbaLayer[] = [
  {
    layer: 'Executive Policy & Funding',
    entities: 'Department of Science and Innovation (DSI)',
    function: 'Sovereign grant allocations, national 4IR strategic direction, and policy alignment.',
  },
  {
    layer: 'Scientific & Technical Validation',
    entities: 'Council for Scientific & Industrial Research (CSIR)',
    function: 'Technical auditing, cryptographic research, and enterprise infrastructure testing.',
  },
  {
    layer: 'Operational Alliance Steering',
    entities: 'SANBA Executive Forum (Co-Founded by Gugu Nyathi)',
    function: 'Ecosystem coordination, public-private alignment, and regulatory sandbox execution.',
  },
  {
    layer: 'Regulatory & Academic Execution',
    entities: 'Financial Authorities & University Developer Pipelines',
    function: 'Legal compliance frameworks (CASP) and university engineering talent pipelines.',
  },
];

export const BASE_DEVREL_HIGHLIGHTS = [
  {
    metric: '1,500+',
    title: 'Software Engineers Onboarded',
    detail: 'Personally onboarded engineers across Southern Africa into modern Web3 and AI development stacks.',
  },
  {
    metric: '500+',
    title: 'Active Localized Developer Network',
    detail: 'Directly manages developer channels across Discord, Telegram, and WhatsApp.',
  },
  {
    metric: '100+ Hrs',
    title: 'Technical Livestreams & Masterclasses',
    detail: 'Authored and hosted 80+ archived episodes of "Building On Base" and "Builder Office Hours" on Luma and YouTube.',
  },
  {
    metric: '2025 Tour',
    title: 'Geekulcha 10x Hackathon Tour',
    detail: 'Led the Base sponsorship team across South Africa conducting live workshops merging smart contracts with AI agent workflows.',
  },
];

export const GRANTS: GrantItem[] = [
  {
    id: 'grant-worldcoin',
    institution: 'Worldcoin Foundation Community Grant (Wave 0 · 2024)',
    category: 'Open Source Software Grant',
    amount: '~$75,000',
    entity: 'Ribbon Protocol (1 of 28 Global Recipients)',
    mandate:
      'Selected as one of 28 global recipients in the inaugural Worldcoin Foundation Grant Program to build a model combining Universal Basic Income (UBI) with universal health coverage by integrating World ID with personalized health and socioeconomic incentives.',
    proof: 'Official Worldcoin Grant Archive',
    logoUrl: '/assets/aistudio/image_31e47b34.png',
    logoBg: 'light',
  },
  {
    id: 'grant-consensys',
    institution: 'Consensys Grants (Wave 2 Winner)',
    category: 'Social Impact',
    amount: '$25,000',
    entity: 'Ribbon Blockchain: Public Health Incentives App',
    mandate:
      'Using tokenized incentives to encourage healthier lifestyle changes and reduce the burden on the public healthcare system.',
    proof: 'Official Consensys Grant Archive',
    logoUrl: '/assets/aistudio/image_c905f808.png',
    logoBg: 'lime',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-ndoh-pilot',
    category: 'pilot',
    year: 'Institutional Pilot',
    typeLabel: 'Government Backing',
    title: 'South African National Department of Health Support',
    summary:
      "Received institutional backing and endorsement from South Africa's National Department of Health to pilot community healthcare worker (CHW) and patient adherence tracking mechanisms within local public clinics.",
  },
  {
    id: 'ach-bac-2023',
    category: 'conference',
    year: '2023',
    typeLabel: 'Conference Panel · Johannesburg',
    title: 'Blockchain Africa Conference 2023',
    summary:
      'Panelist on "Opportunities and Challenges of Blockchain in Healthcare" alongside Moderator Dr. Caroline Maslo (Netcare), John Kamara (Adanian Labs / Afyarekod), Sunath Kolazhi (Settlemint), and Dr. Ntuthuko Bhengu (Alchemy Health Technologies).',
  },
  {
    id: 'ach-afcfta-2021',
    category: 'award',
    year: '2021',
    typeLabel: 'Top 20 Impact Initiative',
    title: 'AfCFTA Caravan Prize Semi-Finalist & Top 20 Impact Initiative',
    summary:
      'Recognized as one of the top 20 initiatives expected to generate significant socioeconomic impact for the "next billion people" within the African Continental Free Trade Area (AfCFTA).',
  },
  {
    id: 'ach-b4h-2021',
    category: 'award',
    year: '2021',
    typeLabel: 'LABITCONF Winner',
    title: 'Blockchain for Humanity (B4H) Dreamer Award',
    summary:
      'Won the early-stage social impact category at LABITCONF for using decentralized behavioral incentives to improve healthcare delivery.',
  },
  {
    id: 'ach-epiafric-2018',
    category: 'award',
    year: '2018',
    typeLabel: '2nd Place Winner',
    title: 'EpiAFRIC #HealthMeetsTechSA Hackathon',
    summary:
      'Placed second overall in the Johannesburg health-tech competition that originally launched the project.',
  },
];

export const CONFERENCE_MEDIA: ConferenceMediaItem[] = [
  {
    id: 'bac-stage',
    title: 'Blockchain Africa Conference 2023 · Stage Address',
    caption:
      'Gugu Nyathi speaking onstage at Blockchain Africa Conference 2023, Johannesburg (16–17 March 2023).',
    imageUrl: '/assets/aistudio/image_1a7c1d3e.png',
  },
  {
    id: 'bac-panel',
    title: 'Panel: Opportunities & Challenges of Blockchain in Healthcare',
    caption:
      'Official speaker lineup featuring Dr. Caroline Maslo, John Kamara, Sunath Kolazhi, Dr. Ntuthuko Bhengu, and Gugu Newman Nyathi.',
    imageUrl: '/assets/aistudio/image_5f0f1a55.png',
  },
];

export const TECH_STACK: TechStackCategory[] = [
  {
    id: 'ai-nlp',
    domain: 'Artificial Intelligence & Conversational NLP',
    items: [
      'Claude (Sonnet / Haiku)',
      'OpenAI API',
      'Groq Whisper (Voice Note Transcription)',
      '360dialog WhatsApp Gateways',
      'Telegram Webhooks',
      'OpenClaw',
      'Dify Cloud',
      'Relevance AI',
      'Agentic Workflows',
      'Automated Intent Classification',
    ],
  },
  {
    id: 'web3-contracts',
    domain: 'Blockchain, Web3 & Smart Contracts',
    items: [
      'Base (L2)',
      'Ethereum',
      'World Chain',
      'Internet Computer Protocol (ICP)',
      'Circle Developer-Controlled Wallets',
      'Smart Contract Accounts (SCA)',
      'WebAuthn Passkeys',
      'Tokenomics',
      'Data Tokenization',
    ],
  },
  {
    id: 'enterprise-ops',
    domain: 'Enterprise Systems & Operations',
    items: [
      'Custom B2B Workflow Orchestration',
      'CRM Pipeline Automation',
      'Enterprise Resource Planning (ERP)',
      'SLA Escalation Engines',
      'Factory Production Management',
      'Database Management',
    ],
  },
  {
    id: 'rapid-repos',
    domain: 'Rapid Prototyping & Open-Source Repositories (20+)',
    items: [
      'Next.js',
      'React Native',
      'Supabase (Edge Functions)',
      'PWA Architecture',
      'Google AI Studio',
      'Lovable',
      'Repo: Sektion',
      'Repo: Aidverts',
      'Repo: Bargain Buddy AI',
      'Repo: Baseclaw',
      'Repo: Shopalive',
    ],
  },
];

export const STRATEGIC_VISION =
  "Nyathi's long-term strategic focus centers on unifying Southern Africa's fragmented fintech, trade logistics, and municipal communication channels through scalable AI infrastructure and institutional asset tokenization. By combining deep macroeconomic regulatory experience from SANBA with real-world forward-deployed engineering, Nyathi continues to connect cross-border commerce pathways, linking institutional liquidity platforms in South Africa with emerging capital markets across Botswana, Zimbabwe, and the wider SADC region.";
