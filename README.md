CampusResource – College Lab & Seminar Hall Booking Portal

Repository: https://github.com/anchal-yaduvanshi2401/College-Lab-Seminar-Hall-Booking-Portal

A full-stack web application for browsing, filtering, and booking college laboratories, seminar halls, conference rooms, and auditoriums with server-side double-booking conflict prevention and role-based session authentication.

Features
User & Admin Authentication: Student/Faculty registration and login with bcryptjs password hashing and express-session (connect.sid httpOnly cookies), plus .env-configured Admin login.
Automatic Resource Seeding: Seeds 4 default campus resources on startup when the database is empty:
AI & ML Computer Lab (Lab, Capacity: 60, Projector + High-Speed Wi-Fi)
Main Seminar Hall (Seminar Hall, Capacity: 150, Audio System + AC + Stage)
Conference Room B (Conference Room, Capacity: 25, Smart Board + Video Conferencing)
Central Auditorium (Auditorium, Capacity: 400, Full AV Setup + Green Room)
Browse & Filter: Search resources by keyword, type, and minimum seating capacity, with live slot availability indicators.
Slot Booking & Conflict Prevention: Supports 3 daily slots (Morning 9AM-12PM, Afternoon 1PM-4PM, Evening 4PM-7PM). Server-side validation blocks duplicate Pending or Approved bookings for the same resource, date, and time slot (HTTP 409).
User Dashboard: View personal bookings with status badges (Pending, Approved, Rejected) and cancel Pending requests.
Admin Dashboard: View summary statistics, approve or reject pending booking requests, and add or delete resources.
Tech Stack
Backend: Node.js, Express.js (REST APIs)
Database: MongoDB (Mongoose ODM) with automatic mongodb-memory-server fallback when local MongoDB (127.0.0.1:27017) is unavailable
Authentication: express-session (connect.sid session cookies), bcryptjs
Frontend: HTML5, CSS3, Vanilla JavaScript (public/*)
Project Structure
text
├── server.js            # Express server, Mongoose models, seeding, auth & booking APIs
├── package.json         # Dependencies and start script
├── .env.example         # Environment variable template
└── public/
    ├── index.html       # Resource catalog, filters, and booking modal
    ├── login.html       # Student/Faculty registration & login, Admin login
    ├── dashboard.html   # User "My Bookings" & Admin Dashboard
    ├── style.css        # Responsive UI styles
    └── app.js           # Client-side Fetch API integration
Local Setup
Clone the repository and install dependencies:
bash
git clone https://github.com/anchal-yaduvanshi2401/College-Lab-Seminar-Hall-Booking-Portal.git
cd College-Lab-Seminar-Hall-Booking-Portal
npm install
Configure environment variables:
bash
cp .env.example .env
Start the server:
bash
npm start
Open http://localhost:3000 in your browser.
Verified End-to-End API Test Results (http://localhost:3000)
#	Endpoint / Check	Observed Result	Status
1	GET /api/resources (4 seeded resources)	status=200, count=4	PASS
2	POST /api/auth/register	status=201	PASS
3	POST /api/auth/login	status=200, connect.sid cookie issued	PASS
4	POST /api/bookings (create booking)	status=201	PASS
5	POST /api/bookings (duplicate slot conflict)	status=409	PASS
6	Admin POST /api/auth/login	status=200, connect.sid cookie issued	PASS
7	GET /api/admin/bookings	status=200	PASS
8	PATCH /api/admin/bookings/:id (Approve)	status=200	PASS
9	POST /api/resources (Add test resource)	status=201	PASS
10	DELETE /api/resources/:id (Cleanup test resource)	status=200	PASS
