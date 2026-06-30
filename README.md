# Safe Pen Testing Security Tests

This project is a safe, local-only CommonJS Node.js learning app for penetration testing workflow practice.

It intentionally avoids real network activity. The scanner only inspects mock JSON payloads and generates simulated findings.

## Features

- Express API with auth, scan, and report routes
- bcryptjs password hashing
- JWT authentication with jsonwebtoken
- helmet security headers
- express-rate-limit protection on auth endpoints
- In-memory storage only
- Central validation and error handling
- Jest and Supertest coverage for services and HTTP routes

## Safety Note

This project does not perform real attacks, port scans, brute force attempts, exploitation, or outbound requests.
It only analyzes JSON submitted to `POST /scan`.

## Installation

```bash
npm install
```

## Testing

```bash
npm test
```

## Run

```bash
npm start
```

## Demo

```bash
npm run demo
```

## API Endpoints

### Auth

- `POST /auth/register`
- `POST /auth/login`

### Scan

- `POST /scan`

### Reports

- `GET /reports`
- `GET /reports/:id`

## Example Flow

1. Register a user.
2. Log in to receive a JWT.
3. Call `POST /scan` with a mock application security profile.
4. Review findings, total score, and risk level.
5. Fetch saved reports through the protected report routes.

## Testing Strategy

- Unit tests cover hashing, token handling, validation, scanning, risk scoring, and report storage.
- Integration tests cover auth, protected routes, ownership checks, and the solve workflow.
- Helpers keep user setup and mock profiles reusable so tests stay isolated.

## Design Decisions

- CommonJS was used end-to-end for compatibility with the challenge requirements.
- All storage is in memory to keep the app self-contained and disposable.
- The scanner maps simple JSON flags to simulated findings so the project stays safe and deterministic.
- Report ownership is enforced by the authenticated user id to avoid cross-user access.
