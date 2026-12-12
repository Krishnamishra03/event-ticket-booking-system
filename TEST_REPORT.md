# Test Report — EventBook

**Test Runner**: Vitest `v2.1.9` + Supertest + V8 Coverage  
**Date**: 2026-12-12  
**Command**: `cd backend && npm run test:coverage`

---

## Summary
- **Test Files**: `3 passed (3)`
- **Total Tests**: `23 passed (23)`
- **Failures**: `0`
- **Frontend Production Build (`tsc -b && vite build`)**: Passed with 0 errors
- **End-to-End Browser Verification**: Passed (0 console errors, 0 failed network requests across 31 requests)

---

## Test Suites Breakdown

### 1. `tests/auth.test.ts` (6/6 passed)
- Registers a new user and returns a JWT token (`201`)
- Rejects duplicate email registration (`409`)
- Rejects invalid email or short password (`400`)
- Logs in an existing user with valid credentials (`200`)
- Rejects wrong password (`401`)
- Rejects non-existent email (`401`)

### 2. `tests/events.test.ts` (9/9 passed)
- Rejects unauthenticated access to `/api/events` (`401`)
- Allows admin to create an event (`201`)
- Forbids non-admin users from creating an event (`403`)
- Rejects duplicate `eventCode` (`409`)
- Returns only upcoming events on `GET /api/events` (`200`)
- Filters events by `name`, `venue`, `category`, date range, and price range (`200`)
- Allows admin to update an event (`200`)
- Rejects updating `eventCode` to another existing `eventCode` (`409`)
- Allows admin to delete an event (`200`)

### 3. `tests/bookings.test.ts` (8/8 passed)
- Books tickets, calculates `totalPrice`, and decreases `seatsAvailable` (`201`)
- Rejects invalid ticket counts (`0`, `-2`, `1.5`, `11` > available) without changing `seatsAvailable` (`400`)
- Rejects booking for a past event (`400`)
- Allows admin to add seats to an event (`200`)
- Forbids non-admin users from adding seats (`403`)
- Returns only the logged-in user's bookings on `GET /api/bookings/me` (`200`)
- Prevents another user from cancelling someone else's booking (`403`)
- Cancels booking, returns seats to `seatsAvailable`, and rejects cancelling twice (`400`)

---

## Code Coverage (V8)

| Layer / Scope | % Stmts | % Branch | % Funcs | % Lines |
| :--- | :---: | :---: | :---: | :---: |
| **All files** | **79.31%** | **65.59%** | **95.89%** | **79.31%** |
| `src/app.ts` | 95.65% | 100.00% | 100.00% | 95.65% |
| `src/routes/*` | 100.00% | 100.00% | 100.00% | 100.00% |
| `src/repositories/*` | 94.34% | 67.39% | 95.23% | 94.34% |
| `src/controllers/*` | 86.20% | 70.68% | 100.00% | 86.20% |
| `src/middleware/*` | 83.67% | 72.72% | 100.00% | 83.67% |
| `src/services/*` | 79.75% | 57.77% | 100.00% | 79.75% |
| `src/utils/errors.ts` | 93.93% | 100.00% | 85.71% | 93.93% |
