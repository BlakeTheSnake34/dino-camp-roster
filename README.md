# Dino Camp Roster

A full-stack app for managing campers at Dino Discovery Camp — React frontend, Express API, and PostgreSQL database.

## Tech stack

| Layer    | Stack |
| -------- | ----- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend  | Node.js, Express |
| Database | PostgreSQL |

## Project structure

```
├── frontend/          # React app (Vite)
│   ├── src/
│   └── package.json
├── backend/           # Express API
│   ├── index.js
│   ├── db.js
│   └── .env           # copy from .env.example
├── db/                # Database scripts
│   ├── schema.sql     # Create tables
│   ├── seed.sql       # Seed data
│   └── migrations/
├── package.json       # Root scripts (run both frontend + backend)
└── README.md
```

## Prerequisites

- **Node.js** 18+ and npm
- **PostgreSQL** (local or remote instance)
- **Bun** optional (frontend can use `npm` instead)

## Quick start

### 1. Install dependencies

From the project root:

```bash
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

### 2. Set up the database

Create a database named `dinocamp`, then run:

```bash
psql "postgresql://USER:PASSWORD@localhost:5432/dinocamp" -f db/schema.sql
psql "postgresql://USER:PASSWORD@localhost:5432/dinocamp" -f db/seed.sql
```

Replace `USER` and `PASSWORD` with your PostgreSQL credentials.

### 3. Configure the backend

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and set `DATABASE_URL` for your `dinocamp` database, for example:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/dinocamp
```

### 4. Run the app

From the project root:

```bash
npm run dev
```

This starts both the frontend and backend. Then open:

- **App:** http://localhost:8080  
- **API:** http://localhost:3001  

Stop both with `Ctrl+C`.

## Scripts (from project root)

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start frontend and backend together |
| `npm run dev:frontend` | Start only the frontend (port 8080) |
| `npm run dev:backend` | Start only the backend (port 3001) |
| `npm run build` | Build the frontend for production |

## Backend API

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/health` | Health check (includes DB status) |
| GET | `/api/users` | List all users/campers |
| PATCH | `/api/users/:id` | Update a user (`name`, `username`) |

## Environment variables (backend)

See `backend/.env.example`. Main one:

- **`DATABASE_URL`** — PostgreSQL connection string (e.g. `postgresql://user:password@localhost:5432/dinocamp`)

Optional: `PORT` (default `3001`), `NODE_ENV`.

## Database

- **Schema:** `db/schema.sql` defines the `users` table (id, email, name, username, emoji, created_at).
- **Seed:** `db/seed.sql` inserts four sample campers.
- **Migrations:** `db/migrations/` for changes to existing databases.

If you already had the table before `username`/`emoji` were added, run:

```bash
psql "postgresql://USER:PASSWORD@localhost:5432/dinocamp" -f db/migrations/001_add_username_emoji.sql
```

## Fix: "column username does not exist" / "Couldn't load campers"

If you already created the database with an older schema, the `users` table is missing the `username` and `emoji` columns. Add them by running the migration **once** (use the same user/password you use for Postgres):

```bash
psql -U postgres -d dinocamp -f db/migrations/001_add_username_emoji.sql
```

You’ll be prompted for the postgres password. After it runs, restart the app (`npm run dev`) and refresh the browser. Campers should load and edits will save.

To replace the campers in the database with the default names (Maya, Liam, Sofia, Noah) and usernames, run:

```bash
psql -U postgres -d dinocamp -f db/update-campers-to-names.sql
```

## Troubleshooting: edits not saving / "Couldn't load campers"

Edits save to the **database** only when the backend is running and can connect to PostgreSQL. If the app shows "Couldn't load campers" or edits disappear after refresh, check:

1. **Backend is running** — Use `npm run dev` from the project root (runs both frontend and backend), or run `npm run dev:backend` in a separate terminal.
2. **Database exists and has the table** — Create the DB and run the schema and seed once:
   ```bash
   createdb dinocamp
   psql "postgresql://USER:PASSWORD@localhost:5432/dinocamp" -f db/schema.sql
   psql "postgresql://USER:PASSWORD@localhost:5432/dinocamp" -f db/seed.sql
   ```
3. **`backend/.env` has the correct `DATABASE_URL`** — Same user, password, host, and database name as in the `psql` commands above.
4. **Backend can reach the DB** — Open http://localhost:3001/health in a browser. You should see `"database": "connected"`. If it says `"disconnected"`, the URL or Postgres is wrong.

After fixing, refresh the app at http://localhost:8080; campers should load from the DB and edits will persist.

## License

Private project.
