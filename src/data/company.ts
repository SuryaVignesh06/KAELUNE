import { SITE_CONFIG } from '../config/site';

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
}

/**
 * Add newly announced products here. Navigation dropdowns, /products,
 * and the homepage ecosystem automatically expand without redesigning pages.
 */
export const PRODUCTS: ProductEntry[] = [
  {
    slug: 'sakhi',
    name: 'Sakhi',
    tagline: 'An AI assistant for notes, plans and drafts.',
    description:
      'Sakhi is designed to organize meeting notes, suggest a plan for the day and draft messages for you to review.',
    benefit:
      'Try the interactive preview with sample tasks. No account is required.',
    availability: SITE_CONFIG.formEndpoint ? 'In development · Early access open' : 'In development',
    availabilityTone: 'preview',
    href: '/products/sakhi',
    ctaLabel: 'Explore Sakhi',
    featured: true,
  },
];

export interface LabsProject {
  id: string;
  title: string;
  summary: string;
  status: string;
  tone: 'live' | 'preview' | 'neutral';
}

/**
 * Populate with genuine prototypes or publications to reveal the
 * KAELUNE Labs section on the homepage and Innovation dropdown.
 */
export const LABS_PROJECTS: LabsProject[] = [];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  linkedinUrl?: string;
}

/**
 * Populate with verified founder/team profiles and genuine photography
 * to reveal the People section on the homepage and About page.
 */
export const TEAM_MEMBERS: TeamMember[] = [];

export interface CareerOpening {
  id: string;
  title: string;
  type: string;
  location: string;
  applyUrl: string;
}

/**
 * Populate only when verified roles or internships are open.
 */
export const CAREER_OPENINGS: CareerOpening[] = [];

export interface MilestoneEntry {
  phase: string;
  title: string;
  detail: string;
}

/**
 * Factual foundation milestones incorporated into the Company section
 * until enough dated milestones exist for a standalone timeline band.
 */
export const COMPANY_MILESTONES: MilestoneEntry[] = [
  {
    phase: 'Foundation',
    title: 'Established as an independent AI product company',
    detail: 'Structured around building original intelligent software rather than client services or outsourcing.',
  },
  {
    phase: 'Sakhi',
    title: 'Flagship product architecture and preview workflows',
    detail: 'Defined an intent-to-outcome workflow centered on readable steps, explicit boundaries, and user approval.',
  },
  {
    phase: 'Open Access',
    title: 'Early access interest open',
    detail: SITE_CONFIG.platform
      ? `Preparing initial cohorts, planned for ${SITE_CONFIG.platform} first.`
      : 'Preparing initial cohorts ahead of wider public availability.',
  },
];

export const TECH_CAPABILITIES = [
  {
    title: 'Generative artificial intelligence',
    meaning: 'Systems capable of turning unstructured notes and plain intent into concise drafts, briefs, and structured plans.',
    matters: 'Reduces blank-page friction and repetitive formatting across ordinary work.',
    contribution: 'Powers Sakhi’s ability to move from rough words to review-ready written artifacts.',
  },
  {
    title: 'Agentic systems',
    meaning: 'Software designed to decompose a goal into ordered, inspectable steps rather than stopping at a single chat reply.',
    matters: 'Moves assistance closer to completed tasks while keeping the user in command.',
    contribution: 'Shapes Sakhi’s four-step workflow: understand, plan, work, and pause for approval.',
  },
  {
    title: 'Context-aware intelligence',
    meaning: 'Retaining goals, time constraints, and tone boundaries inside an active task without constant restatement.',
    matters: 'Makes outputs relevant to your actual situation instead of generic templates.',
    contribution: 'Allows Sakhi to preserve constraints while giving users controls to view or clear context.',
  },
  {
    title: 'Natural language interfaces',
    meaning: 'Communicating directly in everyday words instead of learning rigid commands or syntax.',
    matters: 'Lowers the barrier to entry so practical intelligence feels approachable.',
    contribution: 'Lets people start inside Sakhi using messy notes, half-formed goals, and plain speech.',
  },
  {
    title: 'Intelligent workflow automation',
    meaning: 'Grouping related actions—sorting priorities, structuring notes, preparing drafts—into cohesive sequences.',
    matters: 'Saves attention lost copying, sorting, and joining details across disconnected apps.',
    contribution: 'Organizes everyday routines into calm, approval-ready sequences rather than opaque background runs.',
  },
  {
    title: 'Human-computer interaction',
    meaning: 'Designing interfaces that show uncertainty openly, reduce clutter, and preserve calm human oversight.',
    matters: 'Capability without clarity creates fatigue and mistrust.',
    contribution: 'Governs how Sakhi displays assumptions, flags open questions, and pauses before external actions.',
  },
];

