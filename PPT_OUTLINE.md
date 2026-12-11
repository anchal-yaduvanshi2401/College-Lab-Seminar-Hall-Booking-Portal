# CampusResource – Viva Presentation Outline (11 Slides)

**Project:** CampusResource – College Lab & Seminar Hall Booking Portal
**Degree:** B.Tech in Computer Science and Engineering (AIML) — Session 2026–27
**Institution:** Hi-Tech Institute of Engineering and Technology, Ghaziabad (AKTU)
**Team:** Anchal Kumari (`2502201530012`) & Shreya Gupta (`2502201530078`)
**Supervisor:** Mr. Vikas Patel, Senior Associate and Head Instructor
**GitHub:** https://github.com/anchal-yaduvanshi2401/College-Lab-Seminar-Hall-Booking-Portal

---

1. **Title Slide** — Project title, team members & roll numbers, B.Tech CSE (AIML), Session 2026–27, HIET Ghaziabad, Supervisor (`Mr. Vikas Patel`), blank HOD block, GitHub URL.
2. **Problem Statement & Motivation** — Pain points of manual registers, spreadsheets, and email approvals (double bookings, no live availability, slow tracking).
3. **Objectives & Key Features** — Role-based access (Student/Faculty/Admin), `bcryptjs` + `express-session` auth, 4 seeded resources, `409` conflict prevention, User & Admin dashboards.
4. **System Architecture & Fallback MongoDB** — 3-tier flow (`public/` → `server.js` → MongoDB / `mongodb-memory-server` automatic fallback).
5. **Seeded Campus Resources** — 4 default resources: AI & ML Computer Lab (60), Main Seminar Hall (150), Conference Room B (25), Central Auditorium (400).
6. **Double-Booking Prevention & Admin Approval Workflow** — `POST /api/bookings` checks `Pending`/`Approved` records for `(resource, date, timeSlot)` → returns `HTTP 409`; Admin one-click Approve/Reject.
7. **Database Design / Schemas** — Mongoose collections: `User`, `Resource`, `Booking` with key fields and relationships.
8. **User & Admin Portal Workflows / UI Highlights** — Resource catalog + filters, Booking modal with live slot chips, My Bookings, Admin stats & resource CRUD (`[SCREENSHOT_PLACEHOLDER]`).
9. **End-to-End Testing & Verification Results** — All 10 verified API checks on `http://localhost:3000` (PASS).
10. **Limitations & Future Scope** — In-memory fallback persistence note, email notifications, recurring bookings, CSV/PDF reports.
11. **Conclusion, GitHub Repository & Live Demo / Q&A** — Summary, GitHub link, `http://localhost:3000`, and Q&A.
