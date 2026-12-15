export const LESSONS_UNIT_1_2 = [
  /* ================= UNIT 1: CORE ADMIN & DATA ================= */
  {
    u: 0,
    day: 'Day 1',
    date: 'Wed, Dec 16',
    track: 'BOTH',
    t: 'Inbox architecture, triage and templates',
    m: 60,
    tools: 'Gmail, Outlook',
    tldr: 'An organized inbox runs on filters, clear action buckets, and reusable templates. Never use the inbox itself as a to-do list.',
    whyItMatters:
      'Small US founders drown in 80 to 200 emails every day. When they hire an Admin or Support VA, they are not paying you to read mail slowly and type replies from scratch. They are paying you to build a calm sorting machine so they only ever open 5 to 10 high-value decisions each morning. Once you master labels, filters, and safe drafting rules, you save a client 5+ hours a week from Day 1.',
    deepDive: [
      {
        heading: '1. Labels vs Folders: How Gmail Actually Thinks',
        explanation:
          'In Outlook, an email lives inside one folder at a time. In Gmail, labels work like sticky tags: one single email can hold both a "Client: Acme" label and an "Action Needed" label at the same time. When you archive an email in Gmail, you are NOT deleting it; you are simply removing the "Inbox" tag while keeping every other label intact so search finds it in 1 second.',
        steps: [
          'Create 5 universal parent labels: 1_VIP_Urgent (red), 2_Action_Needed (orange), 3_Waiting_On (yellow), 4_Receipts_Bills (green), and 5_Reference (gray).',
          'Prefix labels with numbers (1_ to 5_) so Gmail sorts them in priority order instead of alphabetically.',
          'Nest sub-labels only when a client has 3+ active projects or departments; too many tiny folders slow triage down.',
        ],
      },
      {
        heading: '2. Automating Noise Out With Filters',
        explanation:
          'Roughly 60% of a founder inbox is automated noise: software receipts, SaaS alerts, newsletters, and marketing promos. Instead of manually deleting them every morning, build filters once so they bypass the primary inbox completely.',
        steps: [
          'Open a noisy email (like a Stripe receipt or newsletter), click the three dots (More) -> "Filter messages like these".',
          'Refine the search rule using operators like from:(billing@) OR subject:(receipt OR invoice).',
          'Check three boxes: "Skip the Inbox (Archive it)", "Apply the label: 4_Receipts_Bills", and "Also apply filter to matching conversations".',
        ],
      },
      {
        heading: '3. The Safe 3-Pass Daily Triage Routine',
        explanation:
          'Never read emails randomly from top to bottom. Run the same 3-pass sweep at shift start, mid-shift, and 30 minutes before EOD so urgent fires never hide underneath routine questions.',
        steps: [
          'Pass 1 (Urgent & VIP, 10 min): Scan for angry clients, payment failures, legal notices, or key partners. Label 1_VIP_Urgent and ping the founder on Slack with a 2-line summary.',
          'Pass 2 (Draft & Queue, 20 min): For routine requests (scheduling, FAQs, vendor follow-ups), insert a saved template, personalize the name/details, and save in Drafts for founder approval during Week 1.',
          'Pass 3 (Archive & Follow-Up, 10 min): Move answered threads out of the Inbox, tag unresolved threads as 3_Waiting_On, and log a 48-hour follow-up reminder.',
        ],
      },
    ],
    pts: [
      'Prefix core labels with numbers (`1_VIP_Urgent`, `2_Action_Needed`, `3_Waiting_On`, `4_Receipts`, `5_Reference`) so priority order stays locked.',
      'Use search operators (`from:`, `has:attachment`, `subject:`) inside auto-filters so newsletters and receipts skip the main inbox.',
      'Enable <b>Templates</b> in Gmail Settings -> Advanced so recurring replies take 10 seconds instead of 5 minutes.',
      'During Week 1 with any new client, save external replies in <b>Drafts</b> first until the client trusts your tone and grants send permission.',
    ],
    table: {
      tier: true,
      h: ['Priority', 'Bucket', 'Example', 'VA Action'],
      r: [
        ['Red', '1_VIP_Urgent', 'Angry client, billing outage, legal notice', 'Flag + Slack client immediately'],
        ['Orange', '2_Action_Needed', 'Partner asking to reschedule tomorrow', 'Draft reply for client review'],
        ['Yellow', '3_Waiting_On', 'Vendor quote requested yesterday', 'Tag + set 48-hour follow-up reminder'],
        ['Green', '4_Receipts / Auto', 'Receipts, newsletters, login alerts', 'Skip inbox + auto-apply label'],
      ],
    },
    ex: 'A founder wakes up to 110 unread emails. With your filters active, 78 receipts and newsletters route straight to Receipts/Reference, 24 routine questions already have clean drafts waiting in Drafts, and only 3 VIP decisions sit in the primary inbox.',
    trap: 'Sending external emails to VIP clients without permission on Week 1, or leaving 400 unread newsletters mixed with client inquiries.',
    marketNote: 'In r/buhaydigital and Upwork 2026 listings, "Inbox Management" never means just replying to mail. Clients test whether you can build filters, color-coded labels, and zero-error draft replies.',
    focusVideo: {
      title: 'How to Use Gmail Labels (The Right Way)',
      channel: 'MinorCo (Paul Minors)',
      publishedDate: 'Apr 22, 2026',
      duration: '8m 05s',
      url: 'https://www.youtube.com/watch?v=tsi2fYaGuCg',
      whyThisVideo: 'Walks live through Gmail label nesting, search-operator filters, and a real executive-plus-assistant triage setup.',
      channelReputation: 'Paul Minors is a long-standing Google Workspace and small-business productivity consultant with active VA learners in the comments.',
      keyChapters: [
        { label: 'Labels as Saved Searches', time: '02:25', url: 'https://www.youtube.com/watch?v=tsi2fYaGuCg&t=145s' },
        { label: 'Automating Labels with Filters', time: '03:36', url: 'https://www.youtube.com/watch?v=tsi2fYaGuCg&t=216s' },
        { label: 'Executive + Assistant Triage', time: '04:23', url: 'https://www.youtube.com/watch?v=tsi2fYaGuCg&t=263s' },
      ],
    },
    proofBuild: {
      title: 'Clean Labeled Inbox System + 5 Client Email Templates',
      folder: '03-portfolio-proofs/01-admin-and-ops/',
      filename: '2026-12-16_BOTH_Inbox-Triage-and-Templates_v1',
      steps: [
        'Create 5 numbered, color-coded labels in a practice Gmail account (1_VIP_Urgent through 5_Reference).',
        'Set up 2 working auto-filters that skip the inbox for newsletters and receipts, and take 1 clean screenshot.',
        'Write 5 reusable templates in Google Docs (scheduling options, polite follow-up, FAQ answer, reschedule request, VIP escalation).',
        'Export the Doc + annotated screenshot into 03-portfolio-proofs/01-admin-and-ops/.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to act as a busy US startup founder and send you 10 messy mock emails to triage.',
          'Draft your 5 email templates yourself first, then paste them to Antigravity for a tone and conciseness critique.',
          'Before saving your final PDF/screenshot, ask Antigravity to verify your label hierarchy and filter rules.',
        ],
        prompt:
          'Act as my VA Mentor for Day 1 (Inbox Architecture & Triage). Give me 8 realistic messy emails a US founder receives so I can practice assigning labels and triage actions. After I send my 5 reusable email templates, critique them plainly for tone, clarity, and client readiness before I save them to 03-portfolio-proofs/01-admin-and-ops/.',
      },
    },
    q: [
      {
        q: 'Which emails should automatically skip the main inbox via a Gmail filter?',
        o: [
          'VIP client replies and refund disputes',
          'Newsletters, automated receipts, and routine system notifications',
          'Every email containing an attachment',
          'All emails from unknown senders',
        ],
        a: 1,
        why: 'Routing low-urgency automated mail out of the main inbox keeps high-priority human messages visible immediately.',
      },
      {
        q: 'Why prefix core Gmail labels with numbers like 1_VIP_Urgent and 2_Action_Needed?',
        o: [
          'Gmail requires numbers for filters to run',
          'It locks your sidebar in priority order instead of alphabetical order',
          'It automatically color-codes them red and orange',
          'It reduces Gmail storage usage',
        ],
        a: 1,
        why: 'Alphabetical sorting buries "VIP" at the bottom; numbered prefixes keep urgent buckets right at the top.',
      },
      {
        q: 'On your first week managing a founder inbox, a VIP client asks for a contract discount. Best action?',
        o: [
          'Approve a 10% discount immediately to be helpful',
          'Archive the email until Friday',
          'Draft a polite holding reply, flag as VIP, and ask the founder on Slack before sending',
          'Forward it to the newsletter folder',
        ],
        a: 2,
        why: 'Pricing and VIP commitments require founder approval. Drafting + flagging saves their time without crossing authority boundaries.',
      },
    ],
    terms: [
      ['Inbox Triage', 'Sorting incoming messages by urgency so important client decisions get handled first.', 'A clinic nurse checking who needs urgent care first and who can wait.'],
      ['Email Filter', 'An automatic rule that labels, archives, or forwards incoming mail based on sender or keywords.', 'A mailroom clerk sorting bills straight into the finance tray before they hit the boss desk.'],
      ['Canned Response', 'A saved reusable email template for frequent replies like scheduling or FAQs.', 'A pre-written sticky note reply you customize with a name and send in 10 seconds.'],
    ],
  },

  {
    u: 0,
    day: 'Day 2',
    date: 'Thu, Dec 17',
    track: 'BOTH',
    t: 'Executive calendar defense, timezones and scheduling',
    m: 60,
    tools: 'Google Calendar, Calendly, Acuity',
    tldr: 'Protect the founder focus blocks, add 15-minute buffers, and never do US-to-PHT timezone math in your head.',
    whyItMatters:
      'A founder calendar is their most expensive asset. One double-booked call or one timezone mistake (booking a 10 AM EST client at 10 AM PST) can cost a $5,000 deal and get a VA replaced immediately. Great calendar management is not just clicking "Save" on invites; it is actively defending focus blocks, batching meetings cleanly, and automating booking friction away with Calendly or Acuity.',
    deepDive: [
      {
        heading: '1. Color-Coding & Time Blocking That Founders Love',
        explanation:
          'When every event on a calendar is the same default blue, a founder cannot tell at a glance what is movable and what is sacred. A color-coded calendar lets them scan their entire week in 3 seconds.',
        steps: [
          'Assign 4 consistent colors: Deep Work / Focus (dark gray or purple, NEVER book over), External Client Calls (blue), Internal Team Syncs (green), and Admin / Buffers (light yellow).',
          'Batch external calls into fixed windows (for example, Tuesday to Thursday, 1:00 PM to 4:30 PM EST) so mornings stay free for deep work.',
          'Always place 15-minute buffers before and after external calls so the founder has time to grab water, review notes, and log actions.',
        ],
      },
      {
        heading: '2. Zero-Error US Timezone & Daylight Saving (DST) Rules',
        explanation:
          'The Philippines (PHT, UTC+8) NEVER changes clocks. The US shifts clocks forward 1 hour every March (Daylight Time: EDT, CDT, MDT, PDT) and back 1 hour every November (Standard Time: EST, CST, MST, PST). Because it is December right now, the US is on Standard Time (+13h for EST, +16h for PST).',
        steps: [
          'Turn on Google Calendar -> Settings -> Time zone -> "Display secondary time zone" so both US EST and Manila PHT sit side-by-side on your screen.',
          'When writing times in emails or Slack, ALWAYS include the timezone code explicitly (e.g., "Tuesday, Dec 22 at 2:00 PM EST / 11:00 AM PST").',
          'Double-check every cross-timezone invite on WorldTimeBuddy.com before sending.',
        ],
      },
      {
        heading: '3. Bulletproof Calendly / Acuity Configuration',
        explanation:
          'Self-booking links eliminate 6 back-and-forth emails per meeting, but default Calendly settings allow strangers to book 5 minutes before a call or pack 8 calls back to back.',
        steps: [
          'Connect Google Calendar (check conflicts on ALL work + personal sub-calendars; add new events to the primary work calendar).',
          'Set minimum scheduling notice to 12 or 24 hours and add 15-minute before/after buffers.',
          'Add 2 to 3 short Intake Questions (Website/Company, Main Topic, Phone Backup) and turn on automatic 24-hour + 2-hour reminders.',
        ],
      },
    ],
    pts: [
      'Always verify US Standard (Nov to Mar) vs Daylight Saving (Mar to Nov) offsets before booking.',
      'Every calendar invite needs 4 elements: clear title (`Client x Founder | Topic`), working Zoom/Meet link, 3-bullet agenda, and verified guest emails.',
      'When rescheduling, offer 2 to 3 specific time slots in the <b>guest time zone</b> plus a 1-click Calendly fallback.',
      'Check next-day calendars 2 hours before EOD to catch missing Zoom links or unconfirmed guests early.',
    ],
    table: {
      h: ['US Zone', 'Winter / Standard (Nov to Mar)', 'Summer / Daylight (Mar to Nov)'],
      r: [
        ['Eastern (EST / EDT)', '9:00 AM EST = 10:00 PM PHT (+13h)', '9:00 AM EDT = 9:00 PM PHT (+12h)'],
        ['Central (CST / CDT)', '9:00 AM CST = 11:00 PM PHT (+14h)', '9:00 AM CDT = 10:00 PM PHT (+13h)'],
        ['Pacific (PST / PDT)', '9:00 AM PST = 1:00 AM PHT (+16h)', '9:00 AM PDT = 12:00 AM PHT (+15h)'],
      ],
    },
    ex: 'A client in New York (EST in December) asks to meet at 10:00 AM EST Tuesday. You double-check the secondary timezone column (11:00 PM PHT Tuesday), protect their 9:00 to 10:00 AM deep-work block, attach the Zoom link + agenda, and send a 24-hour reminder.',
    trap: 'Forgetting the March/November US Daylight Saving shift or booking back-to-back calls with zero buffer so every meeting runs late.',
    marketNote: 'Calendar + Calendly errors are one of the fastest ways new VAs lose client trust. Showing a dual-timezone mock calendar plus a live working Calendly link immediately proves competence.',
    focusVideo: {
      title: 'HOW TO USE CALENDLY AS A VIRTUAL ASSISTANT',
      channel: 'Express Tech (Coach Denis)',
      publishedDate: 'Aug 14, 2026',
      duration: '22m 46s',
      url: 'https://www.youtube.com/watch?v=J6Gf4HAbEys',
      whyThisVideo: 'Built specifically for VAs configuring Calendly for a client: calendar sync, availability windows, event types, and live booking tests.',
      channelReputation: 'Express Tech Academy produces clear, practical VA tool walkthroughs with active learner feedback.',
      keyChapters: [
        { label: 'Account Setup & Calendar Sync', time: '02:26', url: 'https://www.youtube.com/watch?v=J6Gf4HAbEys&t=146s' },
        { label: 'Creating Meeting Types', time: '06:16', url: 'https://www.youtube.com/watch?v=J6Gf4HAbEys&t=376s' },
        { label: 'Availability & Testing', time: '09:53', url: 'https://www.youtube.com/watch?v=J6Gf4HAbEys&t=593s' },
      ],
    },
    proofBuild: {
      title: 'Mock Executive Weekly Calendar + Live Calendly Intake Flow',
      folder: '03-portfolio-proofs/01-admin-and-ops/',
      filename: '2026-12-17_BOTH_Executive-Calendar-and-Calendly_v1',
      steps: [
        'Enable secondary time zone (EST + PHT) in a mock Google Calendar.',
        'Build a realistic 5-day executive schedule with color-coded Deep Work, Client Calls, Admin Blocks, and 15-min buffers.',
        'Set up a free Calendly 30-min Discovery Call event with availability limits, 15-min buffers, and 3 intake questions.',
        'Capture clean screenshots of the week view + live booking page and save the shareable Calendly link.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to quiz you on 5 rapid US-to-PHT timezone scenarios (mixing winter and summer dates) before building.',
          'Draft your 3 Calendly intake questions and ask Antigravity if they collect enough context without scaring leads off.',
          'Share your mock weekly calendar screenshot or schedule list so Antigravity can check for missing buffers or double-booking risks.',
        ],
        prompt:
          'Act as my VA Mentor for Day 2 (Executive Calendar & Calendly). First, give me 5 quick US-to-PHT timezone conversion drills (mixing EST, CST, PST in December and June). Then review my 3 Calendly intake questions and mock executive weekly schedule before I save them to 03-portfolio-proofs/01-admin-and-ops/.',
      },
    },
    q: [
      {
        q: 'It is December (US Standard Time). A New York client books 10:00 AM EST. What time is that in Manila (PHT)?',
        o: ['9:00 PM PHT', '10:00 PM PHT', '11:00 PM PHT', '1:00 AM PHT'],
        a: 2,
        why: 'During US Standard Time (Nov to Mar), PHT is +13 hours ahead of EST. 10:00 AM + 13 hours = 11:00 PM PHT.',
      },
      {
        q: 'Why set a minimum scheduling notice (e.g., 12 to 24 hours) in Calendly?',
        o: [
          'To make the link load faster',
          'To prevent surprise same-hour bookings while the founder is unprepared or offline',
          'Because Google Calendar requires it',
          'To hide the founder email address',
        ],
        a: 1,
        why: 'Minimum notice protects prep time and stops last-minute calendar surprises.',
      },
      {
        q: 'When offering 3 reschedule times by email to a prospect in California, which timezone should you write first?',
        o: [
          'Manila time (PHT) only',
          'The prospect local timezone (PST/PDT) clearly labeled',
          'UTC without any label',
          'No timezone needed if you include the day of the week',
        ],
        a: 1,
        why: 'Writing slots in the guest local timezone removes friction and prevents conversion mistakes.',
      },
    ],
    terms: [
      ['Calendar Buffer', 'Protected 10-to-15-minute padding before or after a meeting to take notes and avoid running late.', 'Leaving 15 minutes between shop appointments to clean the counter.'],
      ['Daylight Saving Time (DST)', 'Seasonal 1-hour clock shift used in the US (March to November) that changes the gap with PHT.', 'Shifting US meeting times 1 hour earlier on Philippine clocks every March.'],
      ['Intake Questions', 'Short form fields inside Calendly/Acuity that collect context before a meeting starts.', 'A brief check-in card asking why you are visiting before seeing the doctor.'],
    ],
  },

  {
    u: 0,
    day: 'Day 3',
    date: 'Fri, Dec 18',
    track: 'ADMIN',
    t: 'Spreadsheets, formulas and data hygiene',
    m: 60,
    tools: 'Google Sheets, Microsoft Excel',
    tldr: 'Never edit raw client data directly. Duplicate the raw tab, clean formatting first, then build dynamic summaries with formulas and Pivot Tables.',
    whyItMatters:
      'Almost every small business runs half its operations in messy Google Sheets or Excel exports: lead lists, vendor sheets, inventory logs, and weekly KPI reports. A $4/hr VA manually fixes rows one by one and types summary totals by hand. A $7 to $9/hr Operations VA cleans 500 rows in 5 minutes using formulas and builds a live Pivot Table dashboard that updates automatically whenever new rows arrive.',
    deepDive: [
      {
        heading: '1. The 3-Tab Professional Workbook Structure',
        explanation:
          'Never touch the original CSV file directly. If a formula breaks or a sort scrambles a column, you lose the client source data permanently. Structure every workbook into three clean tabs.',
        steps: [
          'Tab 1 (Raw_Data): Paste the untouched original export and lock/protect the sheet so nothing overwrites it.',
          'Tab 2 (Cleaned_Data): Run Data -> Data cleanup -> Remove duplicates, fix stray spaces with =TRIM(), standardize names with =PROPER(), and format dates as YYYY-MM-DD.',
          'Tab 3 (Summary_Dashboard): Place all KPI cards (COUNTIF, SUMIF) and Pivot Tables here so founders see clean totals without scrolling through raw rows.',
        ],
      },
      {
        heading: '2. The 5 Core VA Formulas You Will Use Weekly',
        explanation:
          'You do not need 100 advanced accounting formulas. Mastering five core functions handles 95% of real VA spreadsheet tasks and OnlineJobs.ph screening tests.',
        steps: [
          '=TRIM(A2) and =PROPER(A2): Strip invisible leading/trailing spaces and turn messy "jOHN   dOE" into clean "John Doe".',
          '=COUNTIF(D:D, "Booked") and =SUMIF(D:D, "Closed", E:E): Count leads or sum revenue by status automatically.',
          '=XLOOKUP(A2, Plans!A:A, Plans!B:B, "Not Found"): Pull matching info (like Plan Price or Account Owner) from a second reference tab safely without breaking when columns move.',
        ],
      },
      {
        heading: '3. Filter Views & Pivot Tables for Shared Team Sheets',
        explanation:
          'When 4 teammates share one Google Sheet, clicking the normal Filter button scrambles everyone else screen. Using Filter Views and Pivot Tables makes you look like a senior ops pro.',
        steps: [
          'Go to Data -> Filter views -> Create new filter view whenever sorting a shared sheet.',
          'Highlight your Cleaned_Data table -> Insert -> Pivot table -> New sheet (or into Summary_Dashboard).',
          'Drag "Status" or "Owner" into Rows and "Deal Value" or "Contact Email (COUNTA)" into Values for an instant live report.',
        ],
      },
    ],
    pts: [
      'Always keep Tab 1 untouched as `Raw_Data` and do all cleaning on `Cleaned_Data`.',
      'Use `Data -> Data validation` dropdowns for Status columns so teammates cannot type "booked", "Booked ", and "BOOKED" three different ways.',
      'Wrap lookups in `IFERROR` (or use `XLOOKUP` missing-value argument) so `#N/A` errors never clutter a founder dashboard.',
      'Freeze header row (`View -> Freeze -> 1 row`) and bold column headers on every sheet.',
    ],
    table: {
      h: ['Formula', 'Plain-English Job', 'Quick Example'],
      r: [
        ['<code>=TRIM(A2)</code>', 'Removes accidental extra spaces', 'Turns "  John   Doe " into "John Doe"'],
        ['<code>=PROPER(A2)</code>', 'Fixes messy ALL CAPS or lowercase names', 'Turns "jANE sMITH" into "Jane Smith"'],
        ['<code>=COUNTIF(D:D,"Booked")</code>', 'Counts rows matching one condition', 'Counts total Booked leads automatically'],
        ['<code>=XLOOKUP(A2,Ref!A:A,Ref!B:B,"Missing")</code>', 'Pulls matching info from another table', 'Matches Client ID to their Plan Tier'],
      ],
    },
    ex: 'A client hands you a messy 50-row CSV exported from two forms with duplicate emails, messy capitalization, and blank states. You preserve Raw_Data, clean every row on Cleaned_Data, link Plan Tier via XLOOKUP, and add a Pivot summary showing active leads by stage.',
    trap: 'Hard-typing summary totals manually instead of using formulas. The moment a client adds row 51, manual numbers become wrong.',
    marketNote: 'Google Sheets assessments are the #1 practical screening test for Admin & Ops roles on OnlineJobs.ph. Clean before-and-after spreadsheet screenshots are instant credibility.',
    focusVideo: {
      title: 'Google Sheets Full Course Tutorial',
      channel: 'Learn Skills Daily (Angelo Urrico)',
      publishedDate: 'Apr 4, 2026',
      duration: '3h 36m (Use Jumps)',
      url: 'https://www.youtube.com/watch?v=cU0eBGw6SnA',
      whyThisVideo: 'Taught by a Google Certified Trainer with real exercise files; jump directly to Lookups, Data Cleanup, and Pivot Tables.',
      channelReputation: 'Learn Skills Daily (1.1M subscribers) publishes clear, practical office software training with helpful learner comments.',
      keyChapters: [
        { label: 'Use VLOOKUP', time: '2:31:18', url: 'https://www.youtube.com/watch?v=cU0eBGw6SnA&t=9078s' },
        { label: 'Clean Up Data', time: '2:55:53', url: 'https://www.youtube.com/watch?v=cU0eBGw6SnA&t=10553s' },
        { label: 'Create Pivot Tables', time: '3:06:41', url: 'https://www.youtube.com/watch?v=cU0eBGw6SnA&t=11201s' },
      ],
    },
    proofBuild: {
      title: 'Before-and-After 50-Row Cleaned Contact Tracker + Summary Dashboard',
      folder: '03-portfolio-proofs/01-admin-and-ops/',
      filename: '2026-12-18_ADMIN_Contact-Cleanup-Tracker_v1.xlsx',
      steps: [
        'Create a 50-row mock messy dataset on Tab 1 (Raw_Data) with duplicates, extra spaces, mixed caps, and inconsistent dates.',
        'Clean it on Tab 2 (Cleaned_Data) using Remove Duplicates, TRIM, PROPER, conditional formatting, and data validation dropdowns.',
        'Add Tab 3 (Summary_Dashboard) using COUNTIF, SUMIF, XLOOKUP/VLOOKUP, and 1 clean Pivot Table.',
        'Take a side-by-side Before/After screenshot and save the workbook inside 03-portfolio-proofs/01-admin-and-ops/.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to generate a realistic messy 50-row CSV file right inside 03-portfolio-proofs/01-admin-and-ops/ so you practice on real dirty data.',
          'Build your formulas and Pivot Table yourself; if any formula returns #N/A or #VALUE!, paste the exact formula to Antigravity to debug step by step.',
          'Have Antigravity review your final 3-tab structure before taking your Before/After portfolio screenshot.',
        ],
        prompt:
          'Act as my VA Mentor for Day 3 (Spreadsheets & Data Hygiene). Generate a realistic messy 50-row contact CSV (with duplicates, stray spaces, mixed capitalization, inconsistent dates, and plan codes) plus a small Plan Reference table so I can clean it in Google Sheets/Excel. Guide me without doing the formulas for me, and audit my final Summary Dashboard when I finish.',
      },
    },
    q: [
      {
        q: 'Why should you always keep an untouched Raw_Data tab before cleaning a client CSV?',
        o: [
          'Google Sheets requires at least 2 tabs to run Pivot Tables',
          'So you can audit mistakes or recover original records if a cleanup step goes wrong',
          'It reduces file size by half',
          'Because TRIM only works on Tab 2',
        ],
        a: 1,
        why: 'Preserving raw input prevents irreversible data loss and lets clients verify every cleanup change.',
      },
      {
        q: 'Why use Filter Views instead of a standard Filter on a shared team Google Sheet?',
        o: [
          'Filter Views only change your screen without disrupting teammates working on the same sheet',
          'Standard filters delete hidden rows permanently',
          'Filter Views automatically fix typos',
          'Standard filters cannot sort alphabetically',
        ],
        a: 0,
        why: 'Regular filters alter the view for everyone simultaneously; Filter Views stay personal and safe.',
      },
      {
        q: 'You see "  mARIA   gARCIA " in cell A2. Which single combined formula cleans both spacing and capitalization?',
        o: [
          '=SUM(A2)',
          '=PROPER(TRIM(A2))',
          '=COUNTIF(A2,"Maria")',
          '=UPPER(A2)',
        ],
        a: 1,
        why: 'TRIM removes extra spaces first, then PROPER converts the result into clean Title Case ("Maria Garcia").',
      },
    ],
    terms: [
      ['Data Hygiene', 'Keeping spreadsheets and contact lists clean by fixing formatting, typos, and duplicate rows.', 'Clearing out old wrong phone numbers from your contact list.'],
      ['Filter View', 'A saved personal filter in Google Sheets that lets you sort data without changing what teammates see.', 'Putting on tinted glasses so only your view changes while others see the normal page.'],
      ['Pivot Table', 'A dynamic summary table that groups and totals large datasets automatically without manual math.', 'Sorting a jar of mixed coins into labeled stacks and counting each stack in one click.'],
    ],
  },

  {
    u: 0,
    day: 'Day 4',
    date: 'Sat, Dec 19',
    track: 'BOTH',
    t: 'Drive architecture, SOPs and async handoffs',
    m: 60,
    tools: 'Google Drive, Notion, Slack, Loom',
    tldr: 'Great VAs turn chaos into searchable folders, 1-page SOPs, crisp Slack threads, and 60-to-90-second Loom updates.',
    whyItMatters:
      'Remote US clients rarely watch you work live. Their entire impression of your competence comes from three visible signals: how easy it is to find files you saved, how cleanly you document repeatable processes (SOPs), and how clear your Slack and Loom updates are. If a founder can skim your EOD message in 15 seconds and find any file in 3 seconds, they will keep you for years.',
    deepDive: [
      {
        heading: '1. Clean Drive Architecture & Naming Rules',
        explanation:
          'When files are named "final_v2_new.pdf" and dumped loose in My Drive, teams waste hours hunting for the right version. One clean numbering + date standard fixes Drive clutter forever.',
        steps: [
          'Create 4 numbered top-level folders: 01_Admin_and_Finance, 02_Clients, 03_Operations_SOPs, and 04_Archive.',
          'Name every file using YYYY-MM-DD_Client_Topic_v1.ext (starting with the date forces alphabetical sort to match chronological order).',
          'Never delete old signed versions; move superseded drafts into an _Archive subfolder so audit history stays intact.',
        ],
      },
      {
        heading: '2. Writing a 1-Page SOP Anyone Can Follow',
        explanation:
          'An SOP (Standard Operating Procedure) is a repeatable recipe so another teammate can cover your shift without calling you. Keep it to 1 scannable page rather than a 6-page essay nobody opens.',
        steps: [
          'Top metadata block: SOP Title, Owner, Tools Used, Frequency, and Last Updated date.',
          'Trigger + Numbered Steps: Write exact click paths ("Click Settings -> Filters -> Create") paired with 2 to 3 annotated screenshots.',
          'Escalation Rules + Definition of Done: State clearly when to stop and ping a manager, plus a 3-item final check.',
        ],
      },
      {
        heading: '3. High-Trust Async Communication (Slack, Loom & EOD)',
        explanation:
          'Because US founders work across time zones or jump between calls, async clarity is a superpower. Never send "Hi" and wait 2 hours before asking your question.',
        steps: [
          'Always reply inside Slack threads so main channels stay clean and searchable.',
          'Bundle non-urgent questions into one numbered message and propose your recommended option for each.',
          'Send a 15-second EOD report (Completed, In Progress, Blockers, Tomorrow Top 3) 10 minutes before shift end, and use 60-to-90s Looms whenever showing a screen is faster than typing 3 paragraphs.',
        ],
      },
    ],
    pts: [
      'Always start filenames with `YYYY-MM-DD_` so chronological order never breaks.',
      'Use `05-templates-and-sops/sop-template.md` and `eod-report-template.md` as your reusable Day-1 client kit.',
      'Keep Loom walkthroughs under 90 seconds; state the goal in the first 10 seconds.',
      'Before every live Zoom/Teams call, test mic, lighting, and mobile data backup.',
    ],
    ex: 'Instead of messaging your client 6 times on Slack ("Hi", "Quick question", "Can I check this?"), you send one clean threaded message with a 60-second Loom link and two clear options: "Option A (recommended) or Option B?"',
    trap: 'Writing 6-page wall-of-text SOPs nobody ever reads, or naming files "Final_final_v2_NEW.docx" with no date.',
    marketNote: 'Seasoned employers on r/buhaydigital repeat one rule: proactive, concise written communication beats raw technical skills. Your Day-1 EOD template in 05-templates-and-sops/ gives you an immediate edge.',
    focusVideo: {
      title: 'Full Notion Tutorial 2026 - Beginner To Master',
      channel: 'Matthias Frank',
      publishedDate: 'Jan 4, 2026',
      duration: '11h 36m (Use Jumps)',
      url: 'https://www.youtube.com/watch?v=FI1ABCgKxeY',
      whyThisVideo: 'Certified Notion consultant demonstrating live Notion pages, slash blocks, hierarchy, and Business Systems/SOP wikis.',
      channelReputation: 'Matthias Frank is a respected Notion consultant praised by beginners for turning confusing Notion setups into clear workflows.',
      keyChapters: [
        { label: 'Notion Foundations', time: '01:23', url: 'https://www.youtube.com/watch?v=FI1ABCgKxeY&t=83s' },
        { label: 'Core Productivity', time: '48:30', url: 'https://www.youtube.com/watch?v=FI1ABCgKxeY&t=2910s' },
        { label: 'Business Systems & SOPs', time: '04:31:00', url: 'https://www.youtube.com/watch?v=FI1ABCgKxeY&t=16260s' },
      ],
    },
    proofBuild: {
      title: '1-Page Client SOP in Notion + Organized Drive Tree + EOD Template',
      folder: '03-portfolio-proofs/01-admin-and-ops/',
      filename: '2026-12-19_BOTH_Client-SOP-and-Drive-Tree_v1',
      steps: [
        'Build a clean mock Client Drive folder hierarchy (01 through 04) with 5 properly named sample files and screenshot the tree.',
        'Write 1 complete, scannable 1-page SOP in Notion (e.g., Daily Executive Inbox Triage) using 05-templates-and-sops/sop-template.md.',
        'Include numbered steps, 2 annotated screenshots, and explicit escalation rules.',
        'Save a clean PDF export + share link and your customized EOD update sample into 03-portfolio-proofs/01-admin-and-ops/.',
      ],
      mentorGuide: {
        howToWork: [
          'Draft your 1-page SOP in Notion or Markdown first using 05-templates-and-sops/sop-template.md.',
          'Paste your SOP draft to Antigravity and ask it to act like a brand-new VA trying to follow your steps with zero guessing.',
          'Fix any missing click paths or vague escalation rules Antigravity flags, then export your final clean PDF.',
        ],
        prompt:
          'Act as my VA Mentor for Day 4 (Drive Architecture, SOPs & Async Handoffs). I am writing a 1-page Client SOP for Daily Executive Inbox Triage. When I paste my draft, test it like a brand-new hire: flag any vague step, missing escalation rule, or bloat so I can polish it into an executive-ready proof for 03-portfolio-proofs/01-admin-and-ops/.',
      },
    },
    q: [
      {
        q: 'Which filename follows the best client-ready Drive naming convention?',
        o: [
          'SOP_final_new_v3.pdf',
          '2026-12-19_AcmeCorp_Inbox-Triage-SOP_v1.pdf',
          'Document(4).pdf',
          'December SOP by Royce.pdf',
        ],
        a: 1,
        why: 'Leading with YYYY-MM-DD keeps files sorted chronologically automatically and identifies the client, topic, and version at a glance.',
      },
      {
        q: 'What is the best Slack habit when you have 3 small non-urgent questions for a busy US founder?',
        o: [
          'Send "Hi" and wait until they reply before typing your questions',
          'Send 3 separate messages across different channels',
          'Send 1 clear numbered message with your recommended option for each question',
          'Call them unannounced on Zoom',
        ],
        a: 2,
        why: 'Bundling questions with recommended options respects async work and lets the founder approve all 3 in one quick reply.',
      },
      {
        q: 'What makes an SOP truly usable by another teammate on Day 1?',
        o: [
          'Writing 5 pages of company history before the steps',
          'Clear trigger, numbered click-by-click steps, annotated screenshots, and explicit escalation rules',
          'Hiding it inside a personal folder',
          'Leaving out edge cases so it stays short',
        ],
        a: 1,
        why: 'Concrete steps plus clear escalation rules let anyone execute the task reliably without guesswork.',
      },
    ],
    terms: [
      ['SOP (Standard Operating Procedure)', 'A step-by-step recipe for completing a repeatable work task the same reliable way every time.', 'A closing checklist taped behind a coffee shop counter.'],
      ['Async Communication', 'Work updates designed to be understood and answered without both people being online at the exact same minute.', 'Leaving a clear 60-second Loom video instead of scheduling a 30-minute meeting.'],
      ['EOD Report', 'A concise End-of-Day summary showing completed tasks, in-progress items, blockers, and next priorities.', 'A shift handoff note telling the next manager exactly what got done.'],
    ],
  },

  /* ================= UNIT 2: CUSTOMER SUPPORT & WARM BOOKING ================= */
  {
    u: 1,
    day: 'Day 5',
    date: 'Sun, Dec 20',
    track: 'SUPPORT_APPT',
    t: 'Helpdesk ticketing foundations and SLA triage',
    m: 60,
    tools: 'Zendesk, Gorgias, Freshdesk',
    tldr: 'A helpdesk turns chaotic customer emails and chats into tracked tickets with clear owners, root-cause tags, and response-time SLAs.',
    whyItMatters:
      'Once a business gets more than 20 customer questions a day, a regular Gmail inbox collapses: two agents reply to the same customer, urgent refund complaints get buried, and nobody knows how fast customers are getting answers. Helpdesks (Zendesk, Gorgias, Freshdesk) fix this. Learning the universal ticket lifecycle and SLA triage rules makes you immediately employable across every support tool.',
    deepDive: [
      {
        heading: '1. The 5 Universal Ticket Statuses',
        explanation:
          'Every major helpdesk uses the same core lifecycle so agents and managers know immediately who owns the next move.',
        steps: [
          'New: Fresh ticket nobody has touched yet. First-response SLA timer is ticking.',
          'Open: Assigned to you, and YOU owe the customer the next action or answer.',
          'Pending: You replied and are waiting on the customer (for example, waiting for a photo of a damaged package).',
          'On-Hold: Waiting on an internal teammate or third party (like a warehouse check or billing review).',
          'Solved: Issue fully resolved and confirmed; customer can still reopen it by replying.',
        ],
      },
      {
        heading: '2. Priority Triage & SLA Discipline',
        explanation:
          'Never work a support queue blindly from oldest to newest. One billing double-charge or service outage does far more damage than a routine shipping question waiting 2 extra hours.',
        steps: [
          'Start every shift by filtering Priority Views: Urgent/Red first (outages, chargebacks, angry VIPs), then High/Orange (damaged orders, billing errors).',
          'Watch the SLA clock (First Response Time and Resolution Time) so no ticket breaches target thresholds silently.',
          'Apply consistent root-cause tags (refund_request, shipping_delay, login_bug) on every single ticket so weekly reports show leadership what is breaking.',
        ],
      },
      {
        heading: '3. Public Reply vs Internal Note & Clean Escalation',
        explanation:
          'One of the costliest rookie mistakes in Zendesk or Gorgias is typing an internal note ("This customer is super angry, can we give a partial refund?") inside the Public Reply box.',
        steps: [
          'Check the reply tab color every single time (Yellow = Internal Note, White = Public Reply sent to customer).',
          'Before escalating to a manager, write a crisp 2-line Internal Note: Line 1 = Order/Account ID + 1-sentence summary of what happened; Line 2 = Exact policy decision or action needed.',
          'Change status to On-Hold (not Open) and assign to the manager/Tier-2 queue so the ticket never gets lost.',
        ],
      },
    ],
    pts: [
      'Always match ticket status to who owns the next step: `Open` = you, `Pending` = customer, `On-Hold` = internal team.',
      'Apply root-cause tags consistently so weekly CX reports uncover recurring product or shipping bugs.',
      'Check Public Reply vs Internal Note box color before clicking Submit every single time.',
      'Escalate with a 2-line summary + recommended option, never a raw "please see below" dump.',
    ],
    table: {
      tier: true,
      h: ['Tier', 'Ticket Type', 'Target First Reply', 'Action'],
      r: [
        ['Red', 'Outage, chargeback threat, legal, VIP', '< 30 min', 'Acknowledge + escalate with 2-line note'],
        ['Orange', 'Wrong/damaged order, billing double-charge', '< 2 hours', 'Verify details + resolve per policy'],
        ['Yellow', 'WISMO, returns, account changes', '< 6 hours', 'Apply macro + personalize with real data'],
        ['Green', 'General FAQ, product info, feedback', '< 12 hours', 'Clear concise reply + tag root cause'],
      ],
    },
    ex: 'You open Zendesk to 35 overnight tickets. Instead of answering oldest-to-newest blindly, you sort by Priority View, handle 2 billing double-charges first, apply a personalized tracking macro to 15 shipping questions, and escalate 1 chargeback threat with a crisp 2-line internal note.',
    trap: 'Accidentally posting an internal note as a public reply, or leaving tickets stuck in Open after asking the customer a question.',
    marketNote: 'Zendesk and Freshdesk dominate SaaS/service teams, while Gorgias dominates Shopify e-commerce. Even if tools differ slightly in button placement, the ticket lifecycle, macros, tags, and SLA logic are identical across all three.',
    focusVideo: {
      title: 'How to Setup Zendesk in 2026',
      channel: 'Dominic The CX Guy',
      publishedDate: 'Mar 19, 2026',
      duration: '43m 40s (Use Jumps)',
      url: 'https://www.youtube.com/watch?v=lqpz7me65ZA',
      whyThisVideo: '13-year Zendesk consultant walking live through email channels, custom contact-reason fields, routing, and SLA policies in 2026 UI.',
      channelReputation: 'Dominic The CX Guy is a veteran Zendesk practitioner praised by real CX teams for practical production configurations.',
      keyChapters: [
        { label: 'Enable Email Channel', time: '10:25', url: 'https://www.youtube.com/watch?v=lqpz7me65ZA&t=625s' },
        { label: 'Contact Reason Field & Tags', time: '13:34', url: 'https://www.youtube.com/watch?v=lqpz7me65ZA&t=814s' },
        { label: 'Build an SLA Policy', time: '36:41', url: 'https://www.youtube.com/watch?v=lqpz7me65ZA&t=2201s' },
      ],
    },
    proofBuild: {
      title: '1-Page Ticket Triage, Priority SLA & Escalation Flowchart',
      folder: '03-portfolio-proofs/02-customer-support-and-appt/',
      filename: '2026-12-20_SUPPORT_Ticket-Triage-Flowchart_v1.pdf',
      steps: [
        'Map 4 priority tiers (Urgent, High, Normal, Low) with First Response SLAs and ticket status rules (Open vs Pending vs On-Hold).',
        'Design a clean visual 1-page flowchart (in Canva, Draw.io, or Notion) showing intake -> tagging -> macro vs escalation path.',
        'Add a 2-line Internal Escalation Note template box at the bottom of the sheet.',
        'Export as a crisp PDF and save inside 03-portfolio-proofs/02-customer-support-and-appt/.',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to send you 6 realistic customer support tickets to classify by Priority Tier, Status, Tag, and Action.',
          'Sketch your flowchart logic in plain text first and have Antigravity spot any missing escalation loop before you design it in Canva/Draw.io.',
          'Have Antigravity review your 2-line Internal Escalation Note template for executive clarity.',
        ],
        prompt:
          'Act as my VA Mentor for Day 5 (Helpdesk Ticketing & SLA Triage). Give me 6 realistic incoming customer tickets (mixing billing errors, WISMO, chargeback threats, and FAQs) so I can practice assigning Priority Tier, Ticket Status, Root-Cause Tag, and Next Action. Then help me refine my 1-page Ticket Triage & Escalation Flowchart before I save it to 03-portfolio-proofs/02-customer-support-and-appt/.',
      },
    },
    q: [
      {
        q: 'You replied to a customer asking for a photo of their damaged item. What status should you set on the ticket?',
        o: ['Solved', 'Open', 'Pending (waiting on customer)', 'New'],
        a: 2,
        why: 'Pending signals the ball is in the customer court and prevents your Open queue from getting cluttered while pausing SLA timers properly.',
      },
      {
        q: 'Why do support teams tag tickets with root causes like "shipping_delay" or "login_bug"?',
        o: [
          'To make the inbox look colorful',
          'So weekly reports identify recurring operational issues that leadership can fix',
          'Because Zendesk will not send replies without tags',
          'To hide tickets from managers',
        ],
        a: 1,
        why: 'Root-cause tags turn individual complaints into actionable weekly trend data.',
      },
      {
        q: 'You need a manager to approve an out-of-policy $120 refund. What is the cleanest escalation workflow?',
        o: [
          'Type a Public Reply asking the manager to read the thread',
          'Write a 2-line Internal Note (Order ID + summary + exact decision needed), assign to manager, and set status to On-Hold',
          'Mark the ticket Solved and mention it next Friday',
          'Delete the ticket and email the manager separately',
        ],
        a: 1,
        why: 'Internal Note + On-Hold keeps the escalation invisible to the customer, tracked inside the helpdesk, and fast for the manager to approve.',
      },
    ],
    terms: [
      ['Helpdesk', 'A shared support workspace (Zendesk, Gorgias, Freshdesk) that turns customer messages into numbered, trackable tickets.', 'Taking a numbered slip at a busy bakery counter so nobody gets forgotten.'],
      ['SLA (Service Level Agreement)', 'The promised maximum time to give a customer their first reply or full resolution.', 'A pizza shop promising delivery in 30 minutes or less.'],
      ['Macro', 'A saved helpdesk reply template that can also auto-apply tags and change ticket status in one click.', 'A shortcut stamp that writes the reply and files the folder at the same time.'],
    ],
  },

  {
    u: 1,
    day: 'Day 6',
    date: 'Mon, Dec 21',
    track: 'SUPPORT_APPT',
    t: 'E-commerce support, macros and de-escalation',
    m: 60,
    tools: 'Gorgias, Shopify, Zendesk',
    tldr: 'AI bots now handle basic FAQs. Clients hire human support VAs to resolve complex order issues, de-escalate frustrated customers, and keep Help Centers accurate.',
    whyItMatters:
      'In 2026, AI chatbots automatically answer simple "What is your return window?" questions. That means the tickets reaching YOUR human queue are higher-stakes: late shipments, damaged packages, angry customers who already fought with a bot, and nuanced Shopify order edits. Knowing how to navigate Shopify + Gorgias order context and apply calm A-E-S-C de-escalation makes you irreplaceable.',
    deepDive: [
      {
        heading: '1. Operating Shopify + Gorgias Without Tab Chaos',
        explanation:
          'Gorgias is built specifically for e-commerce brands. Its right-hand customer sidebar pulls live Shopify order history, shipping address, tracking link, and refund/cancel buttons straight into the ticket screen.',
        steps: [
          'Always verify 3 details in the Shopify sidebar before replying: Order Number, Fulfillment/Tracking Status, and Return Policy Window.',
          'For WISMO ("Where Is My Order?") tickets, never paste a bare tracking URL. Summarize the latest carrier scan, give the estimated delivery window, and state what happens if it has not moved by Date X.',
          'Check dynamic macro variables ({{customer_first_name}}, {{order_number}}) carefully before sending so broken brackets never reach a shopper.',
        ],
      },
      {
        heading: '2. The A-E-S-C De-Escalation Formula',
        explanation:
          'Angry customers rarely want a robotic policy lecture. They want to feel heard quickly and see a clear path forward. Use A-E-S-C on every heated ticket.',
        steps: [
          'A - Acknowledge: Name the exact issue plainly without defensiveness ("I see your Order #4821 arrived damaged and delayed").',
          'E - Empathize: Validate their frustration briefly without blaming coworkers ("I completely understand how frustrating that is before an event").',
          'S - Solve: Give concrete action or policy options ("I can ship a free replacement today or process a full refund back to your card").',
          'C - Confirm: State exact timeline and next step ("Once you confirm your address, I will email your new tracking link within 2 hours").',
        ],
      },
      {
        heading: '3. Owning AI-Bot Handoffs & Help Center Hygiene',
        explanation:
          'Genesys 2026 CX data shows 84% of customers give chatbots 3 tries or fewer before demanding a human. Your job is making that handoff feel effortless.',
        steps: [
          'Read the entire bot chat log FIRST. Never ask the customer to repeat their order number or explain the problem again.',
          'Open Line 1 with proof you read it: "Thanks for your patience with our automated chat. I reviewed your notes for Order #4821..."',
          'Whenever the bot gave an outdated policy answer, log it in a shared "KB Updates" sheet so the client Help Center stays accurate.',
        ],
      },
    ],
    pts: [
      'Use **A-E-S-C** (Acknowledge, Empathize, Solve, Confirm) on every frustrated ticket.',
      'When saying "no" to an out-of-policy refund, soften with empathy and immediately pivot to what you CAN offer (store credit, exchange, discount).',
      'Never send raw macros without verifying personalized order numbers and carrier scan dates.',
      'Read full AI chatbot transcripts before replying so angry customers never repeat themselves.',
    ],
    table: {
      h: ['Weak Support Reply', 'Strong A-E-S-C Human Reply'],
      r: [
        ['"Per policy we do not refund after 30 days."', '"I understand how frustrating it is when an item does not work out. While our 30-day refund window has passed, I can offer a 100% store credit or exchange right away. Which works better for you?"'],
        ['"Can you tell me your order number again?" (after bot already asked)', '"Thanks for your patience with our automated chat. I reviewed your notes for Order #4821 and checked tracking directly..."'],
      ],
    },
    ex: 'An angry Shopify buyer emails after the site chatbot looped twice on a missing package. You check Shopify order #4821, see the carrier stalled for 6 days, acknowledge the bot frustration immediately, confirm their address, and trigger a replacement per policy.',
    trap: 'Firing off a raw macro without replacing placeholder brackets like [FIRST_NAME] or [TRACKING_NUMBER], or sounding robotic and defensive.',
    marketNote: 'Genesys & Intercom 2026 CX reports confirm: bots resolve tier-1 FAQs, while human agents keep an 86% resolution accuracy rate on emotional and multi-step tickets. Positioning yourself as an AI-assisted human escalation specialist is a huge advantage.',
    focusVideo: {
      title: 'Gorgias Customer Support Tutorial For Shopify',
      channel: 'Tutorials by Joe & Lisa',
      publishedDate: 'Jul 22, 2026',
      duration: '3m 41s',
      url: 'https://www.youtube.com/watch?v=tCLOPqyYbbM',
      whyThisVideo: 'Concise 2026 UI walkthrough showing Shopify-to-Gorgias integration, single-inbox order actions, chat widget, and dynamic variable macros.',
      channelReputation: 'Tutorials by Joe & Lisa publishes clean, direct software walkthroughs without fluff or upsells.',
      keyChapters: [
        { label: 'Multi-Channel Shopify Overview', time: '00:05', url: 'https://www.youtube.com/watch?v=tCLOPqyYbbM&t=5s' },
        { label: 'Single Inbox & Order Macros', time: '00:20', url: 'https://www.youtube.com/watch?v=tCLOPqyYbbM&t=20s' },
      ],
    },
    proofBuild: {
      title: '6 Client-Ready Customer Support & De-Escalation Macros',
      folder: '03-portfolio-proofs/02-customer-support-and-appt/',
      filename: '2026-12-21_SUPPORT_Six-CS-Deescalation-Macros_v1.pdf',
      steps: [
        'Write 6 clear, warm, policy-smart macros using dynamic placeholders ({{customer_first_name}}, {{order_number}}, {{tracking_url}}).',
        'Cover all 6 core scenarios: (1) WISMO tracking update, (2) Carrier delay apology, (3) Approved refund confirmation, (4) Polite out-of-policy refusal with alternative, (5) Angry customer A-E-S-C de-escalation, (6) Smooth AI-chatbot handoff.',
        'Include the recommended ticket tag and status change beneath each macro.',
        'Format cleanly as a 2-page PDF and save in 03-portfolio-proofs/02-customer-support-and-appt/.',
      ],
      mentorGuide: {
        howToWork: [
          'Write all 6 macros in your own natural voice first (avoid generic ChatGPT filler like "We deeply apologize for any inconvenience caused").',
          'Paste your 6 macros to Antigravity and ask it to roleplay an angry Shopify customer testing whether each reply actually calms them down.',
          'Polish any defensive phrasing and confirm each macro includes its exact ticket tag + status rule.',
        ],
        prompt:
          'Act as my VA Mentor for Day 6 (E-Commerce Support & De-Escalation). I am writing 6 client-ready CS macros (WISMO, carrier delay, refund, out-of-policy alternative, angry client A-E-S-C, and AI-bot handoff). First give me a tough angry-customer roleplay ticket to practice A-E-S-C, then critique all 6 of my macros for warmth, clarity, and zero robotic phrasing before I export them to 03-portfolio-proofs/02-customer-support-and-appt/.',
      },
    },
    q: [
      {
        q: 'A customer reaches you after an AI chatbot failed to solve their issue twice. What is your #1 priority in Line 1?',
        o: [
          'Ask them to re-explain their issue and re-type their order number',
          'Show you already read the chat transcript, acknowledge the wait, and move straight to solving it',
          'Defend the chatbot and explain how AI works',
          'Send a link to the FAQ page',
        ],
        a: 1,
        why: 'Making frustrated customers repeat details after a failed bot interaction is the top driver of churn and bad CSAT scores.',
      },
      {
        q: 'What does the "S" stand for in the A-E-S-C de-escalation framework?',
        o: ['Silence', 'Scripted refusal', 'Solve (offer concrete next steps or policy options)', 'Submit'],
        a: 2,
        why: 'Acknowledge, Empathize, Solve, Confirm turns heated complaints into clear forward momentum.',
      },
      {
        q: 'What makes a WISMO ("Where Is My Order?") reply feel genuinely helpful instead of lazy?',
        o: [
          'Pasting only the raw carrier link with no explanation',
          'Summarizing the latest carrier scan, stating the expected delivery window, and giving a clear next step if delayed',
          'Telling the customer to call the shipping carrier themselves',
          'Closing the ticket immediately without checking tracking',
        ],
        a: 1,
        why: 'Explaining the current scan and next step saves the customer from decoding cryptic carrier pages and prevents follow-up tickets.',
      },
    ],
    terms: [
      ['WISMO', 'Short for "Where Is My Order?" - the highest-volume ticket type in e-commerce support.', 'A shopper asking when their online delivery parcel will arrive.'],
      ['De-Escalation', 'Calming an upset customer through empathy, clear ownership, and practical solutions.', 'Listening calmly to an angry diner and replacing their cold meal quickly.'],
      ['CSAT (Customer Satisfaction)', 'A short post-ticket survey score (usually 1 to 5 or thumbs up/down) measuring how well an agent resolved an issue.', 'The quick smiley-face rating button after a support chat ends.'],
    ],
  },

  {
    u: 1,
    day: 'Day 7',
    date: 'Tue, Dec 22',
    track: 'SUPPORT_APPT',
    t: 'Inbound VoIP phone ops and clean call logging',
    m: 60,
    tools: 'RingCentral, Aircall, Dialpad',
    tldr: 'Every inbound call follows 4 crisp beats: warm greeting, fast verification, clear resolution or warm transfer, and immediate CRM call logging.',
    whyItMatters:
      'Many Filipino VAs avoid phone-enabled roles completely out of nerves. That creates a huge opportunity for you: inbound support and warm booking calls (NOT cold calling!) consistently pay $6 to $9/hr on OnlineJobs.ph because clients need a calm, clear voice answering real customers and logging outcomes cleanly into their CRM.',
    deepDive: [
      {
        heading: '1. How Cloud VoIP Apps Work on Shift',
        explanation:
          'RingCentral, Aircall, and Dialpad run inside Chrome or a lightweight desktop app. They give you a US local or toll-free business number and sync caller records straight to HubSpot or Zendesk.',
        steps: [
          'Start every shift with a 30-second audio check: noise-canceling headset selected, mic level clean, quiet background, and status set to Available.',
          'Check overnight voicemails in the first 5 minutes of shift, log every voicemail in your tracker, and return or route callbacks within SLA.',
          'Keep your CRM and Calendar tabs open side-by-side so you pull up caller records within 5 seconds of answering.',
        ],
      },
      {
        heading: '2. The 4-Beat Inbound Call Flow & Warm Transfers',
        explanation:
          'A simple repeatable script keeps your voice steady even when a caller is rushed or frustrated.',
        steps: [
          'Beat 1 - Warm Greeting (< 5 sec): "Thank you for calling [Company], this is Royce. How can I help you today?"',
          'Beat 2 - Fast Verification: Confirm full name and email/order number politely ("May I grab your full name and the email on file so I can pull up your account?").',
          'Beat 3 - Hold & Warm Transfer: Ask permission before holding ("May I place you on a brief 1-minute hold?"). For a warm transfer, brief your teammate first (caller name + issue) before merging the caller.',
          'Beat 4 - Clear Recap Close: Repeat the confirmed date/time or next step aloud before hanging up.',
        ],
      },
      {
        heading: '3. Immediate Wrap-Up Call Logging',
        explanation:
          'If a call is not logged in the CRM or call sheet, it never happened. Teammates on the next shift rely on your notes.',
        steps: [
          'Log 5 fields within 60 seconds of hanging up: Date/Time (US EST), Caller Name + Contact, Call Reason, Disposition (Resolved / Booked / Callback / Escalated), and Exact Next Step + Owner.',
          'Keep notes factual and scannable (2 short sentences max; never write emotional opinions).',
        ],
      },
    ],
    pts: [
      'Always ask permission before placing a caller on hold and check back if a hold exceeds 90 seconds.',
      'Use <b>warm transfers</b> (brief teammate first) instead of cold transfers.',
      'Sweep overnight voicemails at minute 1 of every shift.',
      'Complete call-log wrap-up immediately after hanging up while details are 100% accurate.',
    ],
    ex: 'An inbound caller asks about an existing service appointment. You verify their name and email, check the calendar, confirm their slot, offer a quick SMS reminder, and log a 2-line summary in HubSpot before taking the next call.',
    trap: 'Doing a "cold transfer" (dumping a caller onto another teammate with zero context) or waiting until the end of the shift to log calls from memory.',
    marketNote: 'Late-2026 OnlineJobs.ph listings show a clear pay bump ($6 to $9/hr) for VAs who handle calm inbound support calls and warm booking alongside chat/email. Remember your boundary: inbound and warm calls YES, cold calling NO.',
    proofBuild: {
      title: '1-Page Inbound Call Script, Warm Transfer Checklist & Call-Log Sheet',
      folder: '03-portfolio-proofs/02-customer-support-and-appt/',
      filename: '2026-12-22_SUPPORT_Inbound-Call-Script-and-Log_v1',
      steps: [
        'Write a crisp 1-page Inbound Call Script covering Greeting, Verification, Hold Permission, Warm Transfer Handoff, Message-Taking, and Closing.',
        'Build a clean Google Sheets Call-Log template with columns: Date/Time (EST), Caller, Channel, Category (dropdown), Outcome (dropdown), Next Action, Owner, and Status.',
        'Populate 5 realistic mock inbound call rows to demonstrate clean, scannable notes.',
        'Save the PDF script + Sheet export into 03-portfolio-proofs/02-customer-support-and-appt/ and take the Mid-Course Exam (15 questions).',
      ],
      mentorGuide: {
        howToWork: [
          'Ask Antigravity to run a quick text-based mock inbound call roleplay (1 routine reschedule + 1 frustrated caller needing a warm transfer).',
          'Draft your 1-page script and 5 mock call-log rows, then paste them to Antigravity to check for concise, natural US-friendly phrasing.',
          'After saving your proof, open the Exam tab and take a 15-question Mid-Course Exam.',
        ],
        prompt:
          'Act as my VA Mentor for Day 7 (Inbound VoIP Phone Ops & Call Logging). Run 2 short mock inbound call scenarios with me (one routine appointment confirmation and one frustrated caller needing a warm transfer). Then review my 1-page Inbound Call Script and 5 Call-Log rows before I save them to 03-portfolio-proofs/02-customer-support-and-appt/.',
      },
    },
    q: [
      {
        q: 'What is the difference between a warm transfer and a cold transfer?',
        o: [
          'A warm transfer uses email instead of phone',
          'In a warm transfer, you brief your teammate on the caller name and issue before connecting the caller',
          'A cold transfer takes longer than a warm transfer',
          'A warm transfer skips verifying the caller identity',
        ],
        a: 1,
        why: 'Warm transfers save the customer from repeating themselves and make the company feel coordinated.',
      },
      {
        q: 'When should you log inbound call notes into the CRM or call tracker?',
        o: [
          'Immediately after the call ends while details are exact',
          'At the end of the week',
          'Only if the caller seemed angry',
          'Never, because calls are recorded',
        ],
        a: 0,
        why: 'Immediate wrap-up logging prevents forgotten commitments and ensures teammates see accurate account history right away.',
      },
      {
        q: 'What should you do if checking an account takes longer than 90 seconds while a caller is on hold?',
        o: [
          'Leave them on silent hold for 6 minutes until you finish',
          'Check back in briefly, thank them for waiting, and offer either 1 more minute or a guaranteed callback time',
          'Hang up and send an email later',
          'Transfer them to voicemail without telling them',
        ],
        a: 1,
        why: 'Brief hold check-ins show respect for the caller time and prevent irritated hang-ups.',
      },
    ],
    terms: [
      ['VoIP (Voice over IP)', 'A cloud phone system (RingCentral, Aircall, Dialpad) that places and receives business calls over the internet.', 'Using a laptop app with a US business phone number instead of a desk landline.'],
      ['Warm Transfer', 'Introducing the caller and summarizing their issue to a colleague before connecting the call.', 'Walking a visitor to the right office and introducing them instead of just pointing down the hall.'],
      ['Call Disposition', 'A standardized dropdown outcome tag logged after every call (e.g., Resolved, Callback Scheduled, Escalated, Voicemail).', 'Checking a neat outcome box on a clinic clip-board after each visit.'],
    ],
  },

  {
    u: 1,
    day: 'Day 8',
    date: 'Wed, Dec 23',
    track: 'SUPPORT_APPT',
    t: 'Warm appointment setting, qualification and no-show reduction',
    m: 60,
    tools: 'Calendly, Acuity, HubSpot, SMS/Email',
    tldr: 'Speed-to-lead, 3 simple qualification questions, and structured 24-hour + 2-hour reminders turn warm inquiries into showed-up booked calls.',
    whyItMatters:
      'Service businesses (agencies, clinics, coaches, home services, insurance) spend thousands of dollars on ads to get people to fill out an inquiry form, then lose half those leads because nobody follows up fast or reminds them before the call. Warm appointment setting has ZERO cold calling: you are simply helping interested prospects pick a time, confirming fit, and protecting the founder show-up rate.',
    deepDive: [
      {
        heading: '1. Speed-to-Lead & Friendly 3-Question Qualification',
        explanation:
          'When someone submits a form at 10:05 AM EST, they are thinking about their problem right now. Replying within 5 to 15 minutes doubles booking rates compared to replying 6 hours later.',
        steps: [
          'Acknowledge their exact inquiry in Line 1 ("Hi Sarah, thanks for reaching out about our onboarding audit").',
          'Ask 3 light, helpful qualification questions (either by reply or intake form): (1) Main goal, (2) Desired start timeline, (3) Any specific tool/budget fit required by the client.',
          'Offer 2 concrete time slots in their local timezone PLUS a 1-click Calendly link so booking takes 10 seconds.',
        ],
      },
      {
        heading: '2. The Polite 5-Touch Warm Follow-Up Cadence',
        explanation:
          'Busy prospects often mean to book but get pulled into a meeting. Stopping after 1 unanswered email leaves 60% of bookings on the table. A polite 7-day cadence stays helpful without feeling spammy.',
        steps: [
          'Day 0 (within 15 min): Friendly reply + 2 direct time slots + booking link.',
          'Day 1 & Day 3: Short 2-line check-in via email + quick warm SMS/call asking what window works best.',
          'Day 5 & Day 7: Answer the #1 common FAQ, then send a polite close-the-loop note ("Should I keep your inquiry open or circle back next month?"). Stop immediately on book or opt-out.',
        ],
      },
      {
        heading: '3. Protecting Show-Up Rates (No-Show Defense)',
        explanation:
          'A booked call that no-shows wastes 30 minutes of founder time. Three tiny automated or manual touches cut no-shows dramatically.',
        steps: [
          'Instant confirmation: Send calendar invite with clear title, Zoom link, and 2-line agenda.',
          '24-hour + 2-hour reminders: Short friendly reminder with a 1-click reschedule link (a rescheduled call beats a silent no-show every time).',
          '5-to-10-minute no-show rescue: If they are late, send a calm text/email with the direct Zoom link and a polite reschedule link.',
        ],
      },
    ],
    pts: [
      'Warm leads already raised their hand (form, DM, referral); keep tone consultative and helpful, never pushy.',
      'Always log every touch date and next-touch date inside the CRM.',
      'Stop any follow-up sequence immediately the moment a prospect books or says "not interested".',
      'Track both Booking Rate and Show-Up Rate weekly so clients see your direct ROI.',
    ],
    table: {
      h: ['Touch', 'Timing', 'Channel', 'Goal'],
      r: [
        ['Touch 1', 'Within 15 min', 'Email + SMS / Call', 'Thank them for inquiry + offer 2 direct booking slots'],
        ['Touch 2', 'Day 1 (+24h)', 'Email', 'Share helpful 1-line prep note + booking link'],
        ['Touch 3', 'Day 3', 'Warm Call / SMS', 'Quick friendly check-in; confirm best time window'],
        ['Touch 4', 'Day 5', 'Email', 'Answer #1 common FAQ + easy 1-click calendar link'],
        ['Touch 5', 'Day 7', 'Email', 'Polite close-the-loop ("Should I keep this open or check back later?")'],
      ],
    },
    ex: 'A prospect fills out a service inquiry form at 10:05 AM EST. By 10:12 AM EST, you send a warm personal reply offering two specific slots plus the Calendly link. Once booked, your 24h and 2h reminders keep show rates high, and if they miss by 5 minutes you send a calm reschedule text.',
    trap: 'Sending pushy sales copy, forgetting to include the prospect local time zone, or marking a lead dead after 1 unanswered message.',
    marketNote: 'Your Manulife experience (raising on-time follow-ups by 30% via Calendar + Calendly) maps directly to this track. Pair that real metric with a written 5-touch cadence proof sample.',
    proofBuild: {
      title: '5-Touch Warm Lead Follow-Up Cadence & No-Show Recovery Pack',
      folder: '03-portfolio-proofs/02-customer-support-and-appt/',
      filename: '2026-12-23_SUPPORT_Warm-Followup-Cadence_v1.pdf',
      steps: [
        'Draft all 5 short, natural warm follow-up messages (Day 0 to Day 7) for a sample US service business.',
        'Add 3 polite warm lead qualification questions to ask before booking.',
        'Write 3 appointment protection templates: Instant Booking Confirmation, 24h + 2h Reminder, and 10-Minute No-Show Recovery message.',
        'Save as a clean 2-page PDF inside 03-portfolio-proofs/02-customer-support-and-appt/.',
      ],
      mentorGuide: {
        howToWork: [
          'Pick a realistic US service niche (like a dental clinic, coaching firm, or home-service company) and draft your 5 short touches.',
          'Paste your sequence to Antigravity to remove any "salesy" buzzwords and make each message sound warm, concise, and human.',
          'Ask Antigravity to verify your 24h/2h reminder and no-show rescue messages before exporting to PDF.',
        ],
        prompt:
          'Act as my VA Mentor for Day 8 (Warm Appointment Setting & No-Show Reduction). Give me a realistic US service business scenario and review my 5-touch warm follow-up sequence, 3 qualification questions, and no-show recovery message so they sound natural, polite, and zero-pressure before I save them to 03-portfolio-proofs/02-customer-support-and-appt/.',
      },
    },
    q: [
      {
        q: 'What makes a prospect a "warm lead" instead of a "cold lead"?',
        o: [
          'They live in a warm climate',
          'They already showed interest by submitting a form, requesting info, or messaging the business',
          'You scraped their phone number from a public directory',
          'They already paid for a 1-year contract',
        ],
        a: 1,
        why: 'Warm leads opted in or inquired first, so follow-up feels helpful rather than intrusive.',
      },
      {
        q: 'A booked prospect does not show up 5 minutes into their scheduled Zoom call. Best VA action?',
        o: [
          'Delete their contact from the CRM immediately',
          'Send a calm, friendly check-in text/email with the direct Zoom link and an easy reschedule option',
          'Call them 10 times in a row',
          'Wait 3 days before following up',
        ],
        a: 1,
        why: 'People often lose track of time or misplace links. A helpful 5-minute nudge rescues meetings and preserves goodwill.',
      },
      {
        q: 'Why include a 1-click reschedule link inside your 24-hour appointment reminder?',
        o: [
          'To encourage prospects to cancel',
          'Because a clean early reschedule protects the founder calendar far better than a surprise no-show',
          'Because Calendly blocks emails without it',
          'To replace the Zoom meeting link',
        ],
        a: 1,
        why: 'Giving busy prospects an easy way to move a conflict frees up the founder slot early and keeps the deal alive.',
      },
    ],
    terms: [
      ['Speed-to-Lead', 'How quickly a team responds after a warm prospect submits an inquiry form.', 'Greeting a customer within 1 minute of walking into a showroom.'],
      ['Follow-Up Cadence', 'A planned multi-day sequence of polite touches across email, SMS, or calls to book a warm inquiry.', 'A scheduled series of check-in reminders so inquiries never slip through the cracks.'],
      ['No-Show Rate', 'The percentage of booked appointments where the prospect fails to attend.', 'Counting how many reserved restaurant tables stay empty on Friday night.'],
    ],
  },
];
