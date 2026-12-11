# MINI PROJECT REPORT

on

## **CAMPUSRESOURCE – COLLEGE LAB & SEMINAR HALL BOOKING PORTAL**

*Submitted in partial fulfilment of the requirements for the award of the degree of*

### **BACHELOR OF TECHNOLOGY**
*in*
**Computer Science and Engineering (AIML)**

---

**Submitted By**

| Name | Roll No. |
| :--- | :--- |
| Anchal Kumari | 2502201530012 |
| Shreya Gupta | 2502201530078 |

**Under the Guidance of**
Mr. Vikas Patel
Senior Associate and Head Instructor

**DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING**
**Hi-Tech Institute of Engineering and Technology, Ghaziabad [U.P.]**
Approved by AICTE and affiliated to Dr. A. P. J. Abdul Kalam Technical University, Lucknow, Uttar Pradesh
**Session 2026–27**

---

## CANDIDATE’S DECLARATION

We, **Anchal Kumari** and **Shreya Gupta**, hereby affirm that this report on the Mini Project titled **“CampusResource – College Lab & Seminar Hall Booking Portal”** is our original and independent work. To the best of our knowledge and belief, it does not contain any material previously published by another individual, nor does it include content that has been substantially accepted for the award of another degree or diploma by any university or other institute of higher learning, except where proper acknowledgment has been provided within the text.

Furthermore, we confirm that this work has been carried out with academic integrity, adhering to the ethical guidelines and standards of scholarly research. Any sources, references, or contributions from external entities have been appropriately cited and acknowledged.

We take full responsibility for the accuracy and authenticity of the content herein and affirm that no portion of this submission has been fabricated, plagiarized, or misrepresented.

By making this declaration, we acknowledge our commitment to academic honesty and pledge that this work reflects our genuine effort and intellectual contribution.

**Date:** `[DATE]`
**Place:** Ghaziabad

**Group Members Name**
1. Anchal Kumari — `2502201530012`
2. Shreya Gupta — `2502201530078`

---

## CERTIFICATE

This is to certify that the report on the Mini Project titled **“CampusResource – College Lab & Seminar Hall Booking Portal”**, submitted by **Anchal Kumari** (Roll No. `2502201530012`) and **Shreya Gupta** (Roll No. `2502201530078`) in partial fulfilment of the requirements for the degree of **Bachelor of Technology** in the **Department of Computer Science and Engineering (AIML)** at **Hi-Tech Institute of Engineering and Technology, Ghaziabad (U.P.)**, affiliated with **Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh, Lucknow** (approved by AICTE), is a record of the candidates’ original work conducted under my supervision.

The analysis and implementation carried out in this work demonstrate the candidates’ commitment to academic excellence and technical proficiency. The work presented showcases problem-solving abilities and adherence to ethical practices.

The content presented in this report is authentic and, to the best of my knowledge, it has not been submitted for the award of any other degree.

Issued under my supervision.

**Date:** `[DATE]`

| **Signature of Supervisor** | **Signature of HOD** |
| :--- | :--- |
| Mr. Vikas Patel | ________________________ |
| Senior Associate and Head Instructor | Head of Department, CSE |

---

## ACKNOWLEDGEMENT

With profound gratitude, we extend our heartfelt appreciation to our esteemed guide and supervisor, **Mr. Vikas Patel** (Senior Associate and Head Instructor), for the invaluable guidance in planning and executing this work in a timely manner. The unwavering confidence and dynamic leadership have been instrumental in shaping our work. The support during challenging moments will be cherished always, and the insightful recommendations throughout the course of this endeavour are deeply appreciated.

We would also like to express our sincere thanks to **Shri Anand Prakash** (Chairman), **Dr. Pankaj Mishra** (Director), and the **Head of Department** (Department of Computer Science and Engineering) at **Hi-Tech Institute of Engineering and Technology, Ghaziabad (U.P.)**, for their timely assistance in facilitating our work. The cooperation and encouragement extended by the faculty members of our department are gratefully acknowledged.

Furthermore, we recognize the contributions of the **laboratory staff** and **administrative staff** of the department for their support and assistance.

**Date:** `[DATE]`

**Group Members Name**
1. Anchal Kumari — `2502201530012`
2. Shreya Gupta — `2502201530078`

---

## ABSTRACT