export const REAL_LIFE_CATEGORIES = [
  {
    id: 'everyday',
    title: 'Everyday life',
    problem: 'Overlapping reminders, unread threads, and small errands accumulate until an ordinary morning feels fragmented before it begins.',
    solution: 'Sakhi sorts urgent replies from items that can wait, sequences errands cleanly, and holds drafts for your review.',
    benefit: 'More uninterrupted hours and a calmer short list instead of constant background checking.',
  },
  {
    id: 'work',
    title: 'Work and productivity',
    problem: 'Hours disappear summarizing conversations, rewriting updates, and tracking open commitments across disconnected notes.',
    solution: 'Sakhi separates agreed decisions from open questions and flags next steps that still lack an owner.',
    benefit: 'Less time reconstructing context and more energy for the work that requires judgment.',
  },
  {
    id: 'learning',
    title: 'Learning and exploration',
    problem: 'Open tabs and dense reference material make starting an unfamiliar subject feel heavier than the concepts themselves.',
    solution: 'Sakhi breaks a goal into sequential, plain-language sessions sized to the minutes you actually have.',
    benefit: 'Steady progress built on comprehension rather than accumulated bookmarks.',
  },
  {
    id: 'creativity',
    title: 'Creativity',
    problem: 'Blank pages and phrasing tricky messages drain focus before the real idea gets room to breathe.',
    solution: 'Sakhi shapes rough thoughts into clear, restrained first drafts while keeping tone and direction yours.',
    benefit: 'A faster path from scattered spark to something clear enough to refine and share.',
  },
];

export const BRAND_PRINCIPLES = [
  {
    title: 'Human-first intelligence',
    body: 'We design technology around people, not people around technology.',
  },
  {
    title: 'Meaningful innovation',
    body: 'We focus on solving problems that genuinely matter rather than building technology simply because it is possible.',
  },
  {
    title: 'Simplicity by design',
    body: 'We work to make sophisticated technology feel intuitive, accessible and effortless.',
  },
  {
    title: 'Responsible development',
    body: 'We believe the advancement of artificial intelligence should be guided by thoughtful decisions, transparency and respect for users.',
  },
];

export const RESPONSIBLE_COMMITMENTS = [
  {
    title: 'User privacy',
    summary: 'Collecting only the information a task genuinely needs, without hoarding ambient detail.',
    to: '/legal/privacy',
  },
  {
    title: 'Data protection',
    summary: 'Handling form submissions and product inputs carefully; publishing full technical data documentation before general availability.',
    to: '/legal/privacy',
  },
  {
    title: 'Responsible AI development',
    summary: 'Evaluating features against real human utility and restraint before expanding automation.',
    to: '/innovation/responsible-ai',
  },
  {
    title: 'User transparency',
    summary: 'Distinguishing preview demonstrations from live capabilities in plain, unambiguous language.',
    to: '/innovation/responsible-ai',
  },
  {
    title: 'Human control',
    summary: 'External actions and consequential sends are designed to pause for explicit user approval.',
    to: '/innovation/responsible-ai',
  },
  {
    title: 'Product limitations',
    summary: 'Missing facts, open questions, and unverified assumptions remain visibly marked instead of smoothed over.',
    to: '/innovation/technology',
  },
  {
    title: 'Safety practices',
    summary: 'Security certifications and independent audit claims will be listed only after formal completion.',
    to: '/innovation/responsible-ai',
  },
  {
    title: 'Accountability',
    summary: 'Clear legal policies, plain contact pathways, and honest updates as products mature.',
    to: '/legal/terms',
  },
];
