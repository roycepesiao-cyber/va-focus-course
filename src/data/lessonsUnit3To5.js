export const LESSONS_UNIT_3_5 = [
  /* ================= UNIT 3: OPERATIONS, CRM & AUTOMATION ================= */
  {
    u: 2,
    day: 'Day 9',
    date: 'Thu, Dec 24',
    track: 'ADMIN',
    t: 'Project management workspaces and deadline tracking',
    m: 60,
    tools: 'ClickUp, Airtable',
    tldr: 'Keep hierarchy simple, standardize task statuses, and build Board, Calendar, and Owner views so founders spot delayed work in 5 seconds.',
    whyItMatters:
      'Founders do not hire Operations Assistants just to check boxes; they hire you to be the "air traffic controller" who ensures projects never stall silently. ClickUp and Airtable are the two most requested operations tools on OnlineJobs.ph. When you design a clean workspace with clear single owners, recurring templates, and executive views, you instantly separate yourself from entry-level VAs.',
    deepDive: [
      {
        heading: '1. Designing Clean ClickUp Hierarchy (Zero Over-Engineering)',
        explanation:
          'Beginners often create 20 empty folders and 12 confusing task statuses that nobody updates. Keep structure flat and obvious.',
        steps: [
          'Follow the 4-level map: Workspace (Company) -> Space (Department, e.g., Client Ops) -> Folder (Client or Quarter) -> List (Project, e.g., Client Onboarding).',
          'Standardize on 4 universal statuses: To Do -> In Progress -> Waiting / Review -> Done.',
          'Require 3 mandatory fields on every single task: ONE primary Assignee, a real Due Date, and a short checklist defining what "Done" means.',
        ],
      },
      {
        heading: '2. Recurring Templates for Repeatable Operations',
        explanation:
          'Whenever a team repeats the same process (client onboarding, weekly metrics, monthly billing prep), building tasks from scratch guarantees forgotten steps.',
        steps: [
          'Build one clean master task list (for example, 10 Client Onboarding tasks with relative timing: Day 1, Day 3, Day 7).',
          'Save it as a ClickUp List Template (or Airtable template table) with SOP links attached inside each task description.',
          'Every time a new client signs, clone the template in 1 click and assign owners in 2 minutes.',
        ],
      },
      {
        heading: '3. Executive Views & Proactive Deadline Sweeps',
        explanation:
          'Founders hate clicking into 15 separate tasks to ask "Are we on track?". Saved Views surface delays automatically.',
        steps: [
          'Create 3 saved views per list: List View (detailed sorting), Board View (Kanban status drag-and-drop), and Calendar View (deadline clustering).',
          'Add 1 filtered "At Risk / Overdue" view showing any open task due within 48 hours or past due.',
          'Run a 10-minute morning sweep: message task owners politely 24 hours BEFORE a deadline slips, not 3 days after.',
        ],
      },
    ],
    pts: [
      'One task = ONE primary Assignee so accountability is crystal clear.',
      'Keep task statuses to 4 clean stages (`To Do`, `In Progress`, `Review`, `Done`).',
      'Link the exact SOP inside every recurring task description so teammates never ask "How do I do this again?"',
      'Follow up 24 hours before due dates slip so founders never get blindsided.',
    ],
    ex: 'Whenever a new client signs, you apply your "Client Onboarding Template" in ClickUp: 12 pre-ordered tasks spawn automatically with owners, relative due dates (Day 1, Day 3, Day 7), and links to the SOPs.',
    trap: 'Assigning 3 people to one task (when everyone owns it, nobody owns it) or letting overdue tasks pile up with red dates from 2 months ago.',
    marketNote: 'ClickUp and Airtable are the top two operational tools separating $4/hr basic VAs from $7 to $9/hr Operations Assistants. Your Thaddeas Spa ClickUp background makes this a natural strength to showcase.',
    focusVideo: {
      title: 'ClickUp Tutorial for Beginners (Step by Step)',
      channel: 'George Vlasyev',
      publishedDate: 'Feb 17, 2026',
      duration: '10m 52s',
      url: 'https://www.youtube.com/watch?v=qbyt5O0puCs',
      whyThisVideo: 'Crisp 10-minute 2026 ClickUp walkthrough covering Workspace hierarchy, task basics, List/Board/Calendar views, and Docs.',
      channelReputation: 'George Vlasyev is widely praised by veteran ClickUp users in YouTube comments for clear, no-filler tool guides.',
      keyChapters: [
        { label: 'ClickUp Hierarchy', time: '00:20', url: 'https://www.youtube.com/watch?v=qbyt5O0puCs&t=20s' },
        { label: 'Task Management Basics', time: '04:26', url: 'https://www.youtube.com/watch?v=qbyt5O0puCs&t=266s' },
        { label: 'Views & Docs', time: '05:53', url: 'https://www.youtube.com/watch?v=qbyt5O0puCs&t=353s' },
      ],
    },
    proofBuild: {
      title: 'Mock ClickUp or Airtable Client Onboarding Workspace',
      folder: '03-portfolio-proofs/01-admin-and-ops/',
      filename: '2026-12-24_ADMIN_ClickUp-Onboarding-Workspace_v1',
      steps: [
        'Create a free ClickUp (or Airtable) space named "Client Operations" with a "Client Onboarding" list.',
        'Add 10 realistic onboarding tasks using 4 clean statuses (To Do, In Progress, Review, Done), single owners, priorities, and due dates.',
        'Configure 3 saved views: List (grouped by status), Board (Kanban), and Calendar (due dates) plus 1 Overdue filter view.',
        'Capture crisp screenshots of all 3 views + write a 1-paragraph overview PDF in 03-portfolio-proofs/01-admin-and-ops/.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to help you map a realistic 10-step Client Onboarding sequence for a US service agency before opening ClickUp.',
          'Build the Space, List, and 3 Views yourself in ClickUp or Airtable so you get real hands-on muscle memory.',
          'Share your task list and overview paragraph with Antigravity to sharpen the executive summary before exporting your proof PDF.',
        ],
        prompt:
          'Act as my VA Mentor for Day 9 (ClickUp / Airtable Workspaces). Give me a realistic 10-step client onboarding scenario for a US agency (with owners and relative due dates). Once I build my mock ClickUp/Airtable views, review my 1-paragraph executive summary explaining how the board prevents missed deadlines before I save it to 03-portfolio-proofs/01-admin-and-ops/.',
      },
    },
    q: [
      {
        q: 'Why should every project task have only ONE primary Assignee?',
        o: [
          'ClickUp charges extra for two assignees',
          'Clear single accountability prevents teammates from assuming someone else is doing it',
          'Tasks with two assignees cannot appear in Calendar view',
          'Subtasks stop working otherwise',
        ],
        a: 1,
        why: 'One clear owner eliminates confusion; collaborators can still be watchers or own individual subtasks.',
      },
      {
        q: 'Which ClickUp view helps a founder spot upcoming deadline pileups fastest across a month?',
        o: ['Calendar view', 'Doc view', 'Chat view', 'Form view'],
        a: 0,
        why: 'Calendar view displays task due dates visually so overcrowded days stand out immediately.',
      },
      {
        q: 'When is the best time for an Operations VA to follow up on an important team deliverable?',
        o: [
          '3 days after the deadline passed',
          '24 hours BEFORE the deadline so blockers can be resolved on time',
          'Only if the client complains first',
          'Every 20 minutes all day long',
        ],
        a: 1,
        why: 'Proactive 24-hour check-ins catch hidden blockers early without micromanaging.',
      },
    ],
    terms: [
      ['Kanban Board', 'A visual column layout (To Do, In Progress, Review, Done) where task cards move left to right as work progresses.', 'Sticky notes moving across columns on a whiteboard as tasks get finished.'],
      ['Recurring Template', 'A saved multi-step task checklist you can clone in one click for repeated processes like onboarding.', 'A photocopy master checklist you reuse every time a new client joins.'],
      ['Dependency', 'A rule showing Task B cannot start until Task A finishes first.', 'You cannot mail a signed contract until the client approves the draft.'],
    ],
  },

  {
    u: 2,
    day: 'Day 10',
    date: 'Fri, Dec 25',
    track: 'BOTH',
    t: 'CRM pipeline hygiene and compliance tracking',
    m: 60,
    tools: 'HubSpot (Free Tier), GoHighLevel (Basics)',
    tldr: 'A CRM is only useful when every contact is deduplicated, every deal sits in the true stage, and every record has a dated next follow-up.',
    whyItMatters:
      'Small US businesses lose tens of thousands of dollars every year simply because leads fall out of messy CRMs: duplicate contacts split conversation history, closed deals stay stuck in "Proposal Sent", and contract renewals expire unnoticed. Mastering HubSpot Free CRM gives you universal CRM fluency that transfers straight to Salesforce, Pipedrive, Zoho, and GoHighLevel hygiene.',
    deepDive: [
      {
        heading: '1. The 4 Core CRM Objects Explained Simply',
        explanation:
          'Every modern CRM connects four clean building blocks so you never hunt through separate spreadsheets.',
        steps: [
          'Contacts: Individual humans (Name, Email, Phone, Lead Source, Lifecycle Stage).',
          'Companies: The business a Contact works for (multiple Contacts can link to one Company).',
          'Deals: Active revenue opportunities moving left-to-right across pipeline stages.',
          'Tickets: Ongoing customer support issues linked directly to the Contact.',
        ],
      },
      {
        heading: '2. Weekly Contact Hygiene & Deduplication',
        explanation:
          'When the same client exists twice (once under john@gmail.com and once under john@acme.com), one teammate logs call notes on Profile A while another emails Profile B blindly.',
        steps: [
          'Before importing any CSV, standardize names, phone formats, and lowercase emails in Sheets first.',
          'Run a weekly duplicate check and merge duplicate profiles into the primary work email.',
          'Use consistent lowercase tags/properties (source_web, status_vip, renewal_q1) so filtered lists stay accurate.',
        ],
      },
      {
        heading: '3. Pipeline Discipline & Renewal Compliance',
        explanation:
          'A clean pipeline answers two founder questions in 5 seconds: "How much revenue is closing this month?" and "Who needs a follow-up today?"',
        steps: [
          'Define strict entry/exit criteria for every stage (New -> Qualified -> Booked -> Proposal Sent -> Closed Won / Lost).',
          'Enforce the Zero-Orphan Rule: every open Deal MUST have a dated Next Task logged on the record.',
          'Set 30-day renewal and missing-paperwork reminder tasks so contracts and compliance docs never expire silently.',
        ],
      },
    ],
    pts: [
      'Every open Deal needs two things: an accurate stage AND a dated Next Follow-Up task.',
      'Merge duplicates promptly so full email, call, and ticket history lives on one timeline.',
      'Keep GoHighLevel (GHL) strictly at contact/pipeline hygiene level (respect your boundary against GHL funnel-builder roles).',
      'Track missing onboarding paperwork and 30-day renewal reminders inside a dedicated CRM view.',
    ],
    ex: 'You audit a small agency HubSpot CRM: merge 14 duplicate leads, move 9 stale deals out of "New" into accurate stages, tag missing intake paperwork, and create a weekly "Missing Next Step" view so zero warm leads go cold.',
    trap: 'Creating duplicate contacts under personal vs work emails, or leaving dead deals from 6 months ago sitting in "Proposal Sent" so revenue forecasts lie.',
    marketNote: 'Reddit communities (r/buhaydigital) recommend HubSpot Free CRM as the #1 portfolio builder for aspiring VAs because it costs $0 and teaches universal CRM structure transferable to Salesforce, Pipedrive, Zoho, and GoHighLevel.',
    focusVideo: {
      title: 'HubSpot CRM FULL Beginners Tutorial 2026 | Complete Training Course',
      channel: 'Drew Brockbank | Brockbank Consulting',
      publishedDate: 'May 14, 2026',
      duration: '3h 20m (Use Jumps)',
      url: 'https://www.youtube.com/watch?v=T9tnDlEvlQg',
      whyThisVideo: 'Explicitly uses HubSpot Free plan and walks live through UI Basics, Contacts, Deals pipeline, and Tickets in the 2026 interface.',
      channelReputation: 'Praised by freelance CRM specialists and aspiring Filipino VAs in the comments for clear, practical free-tier teaching.',
      keyChapters: [
        { label: 'HubSpot UI Basics', time: '05:51', url: 'https://www.youtube.com/watch?v=T9tnDlEvlQg&t=351s' },
        { label: 'Contacts & Records', time: '50:28', url: 'https://www.youtube.com/watch?v=T9tnDlEvlQg&t=3028s' },
        { label: 'Deals Pipeline & Tickets', time: '01:02:47', url: 'https://www.youtube.com/watch?v=T9tnDlEvlQg&t=3767s' },
      ],
    },
    proofBuild: {
      title: 'Documented Mock HubSpot Pipeline + Tagging & Compliance SOP',
      folder: '03-portfolio-proofs/01-admin-and-ops/',
      filename: '2026-12-25_BOTH_HubSpot-Pipeline-Hygiene_v1',
      steps: [
        'Set up a free HubSpot CRM sandbox and import 10 realistic mock contacts + companies.',
        'Build a 5-stage Deal pipeline (New, Qualified, Booked, Active, Closed Won/Lost) with 6 sample deals and dated next tasks.',
        'Write a 1-page CRM Hygiene & Compliance Guide defining each stage rule, naming/tag standard, and monthly duplicate-check routine.',
        'Screenshot the pipeline board + contact activity log and save with your 1-page PDF in 03-portfolio-proofs/01-admin-and-ops/.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to generate a clean 10-contact mock CSV ready for HubSpot import (including 2 intentional duplicates to practice merging).',
          'Build your 5-stage pipeline and log sample call notes/tasks inside your free HubSpot account.',
          'Paste your 1-page CRM Hygiene & Compliance Guide to Antigravity for a quick audit before saving your proof.',
        ],
        prompt:
          'Act as my VA Mentor for Day 10 (HubSpot CRM Pipeline & Compliance). Generate a 10-row mock CSV of US business contacts (with 2 intentional duplicates) so I can practice importing and merging in HubSpot Free CRM. Then audit my 1-page CRM Stage Definitions & Hygiene SOP before I save it to 03-portfolio-proofs/01-admin-and-ops/.',
      },
    },
    q: [
      {
        q: 'What is the #1 rule for keeping an active Deal pipeline healthy in HubSpot or GHL?',
        o: [
          'Keep every old lead in "Proposal Sent" forever',
          'Every open deal must have an accurate stage and a scheduled next follow-up date/task',
          'Never delete or merge duplicate contacts',
          'Store all call notes in a separate personal notebook only',
        ],
        a: 1,
        why: 'Open deals without a dated next step stall silently and cause lost revenue.',
      },
      {
        q: 'Why merge duplicate CRM contacts instead of leaving both?',
        o: [
          'Duplicates split call notes, emails, and tasks across two profiles so teammates miss critical history',
          'HubSpot locks your account after 1 duplicate',
          'Merging automatically closes deals',
          'It changes the contact email address',
        ],
        a: 0,
        why: 'A single clean contact record guarantees everyone sees the full client timeline before reaching out.',
      },
      {
        q: 'Which CRM object represents a specific revenue opportunity moving from Qualified to Booked to Closed Won?',
        o: ['Ticket', 'Deal', 'Note', 'Filter'],
        a: 1,
        why: 'Contacts are people, Companies are organizations, Tickets are support cases, and Deals track revenue stages.',
      },
    ],
    terms: [
      ['CRM (Customer Relationship Management)', 'A central system (HubSpot, GHL, Salesforce) that tracks every lead, client, message, deal, and follow-up date.', 'A smart digital address book that reminds you who to call next and what you talked about last time.'],
      ['Pipeline', 'A visual stage-by-stage board showing where every prospect sits in the buying or onboarding journey.', 'Moving a sticky note from Interested to Booked to Paid.'],
      ['Compliance Tracking', 'Monitoring required contracts, forms, IDs, and renewal dates so nothing expires or breaks rules.', 'Keeping business permits and signed forms checked off before an inspector arrives.'],
    ],
  },

  {
    u: 2,
    day: 'Day 11',
    date: 'Sat, Dec 26',
    track: 'ADMIN',
    t: 'Lightweight workflow automation and guardrails',
    m: 60,
    tools: 'Make.com, Zapier, n8n',
    tldr: 'Map the manual steps on paper first, connect Form -> Sheet -> Alert cleanly, and always add filters plus error alerts so flows never fail silently.',
    whyItMatters:
      'You do NOT need to be a software engineer to build high-value admin automations. Small US founders happily pay extra for an Admin VA who can connect a simple web form to Google Sheets, Slack, and Gmail so leads get logged and answered in 3 seconds instead of 3 hours. The secret is keeping flows lightweight, filtered, and documented.',
    deepDive: [
      {
        heading: '1. Map the Logic on Paper Before Opening Any Tool',
        explanation:
          'Beginners open Make.com or Zapier and start dragging random icons until errors pile up. Always write 4 lines on paper first.',
        steps: [
          'Trigger: What exact event starts the flow? (e.g., New Tally / Google Form submission).',
          'Filter: What must be true to continue? (e.g., Email field is not blank and contains "@").',
          'Actions: What 2 to 3 clean outputs happen? (1. Add row to Google Sheet, 2. Send formatted Slack/Email alert to team, 3. Send polite confirmation email to prospect).',
          'Fallback: What happens if an app disconnects? (Error email alerts you immediately).',
        ],
      },
      {
        heading: '2. Webhooks vs Polling (Saving Free-Tier Operations)',
        explanation:
          'Make.com free tier gives 1,000 operations/month. Understanding instant webhooks vs scheduled polling keeps client costs near $0.',
        steps: [
          'Use an instant Webhook trigger (like Tally or Typeform) whenever possible: it uses 0 operations while idle and fires the exact second a form submits.',
          'Avoid 1-minute polling loops on free plans; they burn through operations checking empty sheets all day.',
          'Map dynamic data pills (First Name, Email, Service Needed) cleanly from Module 1 into Sheets and Email.',
        ],
      },
      {
        heading: '3. Guardrails & 1-Page System Documentation',
        explanation:
          'An undocumented automation is a time bomb. When a Gmail token expires 2 months later, nobody knows how to fix it unless you left a 1-page map.',
        steps: [
          'Add a Filter between Trigger and Action to block empty or test spam submissions.',
          'Turn on Make/Zapier error email notifications so broken runs alert you the same minute.',
          'Log every live flow in a 1-page System Map: Scenario Name, Trigger, Connected Accounts, Filter Rules, and Manual Backup Steps.',
        ],
      },
    ],
    pts: [
      'Always test with 2 realistic mock submissions and verify both the Sheet row AND the formatted alert.',
      'Name every Make/Zapier module clearly ("Log Lead to Sheets", "Notify Founder in Slack") instead of default generic names.',
      'Document connected accounts and fallback steps on 1 page so the client owns the system cleanly.',
      'Keep automations focused on admin leverage (lead intake, booking alerts, task creation); avoid complex custom coding.',
    ],
    table: {
      h: ['Part', 'Plain-English Role', 'Example in Lead Intake Flow'],
      r: [
        ['Trigger', 'The event that starts the workflow', 'New submission on Tally / Google Form'],
        ['Filter / Router', 'Checks rules or splits paths', 'Only continue if Email is not empty; route VIP to Priority channel'],
        ['Action', 'Work the automation performs', 'Add row in Google Sheets + send Slack alert + send welcome email'],
        ['Error Guardrail', 'Safety net when an app times out', 'Email VA immediately if Google Sheets fails so nothing is lost'],
      ],
    },
    ex: 'Instead of copying 25 weekly intake forms manually from email into Google Sheets and Slack, your Make.com scenario captures each submission via webhook, logs it cleanly, alerts the founder in Slack, and emails the prospect a booking link within 3 seconds.',
    trap: 'Building a 15-step fragile automation with zero documentation or error alerts. When an API token expires a month later, leads vanish silently for 2 weeks.',
    marketNote: 'Upwork 2026 reports show small businesses specifically pay higher rates for Admin VAs who can build and maintain lightweight Zapier/Make/n8n admin automations.',
    focusVideo: {
      title: 'Make.com Tutorial for Beginners 2026 (Full Guide)',
      channel: 'Metics Media',
      publishedDate: 'Jan 28, 2026',
      duration: '45m 23s (Use Jumps)',
      url: 'https://www.youtube.com/watch?v=CLutx-rqGgc',
      whyThisVideo: 'Live 2026 walkthrough connecting web form webhooks -> Google Sheets -> conditional filters/routers -> Gmail and Calendar on the free tier.',
      channelReputation: 'Metics Media (803K subscribers) is well regarded across Reddit small-business forums for clear, hype-free tutorials.',
      keyChapters: [
        { label: 'Trigger with Webhooks', time: '02:10', url: 'https://www.youtube.com/watch?v=CLutx-rqGgc&t=130s' },
        { label: 'Store Form Data in Sheets', time: '09:18', url: 'https://www.youtube.com/watch?v=CLutx-rqGgc&t=558s' },
        { label: 'Conditional Logic & Filters', time: '14:25', url: 'https://www.youtube.com/watch?v=CLutx-rqGgc&t=865s' },
      ],
    },
    proofBuild: {
      title: 'Working Form-to-Sheet-to-Alert Automation + 1-Page Map + 90s Loom',
      folder: '03-portfolio-proofs/03-automation-and-ai/',
      filename: '2026-12-26_ADMIN_Lead-Intake-Automation_v1',
      steps: [
        'Create a simple 4-field intake form (Google Forms or Tally) and a matching Google Sheet.',
        'Build a working free-tier Make.com (or Zapier/n8n) scenario: Form Submit -> Filter (valid email) -> Add Sheet Row -> Send Formatted Email/Slack Notification.',
        'Run 2 live test submissions and screenshot the successful run log + clean Sheet rows.',
        'Write a 1-page System Documentation sheet (Trigger, Connected Apps, Filter Rules, Manual Fallback) and record a 90s Loom demo.',
      ],
      mentorGuide: {
        howToWork: [
          'Sketch your 4-line automation plan (Trigger -> Filter -> Actions -> Fallback) and share it with Antigravity before opening Make.com.',
          'If you hit a mapping error or webhook issue while building, describe the exact error message to Antigravity for step-by-step troubleshooting.',
          'Have Antigravity polish your 1-page System Documentation sheet and 90-second Loom walkthrough script.',
        ],
        prompt:
          'Act as my VA Mentor for Day 11 (Lightweight Workflow Automation). Help me verify my Trigger -> Filter -> Action -> Fallback blueprint for a fresh Form-to-Sheet-to-Alert automation in Make.com/Zapier. Guide me if any module mapping fails, and review my 1-page System Documentation + 90s Loom demo outline before I save to 03-portfolio-proofs/03-automation-and-ai/.',
      },
    },
    q: [
      {
        q: 'Why should you add a filter and error-alert guardrail to a lead-intake automation?',
        o: [
          'To make the scenario look more complicated',
          'To block junk/blank inputs and ensure you get notified immediately if a connected app fails',
          'Because Google Sheets refuses rows without filters',
          'To slow the automation down to once per day',
        ],
        a: 1,
        why: 'Silent failures lose real customer leads; filters and error alerts keep client operations dependable.',
      },
      {
        q: 'What is a Webhook in simple terms?',
        o: [
          'A scheduled check that runs every hour',
          'An instant automated alert one app sends to another the moment an event happens',
          'A spreadsheet formula for matching names',
          'A type of email spam filter',
        ],
        a: 1,
        why: 'Webhooks push data immediately on event trigger, making automations faster and cheaper on operation limits.',
      },
      {
        q: 'Why write a 1-page System Documentation sheet for every client automation?',
        o: [
          'So the client and future teammates know the trigger, connected accounts, and manual backup if an app disconnects',
          'Make.com requires a PDF upload to turn scenarios on',
          'To increase the number of operations used',
          'It replaces adding a filter',
        ],
        a: 0,
        why: 'Clear documentation turns a fragile script into a reliable, maintainable business asset.',
      },
    ],
    terms: [
      ['Workflow Automation', 'Connecting apps (Make, Zapier, n8n) so routine tasks pass data and run automatically.', 'Auto-saving every emailed invoice into Google Drive and logging it in a sheet.'],
      ['Webhook', 'An instant digital alert one app sends another the exact second an event happens.', 'A doorbell ringing the moment a delivery arrives instead of checking the porch every 15 minutes.'],
      ['API (Application Programming Interface)', 'A structured digital messenger that lets two software apps request and share data safely.', 'A waiter carrying your order from the table to the kitchen and bringing back the dish.'],
    ],
  },

  /* ================= UNIT 4: AI OPS, TEST DRILLS & Q1 LAUNCH ================= */
  {
    u: 3,
    day: 'Day 12',
    date: 'Sun, Dec 27',
    track: 'BOTH',
    t: 'Safe daily AI operations, prompting and PII privacy',
    m: 60,
    tools: 'ChatGPT, Claude, Gemini',
    tldr: 'Use AI to draft, summarize, and structure 3x faster, but ALWAYS strip sensitive client data first and verify 100% of facts before sending.',
    whyItMatters:
      'In 2026, 74% of VAs use AI daily, yet many misuse it recklessly: they paste real client credit cards into free chats, or send robotic ChatGPT emails full of fake policies. Clients pay a premium for AI-literate VAs who use structured prompts to move 3x faster while acting as a strict privacy shield and human quality editor.',
    deepDive: [
      {
        heading: '1. Outcome-First Prompt Anatomy (R-T-C-F)',
        explanation:
          'Vague prompts ("write an email to a client") produce stiff, generic filler. Giving four crisp ingredients produces ready-to-edit drafts on the first try.',
        steps: [
          'Role: Who the AI is assisting ("Act as an Operations Assistant for a US boutique agency").',
          'Task: Exact job ("Turn this meeting transcript into a 5-bullet summary and a 3-column Owner Action Table").',
          'Constraints & Tone: Plain English, under 120 words, warm professional tone, zero buzzwords ("delve", "thrilled").',
          'Format: Markdown table, CSV rows, or numbered bullets ready to paste directly into Slack or Sheets.',
        ],
      },
      {
        heading: '2. Strict PII Privacy Shield (Never Break This)',
        explanation:
          'PII (Personally Identifiable Information) includes real names, emails, phone numbers, home addresses, card numbers, SSNs, passwords, and private financials. One leak can terminate a contract.',
        steps: [
          'Before pasting ANY client transcript or email into a public AI chat, find-and-replace real names/emails with [CLIENT_A] and [EMAIL_A].',
          'NEVER paste passwords, API keys, bank details, medical records, or unredacted invoices into public AI tools.',
          'Restore real details manually only after moving the verified draft back into the client email or sheet.',
        ],
      },
      {
        heading: '3. The 4-Point Human-in-the-Loop QA Check',
        explanation:
          'AI models confidently invent refund promises, wrong dates, and fake facts (hallucinations). Treat every AI output as a rough draft from a fast intern.',
        steps: [
          'Fact Check: Verify every date, dollar figure, order ID, and policy claim against the real source doc.',
          'Tone Check: Cut stiff AI phrases ("I hope this email finds you well", "rest assured").',
          'Length Check: Trim 30% of fluff so busy founders and customers can read it in 10 seconds.',
        ],
      },
    ],
    pts: [
      'Always use **R-T-C-F** (Role, Task, Constraints/Tone, Output Format) for repeatable results.',
      'Strip PII (`[CLIENT_A]`) before prompting; never paste passwords, cards, or private financial/medical IDs.',
      'Verify 100% of dates, prices, and company policies before hitting send.',
      'Save your 8 best tested prompts in one reusable library so shift execution stays consistently fast.',
    ],
    table: {
      tier: true,
      h: ['Risk', 'Data Type', 'Safe to Paste Into Public AI?'],
      r: [
        ['Red', 'Passwords, API keys, credit cards, SSNs, medical records', 'NEVER. Instant security breach.'],
        ['Orange', 'Client full names, personal emails, phone numbers, exact revenue', 'Strip/anonymize to [CLIENT_A] first.'],
        ['Green', 'Anonymized notes, generic SOP structures, public FAQ drafts', 'Safe to prompt, then verify output.'],
      ],
    },
    ex: 'After a 45-minute client call, you anonymize sensitive customer names in the transcript, run your Meeting Recap prompt in Claude/ChatGPT to produce a 5-bullet summary + Owner Action Table, verify every deadline against your notes, and post it in Slack within 5 minutes.',
    trap: 'Pasting a real client invoice with bank details into a free chatbot, or sending an AI-drafted email that hallucinates a refund policy the company does not have.',
    marketNote: 'Stealth Agents 2026 data shows 74% of VAs already use AI writing tools and 58% use AI meeting notes. Employers now assume AI speed, so your differentiator is judgment, privacy discipline, and human QA.',
    focusVideo: {
      title: 'Learn 80% of Claude in Under 20 Minutes',
      channel: 'Jeff Su',
      publishedDate: 'Apr 7, 2026',
      duration: '18m 55s',
      url: 'https://www.youtube.com/watch?v=z9rdrNrkvDY',
      whyThisVideo: 'Ex-Google educator teaching outcome-first prompting and live practical admin workflows (inbox triage, receipt reports, connectors, reusable skills).',
      channelReputation: 'Jeff Su (1.97M subscribers) is consistently praised on r/productivity and r/Entrepreneur for practical, office-ready tutorials.',
      keyChapters: [
        { label: 'Outcome-First Workflows', time: '00:25', url: 'https://www.youtube.com/watch?v=z9rdrNrkvDY&t=25s' },
        { label: 'Local File Workflows', time: '04:12', url: 'https://www.youtube.com/watch?v=z9rdrNrkvDY&t=252s' },
        { label: 'Connectors & Reusable Skills', time: '08:44', url: 'https://www.youtube.com/watch?v=z9rdrNrkvDY&t=524s' },
      ],
    },
    proofBuild: {
      title: 'Personal 8-Prompt VA Operations Library + AI Privacy & QA Checklist',
      folder: '03-portfolio-proofs/03-automation-and-ai/',
      filename: '2026-12-27_BOTH_VA-AI-Prompt-Library-and-Privacy_v1.pdf',
      steps: [
        'Write and live-test 8 reusable prompts: (1) Meeting Recap + Action Table, (2) SOP Drafter, (3) Angry Ticket De-Escalation Draft, (4) Polite Follow-Up Email, (5) Messy Email -> CSV Extractor, (6) EOD Summary Polisher, (7) Help Center Article Updater, (8) Short Human Job Pitch Checker.',
        'Include a 1-page AI Privacy & QA Checklist (PII stripping rules + 4-point human accuracy check).',
        'Verify every prompt on realistic mock input so you know it outputs crisp, non-robotic text.',
        'Save as a clean PDF inside 03-portfolio-proofs/03-automation-and-ai/.',
      ],
      mentorGuide: {
        howToWork: [
          'Draft your 8 prompts using Role + Task + Constraints + Output Format first.',
          'Ask Antigravity to stress-test 2 or 3 of your prompts on messy sample transcripts/emails to expose vague instructions.',
          'Have Antigravity verify your 1-page AI Privacy & QA Checklist covers all red-line client security rules.',
        ],
        prompt:
          'Act as my VA Mentor for Day 12 (Safe Daily AI Operations & Privacy). I am building my Personal 8-Prompt VA Library and 1-page Privacy Checklist. Give me a messy anonymized meeting transcript to test Prompt #1, then critique all 8 of my prompts for clarity, anti-hallucination guardrails, and output structure before I save them to 03-portfolio-proofs/03-automation-and-ai/.',
      },
    },
    q: [
      {
        q: 'Before pasting a client email thread into ChatGPT or Claude to summarize action items, what must you do first?',
        o: [
          'Increase the temperature setting',
          'Remove or anonymize PII (real names, emails, phone numbers, account/card numbers)',
          'Translate it into another language',
          'Delete the subject line only',
        ],
        a: 1,
        why: 'Stripping PII protects client confidentiality and prevents sensitive data leaks.',
      },
      {
        q: 'AI drafts a customer support reply promising a free replacement shipment. What must you verify before sending?',
        o: [
          'Only whether the grammar looks good',
          'That the promise matches the client actual written refund/replacement policy and order details',
          'That the email is at least 4 paragraphs long',
          'Nothing, because AI always follows company policy',
        ],
        a: 1,
        why: 'AI frequently invents overly generous policies. Human verification against real company rules is mandatory.',
      },
      {
        q: 'Which prompt structure produces the most reliable, ready-to-use VA drafts?',
        o: [
          'One vague sentence like "make this better"',
          'Role + Task + Constraints/Tone + exact Output Format',
          'Typing everything in ALL CAPS',
          'Pasting raw data with no instructions',
        ],
        a: 1,
        why: 'Explicit role, task, tone rules, and output format eliminate fluff and guesswork.',
      },
    ],
    terms: [
      ['PII (Personally Identifiable Information)', 'Sensitive personal data like full names, addresses, phone numbers, card numbers, or IDs that must be protected.', 'The private details on a government ID or bank statement you never leave out in public.'],
      ['Human-in-the-Loop', 'A workflow where AI drafts or sorts fast, but a human reviews and approves before anything reaches a client.', 'A junior chef prepping ingredients while the head chef tastes every dish before serving.'],
      ['Hallucination', 'When an AI writes a confident, smooth-sounding statement or policy that is completely invented.', 'Someone guessing a store return policy confidently instead of reading the sign.'],
    ],
  },

  {
    u: 3,
    day: 'Day 13',
    date: 'Mon, Dec 28',
    track: 'BOTH',
    t: 'Timed OLJ test-task survival drills and anti-scam checks',
    m: 60,
    tools: 'Google Sheets, Gmail, World Time Buddy',
    tldr: 'Practice real OnlineJobs.ph screening tests under a clock so you stay calm under pressure and spot free-labor scams in seconds.',
    whyItMatters:
      'In late 2026, AI-generated cover letters flooded OnlineJobs.ph. Because anyone can sound polished in a message, serious US employers rely heavily on 15-to-30-minute practical screening tests before booking final interviews. Rehearsing these exact 4 timed drills builds calm speed while training you to reject unpaid-labor scams immediately.',
    deepDive: [
      {
        heading: '1. The 4 Classic OLJ Screening Tests',
        explanation:
          'Almost every legitimate Admin or Support test task tests one (or a blend) of these four skills under a short timer.',
        steps: [
          'Sheets Cleanup (20 min): Keep Raw_Data untouched, remove duplicates, TRIM/PROPER, COUNTIF + XLOOKUP, and 1 clean Pivot summary.',
          'Inbox Triage (10 min): Sort 10 mock emails into Priority buckets and draft 2 calm, concise client replies.',
          'Timezone Check (10 min): Convert 5 US EST/CST/PST slots to PHT accurately across winter and summer dates.',
          'De-Escalation Rewrite (15 min): Rewrite 2 angry customer complaints using A-E-S-C with zero defensiveness.',
        ],
      },
      {
        heading: '2. The 3-Bullet Executive Submission Habit',
        explanation:
          'Most candidates just attach a spreadsheet or reply "Done!" and lose the tiebreaker. Adding a 3-bullet summary proves you think like an organized partner.',
        steps: [
          'Bullet 1: Exact actions completed ("Cleaned 42 rows, removed 8 duplicates, added live Pivot summary").',
          'Bullet 2: Any edge case or assumption flagged clearly ("Flagged 2 rows with missing emails in yellow for review").',
          'Bullet 3: Clean link check (tested in Incognito with view access enabled).',
        ],
      },
      {
        heading: '3. Spotting Scams & Unpaid Labor Exploitation',
        explanation:
          'Protect your time and personal security aggressively while applying at high volume.',
        steps: [
          'Legit unpaid test = 15 to 30 minutes on mock or tiny sample data.',
          'Free-labor trap = "Clean our 4,000 real leads" or "Work 5 days unpaid trial." Decline politely and offer a short paid trial milestone.',
          'Hard instant walk-aways: any fee (training/processing), renting your personal account, ID/bank requests before hire, or Telegram/WhatsApp-only recruiters with no company footprint.',
        ],
      },
    ],
    pts: [
      'Read every test instruction twice for hidden formatting rules or secret code words.',
      'Always submit screening tests with a crisp 3-bullet handoff summary.',
      'Cap unpaid mock screening tests at 30 minutes; propose a paid trial for real production work.',
      'Review `04-job-hunt-hq/interview-and-test-prep/survival-guide.md` before every live interview.',
    ],
    ex: 'A strong OLJ client emails at 10 PM PHT: "Great profile! Can you complete this 20-minute Google Sheets + Inbox Triage exercise before we book an interview?" Because you rehearsed this exact drill, you return clean, organized work in 18 minutes and book the interview.',
    trap: 'Spending 6 unpaid hours building a stranger real CRM or cleaning 3,000 real leads for a "test", or rushing a real 20-minute test without reading hidden instructions.',
    marketNote: 'From r/buhaydigital: always read test prompts twice, label your tabs clearly, and include a brief 3-bullet summary explaining what you did when submitting any screening test.',
    proofBuild: {
      title: 'Completed 4-Part Timed Mock Assessment Scorecard',
      folder: '03-portfolio-proofs/03-automation-and-ai/',
      filename: '2026-12-28_BOTH_Timed-Assessment-Scorecard_v1.md',
      steps: [
        'Set a 20-minute timer and run a fresh mini Google Sheets cleanup (20 messy rows -> cleaned tab + COUNTIF + Pivot).',
        'Set a 10-minute timer and verify 5 US-to-PHT timezone conversions (3 winter EST/CST/PST + 2 summer EDT/PDT) using World Time Buddy.',
        'Set a 15-minute timer and rewrite 2 angry customer complaints using A-E-S-C without looking at notes.',
        'Log your times, mistakes caught, and fixes into a 1-page Scorecard in 03-portfolio-proofs/03-automation-and-ai/.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to act as a US Hiring Manager and issue a timed 4-part OLJ Mock Assessment with hidden instructions included.',
          'Complete each part under a real timer on your laptop, then submit your answers + 3-bullet handoff summary to Antigravity.',
          'Have Antigravity grade your submission strictly out of 100 and record your final Scorecard.',
        ],
        prompt:
          'Act as a strict US Hiring Manager and VA Mentor for Day 13 (Timed OLJ Test-Task Survival Drills). Issue me a realistic 4-part timed mock screening test (20-row mini Sheets cleanup, 5 timezone checks, 1 inbox triage mini-set, and 1 angry customer rewrite) WITH one hidden instruction to test my attention to detail. Grade my finished submission strictly and give me concrete fixes for my Scorecard.',
      },
    },
    q: [
      {
        q: 'An OnlineJobs.ph poster asks you to clean 4,000 live customer leads and set up their real CRM for free as an "application test." Best move?',
        o: [
          'Do all 6 hours of work for free to prove loyalty',
          'Decline politely and offer either a 20-minute mock sample or a paid trial milestone',
          'Send them your bank login details',
          'Move to WhatsApp and share your ID first',
        ],
        a: 1,
        why: 'Legitimate screening tests take 15 to 30 minutes on small/mock data; multi-hour live production work is free-labor exploitation.',
      },
      {
        q: 'When submitting a legitimate 20-minute screening test, what small detail makes you stand out immediately?',
        o: [
          'Sending a raw file with no message',
          'Including a 3-bullet summary of what you cleaned/built and highlighting any assumptions clearly',
          'Writing a 600-word ChatGPT essay',
          'Submitting 2 days past the deadline',
        ],
        a: 1,
        why: 'A crisp 3-bullet executive handoff proves you communicate like an organized partner, not just a task-taker.',
      },
      {
        q: 'Which job-post sign is an instant scam walk-away?',
        o: [
          'Asking for a 1-minute Loom introduction',
          'Asking for an upfront "registration/training fee" or asking to rent your personal account',
          'Requiring US Eastern Time business hours',
          'Asking you to include a keyword in the subject line',
        ],
        a: 1,
        why: 'Legitimate employers NEVER charge upfront fees or ask to borrow/rent personal accounts.',
      },
    ],
    terms: [
      ['Screening Test', 'A short 15-to-30-minute practical exercise on mock data used by employers to verify real tool fluency.', 'A quick 10-minute typing or cooking audition before being hired for a shift.'],
      ['Paid Trial', 'A short, compensated 3-to-7-day working test period on real client tasks before locking in a long-term role.', 'Getting paid for your first practice shifts while both sides check the fit.'],
    ],
  },

  {
    u: 3,
    day: 'Day 14',
    date: 'Tue, Dec 29',
    track: 'BOTH',
    t: 'Unified dual-track portfolio hub and fresh 90s Loom',
    m: 60,
    tools: 'Notion or Google Sites, Loom',
    tldr: 'Package your fresh proofs into one skimmable link split cleanly by track, paired with a reusable 90-second Loom script you can re-record fresh anytime.',
    whyItMatters:
      'Building 12 great Proof Samples does nothing if they sit buried in scattered Drive folders or require login permission. A single, clean 1-link Portfolio Hub (in Notion or Google Sites) lets a US founder verify your exact Admin and Customer Support abilities in 30 seconds right as the massive January Q1 hiring surge kicks off.',
    deepDive: [
      {
        heading: '1. Structuring a 30-Second Skimmable Portfolio Hub',
        explanation:
          'Founders skim portfolios like menus. Give them two obvious doors at the top so they jump straight to the track they are hiring for.',
        steps: [
          'Top header: Your Name, Role Headline, Timezone Availability (US/Canada Business Hours), and Core Tool Stack.',
          'Section A (Admin & Operations Proofs): Cleaned Contact Tracker, 1-Page Notion SOP, ClickUp Onboarding Board, HubSpot Pipeline, Make.com Lead Intake Flow.',
          'Section B (Customer Support & Warm Booking Proofs): Ticket Triage Flowchart, 6 De-Escalation Macros, Inbound Call Script & Log, 5-Touch Warm Cadence.',
          'Under each card, write 3 lines max: Problem Solved, Tools Used, and 1 crisp preview image + clickable view link.',
        ],
      },
      {
        heading: '2. The Modular 90-Second Fresh Loom System',
        explanation:
          'Many top OLJ postings explicitly require a Loom recorded within the last 7 days mentioning their role. Instead of winging it for 15 takes, use a tight 4-beat modular script.',
        steps: [
          '0:00 to 0:10: Direct greeting with client/company name and exact job title.',
          '0:10 to 0:45: Screen-share 1 relevant Proof Sample from your hub matching their #1 pain point.',
          '0:45 to 1:15: State your real experience, US shift readiness, fiber + mobile backup, and EOD update habit.',
          '1:15 to 1:30: Calm, friendly close inviting a brief interview or paid trial.',
        ],
      },
      {
        heading: '3. The Incognito Pre-Launch Audit',
        explanation:
          'A single broken "Request Access" Drive link ruins a great application.',
        steps: [
          'Open your Portfolio Hub URL in an Incognito/Private browser window (logged out of Google and Notion).',
          'Click EVERY single proof link and Loom video to confirm instant public view-only access.',
          'Verify your OnlineJobs.ph profile shows 100% completion, active daily login, and your two updated PDF resumes sit in 04-job-hunt-hq/resumes/.',
        ],
      },
    ],
    pts: [
      'Split your Portfolio Hub cleanly into `Admin & Operations` and `Customer Support & Booking`.',
      'Keep every proof summary to 3 scannable lines (Problem, Tools, Result/Link).',
      'Test 100% of portfolio and Loom links in an Incognito browser window before sending.',
      'Pass the Final 25-Question Exam in the Exam tab before Jan 1.',
    ],
    ex: 'When a US founder opens your Notion Portfolio Hub link from your short human pitch, they click "Admin & Operations", see your Cleaned Tracker, Notion SOP, ClickUp Board, and Make.com 90s walkthrough in 30 seconds, and invite you to interview.',
    trap: 'Sending broken "Request Access" Google Drive links or uploading a 5-minute rambling Loom video recorded 4 months ago.',
    marketNote: 'Always test your Portfolio Hub and every proof link in an Incognito browser window ("Anyone with the link can view") before pasting it into a single job application.',
    proofBuild: {
      title: 'Live Dual-Track Portfolio Hub + Fresh 90s Loom Walkthrough',
      folder: '03-portfolio-proofs/03-automation-and-ai/',
      filename: '2026-12-29_BOTH_Portfolio-Hub-and-Loom_v1.md',
      steps: [
        'Build a clean 1-page Notion or Google Sites Portfolio Hub split into Section A (Admin & Ops) and Section B (Customer Support & Booking).',
        'Upload your top 6 to 8 completed proofs from Days 1 to 12 with clear screenshots and "Anyone with link can view" permissions.',
        'Record 1 crisp 90-second Loom portfolio walkthrough using 04-job-hunt-hq/loom-intro-scripts/fresh-loom-scripts.md.',
        'Test EVERY link in an Incognito window, save the live URLs, and pass the Final 25-Question Exam.',
      ],
      mentorGuide: {
        howToWork: [
          'Paste your Portfolio Hub headlines and 3-line proof card blurbs to Antigravity so every card leads with client outcomes instead of generic tool names.',
          'Practice your 90-second Loom script out loud with a stopwatch, then ask Antigravity to trim any slow intro lines.',
          'Before Jan 1, ask Antigravity to run a final Q1 Launch Readiness check across your Proof Vault and resumes.',
        ],
        prompt:
          'Act as my VA Mentor for Day 14 (Unified Portfolio Hub & Fresh Loom Launch). Review my Notion/Google Sites Portfolio Hub copy (headline + 3-line blurbs for my Admin and Support proofs) and tighten my 90-second Loom script so a busy US founder understands my value in 30 seconds.',
      },
    },
    q: [
      {
        q: 'Before sending your Portfolio Hub or Google Drive proof links in a job application, what must you always check?',
        o: [
          'That editing access is turned on for strangers',
          'Open every link in an Incognito browser window to confirm public view-only access works with zero login walls',
          'That the URL is at least 100 characters long',
          'That files are zipped inside a password-protected archive',
        ],
        a: 1,
        why: 'A "Request Access" screen kills applications immediately because busy founders will not wait for permission.',
      },
      {
        q: 'Why keep a modular 60-to-90-second Loom script ready instead of reusing one 3-month-old intro video?',
        o: [
          'Loom deletes videos after 7 days automatically',
          'Many OLJ clients explicitly require a fresh video recorded within 7 days addressing their exact role',
          'Older videos lose audio quality',
          'Long 5-minute videos get higher reply rates',
        ],
        a: 1,
        why: 'Fresh, role-specific 60-to-90-second Looms prove real effort and pass strict client screening filters.',
      },
      {
        q: 'How should your Portfolio Hub organize proofs when you apply to both ADMIN and SUPPORT_APPT roles?',
        o: [
          'Mix all 14 files in one unsorted folder',
          'Group them into two clear sections (Admin & Operations vs Customer Support & Booking) with 3-line skim cards',
          'Hide your proofs until after the second interview',
          'Only upload text files with zero screenshots',
        ],
        a: 1,
        why: 'Clear track separation lets each hiring manager immediately view the exact proofs matching their open role.',
      },
    ],
    terms: [
      ['Proof-First Portfolio', 'A curated collection of tangible mock deliverables (sheets, SOPs, boards, macros) proving you can do the job before being hired.', 'A photographer showing real sample photos instead of just saying "I am good with a camera."'],
      ['JSS / Profile Completion (OLJ)', 'OnlineJobs.ph profile strength score boosted by verified IDs, complete bio, skills, and recent active logins.', 'Having a fully stocked, open storefront window so buyers trust you immediately.'],
    ],
  },

  /* ================= UNIT 5: OPTIONAL POST-SPRINT EXPANSION ================= */
  {
    u: 4,
    day: 'Day 15',
    date: 'Wed, Dec 30',
    track: 'OPTIONAL',
    isOptional: true,
    t: 'Hybrid admin social media operations (Optional)',
    m: 45,
    tools: 'Google Sheets, Notion, Meta Business Suite',
    tldr: 'Only study this when applying to hybrid Admin + Social roles. Focus on content calendars, weekly batch approval, and automated engagement math, not heavy video editing.',
    whyItMatters:
      'Some small US founders hire a single "Hybrid Admin + Light Social VA" to manage their inbox, calendar, AND keep their Facebook/Instagram/LinkedIn posting calendar organized. You do not need to be a CapCut video editor or paid-ads buyer; simply running a clean Content Calendar, weekly batch approvals, and automated engagement tracking covers 80% of hybrid admin requests.',
    deepDive: [
      {
        heading: '1. Building a Clean Content Calendar & Approval Flow',
        explanation:
          'Messaging a founder every morning asking "Can I post this today?" drives them crazy. Batch approvals once a week keep publishing smooth.',
        steps: [
          'Build a structured table with 8 columns: Date, Platform, Content Pillar, Format, Line-1 Hook, Caption, Asset Drive Link, and Approval Status.',
          'Send 1 full week of drafts together every Thursday for a single 10-minute client sign-off.',
          'Queue approved posts in Meta Business Suite (Facebook/Instagram) and verify links and formatting right after publishing.',
        ],
      },
      {
        heading: '2. Automated Weekly Engagement Reporting',
        explanation:
          'Founders want to know what worked in 30 seconds, not guess blindly.',
        steps: [
          'Log Reach, Impressions, Likes, Comments, Shares, Saves, and Clicks in Google Sheets.',
          'Use an automatic Engagement Rate formula: =(Likes + Comments + Shares + Saves) / Reach.',
          'Highlight Top 3 and Bottom 3 posts each Friday with 1 plain sentence explaining why.',
        ],
      },
    ],
    pts: [
      'Always request proper Page role access inside Meta Business Suite; never ask for personal Facebook passwords.',
      'Stick to operational coordination (calendar, scheduling, metrics); decline heavy CapCut editing or paid ad-spend roles.',
      'Use your Thaddeas Spa content calendar background as direct proof for hybrid postings.',
    ],
    ex: 'For a hybrid founder role, you maintain a 2-week Notion/Sheets Content Calendar with Drive links to client photos, get Thursday batch approval, queue posts in Meta Business Suite, and send a 5-minute Friday Top 3 / Bottom 3 metrics summary.',
    trap: 'Taking on full-time CapCut video editing or paid Meta ad-spend management under a general admin rate.',
    marketNote: 'Your Thaddeas Spa experience already includes managing content calendars and approval timelines. Treat this module strictly as a bonus add-on once your core 14-day Admin + Support sprint is done.',
    proofBuild: {
      title: 'Optional: 2-Week Content Calendar + Auto-Calculating Metrics Sheet',
      folder: '03-portfolio-proofs/04-hybrid-social-optional/',
      filename: '2026-12-30_OPT_Content-Calendar-and-Metrics_v1.xlsx',
      steps: [
        'Build a 2-week mock Content Calendar table in Google Sheets or Notion (10 posts across 3 clear Content Pillars).',
        'Add an Approval Status dropdown (Draft, Ready for Review, Approved, Scheduled, Published).',
        'Add a Weekly Metrics tab with an automatic Engagement Rate formula = (Likes + Comments + Shares + Saves) / Reach.',
        'Save into 03-portfolio-proofs/04-hybrid-social-optional/.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to suggest 3 clean Content Pillars for a sample US service business so your calendar feels authentic.',
          'Build the 2-week table and Engagement Rate formula yourself, then let Antigravity audit your Top 3 / Bottom 3 summary sentences.',
        ],
        prompt:
          'Act as my VA Mentor for Day 15 (Optional Hybrid Admin Social Ops). Give me 3 clean Content Pillars and sample post metrics for a US boutique wellness or consulting brand so I can build my 2-week Content Calendar and auto-calculating Engagement Rate sheet in 03-portfolio-proofs/04-hybrid-social-optional/.',
      },
    },
    q: [
      {
        q: 'What is the difference between Reach and Impressions in social reporting?',
        o: [
          'They are the exact same metric',
          'Reach counts unique people who saw a post; Impressions count total views including repeats',
          'Impressions only count paid ads',
          'Reach only counts clicks',
        ],
        a: 1,
        why: 'If 100 unique people each view a post twice, Reach is 100 and Impressions are 200.',
      },
      {
        q: 'How should a VA gain access to manage a client Facebook/Instagram business page?',
        o: [
          'Ask the client to email their personal Facebook login and password',
          'Request proper partner/page role access through Meta Business Suite',
          'Create a brand-new fake account',
          'Post from your own personal profile',
        ],
        a: 1,
        why: 'Role-based access in Meta Business Suite keeps client accounts secure and prevents security lockouts.',
      },
    ],
    terms: [
      ['Content Pillars', '3 to 4 repeatable core themes a business posts about every week (e.g., tips, client results, behind-the-scenes, offers).', 'A bakery rotating posts between recipes, daily bread, customer reviews, and weekend specials.'],
      ['Reach vs Impressions', 'Reach is unique people who saw a post; Impressions are total times it was displayed including repeat views.', '100 shoppers walking past a store window twice = 100 Reach, 200 Impressions.'],
    ],
  },

  {
    u: 4,
    day: 'Day 16',
    date: 'Thu, Dec 31',
    track: 'OPTIONAL',
    isOptional: true,
    t: 'Light client finance and document prep (Optional)',
    m: 45,
    tools: 'DocuSign, Google Sheets, QuickBooks Online (Light)',
    tldr: 'Handle contract prep, clean receipt tracking, and polite invoice reminders cleanly while keeping clear boundaries away from certified accounting or tax work.',
    whyItMatters:
      'You already hold a QuickBooks Online certificate as a light sub-skill, while keeping a hard boundary against dedicated bookkeeping/accounting roles. Knowing how to prep DocuSign contracts, log monthly software receipts cleanly, and send calm past-due invoice nudges makes you an even stronger general Admin VA.',
    deepDive: [
      {
        heading: '1. Clean DocuSign Contract Prep & Filing',
        explanation:
          'Sending a contract with a missing date field or wrong signer email delays client onboarding by days.',
        steps: [
          'Upload the approved PDF agreement into DocuSign and verify every recipient name and email spelling twice.',
          'Place Signature, Printed Name, Title, and Auto-Date tags cleanly in the exact signature blocks.',
          'Once executed, download the signed PDF, rename it YYYY-MM-DD_Client_Agreement_Signed.pdf, file it in Drive, and update the CRM.',
        ],
      },
      {
        heading: '2. Frictionless Overdue-Invoice Follow-Ups',
        explanation:
          'Most overdue small-business invoices happen because the client forgot, not because they refuse to pay. Removing friction gets invoices paid fast without awkwardness.',
        steps: [
          'Day +3 Past Due: Warm, assume-good-intent check-in ("Quick friendly bump in case this slipped down your inbox").',
          'Day +10 Past Due: Calm, clear reminder referencing invoice number, amount due, original due date, and asking for expected payment date.',
          'ALWAYS re-attach the invoice PDF and include the direct 1-click payment link inside every reminder.',
        ],
      },
    ],
    pts: [
      'Categorize routine receipts neatly (Software, Travel, Supplies, Marketing) with Drive receipt links attached.',
      'Always re-attach the invoice PDF + direct payment link on every overdue reminder.',
      'State your scope boundary clearly: light admin tracking YES, certified bookkeeping/tax filing NO.',
    ],
    ex: 'At month-end, you organize 22 emailed software receipts into the Monthly Expense Sheet with Drive links and send 2 friendly past-due invoice reminders with payment links attached, saving the founder 2 hours of back-office busywork.',
    trap: 'Accepting a dedicated Bookkeeper/Accountant role without formal accounting scope, or sending harsh, accusatory overdue payment emails that damage client relationships.',
    marketNote: 'Wishup 2026 data shows light finance admin (receipts, invoicing, expense logs) sits inside ~3.6% of general VA tasks. You already hold a QuickBooks Online certificate as a light sub-skill; keep it strictly as a value-add.',
    proofBuild: {
      title: 'Optional: Monthly Expense Tracker + 2 Polite Overdue-Invoice Templates',
      folder: '03-portfolio-proofs/04-hybrid-social-optional/',
      filename: '2026-12-31_OPT_Expense-Tracker-and-Invoice-Followups_v1',
      steps: [
        'Build a clean Monthly Expense Tracker in Google Sheets with Date, Vendor, Category dropdown, Amount, Receipt Link, and SUMIF category totals.',
        'Draft 2 polite overdue-invoice reminder emails (Friendly Day +3 check-in and Firm-but-polite Day +10 follow-up).',
        'Save into 03-portfolio-proofs/04-hybrid-social-optional/ and push Flashcard mastery above 90% before Jan 1.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity for 12 mock small-business software/travel receipt rows so you can build and verify your SUMIF category tracker.',
          'Draft your Day +3 and Day +10 invoice reminder emails and have Antigravity polish them to stay warm, direct, and firm.',
        ],
        prompt:
          'Act as my VA Mentor for Day 16 (Optional Light Finance & Contract Admin). Give me 12 realistic small-business receipt entries to practice categorizing with SUMIF in Google Sheets, and critique my Day +3 and Day +10 polite overdue-invoice email templates before I save them to 03-portfolio-proofs/04-hybrid-social-optional/.',
      },
    },
    q: [
      {
        q: 'What should every polite overdue-invoice reminder email always include?',
        o: [
          'A threat to call collections immediately on Day 1',
          'The invoice number, amount due, original due date, attached invoice PDF, and a direct payment link',
          'A list of all other late clients',
          'Only the word "OVERDUE" in all caps',
        ],
        a: 1,
        why: 'Removing friction (re-attaching the invoice + payment link) makes busy clients pay immediately instead of putting it off.',
      },
      {
        q: 'After a client signs a contract in DocuSign, what is the final admin step?',
        o: [
          'Leave it only inside your inbox',
          'Download the executed PDF, rename it with YYYY-MM-DD_Client_Agreement_Signed, file it in Drive, and update the CRM status',
          'Delete the DocuSign record',
          'Email it to all staff',
        ],
        a: 1,
        why: 'Consistent filing + CRM updates ensure the signed contract is always audit-ready.',
      },
    ],
    terms: [
      ['Executed Contract', 'A finalized agreement that has been signed and dated by all required parties.', 'A lease with both the landlord and tenant signatures completed.'],
      ['Expense Categorization', 'Tagging receipts into clear spending buckets (Software, Supplies, Travel) for easy review.', 'Sorting paper store receipts into labeled monthly envelopes.'],
    ],
  },
];
