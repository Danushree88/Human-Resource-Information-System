# HRIS — Leave Management Feature

Full-stack implementation of the Leave Management module from the HRIS dashboard design.

## Tech Stack

| Layer    | Choice         | Why                                               |
|----------|----------------|---------------------------------------------------|
| Frontend | React + Vite   | Fast dev, component model suits multi-persona UI  |
| Backend  | Python + Flask | Lightweight, readable, minimal boilerplate        |
| Database | SQLite         | Zero setup, file-based, ships with Python         |
| Styling  | Plain CSS vars | No framework overhead; full design control        |

---

## Getting Started

### 1. Backend (Flask)

```bash
cd backend
pip install -r requirements.txt
python app.py
# → running on http://localhost:5000
```

The database (`hris.db`) is created and seeded automatically on first run.

### 2. Frontend (React)

```bash
cd frontend
npm install
npm run dev
# → running on http://localhost:3000
```

---

## Seeded demo users

| Name          | Role     | Login via           |
|---------------|----------|---------------------|
| Danushree R   | Employee | Role switcher → Employee |
| Arjun Sharma  | Manager  | Role switcher → Manager  |
| Priya Menon   | HR Admin | Role switcher → HR       |

Use the **role switcher** (bottom-right corner) to toggle between personas without a real login flow — this lets the reviewer experience all 3 views instantly.

---

## Features built

### Employee
- Dashboard with leave balance breakdown (remaining/allocated per type)
- Apply for leave — type selector cards, date picker, balance validation
- Real-time "insufficient balance" warning before submission
- Track request history with status badges

### Manager
- Dashboard shows pending approvals prominently with count badge
- Leave requests table filtered to their team only
- Review modal — approve or reject with optional comment
- Balance deducted only on approval (not on submission)

### HR
- Org-wide dashboard with status breakdown stats
- Read-only view of all requests across all teams

---

## API Endpoints

```
GET  /api/leave/requests              → scoped by role (employee/manager/hr)
POST /api/leave/requests              → employee submits new request
PUT  /api/leave/requests/:id/action   → manager/hr approves or rejects
GET  /api/leave/balances              → employee's balance, or filtered by id
GET  /api/leave/stats                 → role-aware summary stats
GET  /api/users                       → user list
```

Auth is simulated via request headers (`X-User-Id`, `X-User-Role`) — in production this would be a JWT middleware.

---

## Design decisions

**Why one page per persona instead of role-based conditionals everywhere?**  
Each persona's mental model when logging in is fundamentally different. HR wants org-wide compliance data. A manager wants their team's action items. An employee wants "how many days do I have left". Separating these at the dashboard level makes the code predictable and easy to extend.

**Why SQLite over Postgres?**  
For a single-machine demo reviewed by one person, Postgres adds zero value and a setup step. SQLite is faster to get running, the schema is identical, and swapping to Postgres later is a one-line change in the connection string.

**Why balance deduction only on approval?**  
Deducting on submission would block employees from applying for overlapping dates even if a request gets rejected. The right behaviour is: pending = reserved but not consumed. This matches how most real HRIS systems work.

**What I'd do with more time**
- Add JWT-based auth with a proper login screen
- Email notifications (Flask-Mail) on approval/rejection
- Calendar view of team's leave for managers
- Leave cancellation flow (employee can cancel pending requests)
- Unit tests for the balance validation logic
- Pagination on the requests table for scale
