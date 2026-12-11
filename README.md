# eSahayak — Company Registration Tracker

A customer-facing SaaS legal-tech web application built for the **eSahayak Product Engineer Internship** take-home assignment.

> **Demo Notice:** All customer, order, advisor, document, and timeline data in this application is **fictional demo data** persisted locally in your browser via `localStorage`. All timelines and registration stages are **illustrative examples only** and do not represent live government integrations or guaranteed statutory timelines.

---

## 1. Problem & Objective

Customers purchasing company registration services often face a **"post-payment black box"**:
- They do not know what stage their order is actually in.
- Generic statuses like *"In Processing"* fail to explain who is acting next or why something is delayed.
- Missing or rejected documents cause silent stalls without clear remediation steps.

**eSahayak – Company Registration Tracker** solves this by giving founders complete visibility across an 8-stage registration journey, plain-English status explanations (*"What's happening now?"*), actionable document feedback, direct advisor updates, and self-serve pending actions.

---

## 2. Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom`)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Persistence:** Browser `localStorage` (`esahayak_registration_tracker_v1`)

---

## 3. Application Pages & Implemented Features

1. **Dashboard (`/dashboard`)**
   - Personalized greeting (`Good morning, Rahul!`), customer & order profile (`ESA-2027-00124`), service name (`Private Limited Company Registration`), and assigned professional (`Priya Sharma`).
   - Overall progress indicator (`35% (illustrative)` baseline, dynamically updated as tasks/documents are completed), current stage summary, and clearly labeled illustrative completion estimate.
   - Interactive 8-stage snapshot strip, Pending Actions widget, and Recent Updates feed.

2. **Registration Tracker (`/tracking`)** *(Core Feature)*
   - Prominent **"What's happening now?"** clarity banner explaining active work in plain English.
   - Four structured transparency blocks:
     - **What has happened?**
     - **What happens next?**
     - **Is customer action required?** (with direct link to resolve blockers)
     - **Are there any delays?** (explicit hold-risk alert when documents need attention)
   - Interactive **8-stage vertical timeline** (`Order Placed` → `Document Collection` → `Document Verification` → `Professional Review` → `Application Preparation` → `Government Filing` → `Application Processing` → `Registration Completed`) with per-stage status, description, timestamp, responsible person, and stage-specific updates.
   - Built-in **Demo Stage Simulator** (`Simulate Next Stage` / `Reset`) to preview stages 4–8 up to 100%.

3. **Document Centre (`/documents`)**
   - Tracks required documents across **Director KYC**, **Registered Office**, and **Declarations**.
   - Supports all five statuses: `Required`, `Uploaded`, `Under Review`, `Verified`, and `Changes Required`.
   - Displays inline comments from Priya Sharma (e.g., why the utility bill needs replacement).
   - Working file upload & document replacement modal (drag-and-drop, format/size validation, optional customer note, plus a one-click *Attach Sample Demo PDF* helper for fast evaluation).

4. **Professional Updates (`/updates`)**
   - Filterable chronological feed (`Advisor Notes`, `Document Checks`, `Order Milestones`, `My Messages`).
   - Simulated customer messaging composer with quick-reply templates and automatic contextual reply from Priya Sharma persisted in `localStorage`.

5. **Pending Actions (`/actions`)**
   - Structured customer task list covering all four operational task types:
     - Upload missing & updated office documents (links to `/documents` and auto-completes once resolved)
     - Respond to Priya Sharma's DIN query (interactive modal)
     - Verify business information & share split (interactive modal)
     - Review preliminary application summary (interactive confirmation modal)

6. **Support & Advisor (`/support`)**
   - Assigned advisor details card (`Priya Sharma`, availability, illustrative response SLA).
   - Validated support query submission form that generates a ticket ID (`TKT-XXXX`) and logs into both ticket history and activity updates.
   - Searchable FAQ accordion.

7. **Product Case Study & Metrics (`/metrics`)**
   - In-app view presenting the customer journey, three proposed success metrics, and the 4-week measurement plan.

