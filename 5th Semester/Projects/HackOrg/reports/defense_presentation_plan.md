# Hack Org: Final Defense Presentation — Change Guide

**Base deck:** `HackOrg Web App & DBMS Project Defence.pdf` (12 slides)
**Target:** ~10 slides | 5 min presentation + 5 min Q&A
**Rule:** Minimal slide text. Say more, show less.

---

## Slide 1: Title — MINOR UPDATE

**Current:** "Defense: Web Application Programming & DBMS"
**Change:**
- Subtitle → **"Final Project Defense"**
- Add supervisors: **Er. Ramesh Prajapati, Er. Sunil Banmala**
- Add: **Khwopa College of Engineering, Dept. of Computer Engineering**
- Keep date, team names

---

## Slide 2: Problem Statement — KEEP AS IS

Already good. 4 clean bullets that match the proposal:
- Manual Inefficiency
- Logistic Frauds
- Judging Delay
- Communication Gaps

No changes needed.

---

## Slide 3: Introducing HACK ORG — DELETE

- This was a nice reveal slide for the initial presentation
- For the final defense, everyone already knows the project — skip it
- Saves ~15s of dead time

---

## Slide 4: HACK ORG Description — UPDATE TEXT

**Current:**
- Goal: Streamline registration, team formation, and event logistics
- Target Users: Organizers, Participants, Judges, and Mentors
- Value: Transitioning from manual coordination to automated management

**Change to:**
- **What it is:** A centralized platform for end-to-end hackathon management
- **What it does:** Registration, QR verification, email automation, mentorship, project submissions
- **Who it serves:** Organizers, Participants, Mentors (online, offline, hybrid)
- **Differentiator:** QR-based entitlement verification with audit trails — not covered by platforms like Devfolio

Keep the monitor mockup image.

---

## Slide 5: Objectives & Scope — UPDATE "Evaluation" COLUMN

**Current 4 columns:** Automation, Logistics, Evaluation, Scale

**Problem:** "Evaluation" says *"Centralize judging with live rubrics and leaderboards"* — this was NOT implemented.

**Change "Evaluation" to "Communication":**
- **Communication:** Automated bulk email via Resend API with CSV upload and rich editor

Keep the other 3 columns as-is — they accurately reflect what was built.

---

## Slide 6: Methodology — UPDATE TOOL NAMES

**Current:**
- Agile Model — "Iterative development focusing on MVP and sprint cycles" (correct)
- Version Control — "Github workflow for collaborative coding and code reviews"
- Task Management — "Notion and Git Projects used for Kanban-based progress tracking"

**Changes:**
- Version Control → **"GitLab with feature branching for collaborative development"** (proposal says GitLab, not GitHub)
- Task Management → **"Asana used for Kanban-based progress tracking"** (proposal says Asana, not Notion)
- Add a note: **"2 iterations: MVP (auth + registration) → full feature set"**

---

## Slide 7: System Architecture and Tech Stack — UPDATE LOGOS

**Current logos:** React, Next.js, Node.js, Prisma, Nodemailer, PostgreSQL, GitHub, Express.js, Postman, VS Code

**Changes:**
- Replace **Nodemailer** logo with **Resend** (you use Resend API, not Nodemailer)
- Add **html5-qrcode** (or a generic QR icon)
- Add **TypeScript** logo
- Replace **GitHub** logo with **GitLab** (per proposal — you used GitLab for version control, GitHub for OAuth)
- Optional: Add a simple block diagram below the logos showing the 3-tier flow:
  ```
  Frontend (Next.js) → API (Express + Next API Routes) → DB (PostgreSQL + Prisma)
  ```

---

## Slide 8: Database Design (DBMS Focus) — UPDATE ENTITIES

**Current:**
- Data Entities: "Users, Teams, Projects, Rubrics, and Entitlements"

**Change "Data Entities" to:**
- **"User, Admin, Hackathon, Registration (with QR ID), Project, Entitlement, ParticipantEntitlement, Mentor"**

**Change "Optimization" text to:**
- "Prisma ORM with structured schema — type-safe queries, minimal redundancy"

Keep "Engine" (PostgreSQL) as-is.

Optional: Add the ER diagram (`img/HackOrg_ER.png`) as a visual on this slide.

---

## Slide 9: Key Features — MAJOR UPDATE

**Current 4 feature cards:**
- Secure Auth: Developer-centric login via GitHub (KEEP)
- Digital IDs: QR codes for seamless meal and entry verification (KEEP)
- Automated Judging: Rubric-based scoring with real-time results (NOT BUILT — REMOVE)
- Post-Event: Automated generation and mailing of digital certificates (NOT BUILT — REMOVE)

