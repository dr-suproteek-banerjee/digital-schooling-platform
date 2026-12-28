# Digital Schooling Platform

An interactive, data-driven online school prototype for Class 12 (science stream), for demonstration on Vercel. It uses HTML, CSS and ES modules with no third-party dependencies, backend, API keys or build framework.

## Run

- `npm run dev` — local development server at http://localhost:3000
- `npm run check` — syntax checks, domain tests and production build
- `npm run build` — deployable static site in `dist/`

## Deploy to Vercel

Import this Git repository as a new project. Framework preset: **Other**. Root directory: repository root. Build command: `npm run build`. Output directory: `dist`. No environment variables or secrets are required. The included `vercel.json` sets the build configuration and basic security headers.

## Demo journey

1. Open the student dashboard. Explore Mathematics, Physics, Chemistry, English and Informatics Practices. Select an individual classroom to access lesson outlines, assignments, grades and live class information.
2. Select **Teacher** in the header, then open Gradebook. Edit the student's overall and topic scores or import the matching CSV. Switch back to Student; scores, priorities and assistant replies reflect the updates immediately.
3. Submit an assignment in Student mode using a sample file. In Teacher mode, view the submission record. Publish classroom notes or a meeting URL in the Content/Live class sections.
4. Register interest in a polytechnic foundation course or certification, complete demo exam-preparation activities, and request career/wellbeing appointments or technical support.
5. Ask the rule-based learning assistant about study priorities, assignments, strengths or exam preparation. Reset the demo via the sidebar.

## Architecture and boundaries

The application uses a dependency-free static SPA, with hash navigation and browser localStorage. Analytics derive from editable fictional grade and topic data. This is deliberately simpler than a framework-backed application with a database because no real accounts, sensitive records or cross-device synchronization are in scope.

### Prototype limitations

- Role switching is a demonstration, not authentication or authorization. Data is fictional and local to the current browser; no multi-user or cross-device synchronization.
- Uploads store filename and timestamp only, not contents. Course registrations, appointments and support requests are local records, not actual enrollments or dispatched messages.
- Lesson resources and live sessions are examples. Teachers can configure an external HTTP(S) meeting URL; no conferencing service is included.
- Proposed foundation courses/certifications are not accredited qualifications. No payments, recognized credentials or real admissions.
- Rule-based chatbot uses local grades, not an external LLM or clinical advice. Do not enter sensitive personal data.
- Real-school deployment would require verified identity and school role authorization, secure backend/storage, data retention and safeguarding policies, accessibility review, actual curriculum and accredited partners, and appropriately staffed student services.
