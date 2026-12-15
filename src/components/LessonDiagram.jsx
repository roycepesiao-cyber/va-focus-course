import { ArrowRight } from 'lucide-react';

const DIAGRAMS = [
  // Day 1: Inbox Triage
  {
    caption: 'Daily Inbox Triage Flow',
    steps: [
      { icon: '📨', title: 'Incoming Mail', sub: '80 to 200/day', tone: 'soft' },
      { icon: '⚡', title: 'Auto-Filters', sub: 'Receipts & newsletters skip inbox', tone: 'purple' },
      { icon: '🏷️', title: '5 Priority Labels', sub: '1_VIP to 5_Reference', tone: 'blue' },
      { icon: '✅', title: 'Founder Focus', sub: 'Only top 5 decisions', tone: 'green' },
    ],
  },
  // Day 2: Calendar & Timezones
  {
    caption: 'Zero-Error Executive Scheduling Flow',
    steps: [
      { icon: '🇺🇸', title: 'US Timezone', sub: 'EST / CST / PST', tone: 'blue' },
      { icon: '🕒', title: 'Dual Column Check', sub: '+13h to +16h PHT (Dec)', tone: 'purple' },
      { icon: '🛡️', title: '15m Buffers', sub: 'Protect Deep Work', tone: 'orange' },
      { icon: '📅', title: 'Calendly Sync', sub: 'Intake + 24h/2h remind', tone: 'green' },
    ],
  },
  // Day 3: 3-Tab Spreadsheet
  {
    caption: 'Professional 3-Tab Workbook Architecture',
    steps: [
      { icon: '🔒', title: 'Tab 1: Raw_Data', sub: 'Untouched CSV backup', tone: 'soft' },
      { icon: '🧹', title: 'Tab 2: Cleaned', sub: 'Dedupe + TRIM + PROPER', tone: 'blue' },
      { icon: '🔗', title: 'XLOOKUP & Rules', sub: 'Dropdowns + Plan match', tone: 'purple' },
      { icon: '📊', title: 'Tab 3: Dashboard', sub: 'COUNTIF + Pivot Table', tone: 'green' },
    ],
  },
  // Day 4: Drive, SOPs & Async
  {
    caption: 'High-Trust Async Operations System',
    steps: [
      { icon: '📁', title: '01–04 Drive Tree', sub: 'YYYY-MM-DD naming', tone: 'blue' },
      { icon: '📝', title: '1-Page Notion SOP', sub: 'Steps + screenshots', tone: 'purple' },
      { icon: '🎥', title: '60–90s Loom', sub: 'Clear screen handoff', tone: 'orange' },
      { icon: '✅', title: '15-Sec EOD', sub: 'Done, next & blockers', tone: 'green' },
    ],
  },
  // Day 5: Helpdesk Ticket Lifecycle
  {
    caption: 'Universal Helpdesk Ticket Lifecycle',
    steps: [
      { icon: '🆕', title: 'New Ticket', sub: 'SLA timer starts', tone: 'purple' },
      { icon: '📂', title: 'Open (You)', sub: 'Triage priority & tag', tone: 'blue' },
      { icon: '⏳', title: 'Pending / Hold', sub: 'Wait on client or team', tone: 'orange' },
      { icon: '✅', title: 'Solved', sub: 'Root-cause tagged', tone: 'green' },
    ],
  },
  // Day 6: A-E-S-C De-Escalation
  {
    caption: 'A-E-S-C Customer De-Escalation Framework',
    steps: [
      { icon: '👀', title: 'A: Acknowledge', sub: 'Name issue plainly', tone: 'blue' },
      { icon: '💛', title: 'E: Empathize', sub: 'Validate frustration', tone: 'orange' },
      { icon: '🛠️', title: 'S: Solve', sub: 'Give concrete options', tone: 'purple' },
      { icon: '🤝', title: 'C: Confirm', sub: 'Lock timeline & follow-up', tone: 'green' },
    ],
  },
  // Day 7: Inbound VoIP Call Flow
  {
    caption: '4-Beat Inbound Support Call Flow',
    steps: [
      { icon: '📞', title: 'Warm Greeting', sub: 'Under 5 seconds', tone: 'blue' },
      { icon: '🔎', title: 'Fast Verify', sub: 'Name + email/order', tone: 'purple' },
      { icon: '🤝', title: 'Warm Transfer', sub: 'Brief teammate first', tone: 'orange' },
      { icon: '📝', title: 'Instant Log', sub: 'Disposition + next step', tone: 'green' },
    ],
  },
  // Day 8: Warm Appointment Setting
  {
    caption: '5-Touch Warm Lead to Showed-Up Call',
    steps: [
      { icon: '⚡', title: 'Day 0 (<15m)', sub: '2 slots + Calendly', tone: 'blue' },
      { icon: '💬', title: 'Days 1 to 5', sub: 'Polite email/SMS checks', tone: 'purple' },
      { icon: '⏰', title: '24h + 2h Remind', sub: 'Direct Zoom + reschedule', tone: 'orange' },
      { icon: '🎯', title: 'Showed-Up Call', sub: 'High show-up rate', tone: 'green' },
    ],
  },
  // Day 9: ClickUp Hierarchy
  {
    caption: 'Clean ClickUp Operational Hierarchy',
    steps: [
      { icon: '🏢', title: 'Workspace', sub: 'Company HQ', tone: 'soft' },
      { icon: '🗂️', title: 'Space & Folder', sub: 'Dept -> Client', tone: 'blue' },
      { icon: '📋', title: 'List Template', sub: '4 clean statuses', tone: 'purple' },
      { icon: '👤', title: 'Single Owner', sub: 'Board & Calendar views', tone: 'green' },
    ],
  },
  // Day 10: CRM Pipeline Hygiene
  {
    caption: 'Healthy CRM Deal & Renewal Pipeline',
    steps: [
      { icon: '🧹', title: 'Clean Import', sub: 'Zero duplicates', tone: 'blue' },
      { icon: '🌱', title: 'New -> Qualified', sub: 'Tagged by source', tone: 'purple' },
      { icon: '📅', title: 'Booked -> Active', sub: 'Every deal has Next Task', tone: 'orange' },
      { icon: '🔄', title: 'Renewal Alert', sub: '30-day compliance check', tone: 'green' },
    ],
  },
  // Day 11: Make.com Workflow Automation
  {
    caption: 'Reliable Lead-Intake Automation Blueprint',
    steps: [
      { icon: '📝', title: 'Form Webhook', sub: 'Instant trigger', tone: 'purple' },
      { icon: '🚦', title: 'Filter Guard', sub: 'Valid email check', tone: 'orange' },
      { icon: '📊', title: 'Google Sheets', sub: 'Log structured row', tone: 'blue' },
      { icon: '🔔', title: 'Slack + Email', sub: 'Alert team + error net', tone: 'green' },
    ],
  },
  // Day 12: Safe AI & PII Shield
  {
    caption: 'Human-in-the-Loop AI & Privacy Shield',
    steps: [
      { icon: '📄', title: 'Raw Client Notes', sub: 'Transcript or email', tone: 'soft' },
      { icon: '🛡️', title: 'Strip PII First', sub: 'Replace with [CLIENT_A]', tone: 'orange' },
      { icon: '🤖', title: 'R-T-C-F Prompt', sub: 'Role, Task, Tone, Format', tone: 'purple' },
      { icon: '👀', title: 'Human QA', sub: 'Verify facts & tone', tone: 'green' },
    ],
  },
  // Day 13: Timed OLJ Survival Drills
  {
    caption: '4-Part Timed Screening Test Playbook',
    steps: [
      { icon: '📊', title: '20m Sheets', sub: 'Clean + XLOOKUP + Pivot', tone: 'blue' },
      { icon: '📥', title: '10m Triage', sub: 'Priority + 2 drafts', tone: 'purple' },
      { icon: '🕒', title: '10m Timezones', sub: 'EST/PST vs PHT', tone: 'orange' },
      { icon: '📋', title: '3-Bullet Handoff', sub: 'Clear executive recap', tone: 'green' },
    ],
  },
  // Day 14: Portfolio Hub & Q1 Launch
  {
    caption: 'Dual-Track Q1 Launch Funnel',
    steps: [
      { icon: '🗂️', title: '1-Link Hub', sub: 'ADMIN + SUPPORT tabs', tone: 'blue' },
      { icon: '🎥', title: '90s Fresh Loom', sub: 'Recorded within 7 days', tone: 'purple' },
      { icon: '🕵️', title: 'Incognito Audit', sub: 'Zero Request Access', tone: 'orange' },
      { icon: '🚀', title: 'Q1 Full Blast', sub: 'Ready for Jan 2 surge', tone: 'green' },
    ],
  },
  // Day 15: Optional Hybrid Social Ops
  {
    caption: 'Weekly Hybrid Admin Social Cadence',
    steps: [
      { icon: '🎯', title: '3–4 Pillars', sub: 'Repeatable topics', tone: 'blue' },
      { icon: '📅', title: '2-Wk Calendar', sub: 'Hook + caption + Drive', tone: 'purple' },
      { icon: '✅', title: 'Thu Batch Sign-Off', sub: '1 approval per week', tone: 'orange' },
      { icon: '📈', title: 'Fri Metrics', sub: 'Auto Engagement Rate', tone: 'green' },
    ],
  },
  // Day 16: Optional Light Finance & DocuSign
  {
    caption: 'Light Back-Office Finance & Contract Flow',
    steps: [
      { icon: '✍️', title: 'DocuSign Prep', sub: 'Exact tags & emails', tone: 'blue' },
      { icon: '🧾', title: 'Expense Log', sub: 'SUMIF by category', tone: 'purple' },
      { icon: '💌', title: 'Polite Nudges', sub: 'Day +3 & +10 + PDF link', tone: 'orange' },
      { icon: '📁', title: 'Signed Archive', sub: 'YYYY-MM-DD filed', tone: 'green' },
    ],
  },
];

export default function LessonDiagram({ cur }) {
  const diagram = DIAGRAMS[cur];
  if (!diagram) return null;

  return (
    <div className="diagram-wrap" aria-label={diagram.caption}>
      <div className="diagram-cap">🗺️ Visual workflow: {diagram.caption}</div>
      <div className="diagram-grid">
        {diagram.steps.map((step, idx) => (
          <div key={step.title} className="diagram-item">
            <div className={`diagram-node dn-${step.tone}`}>
              <span className="dn-icon" aria-hidden="true">
                {step.icon}
              </span>
              <span className="dn-title">{step.title}</span>
              <span className="dn-sub">{step.sub}</span>
            </div>
            {idx < diagram.steps.length - 1 && (
              <span className="diagram-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
