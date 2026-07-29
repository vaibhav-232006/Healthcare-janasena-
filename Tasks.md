# Janasena - Daily Tasks

# Add tasks below each day. The agent picks the FIRST unchecked task under "Today" each run.
# When done, it checks it off with today's date automatically — don't edit that part yourself.

## Today
- [ ]UI Update Request – "Your Health Is Mine"

Please make the following UI changes while preserving all existing functionality. Do not break any backend APIs or AI analysis features.

1. Remove Obesity Branding
Remove every reference to "Obesity Risk Assessment" from the application.
Replace it with a generic healthcare experience suitable for all medical report analysis.
Ensure no obesity-specific text remains in the hero section or page title.
2. Keep the Brand Name

The application name should remain:

Your Health Is Mine

This should be the primary branding throughout the website.

3. Add an "About Us" Button

At the top navigation bar, add a modern, premium-looking About Us button.

Requirements:

Place it in the top-right corner of the navigation bar.
Use a modern healthcare-themed design.
Include hover animations and smooth transitions.
When clicked, it should smoothly scroll to an About Us section on the same page.
4. Create an About Us Section

Add a professional About Us section describing the platform.

Include information such as:

AI-powered medical report analysis
Personalized health insights
Secure and private data handling
Easy-to-understand health reports
Designed to help patients better understand their medical reports

Use icons, modern cards, and attractive spacing.

5. Add Developer Credits

Display the following information elegantly in the footer (or another professional location, not as intrusive border text):

Developer

Gogana Bala Venkata Vaibhav

Email

goganabalavenkatavaibhav@gmail.com

Requirements:

Use a clean professional layout.
Add a subtle divider.
Include a mail icon beside the email.
Make the email clickable (mailto:).
Ensure it looks polished and responsive.
6. Maintain Existing Features

Do not remove or break:

AI medical analysis
Report upload
Patient concern section
Charts
Dashboard
Existing backend functionality
API integration
7. Design Requirements

Maintain a premium healthcare aesthetic with:

Smooth animations
Responsive design
Light and Dark mode support
Modern typography
Glassmorphism where appropriate
Professional healthcare color palette
Clean spacing
High accessibility

The final result should feel like a polished, enterprise-grade AI healthcare platform while prominently branding the application as "Your Health Is Mine."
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


