// # Janasena - Daily Tasks

// Add tasks below each day. The agent picks the FIRST unchecked task under "Today" each run.
// When done, it checks it off with today's date automatically — don't edit that part yourself.

// ## Today
- [ ] Fix the frontend-backend data contract so form submission actually works. Open both
      app/page.tsx and backend/main.py and verify the JSON sent on submit exactly matches
      what ObesityPredictionRequest expects — these EXACT lowercase keys and types:
      gender (str), age (int), weight (float), height (float), familyHistory (str),
      favc (str), fcvc (int), ncp (int), caec (str), ch2o (int), calc (str), scc (str),
      faf (int), tue (int), mtrans (str).
      If the form currently sends differently-cased or differently-named keys (e.g. Gender
      instead of gender), rename the form fields to match exactly - do not change main.py.

      Also: change the Height input to accept centimeters (label "Height (cm)", e.g. 170),
      not meters. In the submit handler, convert it to meters before sending to the API,
      since the trained model expects meters: send height as (enteredValue / 100).

      After making these changes, do NOT guess or leave anything ambiguous - if a field
      name in the current code doesn't clearly match one of the 15 keys above, treat that
      as the bug to fix. Test the change makes sense by re-reading main.py's expected
      request shape one more time before finishing.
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
