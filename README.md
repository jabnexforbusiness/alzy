# Alzy apps

Clickable prototypes of Alzy, the AI dementia care companion, built from the Alzy design canvas.

| Folder | What it is | Screens |
|---|---|---|
| `apps/patient` | Patient app | P01 to P30 |
| `apps/caregiver` | Caregiver app | C01 to C36 |
| `apps/web` | Family and clinic web dashboards | D1 to D4 |
| `apps/admin` | Super admin console | A01 to A10 |

Each folder runs on its own (React + TypeScript + Vite) and can be loaded into Google AI Studio Build. See the README inside each folder.

```
cd apps/patient
npm install
npm run dev
```

Front end prototypes with sample data. Sign in, payments, the AI companion, location tracking and alerts still need a backend.
