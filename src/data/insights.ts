export interface InsightArticle {
  slug: string;
  category: 'Philosophy' | 'Product Craft' | 'Responsible AI';
  title: string;
  thesis: string;
  author: string;
  publishDate?: string;
  body: {
    type: 'p' | 'h2' | 'blockquote' | 'ul';
    text?: string;
    items?: string[];
  }[];
}

export function getReadTime(article: InsightArticle): string {
  const textParts: string[] = [article.title, article.thesis];
  for (const block of article.body) {
    if (block.text) textParts.push(block.text);
    if (block.items) textParts.push(...block.items);
  }
  const wordCount = textParts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'quiet-software-in-a-noisy-industry',
    category: 'Philosophy',
    title: 'Quiet software in a noisy industry',
    thesis: 'Why the next useful wave of intelligence will feel calmer, smaller, and far less theatrical than the marketing around it.',
    author: 'KAELUNE Editorial',
    body: [
      {
        type: 'p',
        text: 'Most software announces itself loudly. It pops open a greeting card, highlights a glowing sparkle icon, and invites you to admire how capable it claims to be before asking what you actually need finished.',
      },
      {
        type: 'p',
        text: 'We think people are already tired of that performance. On an ordinary morning, nobody wakes up hoping to test an artificial intelligence showcase. They want to clear a crowded inbox, prepare honestly for a difficult conversation, or close the laptop at a reasonable hour with less left hanging in their mind.',
      },
      {
        type: 'blockquote',
        text: 'Less friction between what you intend and what gets done.',
      },
      {
        type: 'h2',
        text: 'Restraint as a product feature',
      },
      {
        type: 'p',
        text: 'Building calm software demands more discipline than adding new knobs. Every surface, message, and step has to justify the attention it asks for. When a system knows how to hold back—how to leave a clean blank margin, ask one sharp question instead of five, and stop writing once the point lands—it respects the person sitting across from it.',
      },
      {
        type: 'h2',
        text: 'Independent product thinking',
      },
      {
        type: 'p',
        text: 'KAELUNE exists to build original intelligent products around that standard. Starting with Sakhi, our goal is not to flood every corner of daily life with automation, but to identify the recurring pockets of friction where careful, human-centered intelligence genuinely lifts a weight.',
      },
    ],
  },
  {
    slug: 'designed-to-finish-the-task',
    category: 'Product Craft',
    title: 'Designed to finish the task, not just talk about it',
    thesis: 'Chat is a flexible input. It is rarely the right container for completed everyday work.',
    author: 'KAELUNE Editorial',
    body: [
      {
        type: 'p',
        text: 'Open-ended chat boxes made language models approachable overnight. They also shifted a surprising amount of work back onto the reader: figuring out what to ask, parsing long walls of text, pulling out the real decision, and moving it into the place where life actually happens.',
      },
      {
        type: 'p',
        text: 'When designing Sakhi, we wanted to separate how a request starts from how an outcome ends. Natural language is ideal at the beginning—messy thoughts, partial constraints, and quick voice fragments belong there. At the end, though, people usually want an ordered plan, a crisp brief, or a short draft ready for human judgment.',
      },
      {
        type: 'h2',
        text: 'Four calm moments from intent to outcome',
      },
      {
        type: 'ul',
        items: [
          'Intent: Express what needs to happen in plain words without learning brittle prompt formulas.',
          'Understanding: See the boundaries and assumptions surfaced openly before work accelerates.',
          'Execution: Inspect structured steps in readable sequence instead of waiting on an opaque spinner.',
          'Outcome: Review a finished artifact where external actions remain paused until approved.',
        ],
      },
      {
        type: 'p',
        text: 'That loop keeps the speed of modern intelligence while preserving the calm legibility of good tools. Nothing impressive needs to flash on screen when the result simply sits there ready to use.',
      },
    ],
  },
  {
    slug: 'honesty-as-a-reliability-layer',
    category: 'Responsible AI',
    title: 'Honesty as a reliability layer',
    thesis: 'Why visible uncertainty, verification markers, and uninflated claims build more durable trust than polish alone.',
    author: 'KAELUNE Editorial',
    body: [
      {
        type: 'p',
        text: 'Fluent software has a subtle hazard: it can make an uncertain guess read exactly like a settled fact. That happens inside product outputs, and it happens on company websites that publish lofty benchmarks before the underlying work is ready to defend them.',
      },
      {
        type: 'blockquote',
        text: 'What cannot be verified should never be smoothed over with confident language.',
      },
      {
        type: 'h2',
        text: 'Applying one standard inside and outside the product',
      },
      {
        type: 'p',
        text: 'Across KAELUNE, truthfulness is not a legal footnote added at the end of a sprint. Inside Sakhi, it means open questions from messy notes stay visibly open instead of turning into fabricated commitments. Across our website, it means preview workflows carry clear preview labels, conditional sections remain unpublished until backed by real work, and security certifications are cited only after formal audits complete.',
      },
      {
        type: 'p',
        text: 'Calm clarity takes longer to earn than hype. Over the life of a product company, it is the only foundation worth building on.',
      },
    ],
  },
];
