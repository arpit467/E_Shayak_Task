export interface SuccessMetricDef {
  id: string;
  name: string;
  formula: string;
  proposedTarget: string;
  rationale: string;
  trackingSignal: string;
}

export interface WeeklyPlanItem {
  week: string;
  phase: string;
  focus: string;
  activities: string[];
}

export const SUCCESS_METRICS: SuccessMetricDef[] = [
  {
    id: 'metric-ocr',
    name: 'Order Completion Rate',
    formula: 'Completed Orders / Total Eligible Orders × 100',
    proposedTarget: 'Improve by 10% against baseline (proposed target)',
    rationale:
      'Reduces mid-funnel drop-offs caused by customers feeling lost during verification or missing follow-up prompts.',
    trackingSignal: 'Stage 1 → Stage 8 funnel conversion & Pending Action completion rate.',
  },
  {
    id: 'metric-dst',
    name: 'Document Submission Time',
    formula: 'Average time between order placement and submission of all required documents',
    proposedTarget: 'Reduce by 20% (proposed target)',
    rationale:
      'Clear per-document comments, instant format guidance, and highlighted "Changes Required" prompts eliminate back-and-forth email delays.',
    trackingSignal: 'Timestamp delta from Stage 1 (Order Placed) to 100% documents uploaded.',
  },
  {
    id: 'metric-omr',
    name: 'On-Time Milestone Rate',
    formula: 'Milestones completed within expected timelines / Total milestones due × 100',
    proposedTarget: 'At least 85% (proposed target)',
    rationale:
      'Explicit stage ownership and proactive delay visibility help both customers and assigned professionals clear blockers before SLA slippage.',
    trackingSignal: 'Stage timestamp vs. illustrative expected stage duration across active orders.',
  },
];

export const FOUR_WEEK_PLAN: WeeklyPlanItem[] = [
  {
    week: 'Week 1',
    phase: 'Establish Baseline',
    focus: 'Instrument events and capture current funnel performance',
    activities: [
      'Log timestamps for Order Placed, first upload, full document clearance, and each stage transition.',
      'Measure baseline Order Completion Rate, average Document Submission Time, and On-Time Milestone Rate.',
      'Tag top reasons for document rejections (e.g., expired utility bills, missing NOC).',
    ],
  },
  {
    week: 'Week 2',
    phase: 'Identify Bottlenecks',
    focus: 'Pinpoint highest friction stages and drop-off drivers',
    activities: [
      'Analyze where customers stall longest between Stage 2 (Collection) and Stage 3 (Verification).',
      'Review support ticket volume for repetitive "What is my status?" or "What is pending?" questions.',
      'Audit advisor-customer reply turnaround times across Pending Actions.',
    ],
  },
  {
    week: 'Week 3',
    phase: 'Introduce Improvements',
    focus: 'Ship targeted UX clarity and proactive blocker nudges',
    activities: [
      'Roll out the "What’s happening now?" status explainer, inline document rejection comments, and action-linked reminders.',
      'Add pre-upload tips (e.g., "Utility bill must be under 60 days") directly inside the Document Centre.',
      'Enable one-click navigation from Pending Actions to exact unresolved items.',
    ],
  },
  {
    week: 'Week 4',
    phase: 'Compare Results',
    focus: 'Evaluate post-launch cohort against Week 1 baseline',
    activities: [
      'Compare Week 3–4 cohort metrics against Week 1 baseline targets (+10% completion, -20% submission time, ≥85% milestone rate).',
      'Check secondary health indicators: reduction in "status check" support tickets and first-pass document approval rate.',
      'Document learnings and prioritize next iteration (e.g., automated pre-checks or WhatsApp status alerts).',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How accurate is the estimated completion date shown on my dashboard?',
    a: 'All completion dates and stage durations in this tracker are illustrative estimates only. Actual incorporation timelines depend on document readiness, timely responses to review comments, and external registry processing schedules.',
  },
  {
    q: 'Why does a document show "Changes Required" instead of being approved?',
    a: 'When our assigned professional spots an issue—such as a utility bill older than 60 days or cropped text—they leave an exact comment explaining what to fix. Replacing that file immediately notifies your advisor and prevents filing delays later.',
  },
  {
    q: 'What happens immediately after I resolve all my Pending Actions?',
    a: 'Once required documents are uploaded/verified and your business details are confirmed, your application advances from Document Verification (Stage 3) to Professional Review (Stage 4) without any extra follow-up needed from you.',
  },
  {
    q: 'How do I communicate directly with my assigned professional?',
    a: 'You can send messages directly from the Professional Updates page (/updates) or submit a formal support query on this page. All messages stay attached to your Order ID (ESA-2027-00124) for complete continuity.',
  },
  {
    q: 'Is my data connected to a live government portal in this demo?',
    a: 'No. This application is an interactive product prototype using fictional demo data and browser LocalStorage persistence. No real legal filings or external government integrations occur here.',
  },
];
