# EventBook — Event Ticket Booking System

A full-stack **Event Ticket Booking System** built with **Test-Driven Development (TDD)**, clean SOLID architecture, a file-backed **SQLite** database, **JWT authentication**, and a **React + Tailwind CSS** single-page application.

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
- **Design System**: Warm ivory canvas (`#FBF6ED`), near-black typography (`#111110`), vivid orange accents (`#FF4D00`), and soft peach highlights (`#FCECE3`), pairing `Archivo Black` display headings with `Inter` body text.
- **Views**:
  - **Landing Page** with concert hero banner, overlapping search bar, category-filtered `"On sale now"` photo lineup, benefits strip, and mobile slide-over sidebar drawer.
  - **Sign In / Register** split layout with password visibility toggle and one-click Demo User & Demo Admin fills.
  - **Events Dashboard** with concert photo banner, live stats, search & price/date filters, category chips, photo event cards, and interactive booking modal.
  - **My Bookings** with ticket-pass cards and one-click cancellation before event start.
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

### Landing Page
![Landing Page](./screenshots/landing-page.png)

### Events Dashboard
![Events Dashboard](./screenshots/events-dashboard.png)

### Sign In / Register
![Auth View](./screenshots/auth-view.png)

---

## My AI Usage

### AI Tools Used
- **Antigravity (Google DeepMind Agentic IDE)** — used as an AI pair programmer throughout architecture design, TDD implementation, UI/UX design, image asset generation, and browser verification.

### How I Used AI
- **Architecture & Planning**: Collaborated with Antigravity to structure the backend into clean SOLID layers (`routes`, `controllers`, `services`, `repositories`, `db`) and design the SQLite schema with foreign-key constraints and atomic transactions.
- **Test-Driven Development (Red-Green-Refactor)**: Followed a strict TDD workflow where Vitest + Supertest integration tests were written and verified failing (`RED`) before implementing each backend module (`GREEN`), committed step-by-step with `Co-authored-by` trailers.
- **Frontend Implementation**: Used Antigravity to build the React + TypeScript + Tailwind CSS SPA, including the Landing Page, split-screen AuthView, Events Dashboard, My Bookings, and Admin Studio, plus mobile/tablet/desktop responsive layouts.
- **End-to-End Verification**: Ran automated backend coverage checks and verified live browser flows (landing page search/filters, sign in/register, booking tickets, seat decrement, My Bookings, Admin Studio, and mobile drawer) across desktop, tablet, and mobile viewports.

### Reflection on AI Impact
Using an AI coding assistant accelerated boilerplate setup and helped catch subtle edge cases early (such as route ordering for `/api/events/search` before `/:id`, atomic SQLite transactions for concurrent seat updates, strict integer ticket validation, and modal margin alignment). Maintaining a strict Red-Green-Refactor commit discipline ensured every AI-assisted implementation was verified against clear specifications before moving forward.
