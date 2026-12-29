export interface ProductEntry {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  benefit: string;
  availability: string;
  availabilityTone: 'live' | 'preview' | 'neutral';
  href: string;
  ctaLabel: string;
  featured?: boolean;
  isTeaser?: boolean;
}

/**
 * Product catalog powering the Products hover dropdown, /products page,
 * and homepage products overview.
 */
export const PRODUCTS: ProductEntry[] = [
  {
    slug: 'sakhi',
    name: 'Sakhi',
    tagline: 'Try the desktop widget with sample tasks.',
    description:
      'Keep your tasks, meeting notes and draft replies in a compact desktop widget that tucks away while you work.',
    benefit: 'Try the browser preview with sample tasks. No account is required.',
    availability: 'In beta testing',
    availabilityTone: 'preview',
    href: '/products/sakhi',
    ctaLabel: 'Explore Sakhi Beta',
    featured: true,
  },
  {
    slug: 'finintel',
    name: 'FinIntel',
    tagline: 'A workspace for chartered accountants.',
    description:
      'A workspace for chartered accountants in India. We’ll share the full product at launch.',
    benefit: 'Get in touch about FinIntel.',
    availability: 'Target · End of Feb 2027',
    availabilityTone: 'neutral',
    href: '/products/finintel',
    ctaLabel: 'View teaser page',
    isTeaser: true,
  },
];

export interface LabsProject {
  id: string;
  title: string;
  summary: string;
  status: string;
  tone: 'live' | 'preview' | 'neutral';
}

export const LABS_PROJECTS: LabsProject[] = [];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  linkedinUrl?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [];

export interface CareerOpening {
  id: string;
  title: string;
  type: string;
  location: string;
  applyUrl: string;
}

export const CAREER_OPENINGS: CareerOpening[] = [];

export interface MilestoneEntry {
  phase: string;
  title: string;
  detail: string;
}

export const COMPANY_MILESTONES: MilestoneEntry[] = [
  {
    phase: 'End of Jan 2027',
    title: 'Sakhi desktop release target',
    detail: 'Sakhi is in beta testing. Try the sample widget in your browser while we prepare the desktop release.',
  },
  {
    phase: 'End of Feb 2027',
    title: 'FinIntel release target',
    detail: 'We’re building FinIntel for chartered accountants and plan to share product details at launch.',
  },
  {
    phase: 'Now',
    title: 'Built independently in India',
    detail: 'KAELUNE focuses on designing original, human-centered intelligent products rather than client services.',
  },
];

export const TECH_CAPABILITIES = [
  {
    title: 'Drafting with AI',
    meaning: 'Turning rough notes and everyday requests into concise, editable first drafts.',
    matters: 'The person who attended the meeting or knows the context stays in charge of wording and tone.',
    contribution: 'Sakhi uses prepared sample notes in the browser preview to demonstrate how that review feels.',
  },
  {
    title: 'Interruptible desktop workflows',
    meaning: 'Lightweight tools designed to stay tucked away and preserve progress when you switch tasks.',
    matters: 'Real work rarely runs uninterrupted from start to finish.',
    contribution: 'Close and reopen the Sakhi widget preview and checked-off tasks remain where you left them.',
  },
  {
    title: 'Human approval first',
    meaning: 'Separating clear decisions from open questions and holding drafts before anything leaves your desk.',
    matters: 'Fluency without clear boundaries makes it easy to miss an unverified detail.',
    contribution: 'Every Sakhi walkthrough pauses at review and copies text only when you choose.',
  },
];

export const BRAND_PRINCIPLES = [
  {
    title: 'Start with an ordinary task',
    body: 'We build around real recurring moments—planning a focused morning, reading meeting notes, and writing clear follow-ups.',
  },
  {
    title: 'Keep the source in sight',
    body: 'A draft should distinguish confirmed decisions from open questions instead of smoothing over uncertainty.',
  },
  {
    title: 'Make room for review',
    body: 'Nothing is sent automatically. Drafts stay on screen until you check the wording and choose to use them.',
  },
  {
    title: 'Explain the limits',
    body: 'We use fictional records and prepared examples so you can explore Sakhi without sharing sensitive information.',
  },
];

export const RESPONSIBLE_COMMITMENTS = [
  {
    title: 'Sample data only in previews',
    summary: 'The browser preview uses fictional notes and prepared replies. Never enter sensitive or private details.',
  },
  {
    title: 'Human review stays central',
    summary: 'Check every name, date, and sentence before relying on a draft. You decide what gets shared.',
  },
  {
    title: 'Local browser state',
    summary: 'Interactive widget checks stay inside the current browser tab. Reloading the page resets the preview.',
  },
  {
    title: 'Transparent capabilities',
    summary: 'The Sakhi preview does not connect to your inbox, read your desktop, or send messages externally.',
  },
];