8. **Cross-Cutting UX**
   - Interactive **Notifications bell** in the top bar with unread badge, click-to-navigate, and mark-all-read.
   - **Reset Demo** control in the header to restore the clean 35% Stage 3 baseline anytime.

---

## 4. Customer Journey Explanation

`Order Placement → Document Collection → Verification → Professional Review → Application Preparation → Government Filing → Processing → Completion`

| Stage | Primary Owner | Customer Anxiety Addressed | How the Tracker Solves It |
| :--- | :--- | :--- | :--- |
| **1. Order Placed** | eSahayak Onboarding | *"Did my order go through? Who is handling it?"* | Immediately displays Order ID (`ESA-2027-00124`) and assigns Priya Sharma. |
| **2. Document Collection** | Customer | *"Which files do I actually need to send?"* | Categorized checklist with accepted formats and size limits. |
| **3. Document Verification** | Assigned Advisor | *"Why is verification taking time?"* | Shows per-document statuses (`Verified`, `Changes Required`) with exact fix comments. |
| **4. Professional Review** | Assigned Advisor | *"What happens after I upload everything?"* | Business info verification & DIN check prevent avoidable drafting errors. |
| **5. Application Preparation** | Drafting Team | *"Are my company name and director details right?"* | Pre-filing summary confirmation gives founders confidence before submission. |
| **6. Government Filing** | Filing Desk | *"Has my application actually been submitted?"* | Explicit stage milestone and timestamp record filing submission (illustrative). |
| **7. Application Processing** | External Registry & Advisor | *"Why is it stuck in processing?"* | Explains external examination clearly and surfaces any query into Pending Actions. |
| **8. Registration Completed** | Priya Sharma & Team | *"Where are my final documents?"* | Archives final deliverables in the Document Centre for post-incorporation access. |

---

## 5. Product Decisions & Assumptions

1. **Plain-English Status Over Legal Jargon:** Instead of showing opaque status codes, the tracker centers on *"What's happening now?"* and splits status into 4 direct questions every founder asks.
2. **Proactive Blocker Surfacing:** Documents marked `Changes Required` or `Required` surface directly inside `/tracking` delay indicators, `/dashboard` pending alerts, and `/documents` priority sorting so customers never miss what is blocking progress.
3. **Closed-Loop Task Resolution:** Completing tasks in `/actions` or replacing documents in `/documents` automatically recalculates progress, updates the activity feed, and clears customer-action flags across the entire app.
4. **Honest Illustrative Estimates:** Every timeline, date, and metric target is explicitly labeled as illustrative or proposed—never claiming live MCA integration or guaranteed government turnaround times.
5. **LocalStorage Persistence with Instant Reset:** Evaluators can test realistic multi-step workflows across refreshes and click **Reset Demo** in one click to return to the initial 35% state.

---

## 6. Success Metrics & Four-Week Measurement Plan

> **Important:** The targets below are **proposed product targets** used to evaluate this experience—not actual historical company performance.

### Proposed Success Metrics

1. **Order Completion Rate**
   - **Formula:** `Completed Orders / Total Eligible Orders × 100`
   - **Proposed Target:** Improve by **10%** against baseline.
2. **Document Submission Time**
   - **Formula:** `Average time between order placement and submission of all required documents`
   - **Proposed Target:** Reduce by **20%**.
3. **On-Time Milestone Rate**
   - **Formula:** `Milestones completed within expected timelines / Total milestones due × 100`
   - **Proposed Target:** At least **85%**.

### Four-Week Measurement Plan

