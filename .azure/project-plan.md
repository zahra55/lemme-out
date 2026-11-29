# Project Plan

**Status**: Approved
**Created**: 2026-11-29
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Build Lemme out, a browser-only work-leave-time calculator with two calculation modes: start time plus total work hours, and current time plus hours remaining. Breaks are not deducted; results are displayed in 12-hour AM/PM format. Users may opt into a reminder at the calculated leave time, with an in-page countdown and browser notification while the app remains open. There are no push notifications when the app is closed. The project is designed so that time calculations and reminder timing are independently testable.

**App Type**: SPA

**API Login**: No

**Mode**: NEW

**Deployment Plan**: No deployment plan found

---

## 3. Lemme out — frontend

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Runtime** | Node |
| **Framework** | React + Vite |
| **Package Manager** | npm |
| **Test Runner** | vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test |
| **Orchestration** | docker-compose |

---

## 4. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| Azure Static Web Apps | Serve the built single-page calculator | — | npm run dev | Essential |

No database, file storage, queue, cache, backend API, or sign-in is required. Calculations and the optional reminder run locally in the browser; browser notification permission is requested when needed. The page must remain open for the countdown and notification to operate. Do not add service-worker push or closed-app notifications.

---

## 5. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Node.js | Lemme out | ✅ | v22.13.0 |
| npm | Lemme out | ✅ | 10.9.2 |

### Debug

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Chrome | Lemme out | ❓ | Not detected; macOS fallback |

Double-check any ❓ tools are installed before proceeding. Browser debugging can use Chrome once available.

---

## 6. Design System & UI

**Component Library**: Fluent UI v9
**Style Direction**: A funky, confident workday utility with a deep-purple frame, crisp white working surface, and sharp chartreuse accents. Keep the calculator direct and legible, with a large leave-time result, compact segmented mode control, and small offbeat details that add personality without slowing repeated use.
**Typography**: Space Grotesk, Avenir Next, sans-serif

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#32105F` | Deep-purple brand actions, selected mode, and result emphasis |
| `accent` | `#C9F35A` | Chartreuse focus marks, time-result highlights, and small status accents |
| `surface` | `#FFFFFF` | Main calculator workspace and input surfaces |
| `text` | `#241B2D` | High-contrast labels, calculated leave time, and body copy |
| `muted` | `#756C7D` | Field hints, supporting labels, and secondary time context |
| `border` | `#DED8E5` | Input outlines, separators, and quiet panel boundaries |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Leave Time Calculator | `/` | Enter either the start time and total work hours, or current time and remaining hours, then read the estimated leave time. | `header, main, tabs, split(form|card-list), actions` |

Reminder behavior: reminder is opt-in. When enabled, show a live in-page countdown to the calculated leave time and schedule a browser notification for that time, requesting notification permission when needed. The browser page must remain open; no push or notification delivery is promised after it closes. Keep the reminder control and countdown visibly associated with the calculated result.

### Sample Content

Leave Time Calculator — calculation examples:
| Mode | Time input | Hours | Leave time |
|------|------------|-------|------------|
| Start + total hours | 8:30 AM | 7 hr 15 min | 3:45 PM |
| Start + total hours | 9:15 AM | 7.5 | 4:45 PM |
| Now + hours remaining | 2:15 PM | 2.25 | 4:30 PM |
| Now + hours remaining | 11:40 AM | 5.5 | 5:10 PM |

Default form values: mode: Start + total hours · start time: 8:30 AM · workday length: 7 hours 15 minutes · reminder: off until the user opts in. No break duration is included in either calculation.

---

## 7. Project Structure

```
lemme-out/
├── .azure/
│   └── project-plan.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── components/
    │   ├── CalculationForm.tsx
    │   └── LeaveTimeResult.tsx
    ├── lib/
    │   └── leave-time.ts
    ├── styles/
    │   └── app.css
    └── test/
        └── leave-time.test.ts
```

---

## 8. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/` | Serve the client-side leave-time calculator | — | React single-page application | 200 |

There are no backend API routes; form input and time calculations stay in the browser.

---

## 9. Next Steps

1. Review and approve this project plan.
2. Run **azure-project-scaffold** to create the React + Vite frontend and its focused calculation tests.
3. Run **azure-debug-plan** → **azure-debug-generate** if a dedicated local browser-debugging setup is needed.
4. Run the **azure-deploy** agent when ready to publish the static app.
