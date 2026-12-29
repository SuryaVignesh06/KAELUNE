import { SITE_CONFIG } from '../config/site';

export type ExecutionStageId = 'say' | 'understands' | 'works' | 'approve';

export interface SakhiScenario {
  id: string;
  tabLabel: string;
  userIntent: string;
  understandingSummary: string;
  constraints: string[];
  executionSteps: { label: string; detail: string; status: string }[];
  outcomeTitle: string;
  outcomeLines: string[];
  outcomeFooter: string;
}

export const SAKHI_STEPS: { id: ExecutionStageId; label: string }[] = [
  { id: 'say', label: 'You say' },
  { id: 'understands', label: 'Sakhi understands' },
  { id: 'works', label: 'Sakhi works' },
  { id: 'approve', label: 'You approve' },
];

export const SAKHI_SCENARIOS: SakhiScenario[] = [
  {
    id: 'morning-triage',
    tabLabel: 'Plan my morning',
    userIntent:
      'I have twelve unread threads, two overlapping errands, and a dentist confirmation to move. Give me a calm order for this morning without dropping anything urgent.',
    understandingSummary:
      'Separating time-sensitive commitments from noise while protecting an uninterrupted morning block.',
    constraints: [
      'Flag only items requiring a reply before noon',
      'Preserve the dentist rescheduling window',
      'Group errands by single route instead of separate trips',
      'Hold drafts for your confirmation before sending',
    ],
    executionSteps: [
      { label: 'Sort incoming threads', detail: '12 items grouped into 2 urgent replies, 4 deferred, 6 reference.', status: 'Drafted' },
      { label: 'Resolve scheduling conflict', detail: 'Proposed moving the dentist check to Thursday afternoon.', status: 'Proposed' },
      { label: 'Sequence errands', detail: 'Combined pharmacy pickup and parcel drop into one 25-minute loop.', status: 'Ordered' },
      { label: 'Prepare reply notes', detail: 'Two concise responses written in plain, direct language.', status: 'Ready' },
    ],
    outcomeTitle: 'Morning Order — Ready for Approval',
    outcomeLines: [
      '09:10 — Review and send two priority replies (drafts ready).',
      '09:30 — Confirm dentist move request to Thursday, 16:00.',
      '10:00 — Protected quiet block (90 minutes, notifications deferred).',
      '11:45 — Single errand loop: parcel drop, then pharmacy pickup.',
    ],
    outcomeFooter: 'Nothing is sent externally until you approve each draft.',
  },
  {
    id: 'notes-to-brief',
    tabLabel: 'Summarise my notes',
    userIntent:
      'Here are rough notes from three conversations this week. Pull out what we actually decided, what is still open, and who owes the next step.',
    understandingSummary:
      'Distinguishing confirmed decisions from tentative ideas, then highlighting unresolved ownership rather than paraphrasing everything.',
    constraints: [
      'Do not turn open questions into fake commitments',
      'Keep original phrasing for scope boundaries',
      'Limit output to one scannable page',
      'Mark missing owners explicitly',
    ],
    executionSteps: [
      { label: 'Cluster related points', detail: 'Merged duplicate discussion threads across all three sessions.', status: 'Structured' },
      { label: 'Extract firm decisions', detail: 'Isolated 3 agreed choices with supporting rationale.', status: 'Checked' },
      { label: 'Surface open gaps', detail: 'Flagged 2 open questions and 1 next step with no owner.', status: 'Flagged' },
      { label: 'Compose decision brief', detail: 'Formatted into Decisions, Open Questions, and Next Actions.', status: 'Ready' },
    ],
    outcomeTitle: 'Weekly Alignment Brief — Draft 01',
    outcomeLines: [
      'Decisions: Ship core onboarding first; defer reporting view; keep copy under 120 words per step.',
      'Open: Final review cadence and support handoff timing remain undecided.',
      'Next steps: Confirm review owner before Friday; circulate one-page draft to participants.',
    ],
    outcomeFooter: 'Every line traces back to your raw notes—no invented details added.',
  },
  {
    id: 'study-plan',
    tabLabel: 'Study in four evenings',
    userIntent:
      'I want to understand basic financial statements over the next four evenings—about 45 minutes a night. Skip textbook fluff and build it around real examples.',
    understandingSummary:
      'Mapping core concepts sequentially so each 45-minute session produces one practical comprehension check instead of passive reading.',
    constraints: [
      'Cap each evening at 45 minutes total',
      'Order topics by dependency, not glossary alphabet',
      'Include one concrete question to test recall per night',
      'Keep explanations free of unnecessary jargon',
    ],
    executionSteps: [
      { label: 'Sequence core ideas', detail: 'Income statement, balance sheet, cash flow, then how they connect.', status: 'Sequenced' },
      { label: 'Allocate time budgets', detail: '15 min concept, 20 min walkthrough, 10 min self-check each night.', status: 'Balanced' },
      { label: 'Write recall prompts', detail: 'Drafted four plain-language diagnostic questions.', status: 'Prepared' },
      { label: 'Check progression', detail: 'Session 4 ties all three statements together using one business scenario.', status: 'Ready' },
    ],
    outcomeTitle: 'Four-Evening Study Sequence (3 Hours Total)',
    outcomeLines: [
      'Evening 1 — Income Statement: What came in, what went out, what remained.',
      'Evening 2 — Balance Sheet: What is owned, what is owed, at a single moment.',
      'Evening 3 — Cash Flow: Why profitable activity can still run short of cash.',
      'Evening 4 — Synthesis: Trace one real purchase across all three statements.',
    ],
    outcomeFooter: 'Adjustable on the fly if one evening runs long or ends early.',
  },
  {
    id: 'difficult-message',
    tabLabel: 'Write a hard message',
    userIntent:
      'I need to tell a collaborator I cannot take on this extra scope right now. I want to stay warm and direct without over-apologizing or leaving the door confusingly open.',
    understandingSummary:
      'Protecting clarity and goodwill simultaneously—stating the boundary early, removing defensive filler, and offering a realistic alternative window.',
    constraints: [
      'State the decision in the first two sentences',
      'Keep tone respectful, calm, and firm',
      'Avoid vague phrases like "maybe next week"',
      'Stay under 110 words',
    ],
    executionSteps: [
      { label: 'Anchor the core message', detail: 'Clear decline of added scope with explicit appreciation.', status: 'Anchored' },
      { label: 'Trim hedging language', detail: 'Removed apologies that weaken or muddy the boundary.', status: 'Edited' },
      { label: 'Propose clean option', detail: 'Added one optional path: revisit after current milestone closes.', status: 'Added' },
      { label: 'Check word count & tone', detail: '63 words; direct opening, calm close.', status: 'Ready' },
    ],
    outcomeTitle: 'Draft Message — 63 Words',
    outcomeLines: [
      'Thank you for thinking of me for this addition. I need to pass on the extra scope for now so I can keep full focus on the commitments already in motion.',
      'I did not want to hold up your timeline with a delayed yes. Once the current milestone wraps, I am happy to revisit where things stand if it would still be helpful.',
    ],
    outcomeFooter: 'Written as a starting point—edit freely before sharing anywhere.',
  },
];