**Replace with 6 feature cards (keep the grid layout):**

| Card | Content |
|---|---|
| **Secure Auth** | GitHub OAuth for participants + Admin email/password with JWT |
| **QR Digital ID** | Auto-generated QR per participant; scan to verify & claim entitlements |
| **Hackathon Management** | Create events, join codes, approve/reject registrations |
| **Email Automation** | Bulk email via Resend API with CSV upload, rich editor, live preview |
| **Mentorship** | Mentor profiles with expertise tags, linked to hackathons |
| **Project Submission** | Teams submit repo/demo/video URLs; draft & submit workflow |

This is the most important change — it must reflect what was ACTUALLY built.

---

## Slides 10-11: System Modeling — KEEP, MINOR UPDATE

**Slide 10 (diagrams + descriptions):**
- Use Case, Data Flow, Sequence diagrams — all still valid
- **Change "Judging" reference** in Usecase description: "Defines actor interactions (e.g., Registration, QR Verification, Project Submission)"

**Slide 11 (context diagram):**
- This diagram is excellent and accurate — keep as-is
- Shows Participants, Organizers, Judges, Email Service Provider, GitHub Service

---

## NEW Slide (insert before Conclusion): Testing & Outcome

**Add a new slide between System Modeling and Conclusion:**

Title: **TESTING & OUTCOME**

**Left side — Testing table (use same blue card style):**

| Module | Status |
|---|---|
| Auth (OAuth + Admin) | Pass |
| Registration & Approval | Pass |
| QR Entitlements | Pass |
| Email Automation | Pass |

**Right side — Completion:**
- **11/16** planned features fully implemented
- Partial: Team Formation (40%), Certificate Generation (30%)
- Next phase: Online Judging, Leaderboard

---

## Slide 12: Conclusion — UPDATE ALL 3 BULLETS

**Current:**
- Impact: Enhanced transparency, reduced human error, and better UX
- Future scope: Multi-event support and integrated mentor-matching AI
- Summary: A robust solution for modernizing technical event management

**Change to:**
- **Built:** End-to-end hackathon management with secure dual-auth + QR verification
- **Result:** 11/16 features complete, all passing tests
- **Next:** Online Judging with leaderboards, Team Formation, Certificate Generation

Keep the handshake image or replace with "Thank you. Questions?"

---

## Summary of Changes

| Slide | Action |
|---|---|
| 1. Title | Add supervisors, change subtitle |
| 2. Problem | **No change** |
| 3. Introducing | **DELETE** |
| 4. Hack Org | Update to reflect what was built |
| 5. Objectives | Replace "Evaluation" with "Communication" |
| 6. Methodology | Fix: GitLab not GitHub, Asana not Notion |
| 7. Tech Stack | Replace Nodemailer→Resend, add TypeScript, add QR |
| 8. DB Design | Update entity list, mention Prisma |
| 9. Key Features | **Replace 2 of 4 cards** (judging & certificates → email & mentorship) |
| 10-11. System Modeling | Minor text fix only |
| NEW. Testing | **Add new slide** with test results + completion stats |
| 12. Conclusion | Update all 3 bullets to reflect actual outcomes |

**Final slide count: 12 (delete 1, add 1) = 12 slides**

---

## Q&A Cheat Sheet

**Q: Why no judging system?**
> Prioritized operational features needed before/during the event (QR, email, registration). Judging is top priority for next phase — architecture already supports it.

**Q: How is this different from Devfolio?**
> Devfolio = submission portal. Hack Org = full operations — QR verification, mentorship, automated comms, on-ground logistics.

**Q: How does QR prevent duplication?**
> Every claim is logged with timestamp + verifier ID. System checks history before allowing a claim. Duplicates are blocked and show who/when it was claimed.

**Q: Scalability?**
> PostgreSQL + Prisma connection pooling. Modular architecture — features scale independently. Next.js/Express proven at scale.

**Q: Security measures?**
> bcrypt (10 salt rounds), JWT tokens, CORS, role-based access, input validation, HTTP-only cookies.

**Q: Why two backends?**
> Next.js API routes for lightweight ops (auth callbacks). Express for heavy business logic (entitlements, email, registration). Clean separation of concerns.

**Q: Methodology?**
> Agile, 2 iterations. Iteration 1 = MVP (auth + registration). Iteration 2 = remaining features. Asana for tasks, GitLab with feature branching.

**Q: What did you learn?**
> Modular architecture enabled parallel development. TypeScript caught bugs early. User feedback shaped feature priority.
