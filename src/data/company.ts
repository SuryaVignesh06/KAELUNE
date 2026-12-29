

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
    slug: 'ca-crm',
    name: 'CA CRM',
    tagline: 'A shared workspace for chartered accountants.',
    description: 'Track missing documents, assign each client task to a teammate and follow fees from approval through payment.',
    benefit: 'Try a sample engagement from document collection to payment.',
    availability: 'Launching soon · Interactive preview',
    availabilityTone: 'preview',
    href: '/products/ca-crm',
    ctaLabel: 'Explore CA CRM',
    featured: true,
  },
  {
    slug: 'sakhi',
    name: 'Sakhi',
    tagline: 'A dynamic desktop widget for work and everyday tasks.',
    description: 'Keep your tasks, meeting notes and draft replies in a small widget that you can tuck away while you work.',
    benefit: 'Try the widget with sample tasks. No account is required.',
    availability: 'Launching soon · Desktop widget',
    availabilityTone: 'preview',
    href: '/products/sakhi',
    ctaLabel: 'Explore Sakhi',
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
  { phase: 'CA CRM', title: 'A fictional CA practice', detail: 'Choose from six sample clients, change task owners and review a sample invoice.' },
  { phase: 'Sakhi', title: 'A working widget preview', detail: 'Try a checklist, open a meeting summary and review a prepared reply.' },
  { phase: 'Launch', title: 'Both products are in development', detail: 'The previews run in your browser. We’ll share availability and pricing when they’re confirmed.' },
];

export const TECH_CAPABILITIES = [
  { title: 'Drafting with AI', meaning: 'We’re exploring how AI could turn notes into a first draft.', matters: 'The person who attended the meeting can review the wording and correct mistakes.', contribution: 'Sakhi uses prepared text to show how that review could work.' },
  { title: 'Document checklists', meaning: 'Each type of work has a sample list of documents.', matters: 'A reminder can leave out the files a client has already shared.', contribution: 'Select a document in CA CRM and the reminder updates immediately.' },
  { title: 'Task history', meaning: 'A client task can move forward or back through review and billing.', matters: 'If a payment is recorded by mistake, the team needs a way to correct it.', contribution: 'Undo a sample payment and watch the unpaid total change.' },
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
  { title: 'Start with a task', body: 'Our first examples cover client documents, audit reviews, meeting notes and unpaid invoices.' },
  { title: 'Show the source', body: 'A person reviewing a reminder should be able to trace each request back to the document checklist.' },
  { title: 'Make room for review', body: 'A draft stays on screen until you choose to copy it. The previews never send it to a client.' },
  { title: 'Explain the limits', body: 'We use fictional records and prepared examples so you can try the workflow without sharing sensitive information.' },
];

export const RESPONSIBLE_COMMITMENTS = [
  { title: 'Sample data', summary: 'Use fictional details only. The previews are for exploring the products and are unsuitable for storing client information.' },
  { title: 'Human review', summary: 'Check every name, amount and date before relying on a draft. You decide whether to use it.' },
  { title: 'What stays local', summary: 'CRM edits are held in memory in the browser tab. Reset the demo or reload the page to clear them.' },
  { title: 'What the examples can do', summary: 'You can mark a sample invoice paid, but no money moves. These examples cannot submit filings or access bank accounts.' },
];