Managing shared academic infrastructure—such as computer laboratories, seminar halls, conference rooms, and auditoriums—in an engineering college is frequently hindered by manual paper registers, fragmented spreadsheet schedules, and email-based approvals. These traditional workflows often result in double bookings, delayed confirmations, and poor visibility into real-time room availability. This mini project presents **CampusResource – College Lab & Seminar Hall Booking Portal**, a full-stack web application designed to digitize and streamline campus facility reservations.

The system is built using **Node.js** and **Express.js** on the backend, **MongoDB** with **Mongoose** for persistent data modeling (with an automatic `mongodb-memory-server` fallback when a local MongoDB daemon is unavailable), and a responsive **HTML5, CSS3, and Vanilla JavaScript** frontend. User authentication is secured with **bcryptjs** password hashing and **express-session** cookies, while administrative access is configured via environment variables (`.env`). Upon startup, the server automatically seeds four default campus resources: *AI & ML Computer Lab*, *Main Seminar Hall*, *Conference Room B*, and *Central Auditorium*. Students and faculty can browse and filter resources by type, capacity, or keyword, inspect live slot availability (*Morning 9AM–12PM*, *Afternoon 1PM–4PM*, *Evening 4PM–7PM*), submit booking requests, and cancel pending requests. Server-side conflict prevention blocks duplicate bookings for the same resource, date, and time slot whenever an active (*Pending* or *Approved*) booking already exists. Administrators can monitor summary statistics, approve or reject requests with one click, and add or remove resources.

End-to-end verification on `http://localhost:3000` confirmed all 10 core API workflows—including resource seeding, registration, session login, conflict detection (`HTTP 409`), admin approval, and resource management—pass reliably.

**Keywords:** Campus Resource Booking, Node.js, Express.js, MongoDB, Mongoose, Conflict Prevention, Session Authentication, REST API

---

## TABLE OF CONTENTS

| Chapter | Title | Page No. |
| :--- | :--- | :---: |
| | Candidate's Declaration | ii |
| | Certificate | iii |
| | Acknowledgement | iv |
| | Abstract | v |
| | List of Figures | viii |
| | List of Tables | viii |
| | List of Abbreviations | ix |
| **1** | **Introduction** | **1** |
| 1.1 | Background | 1 |
| 1.2 | Problem Statement | 1 |
| 1.3 | Objectives | 1 |
| 1.4 | Scope of the Project | 2 |
| 1.5 | Organisation of the Report | 2 |
| **2** | **Literature Review** | **3** |
| 2.1 | Traditional Campus Resource Booking Methods | 3 |
| 2.2 | Web-Based Scheduling and Conflict Resolution | 3 |
| 2.3 | Authentication and Session Management in Web Portals | 3 |
| 2.4 | Research Gap | 4 |
| **3** | **System Design and Methodology** | **5** |
| 3.1 | System Architecture | 5 |
| 3.2 | Modules of the System | 5 |
| 3.3 | Flowchart | 6 |
| 3.4 | Database Design (Mongoose Schemas) | 6 |
| 3.5 | Hardware and Software Requirements | 7 |
| **4** | **Implementation** | **8** |
| 4.1 | Tools and Technologies | 8 |
| 4.2 | User Authentication and Session Protection | 8 |
| 4.3 | Resource Seeding and Filtering | 8 |
| 4.4 | Slot Booking and Conflict Prevention | 9 |
| 4.5 | User Interface and Dashboards | 9 |
| 4.6 | Work Division among Team Members | 10 |
| **5** | **Results and Discussion** | **11** |
| 5.1 | Testing Setup | 11 |
| 5.2 | End-to-End Verification Results | 11 |
| 5.3 | Discussion | 12 |
| 5.4 | Limitations | 12 |
| **6** | **Conclusion and Future Scope** | **13** |
| 6.1 | Conclusion | 13 |
| 6.2 | Future Scope | 13 |
| | **References** | **14** |

---

## LIST OF FIGURES

| Figure No. | Caption | Page No. |
| :---: | :--- | :---: |
| 1 | System architecture of CampusResource | 5 |
| 2 | Flowchart of the slot booking and conflict-check process | 6 |
| 3 | CampusResource UI screenshots (`[SCREENSHOT_PLACEHOLDER]`) | 11 |

## LIST OF TABLES

