# EventBook — Event Ticket Booking System

A full-stack **Event Ticket Booking System** built with **Test-Driven Development (TDD)**, clean SOLID architecture, a file-backed **SQLite** database, **JWT authentication**, and a **React + Tailwind CSS** single-page application styled with a minimal slate-neutral palette.

---

## Features

### Backend REST API (`backend/`)
- **Authentication & RBAC**: User registration, login, password hashing (`bcryptjs`), and JWT bearer tokens (`user` and `admin` roles).
- **Event Management**:
  - Admin-only event creation, update, deletion, and seat additions (`POST /api/events/:id/add-seats`).
  - Unique `eventCode` enforcement (HTTP `409 Conflict` on duplicates).
  - Upcoming events listing (`GET /api/events`) and multi-criteria search (`GET /api/events/search` by `name`, `venue`, `category`, `startDate`, `endDate`, `minPrice`, `maxPrice`).
- **Ticket Bookings & Cancellations**:
  - Atomic SQLite transactions for booking (`POST /api/events/:id/book`) and cancellation (`POST /api/bookings/:id/cancel`).
  - Enforces whole-number ticket counts (`>= 1` and `<= seatsAvailable`), blocks booking past events, records `totalPrice` at booking time, prevents cancelling other users' bookings (`403`), and prevents double cancellation (`400`).

### Frontend SPA (`frontend/`)
- **Slate-Neutral Design System**:
  - Primary Ink / Actions: `#111827`
  - Secondary Dark / Hover: `#374151`
  - Muted Metadata: `#6B7280`
  - Input Borders / Dividers: `#D1D5DB`
  - Card Borders / Pills: `#E5E7EB`
  - Page Canvas: `#F9FAFB`
- **Views**:
  - **Sign In / Register** with quick Demo User & Demo Admin fills.
  - **Upcoming Events** with multi-filter search bar and interactive booking modal (auto-disables **Book** when sold out or started).
  - **My Bookings** with live ticket status and one-click cancellation before event start.
  - **Admin Studio** for creating, editing, deleting events, and adding seats.

---

## Local Setup & Running

### Prerequisites
- Node.js `v20+`
- npm `v10+`

### 1. Backend Setup
```bash
cd backend
npm install
npm run build
npm start
```
The API server starts on `http://localhost:5000`, initializes `backend/data/eventbook.db`, and seeds sample upcoming events plus demo accounts:
- **Demo User**: `user@eventbook.com` / `User@123`
- **Demo Admin**: `admin@eventbook.com` / `Admin@123`

To run the backend in watch mode:
```bash
cd backend
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser. Vite proxies `/api/*` requests to `http://localhost:5000`.

### 3. Running Tests
```bash
cd backend
npm test
npm run test:coverage
```
See [TEST_REPORT.md](./TEST_REPORT.md) for the full test suite and coverage breakdown.

---

## API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login and receive JWT |
| `GET` | `/api/events` | Authenticated | List upcoming events |
| `GET` | `/api/events/search` | Authenticated | Search/filter upcoming events |
| `POST` | `/api/events` | Admin | Create a new event |
| `PUT` | `/api/events/:id` | Admin | Update event details |
| `DELETE` | `/api/events/:id` | Admin | Delete an event |
| `POST` | `/api/events/:id/book` | Authenticated | Book tickets for an event |
| `POST` | `/api/events/:id/add-seats` | Admin | Add seats to an event |
| `GET` | `/api/bookings/me` | Authenticated | List logged-in user's bookings |
| `POST` | `/api/bookings/:id/cancel` | Owner | Cancel a confirmed booking |

---

## Screenshots

### Admin Studio & Slate-Neutral UI
![Admin Studio](./screenshots/admin-studio.png)

---

## My AI Usage

### AI Tools Used
- **Antigravity (Google DeepMind Agentic IDE)** — used as an AI pair programmer throughout design, TDD implementation, frontend styling, and browser verification.

### How I Used AI
- **Architecture & Planning**: Collaborated with Antigravity to structure the backend into clean SOLID layers (`routes`, `controllers`, `services`, `repositories`, `db`) and design the SQLite schema with foreign-key constraints and atomic transactions.
- **Test-Driven Development (Red-Green-Refactor)**: Followed a strict TDD workflow where Vitest + Supertest integration tests were written and verified failing (`RED`) before implementing each backend module (`GREEN`), committed step-by-step with `Co-authored-by` trailers.
- **Frontend Implementation**: Used Antigravity to scaffold the React + TypeScript + Tailwind CSS SPA strictly adhering to the 6-color slate palette (`#111827` to `#F9FAFB`) from the reference design.
- **End-to-End Verification**: Ran automated backend coverage checks and verified the live full-stack UI (login, ticket booking, seat decrement, My Bookings, and Admin Studio) in an automated browser session.

### Reflection on AI Impact
Using an AI coding assistant accelerated boilerplate setup and helped catch subtle edge cases early (such as route ordering for `/api/events/search` before `/:id`, atomic SQLite transactions for concurrent seat updates, and strict integer ticket validation). Maintaining a strict Red-Green-Refactor commit discipline ensured every AI-assisted implementation was verified against clear specifications before moving forward.
