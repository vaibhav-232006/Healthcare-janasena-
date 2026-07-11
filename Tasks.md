# Janasena - Daily Tasks

Add tasks below each day. The agent picks the FIRST unchecked task under "Today" each run.
When done, it checks it off with today's date automatically — don't edit that part yourself.

## Today
- [ ] Improve model accuracy toward the 96% target — try XGBoost, hyperparameter tuning,
      feature engineering. Log accuracy after each attempt in MODEL_LOG.md so progress is
      trackable across days.
- [ ] Verify NO user input is written to any database, file, or log anywhere in the backend —
      predictions must run in-memory per request only. Add a code comment confirming this
      where the endpoint is defined.
- [ ] Add input validation: reasonable height/weight ranges, required fields, friendly error
      messages

## Backlog (move up to "Today" when ready)
- [ ] Improve model accuracy toward the 96% target — try XGBoost, hyperparameter tuning,
      feature engineering. Log accuracy after each attempt in MODEL_LOG.md so progress is
      trackable across days.
- [ ] Build a rule-based mapping from predicted obesity level -> diet recommendation text
- [ ] Curate an exercise library: 5-10 exercises per obesity level/goal, each with a real,
      working YouTube link from a reputable fitness channel. Store as a static JSON/dict —
      no need for the YouTube API for v1.
- [ ] Verify NO user input is written to any database, file, or log anywhere in the backend —
      predictions must run in-memory per request only. Add a code comment confirming this
      where the endpoint is defined.
- [ ] Add input validation: reasonable height/weight ranges, required fields, friendly error
      messages
- [ ] Add a visible disclaimer in the UI that results are informational/educational, not a
      medical diagnosis, and severe concerns should go to a healthcare professional
- [ ] (Later) Explore a lightweight incremental fine-tuning step that nudges the model using
      an in-memory batch of recent predictions, discarded after each retrain cycle — this is
      how we approximate "learns from experience" without persisting raw user data
- [ ] Deployment planning: Vercel for frontend; backend needs a Python-friendly free host
      (e.g. Render/Railway) — note free tiers often sleep after inactivity, factor that in

## Notes for the agent

**Stack:** Next.js (TypeScript, App Router) frontend + Python FastAPI backend, talking over
REST. Backend runs locally on port 8000 during development; frontend calls it via fetch.

**Dataset:** UCI "Estimation of Obesity Levels Based On Eating Habits and Physical Condition"
(id=544 in ucimlrepo). 2111 records, 17 attributes, 7-class target (NObesity). Fetch with:
```python
from ucimlrepo import fetch_ucirepo
data = fetch_ucirepo(id=544)
X = data.data.features
y = data.data.targets
```
Dataset fields to mirror in the "Habits" section of the form: frequent high-calorie food
(FAVC), vegetable consumption frequency (FCVC), number of main meals (NCP), snacking between
meals (CAEC), daily water intake (CH2O), alcohol consumption (CALC), calorie monitoring (SCC),
physical activity frequency (FAF), screen/tech time (TUE), main transport method (MTRANS), plus
Gender, Age, Height, Weight, and family history of being overweight.

**Eating timings:** not a field in the core ML dataset — capture it as a bonus input (e.g.
usual breakfast/lunch/dinner times) used only for the rule-based diet/exercise logic, not the
classifier itself.

**Accuracy target:** 96%+ on held-out test data. Prioritize a real, honestly-evaluated working
pipeline first; treat squeezing the exact number as an iterative task tracked in MODEL_LOG.md,
not a same-day requirement.

**Storage constraint — important:** user input (weight, height, habits) must NOT be persisted
anywhere — no database writes, no log files containing the raw input. Predictions are computed
and returned in-memory only, per request.

**Tone:** frame all output (risk level, diet advice) as informational, not medical diagnosis.
