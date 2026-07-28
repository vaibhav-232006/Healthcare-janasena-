# Janasena - Daily Tasks

# Add tasks below each day. The agent picks the FIRST unchecked task under "Today" each run.
# When done, it checks it off with today's date automatically — don't edit that part yourself.

## Today
-## Today

* [ ] Transform the existing AI Medical Analysis application into a production-ready, enterprise-grade healthcare platform while preserving all current functionality and backend compatibility.

### Objective

Completely redesign the application so it feels like a premium AI healthcare product comparable to modern SaaS platforms. The redesign must improve the user experience, visual quality, personalization, scalability, and maintainability without breaking any existing features.

### Frontend

* Completely redesign every page with a modern healthcare UI.
* Implement responsive layouts for desktop, tablet, and mobile.
* Add Light Mode and Dark Mode.
* Improve typography, spacing, navigation, and accessibility.
* Add smooth animations, page transitions, loading skeletons, and micro-interactions.
* Refactor the UI into reusable, maintainable components.

### Landing Page

Build a professional landing page containing:

* Hero section
* AI Medical Analysis introduction
* Features
* How It Works
* Security & Privacy
* Explainable AI section
* Testimonials
* FAQ
* Strong Call-to-Action
* Modern illustrations and animations

### Dashboard

Create a premium dashboard that includes:

* Health Score
* Recent Reports
* Previous Analyses
* AI Insights
* Personalized Recommendations
* Health Timeline
* Risk Indicators
* Quick Actions
* Uploaded Reports

### Report Upload

Improve the upload workflow with:

* Drag & Drop
* PDF and Image upload
* Multiple file support
* Upload progress
* OCR progress
* AI processing animation
* File preview
* Validation and error handling

### New Feature — Patient Concern

Before analysis, add a dedicated section titled:

**"What would you like the AI to focus on?"**

Allow patients to describe:

* Symptoms
* Health concerns
* Questions
* Family history
* Doctor recommendations
* Any additional context

Features:

* Large textarea
* Character counter
* Autosave
* Save Draft
* Suggested prompts
* Speech-to-text (optional)

### Concern Categories

Provide quick-select categories including:

* General Checkup
* Diabetes
* Heart Health
* Kidney Function
* Liver Function
* Thyroid
* Vitamin Deficiency
* Cancer Screening
* Weight Management
* Women's Health
* Men's Health
* Nutrition
* Fitness
* Mental Health
* Pregnancy
* Senior Care
* Other

### AI Prompt Enhancement

Modify the AI pipeline so the model analyzes reports using:

* Patient concerns
* Selected concern category
* Uploaded report
* OCR extracted values
* Previous reports (if available)
* Patient profile
* Medical history (if available)

The generated prompt must prioritize answering the patient's concerns before discussing general findings.

### AI Response Format

The generated analysis should include:

* Executive Summary
* Patient Concern Analysis
* Important Findings
* Abnormal Values
* Possible Medical Connections
* Lifestyle Recommendations
* Diet Suggestions
* Exercise Recommendations
* Follow-up Tests
* Questions for the Doctor
* Risk Assessment
* Confidence Score
* Medical Disclaimer

The AI must clearly distinguish confirmed findings from possible explanations and avoid unsupported diagnoses.

### Visualizations

Create modern interactive charts for:

* Blood Sugar
* Cholesterol
* Blood Pressure
* BMI
* Kidney Function
* Liver Function
* Hemoglobin
* Vitamin Levels
* Health Timeline
* Overall Health Score

### AI Processing Experience

Replace the loading spinner with intelligent progress stages:

* Reading medical report...
* Extracting laboratory values...
* Understanding patient concerns...
* Analyzing biomarkers...
* Comparing medical indicators...
* Generating personalized insights...
* Preparing recommendations...
* Finalizing analysis...

### Trust & Transparency

Display:

* AI Confidence Score
* Analysis Date
* Model Version
* Privacy Notice
* Encryption Status
* Explainable AI Badge
* Medical Disclaimer

### Performance & Code Quality

* Optimize rendering and page speed.
* Use lazy loading and code splitting where appropriate.
* Refactor into reusable components.
* Maintain strong TypeScript types.
* Keep the code modular, scalable, and production-ready.

### Future AI Architecture

Prepare the codebase so future versions can support continual learning or Retrieval-Augmented Generation (RAG) using:

* Patient concerns
* Medical reports
* AI predictions
* Doctor feedback
* Patient feedback

Do **not** implement model retraining now—only design the architecture so it can be added later without major refactoring.

### Acceptance Criteria

* Existing functionality continues to work.
* Backend APIs remain compatible unless intentionally extended.
* The application is fully responsive.
* The interface is modern and production-ready.
* Patient concerns directly influence AI analysis.
* The generated reports are personalized, explainable, and medically responsible.
* The codebase is clean, modular, and ready for future AI enhancements.

  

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
