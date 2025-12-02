## AgentPM Mini Demo

AgentPM is a lightweight assistant for small contractors who are juggling **multiple jobs, texts from homeowners, and rough notes in their head**. The product vision is to give them *one simple place* to see what’s active, who’s waiting on a reply, and what needs an update today—without forcing them into a heavy CRM.  

This prototype walks through that day-in-the-life story:

- You land on a **dashboard** that tells you, at a glance, how many jobs are in progress, who’s waiting for a message back, and which tasks are overdue.  
- From there, you can jump into **Messaging**, where each client has a simple thread and “automation toggles” that hint at future features like automatic next‑day follow‑ups or completion messages.  
- For any job, a **Timeline view** shows the work as a clean vertical workflow (estimate → materials → scheduled → in progress → done), with notes, tasks, and simple AI nudges about who to update next.  
- A short **onboarding wizard** demonstrates how AgentPM could collect just enough info about the business (work types, service area, messaging channel) to personalize suggestions.  
- At any point, an **AI assistant side panel** can be opened to show sample prompts and static “AI” responses for summaries, job updates, checklists, or invoice language.

Under the hood this is a **UI-only prototype** for AgentPM: all data is static, and nothing is sent to real customers. It uses **React, Vite, React Router, Tailwind CSS v4, and lucide-react icons**, with all data mocked in a simple `dummy.js` file so it’s easy to run, demo, or extend.

### Tech stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Routing**: `react-router-dom`
- **Icons**: `lucide-react`

### Project structure (key files)

- `src/App.jsx` – Top-level router and route definitions.
- `src/layouts/MainLayout.jsx` – Shell with sidebar, top bar, and AI assistant drawer.
- `src/pages/Dashboard.jsx` – Main dashboard (overview cards, active jobs table, AI suggestions).
- `src/pages/Messages.jsx` – Messaging automation view (clients list, chat window, automation toggles).
- `src/pages/JobTimeline.jsx` – Job timeline with vertical steps, notes, tasks, AI recommendations.
- `src/pages/Onboarding.jsx` – 4-step onboarding wizard (business info, work types, service area, messaging).
- `src/components/AIAssistantDrawer.jsx` – Right-side AI assistant panel with static prompts/responses.
- `src/data/dummy.js` – Dummy data for clients, jobs, messages, timeline events, and AI suggestions.

### Available routes

- `/` – **Dashboard**
- `/messages` – **Messaging Automation**
- `/jobs/:id` – **Job Timeline** (uses dummy job ID like `201`)
- `/onboarding` – **Onboarding flow**

The AI assistant drawer is accessible from the sidebar on any routed page.

### Running the app locally

From the project root:

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

### Prototype notes

- **No backend**: All pages are static/dummy; nothing sends messages, saves data, or calls APIs.
- **Focus**: Show a clear, production-feeling UX for contractors evaluating AgentPM (jobs, timelines, messaging, and an AI helper).
