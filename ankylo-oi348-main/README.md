# Ankylo

A personal finance web app for tracking accounts, transactions, budgets, savings goals, tags and transfers between accounts. Built for Organisational Informatics 348 (2026).

## Members and Primary Roles
- **Project Coordinator:** Cameron - 27857387
- **Business Analyst:** Keegan - 26897377
- **UX Lead:** Budrrudien - 28645596
- **Lead Dev:** Ethan - 28455177

## Tech stack
- **Frontend:** React 19 + Vite, MUI (Material UI), axios (`client/`)
- **Backend:** Node.js + Express 5 (`server/`)
- **Database:** PGlite (Postgres running inside Node), stored in `server/data/`

## Requirements
- Node.js 20 or newer (includes npm)

## Setup (first time)
```bash
# 1. Install the backend
cd server
npm install

# 2. Create the database and fill it with sample data
npm run seed

# 3. Install the frontend
cd ../client
npm install
```

To reset the database to the sample data at any time:
1. Stop the backend (`Ctrl+C` in its terminal). Only one program can open the database at a time.
2. In `server`, run `npm run seed`.
3. Start the backend again with `npm run dev`.

If you seed while the backend is running, the app shows no data until you restart it. If the backend then fails to start with "PGlite failed to initialize", delete the `server/data` folder and run `npm run seed` again.

## Running the app
Use two terminals:

```bash
# Terminal 1: backend (http://localhost:3002)
cd server
npm run dev
```

```bash
# Terminal 2: frontend (http://localhost:5173)
cd client
npm run dev
```

Then open http://localhost:5173 in a browser. `http://localhost:3002/api/health` checks that the backend and database are running.

## Sample data
`npm run seed` loads data from 1 July to 20 October 2026: 4 accounts (one archived), 9 categories (one archived), 55 transactions, 8 transfers, category budgets for July to October, an overall monthly limit for August to October, 3 savings goals (one complete, one on track, one behind), and 4 tags on 48 transactions. Some budgets are over their limit on purpose, so the Budgets page shows every state when you step back through the months. The data is defined in `server/seed.js`.

The Dashboard and Budgets page open on the current month. The sample data runs to October 2026, so in later months use the arrows on the Budgets page to step back to July to October.

## API overview
All routes are under `http://localhost:3002/api`.

| Resource | Routes | Notes |
| --- | --- | --- |
| `/accounts` | GET, GET `/:id`, POST, PUT `/:id` | Archived with `is_archived`, never deleted; balance changes only through transactions and transfers |
| `/categories` | GET, GET `/:id`, POST, PUT `/:id` | Archived, never deleted; names are unique; type (income/expense) is fixed after creation |
| `/transactions` | GET, GET `/:id`, POST, PUT `/:id`, DELETE `/:id` | Every write updates the account balance in one database transaction |
| `/transfers` | GET, GET `/:id`, POST | Moves money between two accounts; transfers cannot be edited or deleted; the amount cannot exceed the source account's balance |
| `/budgets` | GET, GET `/:id`, POST, PUT `/:id`, DELETE `/:id`, GET and PUT `/overall/:year/:month`, POST `/carry-forward/:year/:month` | One budget per category per month; one overall monthly limit per month (GET `/overall` returns `null` if none is set); carry-forward copies the previous month's limits |
| `/goals` | GET, GET `/:id`, POST, PUT `/:id`, DELETE `/:id` | Linked to an account |
| `/tags` | GET, GET `/:id`, POST, PUT `/:id`, DELETE `/:id` | Deleting a tag removes it from transactions |
| `/transaction_tags` | GET, POST, DELETE `/:transactionId/:tagId` | Links tags to transactions |

Errors are returned as JSON, e.g. `{ "error": "Account not found" }`, with status 400 (invalid input), 404 (not found) or 500 (server error). Example requests for every route are in `server/requests/*.http` (VS Code REST Client extension).

## Project structure
```
client/            React frontend
  src/pages/       one page per feature
  src/components/  shared components (Sidebar, forms)
  src/services/    axios calls to the API
server/            Express backend
  index.js         server setup, routes and error handler
  db.js            opens PGlite and runs schema.sql
  schema.sql       database tables (mapped from the ERD)
  seed.js          sample data
  routes/          one file per resource
  requests/        .http files for testing the API
Files/             analysis and design documents (brief, ERD, diagrams)
```

## Project documents
- `DEVIATIONS.md`: where the build differs from the specification and design doc, and why
- `AI_LOG.md`: every use of AI tools during the project
- `PROCESS.md`: how the work was organised, timeline, key decisions and what changed
- `AI_DECLARATION_DEV.md`: the group's AI use declaration for the development phase