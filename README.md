# EatSmart

AI-powered calorie + nutrition tracker. Describe meals in natural language and the backend parses them into structured nutrition data and saves them to PostgreSQL.

## Stack

- **Frontend**: React + TailwindCSS (Vite)
- **Backend**: FastAPI (Python)
- **DB**: PostgreSQL (SQLAlchemy ORM)
- **AI**: OpenAI API (`gpt-4o-mini`)
- **Auth**: JWT bearer tokens

## Folder structure

```
/backend
  /app
    /models
    /routers
    /services
    /tests
  main.py
/frontend
  /src
    /components
    /pages
    /services
```

## Backend setup (FastAPI)

### 1) Create a Postgres database

Create a DB + user that match the default URL in `backend/app/core/config.py`:

```
postgresql+psycopg://eatsmart:eatsmart@localhost:5432/eatsmart
```

Or set your own in `backend/.env` (recommended):

```bash
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@localhost:5432/DBNAME
JWT_SECRET_KEY=your-long-random-secret
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

### 2) Install dependencies

From repo root:

```bash
python -m pip install -r backend/requirements.txt
```

### 3) Run the API

```bash
python -m uvicorn main:app --reload --port 8000
```

API will be at `http://localhost:8000`. Swagger docs are at `http://localhost:8000/docs`.

### 4) Run tests

```bash
cd backend
python -m pytest -q
```

## Frontend setup (React + Tailwind)

### 1) Install dependencies

```bash
cd frontend
npm install
```

### 2) Configure API URL (optional)

By default the frontend calls `http://localhost:8000`.

To override, create `frontend/.env`:

```bash
VITE_API_URL=http://localhost:8000
```

### 3) Run the dev server

```bash
npm run dev
```

Then open the printed URL (usually `http://localhost:5173`).

## Core API endpoints

- **POST** `/auth/register`
- **POST** `/auth/login`
- **GET** `/users/me`
- **POST** `/meals/`
- **GET** `/meals/?date=YYYY-MM-DD`
- **DELETE** `/meals/{meal_id}`
- **GET** `/dashboard/today`

## Notes

- The backend auto-creates tables on startup (`Base.metadata.create_all`).
- Meal parsing requires `OPENAI_API_KEY`. Without it, `/meals/` returns `400` with `detail: "OPENAI_API_KEY is not set"`.

