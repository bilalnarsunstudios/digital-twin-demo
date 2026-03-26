# Digital Twin Dashboard Demo (Dummy Data)

Interactive web dashboard demo built with Next.js and TypeScript to showcase:

- CRM-integrated real estate data (clients, reservations, preferences, activity feed)
- BIM operational data (electrical, fire, gas, HVAC, water system health and alerts)

All data in this project is local dummy data; no backend/API calls are used.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Features

- Shared property context filter across CRM and BIM views
- CRM tab:
  - KPI cards
  - reservations table with status badges
  - clickable client profile panel
  - CRM activity timeline
- BIM tab:
  - health summary cards
  - zone/system health grid
  - alert panel with incident details

## Data Source Files

- `src/lib/types.ts` - domain models
- `src/lib/data/crmData.ts` - CRM/property dummy dataset
- `src/lib/data/bimData.ts` - BIM status and alert dummy dataset

## Replacing Dummy Data with Real APIs

1. Keep the UI components unchanged.
2. Replace imports from `src/lib/data/*` with API calls (server actions or route handlers).
3. Map response payloads to the existing TypeScript interfaces in `src/lib/types.ts`.
4. Add loading and error states where needed.