export const WHAT_IT_HELPS_WITH = [
  {
    title: 'Mornings',
    text: 'Sort what needs a reply now from what can wait.',
  },
  {
    title: 'Meeting notes',
    text: 'Separate what was decided from what is still open.',
  },
  {
    title: 'Learning',
    text: 'Fit a new subject into the minutes you actually have.',
  },
  {
    title: 'Writing',
    text: 'Get a clear first draft of the message you keep putting off.',
  },
];

export const HOW_IT_WORKS_SEQUENCE = [
  {
    step: 1,
    title: 'Say it plainly.',
    text: 'Share notes, limits and half-formed thoughts.',
  },
  {
    step: 2,
    title: 'Check what it understood.',
    text: 'See priorities and assumptions before work starts.',
  },
  {
    step: 3,
    title: 'Follow the steps.',
    text: 'Edit or stop any step.',
  },
  {
    step: 4,
    title: 'Approve the result.',
    text: 'You decide what leaves your desk.',
  },
];

export const CHAT_VS_SAKHI = [
  {
    dimension: 'What you get',
    chat: 'A reply to read through',
    sakhi: 'A plan, brief or draft to check',
  },
  {
    dimension: 'Open questions',
    chat: 'Can be easy to miss',
    sakhi: 'Mark them clearly',
  },
  {
    dimension: 'Your next move',
    chat: 'Copy, sort and reformat',
    sakhi: 'Review, edit, approve',
  },
];

export const RESPONSIBLE_AI_COMMITMENTS = [
  {
    title: 'Human-in-the-loop authority',
    summary: 'External actions and consequential decisions pause for explicit user confirmation.',
  },
  {
    title: 'Data minimization by default',
    summary: 'Collect only what a task genuinely requires, never hoarding ambient detail without purpose.',
  },
  {
    title: 'Honest capability boundaries',
    summary: 'State clearly what is live, what is preview, and where human verification is still required.',
  },
  {
    title: 'No silent fabrication',
    summary: 'Unresolved questions and missing facts remain visibly marked instead of smoothed over.',
  },
  {
    title: 'Plain-language transparency',
    summary: 'Policies, controls, and product notices written so an attentive reader understands them immediately.',
  },
  {
    title: 'Inspectable controls & preferences',
    summary: 'Users stay able to review preferences, adjust consent choices, and request support directly.',
  },
  {
    title: 'Respect for attention',
    summary: 'No engagement traps, manipulative nudges, or unnecessary notifications competing for focus.',
  },
  {
    title: 'Earned security claims only',
    summary: 'Third-party certifications and compliance benchmarks will be published strictly after formal completion.',
  },
];

export function getSakhiFaqs() {
  const platformAnswer = SITE_CONFIG.platform
    ? `We haven't announced pricing yet. Sakhi is coming to ${SITE_CONFIG.platform} first. Early access members will hear from us first.`
    : "Sakhi is designed for the desktop. Supported operating systems and pricing will be announced closer to launch.";

  return [
    {
      q: 'Can I use Sakhi today?',
      a: 'The desktop widget is launching soon. You can explore the browser preview here without creating an account.',
    },
    {
      q: 'Do I need to learn prompts?',
      a: 'Sakhi is designed to work from ordinary language, including messy notes.',
    },
    {
      q: 'Will it send messages on its own?',
      a: 'It is designed not to take external actions without your approval.',
    },
    {
      q: 'What will it cost, and where will it run?',
      a: platformAnswer,
    },
    {
      q: 'What happens to my data?',
      a: 'We aim to collect only what a task needs. Full product data details will be published before anyone uses Sakhi with real information.',
    },
  ];
}
