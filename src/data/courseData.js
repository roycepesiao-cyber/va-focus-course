import { LESSONS_UNIT_1_2 } from './lessonsUnit1And2';
import { LESSONS_UNIT_3_5 } from './lessonsUnit3To5';

export const UNITS = [
  'Core Admin & Data Foundations',
  'Customer Support & Warm Booking',
  'Operations, CRM & Automation',
  'AI Ops, Test Drills & Q1 Launch',
  'Optional Expansion (Post-Sprint)',
];

export const LESSONS = [...LESSONS_UNIT_1_2, ...LESSONS_UNIT_3_5];

export const SOURCES = [
  ['Upwork: How to Become a Virtual Assistant & In-Demand Skills (2026)', 'https://www.upwork.com/resources/become-a-virtual-assistant'],
  ['Wishup: 2026 Virtual Assistant Industry Report', 'https://www.wishup.co/blog/virtual-assistant-industry-report'],
  ['Stealth Agents: Virtual Assistant Statistics & AI Adoption (2026)', 'https://stealthagents.com/research/virtual-assistant-statistics-2026'],
  ['ClearDesk: In-Demand Virtual Assistant Skills Guide (2026)', 'https://www.cleardesk.com/post/virtual-assistant-skills-guide'],
  ['Macha: Customer Service & AI Statistics Source-Checked (Salesforce, Intercom, Genesys 2026)', 'https://www.getmacha.com/blog/customer-service-ai-statistics'],
  ['Embrace.ai: Virtual Assistant for Customer Service in 2026', 'https://embrace.ai/blog/virtual-assistant-customer-service-2026'],
  ['Reddit r/buhaydigital: Filipino VA Skills, OLJ Screening & Holiday Hiring Insights', 'https://www.reddit.com/r/buhaydigital/'],
  ['Reddit r/VirtualAssistant: Admin & Customer Support Tool Stack Discussions', 'https://www.reddit.com/r/VirtualAssistant/'],
  ['Focus Video 1: MinorCo - How to Use Gmail Labels (Apr 2026)', 'https://www.youtube.com/watch?v=tsi2fYaGuCg'],
  ['Focus Video 2: Express Tech - How to Use Calendly as a VA (Aug 2026)', 'https://www.youtube.com/watch?v=J6Gf4HAbEys'],
  ['Focus Video 3: Learn Skills Daily - Google Sheets Full Course (Apr 2026)', 'https://www.youtube.com/watch?v=cU0eBGw6SnA'],
  ['Focus Video 4: Matthias Frank - Full Notion Tutorial 2026 (Jan 2026)', 'https://www.youtube.com/watch?v=FI1ABCgKxeY'],
  ['Focus Video 5: Dominic The CX Guy - How to Setup Zendesk in 2026 (Mar 2026)', 'https://www.youtube.com/watch?v=lqpz7me65ZA'],
  ['Focus Video 6: Tutorials by Joe & Lisa - Gorgias for Shopify (Jul 2026)', 'https://www.youtube.com/watch?v=tCLOPqyYbbM'],
  ['Focus Video 7: George Vlasyev - ClickUp Tutorial for Beginners (Feb 2026)', 'https://www.youtube.com/watch?v=qbyt5O0puCs'],
  ['Focus Video 8: Drew Brockbank - HubSpot Free CRM Tutorial 2026 (May 2026)', 'https://www.youtube.com/watch?v=T9tnDlEvlQg'],
  ['Focus Video 9: Metics Media - Make.com Tutorial for Beginners 2026 (Jan 2026)', 'https://www.youtube.com/watch?v=CLutx-rqGgc'],
  ['Focus Video 10: Jeff Su - Learn 80% of Claude in Under 20 Minutes (Apr 2026)', 'https://www.youtube.com/watch?v=z9rdrNrkvDY'],
];

export const ALL_CARDS = LESSONS.flatMap((lesson, li) =>
  lesson.terms.map(([term, def, example]) => ({
    term,
    def,
    example,
    u: lesson.u,
    li,
    day: lesson.day,
    lessonTitle: lesson.t,
  })),
);

export const EXAM_POOL = LESSONS.flatMap((lesson, li) =>
  lesson.q.map((item, qi) => ({
    ...item,
    li,
    qi,
    u: lesson.u,
    day: lesson.day,
  })),
);
