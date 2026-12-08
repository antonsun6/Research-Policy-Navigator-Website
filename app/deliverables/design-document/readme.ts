// README.md from the Nora repo's dev branch, copied verbatim. To refresh it,
// paste the new README between the backticks (escape ` as \` and ${ as \${)
// and update README_COMMIT.

export const README_COMMIT = { sha: "37c5749", date: "2026-12-07" };

export const README = `# UNC Research Policy Navigator

A web app that helps UNC researchers find and understand research policies. Researchers can
browse topics, search the policy library, or ask a plain-language question and get an answer
with citations. UNC Research staff use an admin portal to manage content and see analytics.

Built for COMP 523 with the UNC Office of the Vice Chancellor for Research (Research Compliance
Services).

Design docs, the roadmap and the decision log are in [docs/](docs/README.md).

## Stack

| Layer | Tech |
|---|---|
| Frontend | React + TypeScript, built with Vite |
| Backend | FastAPI (Python 3.12), SQLAlchemy, Alembic |
| Database | PostgreSQL 17 + pgvector |
| Deployment | Docker images, targeting Carolina CloudApps (OpenShift) |

## Download and install

1. **Install the prerequisite.** For Option A below you only need
   [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Mac or Windows) or Docker
   Engine with the Compose plugin (Linux). Start it before continuing. Option B also needs
   Python 3.12 and Node.js 24.
2. **Get the code.** Either download the package,
   [Nora-Research-Policy-Navigator-dev.zip](https://github.com/jerrywen2005/Nora-Research-Policy-Navigator/archive/refs/heads/dev.zip),
   and unzip it (double-click it on Mac or Windows, or run \`unzip\` on Linux), or clone the
   repository:

   \`\`\`sh
   git clone https://github.com/jerrywen2005/Nora-Research-Policy-Navigator.git
   \`\`\`

   The final code is on \`dev\`, the default branch.
3. **Open a terminal in the unzipped or cloned folder** (the one that contains
   \`docker-compose.yml\`) and follow Option A.

The first start takes a few minutes: it builds the images, sets up the database, loads the
policies and downloads the embedding model that indexes them for Ask. Later starts are much
faster. Ports 5173, 8000 and 5432 must be free.

Ask works without any account or key: it shows the matching policy sections. For AI-written
answers, copy \`.env.example\` to \`.env\` and set the \`LLM_\` settings it describes.

## Running locally

### Option A: everything in Docker (easiest)

\`\`\`sh
docker compose up --build
\`\`\`

Wait until the backend log shows \`Application startup complete\`, then open the app.

- App: http://localhost:5173
- API docs: http://localhost:8000/api/docs
- Postgres: \`localhost:5432\`, user/password \`postgres\`/\`postgres\`, database \`policy_navigator\`

Migrations and dummy seed data are applied on startup. Sign in with the mock login as
\`researcher1\` or \`admin1\` (no password).

Code changes hot-reload in both the frontend and backend. Stop with \`Ctrl+C\`. To wipe the
database, run \`docker compose down -v\`.

### Option B: backend and frontend on your machine

Start just the database with \`docker compose up db\`, then:

\`\`\`sh
# Backend (Python venv lives at the repo root)
python3 -m venv .venv && source .venv/bin/activate
pip install -e "./backend[dev]"
cd backend
alembic upgrade head
python -m app.seed                  # dummy users and data
python -m app.rag                   # chunk and embed documents for Ask (first run downloads a model)
uvicorn app.main:app --reload       # http://localhost:8000

# Frontend (separate terminal)
cd frontend
npm install
npm run dev                         # http://localhost:5173
\`\`\`

## How the frontend reaches the API

The frontend always calls relative paths like \`/api/health\`; it never knows the backend's URL.
Something in front of it forwards \`/api/*\` to FastAPI:

| Environment | Who serves the frontend | Who forwards \`/api/*\` |
|---|---|---|
| Local dev | Vite dev server (5173) | Vite's \`server.proxy\` ([vite.config.ts](frontend/vite.config.ts)) |
| Production | nginx serving the built static files (8080) | nginx \`proxy_pass\` ([nginx.conf.template](frontend/nginx.conf.template)) |

Because the browser only talks to one origin, no CORS setup is needed.

## Tests and lint

\`\`\`sh
cd backend && pytest                            # 100% coverage required
cd backend && ruff check . && ruff format --check .
cd frontend && npm run lint && npm test && npm run build
\`\`\`

CI runs all of these, plus migrations and Docker builds, on every PR.

## Git workflow

\`\`\`
feature/* ──> dev (default) ──> qa (testing) ──> main (production)
\`\`\`

- Branch off \`dev\` using \`feature/\`, \`fix/\`, \`chore/\`, \`docs/\`, \`refactor/\` or \`test/\` plus a
  lowercase name, e.g. \`feature/ask-endpoint\`.
- Open a PR into \`dev\`. Only \`dev\` can merge into \`qa\`, and only \`qa\` into \`main\`; the
  **Branch rules** check enforces this.
- Commit messages have a short title line, a blank line, and a description of what and why,
  unless the change is trivial.

## Database migrations

\`\`\`sh
cd backend
alembic revision --autogenerate -m "add users table"   # after changing models
alembic upgrade head
\`\`\`

Review autogenerated migrations before committing them.
`;
