# Janasena - Daily Tasks

# Add tasks below each day. The agent picks the FIRST unchecked task under "Today" each run.
# When done, it checks it off with today's date automatically — don't edit that part yourself.

## Today
- [x]UI Update Request – "Your Health Is Mine" (2026-07-29)

## Backlog (move up to "Today" when ready)
- [ ] (Later) Explore a lightweight incremental fine-tuning step that nudges the model using
  an in-memory batch of recent predictions, discarded after each retrain cycle — this is
  how we approximate "learns from experience" without persisting raw user data

- [ ] Deployment planning: Vercel for frontend; backend needs a Python-friendly free host
  (e.g. Render/Railway) — note free tiers often sleep after inactivity, factor that in

## Notes for the agent

**Stack:** Next.js (TypeScript, App Router) frontend + Python FastAPI backend, talking over
REST. Backend runs locally on port 8000 during development; frontend calls it via fetch.

...