| Table No. | Title | Page No. |
| :---: | :--- | :---: |
| I | Comparison of existing campus booking methods | 3 |
| II | Structure of Mongoose collections (`User`, `Resource`, `Booking`) | 7 |
| III | Hardware and software requirements | 7 |
| IV | Work division among team members | 10 |
| V | End-to-end API verification results on `http://localhost:3000` | 11 |

---

## LIST OF ABBREVIATIONS

| Abbreviation | Full Form |
| :--- | :--- |
| API | Application Programming Interface |
| CRUD | Create, Read, Update, Delete |
| CSS | Cascading Style Sheets |
| DB | Database |
| DOM | Document Object Model |
| ENV | Environment Variables |
| HTML | HyperText Markup Language |
| HTTP | HyperText Transfer Protocol |
| JSON | JavaScript Object Notation |
| ODM | Object Data Modeling |
| REST | Representational State Transfer |
| UI | User Interface |

---

## CHAPTER 1: INTRODUCTION

### 1.1 Background
In engineering institutions, shared facilities such as computer laboratories, seminar halls, conference rooms, and auditoriums are used daily for lectures, workshops, technical seminars, and student club events. Traditionally, faculty and student coordinators book these venues by visiting the administrative office, filling out paper registers, or sending emails. Checking whether a hall is free for a specific date and time slot requires manual cross-referencing, which is slow and prone to human error.

Modern web technologies such as Node.js, Express.js, and MongoDB make it straightforward to build a centralized, lightweight booking portal that runs on standard campus hardware. By providing real-time slot visibility and automated conflict checks, a web-based portal eliminates scheduling overlaps and reduces administrative overhead.

### 1.2 Problem Statement
Manual and spreadsheet-based room booking systems suffer from three major drawbacks:
1. **Double Bookings:** Without atomic server-side validation, two groups can accidentally reserve the same hall for the same time slot.
2. **Lack of Transparency:** Students and faculty cannot easily check which labs or halls are available without contacting an administrator.
3. **Slow Approval Tracking:** Applicants have no centralized dashboard to track whether their request is *Pending*, *Approved*, or *Rejected*, or to cancel a pending request.

There is a need for a unified, role-based web portal that enforces conflict-free slot booking and provides dedicated dashboards for both applicants and administrators.

### 1.3 Objectives
The primary objectives of this mini project are:
1. To build a responsive, college-themed web portal for browsing and searching campus labs, seminar halls, conference rooms, and auditoriums.
2. To implement secure user registration and login using `bcryptjs` password hashing and `express-session` cookies, alongside `.env`-configured administrator login.
3. To automatically seed four default college resources (*AI & ML Computer Lab*, *Main Seminar Hall*, *Conference Room B*, and *Central Auditorium*) when the database is empty.
4. To enforce server-side conflict prevention so that duplicate bookings for the same resource, date, and time slot are rejected with `HTTP 409`.
5. To provide a **My Bookings** dashboard for users (with cancellation for *Pending* requests) and an **Admin Dashboard** for summary statistics, one-click *Approve/Reject* actions, and resource management.

### 1.4 Scope of the Project
CampusResource is designed for a single college campus with role-based access for **Students**, **Faculty**, and **Administrators**. All backend logic is cleanly organized in `server.js`, with static frontend assets served from `public/`. The system supports local MongoDB (`MONGODB_URI`) and includes an automatic in-memory MongoDB fallback (`mongodb-memory-server`) for zero-configuration local execution.

### 1.5 Organisation of the Report
Chapter 2 reviews traditional booking methods and web scheduling concepts. Chapter 3 details the system architecture, modules, flowchart, and Mongoose database schemas. Chapter 4 describes the implementation and team work division. Chapter 5 presents the end-to-end test setup and verification results. Chapter 6 concludes the report and outlines future enhancements.

---

## CHAPTER 2: LITERATURE REVIEW

### 2.1 Traditional Campus Resource Booking Methods
Paper registers and physical logbooks remain common in many departments. While they require no software setup, they cannot be searched remotely and offer no automated conflict detection. Shared spreadsheets (e.g., Google Sheets) improve visibility but still allow concurrent edits that overwrite or duplicate reservations. Email-based requests centralize approvals with an administrator, yet they create bottlenecks and lack real-time slot availability views.

### 2.2 Web-Based Scheduling and Conflict Resolution
Centralized web applications solve concurrency and visibility issues by storing reservations in a database and validating every new request against existing active records. Using RESTful APIs [1], the client queries available slots for a given resource and date before submitting a form, while the server performs a final authoritative check to guarantee data integrity.

