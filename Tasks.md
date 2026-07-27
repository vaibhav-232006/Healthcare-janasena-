// # Janasena - Daily Tasks

// Add tasks below each day. The agent picks the FIRST unchecked task under "Today" each run.
// When done, it checks it off with today's date automatically — don't edit that part yourself.

// ## Today
// -- [x] Add an optional "Attach Blood Report" upload field to the form: 2026-07-27
//       - A file input (accept images: jpg, png) placed near the habits section, clearly
//         labeled as optional and for the user's own reference.
//       - On mobile, let it open the camera directly if possible (use the `capture`
//         attribute on the file input).
//       - Show a preview thumbnail of the selected image once chosen.
//       - After a successful prediction, show the attached image (if any) alongside the
//         results, so the user can view it next to their assessment.
//       - CRITICAL: this image must NEVER be sent to the backend, uploaded anywhere, or
//         saved/persisted in any way (no localStorage, no server upload, no database). It
//         exists only in the browser's memory for that page visit and disappears on
//         refresh. No OCR, no data extraction — purely a visual attachment for reference.
//       Frontend only — do not modify backend/main.py or the API contract.
// ## Backlog (move up to "Today" when ready)
// - [ ] (Later) Explore a lightweight incremental fine-tuning step that nudges the model using
//       an in-memory batch of recent predictions, discarded after each retrain cycle — this is
//       how we approximate "learns from experience" without persisting raw user data

// - [ ] Deployment planning: Vercel for frontend; backend needs a Python-friendly free host
//       (e.g. Render/Railway) — note free tiers often sleep after inactivity, factor that in

// ## Notes for the agent

// **Stack:** Next.js (TypeScript, App Router) frontend + Python FastAPI backend, talking over
// REST. Backend runs locally on port 8000 during development; frontend calls it via fetch.

// ...