- **Week 1 — Establish Baseline:** Instrument order creation, first upload, full document clearance, and stage-transition timestamps. Record baseline Completion Rate, Document Submission Time, and On-Time Milestone Rate.
- **Week 2 — Identify Bottlenecks:** Analyze stage-by-stage drop-offs (especially Stage 2 → Stage 3), common document rejection causes, and status-inquiry support ticket volume.
- **Week 3 — Introduce Improvements:** Deploy the *"What's happening now?"* tracker explainer, inline per-document rejection comments, and action-linked navigation nudges.
- **Week 4 — Compare Results:** Compare Week 3–4 cohort performance against Week 1 baseline targets (+10% completion, -20% submission time, ≥85% on-time milestones) and review reductions in repetitive status-check tickets.

---

## 7. Project Folder Structure

```text
├── index.html
├── package.json
├── vite.config.ts
├── README.md
└── src/
    ├── App.tsx                     # Route definitions (/dashboard, /tracking, /documents, /updates, /actions, /support, /metrics)
    ├── main.tsx                    # React entry point
    ├── index.css                   # Tailwind v4 & legal-tech design tokens
    ├── types/
    │   └── tracker.ts              # TypeScript interfaces for stages, docs, updates, actions, tickets
    ├── data/
    │   ├── initialData.ts          # Consistent illustrative demo state (Order ESA-2027-00124)
    │   └── metricsData.ts          # Success metrics, 4-week plan & FAQ content
    ├── context/
    │   └── TrackerContext.tsx      # Shared state management & LocalStorage persistence
    ├── components/
    │   ├── AppLayout.tsx           # Responsive Navy/White sidebar, topbar, notifications & toasts
    │   └── StatusBadge.tsx         # Reusable Document, Stage & Priority pills
    └── pages/
        ├── DashboardPage.tsx       # /dashboard
        ├── TrackingPage.tsx        # /tracking
        ├── DocumentsPage.tsx       # /documents
        ├── UpdatesPage.tsx         # /updates
        ├── ActionsPage.tsx         # /actions
        ├── SupportPage.tsx         # /support
        └── MetricsPage.tsx         # /metrics
```

---

## 8. Commands to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Type-check & create production build
npm run build

# 4. Run linter
npm run lint
```

---

## 9. Screenshots of Major Pages

Captured in `docs/screenshots/`:
- `docs/screenshots/01-dashboard.png` — Overview Dashboard (`/dashboard`)
- `docs/screenshots/02-tracking.png` — Registration Tracker & 8-Stage Timeline (`/tracking`)
- `docs/screenshots/03-documents.png` — Document Centre (`/documents`)
- `docs/screenshots/04-actions.png` — Pending Customer Actions (`/actions`)
- `docs/screenshots/05-updates.png` — Professional Updates & Messaging (`/updates`)
- `docs/screenshots/06-support.png` — Support & Help Desk (`/support`)
- `docs/screenshots/07-metrics.png` — Success Metrics & 4-Week Plan (`/metrics`)

---

## 10. Short Demo Script (2–3 Minutes)

1. **Start on `/dashboard`:** Point out *"Good morning, Rahul!"*, Order `ESA-2027-00124`, `35% (illustrative)` progress, Priya Sharma's assignment, and the pending blockers.
2. **Open `/tracking`:** Highlight **"What's happening now?"** and the four clarity cards (*What has happened?*, *What happens next?*, *Is customer action required?*, *Are there any delays?*). Click through Stages 1–4 to show per-stage timestamps, ownership, and updates.
3. **Fix Documents in `/documents`:** Show Priya's comment on the outdated Utility Bill (`Changes Required`). Click **Replace Document** → **Attach Sample Demo PDF** → **Submit Replacement**, and repeat for **Property Owner NOC** (`Required`). Notice progress and pending action `act-1` update automatically.
4. **Resolve Tasks in `/actions`:** Complete the DIN query, verify business info, and review the preliminary application summary.
5. **Communicate in `/updates` & `/support`:** Send a quick message to Priya Sharma (watch the simulated advisor reply arrive) and submit a sample support ticket.
6. **Preview Stage Progression & Persistence:** Return to `/tracking`, click **Simulate Next Stage**, refresh the browser to confirm `localStorage` persistence, and click **Reset Demo** to restore the 35% starting state.