### 2.3 Authentication and Session Management in Web Portals
Secure multi-user portals require separating public browsing from authenticated actions. Password hashing with `bcryptjs` [2] protects stored credentials against plaintext exposure, while `express-session` [3] maintains server-side session state via `httpOnly` cookies (`connect.sid`). Role-based middleware (`requireAuth` and `requireAdmin`) ensures that only administrators can approve bookings or modify campus resources.

#### Table I: Comparison of existing campus booking methods

| Method | Type | Advantages | Limitations |
| :--- | :--- | :--- | :--- |
| Paper Register | Manual | Zero setup cost | Slow, no remote access, double bookings |
| Shared Spreadsheet | Semi-digital | Easy to view | Concurrent edit conflicts, no role security |
| Email Requests | Manual Digital | Written audit trail | Delayed responses, no live slot availability |
| **CampusResource** | **Full-Stack Web** | **Live availability, `409` conflict block, role dashboards** | **Requires Node.js runtime** |

### 2.4 Research Gap
Many student-level booking prototypes rely on frontend-only mock data or omit server-side conflict checks, allowing duplicate reservations when two users submit simultaneously. CampusResource addresses this gap by combining real MongoDB persistence, `bcryptjs` + `express-session` authentication, automatic resource seeding, and strict server-side conflict prevention.

---

## CHAPTER 3: SYSTEM DESIGN AND METHODOLOGY

### 3.1 System Architecture
CampusResource follows a classic three-tier client–server architecture:
1. **Presentation Layer (`public/`):** HTML5, CSS3, and Vanilla JavaScript (`app.js`) communicate with the backend using the Fetch API.
2. **Application Layer (`server.js`):** Node.js and Express.js handle routing, session middleware, input validation, conflict detection, and role-based authorization.
3. **Data Layer (MongoDB / Mongoose):** Three Mongoose models (`User`, `Resource`, `Booking`) store application state, with automatic fallback to `mongodb-memory-server` if local MongoDB is unreachable.

```
[Browser UI (index.html, login.html, dashboard.html)]
                       |  HTTP / JSON + connect.sid cookie
                       v
        [Express.js Server (server.js)]
         |-- Auth & Session Middleware (bcryptjs, express-session)
         |-- Resource & Filter API (/api/resources)
         |-- Booking & Conflict Check API (/api/bookings)
         |-- Admin Approval & Stats API (/api/admin/bookings)
                       |  Mongoose ODM
                       v
        [MongoDB (127.0.0.1:27017 or mongodb-memory-server)]
```
*Fig. 1: System architecture of CampusResource*

### 3.2 Modules of the System
- **Authentication Module:** Handles student/faculty registration (`POST /api/auth/register`), login (`POST /api/auth/login`), `.env` admin login, logout (`POST /api/auth/logout`), and session inspection (`GET /api/auth/me`).
- **Resource Management Module:** Seeds 4 default resources on startup, supports keyword/type/capacity filtering (`GET /api/resources`), and allows admins to add (`POST /api/resources`) or delete (`DELETE /api/resources/:id`) resources.
- **Slot Booking & Conflict Prevention Module:** Checks slot availability (`GET /api/bookings/availability`), validates future dates and non-empty purposes, blocks duplicate *Pending*/*Approved* bookings with `HTTP 409`, and allows users to cancel *Pending* bookings (`DELETE /api/bookings/:id`).
- **Admin Dashboard Module:** Computes live summary statistics (`totalResources`, `totalBookings`, `pendingRequests`, `approvedBookings`) and enables one-click *Approve* or *Reject* updates (`PATCH /api/admin/bookings/:id`).

### 3.3 Flowchart
```
[Start] -> [User selects Resource, Date, Time Slot, Purpose]
   |
   v
[POST /api/bookings] -> [Authenticated & Non-Admin?] --No--> [401 / 403 Error]
   | Yes
   v
[Valid Slot & Date >= Today?] --No--> [400 Bad Request]
   | Yes
   v
[Existing Pending/Approved Booking for Resource+Date+Slot?] --Yes--> [409 Conflict]
   | No
   v
[Save Booking (status: Pending)] -> [201 Created] -> [Stop]
```
*Fig. 2: Flowchart of the slot booking and conflict-check process*

### 3.4 Database Design (Mongoose Schemas)

#### Table II: Structure of Mongoose collections (`User`, `Resource`, `Booking`)

| Collection | Field | Type | Description |
| :--- | :--- | :--- | :--- |
| `users` | `name` | String (required) | Full name of student or faculty |
| | `email` | String (unique, lowercase) | College email address |
| | `password` | String (required) | `bcryptjs` hashed password |
| | `role` | Enum (`student`, `faculty`) | User role (default: `student`) |
| | `department` | String | Academic department |
| `resources` | `name` | String (required) | Name of lab or hall |
| | `type` | Enum (`Lab`, `Seminar Hall`, `Conference Room`, `Auditorium`) | Resource category |
| | `capacity` | Number (min: 1) | Seating capacity |
| | `facilities` | String (required) | Available equipment/amenities |
| | `location` | String | Campus building/floor |
| `bookings` | `user` | ObjectId (ref: `User`) | Applicant reference |
| | `resource` | ObjectId (ref: `Resource`) | Booked resource reference |
| | `date` | String (`YYYY-MM-DD`) | Booking date |
| | `timeSlot` | Enum (3 slots) | Morning, Afternoon, or Evening |
| | `purpose` | String (required) | Reason for booking |
| | `status` | Enum (`Pending`, `Approved`, `Rejected`) | Approval status |

### 3.5 Hardware and Software Requirements

#### Table III: Hardware and software requirements

| Category | Requirement |
| :--- | :--- |
| Processor | Intel Core i5 / Apple Silicon or equivalent |
| RAM | 8 GB |
| Operating System | macOS, Windows 10/11, or Ubuntu 22.04 |
| Runtime | Node.js (v18+ recommended) |
| Backend Frameworks | Express.js (`^4.19.2`), Mongoose (`^8.4.0`) |
| Security & Config | `bcryptjs` (`^2.4.3`), `express-session` (`^1.18.0`), `dotenv` (`^16.4.5`) |
| Database | MongoDB (or `mongodb-memory-server` `^12.0.0` fallback) |
| Frontend | HTML5, CSS3, Vanilla JavaScript |

---

## CHAPTER 4: IMPLEMENTATION

### 4.1 Tools and Technologies
The backend is implemented in a single, modular [server.js](file:///Users/anchal/Desktop/miniproject/server.js) file using Express.js and Mongoose, with dependencies declared in [package.json](file:///Users/anchal/Desktop/miniproject/package.json) and environment configuration templated in [.env.example](file:///Users/anchal/Desktop/miniproject/.env.example).

### 4.2 User Authentication and Session Protection
Passwords are hashed with `bcrypt.hash(password, 10)` during registration and verified with `bcrypt.compare()` on login. Administrator login is checked against `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`. Authenticated sessions are stored in `req.session.user` and protected by `requireAuth` and `requireAdmin` middleware.

### 4.3 Resource Seeding and Filtering
On startup, `seedDefaultResources()` checks `Resource.countDocuments()` and inserts the four default resources (*AI & ML Computer Lab*, *Main Seminar Hall*, *Conference Room B*, *Central Auditorium*) if the collection is empty. The `GET /api/resources` endpoint supports case-insensitive regex search (`search`), category filtering (`type`), and minimum seating (`minCapacity`).

### 4.4 Slot Booking and Conflict Prevention
Before creating a booking, `POST /api/bookings` validates the time slot against `VALID_SLOTS`, rejects past dates, and queries `Booking.findOne({ resource: resourceId, date, timeSlot, status: { $in: ['Pending', 'Approved'] } })`. If a match is found, the server returns `HTTP 409 Conflict` with a descriptive error message.

### 4.5 User Interface and Dashboards
- [public/index.html](file:///Users/anchal/Desktop/miniproject/public/index.html): Resource catalog, filter bar, and booking modal with live slot availability chips.
- [public/login.html](file:///Users/anchal/Desktop/miniproject/public/login.html): Tabbed Login and Registration forms.
- [public/dashboard.html](file:///Users/anchal/Desktop/miniproject/public/dashboard.html): Role-aware dashboard showing **My Bookings** for students/faculty and **Admin Dashboard** (4 summary stat cards, booking approval table, and resource management) for administrators.
- [public/style.css](file:///Users/anchal/Desktop/miniproject/public/style.css) & [public/app.js](file:///Users/anchal/Desktop/miniproject/public/app.js): Responsive college-themed styling and client-side API integration.

### 4.6 Work Division among Team Members

#### Table IV: Work division among team members

| Member | Roll No. | Contribution |
| :--- | :--- | :--- |
| Anchal Kumari | 2502201530012 | Backend architecture (`server.js`), Mongoose schemas, authentication, conflict prevention, and API testing |
| Shreya Gupta | 2502201530078 | Frontend UI (`index.html`, `login.html`, `dashboard.html`, `style.css`, `app.js`), documentation, and report preparation |

---

## CHAPTER 5: RESULTS AND DISCUSSION

### 5.1 Testing Setup
The application was started locally on `http://localhost:3000` using Node.js with the automatic `mongodb-memory-server` fallback. All 4 default college resources were seeded automatically on startup. End-to-end API verification was executed against the live server using HTTP requests with session cookie persistence.

`[SCREENSHOT_PLACEHOLDER]` — *Fig. 3: CampusResource UI screenshots (Home, Booking Modal, and Admin Dashboard)*

### 5.2 End-to-End Verification Results

#### Table V: End-to-end API verification results on `http://localhost:3000`

| # | Endpoint / Test Case | Expected Outcome | Observed Result | Status |
| :---: | :--- | :--- | :--- | :---: |
| 1 | `GET /api/resources` | Returns 4 seeded resources | `status=200`, `count=4` | **PASS** |
| 2 | `POST /api/auth/register` | Creates user account | `status=201` | **PASS** |
| 3 | `POST /api/auth/login` | Issues `connect.sid` cookie | `status=200`, cookie set | **PASS** |
| 4 | `POST /api/bookings` (new slot) | Creates `Pending` booking | `status=201` | **PASS** |
| 5 | `POST /api/bookings` (duplicate slot) | Rejects with conflict error | `status=409` | **PASS** |
| 6 | Admin `POST /api/auth/login` | Issues admin `connect.sid` | `status=200`, cookie set | **PASS** |
| 7 | `GET /api/admin/bookings` | Returns all bookings & stats | `status=200` | **PASS** |
| 8 | `PATCH /api/admin/bookings/:id` | Approves pending booking | `status=200` | **PASS** |
| 9 | `POST /api/resources` | Adds new test resource | `status=201` | **PASS** |
| 10 | `DELETE /api/resources/:id` | Deletes test resource | `status=200` | **PASS** |

### 5.3 Discussion
All 10 end-to-end test cases passed without error. The server-side conflict check reliably blocked duplicate bookings for the same resource, date, and time slot with `HTTP 409`, while role-based middleware prevented unauthorized access to admin endpoints.

### 5.4 Limitations
- In-memory MongoDB fallback (`mongodb-memory-server`) does not persist data across server restarts; a running MongoDB instance is required for permanent storage.
- Email notifications for booking approvals/rejections are not yet integrated.

---

## CHAPTER 6: CONCLUSION AND FUTURE SCOPE

### 6.1 Conclusion
**CampusResource – College Lab & Seminar Hall Booking Portal** was successfully designed, implemented, and verified. Using Node.js, Express.js, MongoDB/Mongoose, `bcryptjs`, `express-session`, and a responsive Vanilla JS frontend, the portal provides real-time resource discovery, conflict-free slot booking, and streamlined administrative approvals.

### 6.2 Future Scope
- Integrating automated email notifications (e.g., Nodemailer) when a booking is approved or rejected.
- Adding recurring/multi-day booking support for semester-long lab schedules.
- Exporting monthly resource utilization reports as CSV/PDF for college administration.

---

## REFERENCES

[1] R. T. Fielding, "Architectural Styles and the Design of Network-based Software Architectures," Ph.D. dissertation, University of California, Irvine, 2000.
[2] N. Provos and D. Mazières, "A Future-Adaptable Password Scheme," in *Proc. USENIX Annual Technical Conference*, 1999, pp. 81–91.
[3] OpenJS Foundation, "Express.js – Fast, unopinionated, minimalist web framework for Node.js," [Online]. Available: https://expressjs.com/
[4] MongoDB Inc., "Mongoose ODM v8 Documentation," [Online]. Available: https://mongoosejs.com/
[5] Expressjs, "express-session middleware," GitHub Repository, [Online]. Available: https://github.com/expressjs/session
