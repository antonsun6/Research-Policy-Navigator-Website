// Content for the Design Document (D2). Strings may use inline Markdown:
// `code`, **bold** and [text](url); relative URLs point at files in the Nora
// repo on GitHub. Describes the dev branch as handed off on Dec 8, 2026 (README_COMMIT, readme.ts).
// When Nora changes, update the matching table here and regenerate the PDF
// with `pnpm design-doc:pdf`.

export const REPO = "https://github.com/jerrywen2005/Nora-Research-Policy-Navigator";
export const REPO_BRANCH = "dev";

export function repoUrl(path: string): string {
  const kind = path.endsWith("/") ? "tree" : "blob";
  return `${REPO}/${kind}/${REPO_BRANCH}/${path.replace(/\/$/, "")}`;
}

export const PDF_PATH = "/design-document/Nora-Design-Document.pdf";

export type Status = "Built" | "Mockup" | "Planned";

// ---------------------------------------------------------------------------
// Glossary: the domain terms a new developer won't know.

export const GLOSSARY: { term: string; meaning: string }[] = [
  {
    term: "Nora",
    meaning:
      "Nora the Policy Navigator, this application. The repository's older name, UNC Research Policy Navigator, still appears in places.",
  },
  {
    term: "Researcher",
    meaning:
      "Anyone at UNC doing research (faculty, staff, students, coordinators) who uses Nora to find policy. The default role.",
  },
  {
    term: "Admin",
    meaning:
      "UNC Research staff who manage Nora's content and see its analytics. The only other role.",
  },
  {
    term: "Onyen",
    meaning:
      "A UNC user ID, such as `jdoe`. It's the identity Nora stores for every user (`users.onyen`).",
  },
  {
    term: "SSO / Shibboleth",
    meaning:
      "UNC's single sign-on, where people log in with their Onyen. Shibboleth is the software behind it. Production Nora needs it; it isn't built yet, and a **mock login** stands in for it.",
  },
  {
    term: "Carolina CloudApps (OKD / OpenShift)",
    meaning:
      "UNC's container hosting platform, a Kubernetes distribution. Production Nora will run there; the client's team operates it.",
  },
  {
    term: "OVCR / Research Compliance Services",
    meaning:
      "The Office of the Vice Chancellor for Research and its compliance group: our client (Jeanne Lovmo and Quinton Johnson).",
  },
  {
    term: "The Link",
    meaning:
      "The Research Policy Navigator Link, the client's working group. It owns requirements, content rules, test scenarios and user acceptance testing.",
  },
  {
    term: "UNC Policy Knowledge Base",
    meaning:
      "policies.unc.edu, where UNC publishes its policies. Its Research section (9 categories, under 200 documents) is Nora's content source. Also called the Research Policy Repository.",
  },
  {
    term: "Office",
    meaning:
      "A UNC office responsible for an area, such as the Office of Human Research Ethics. Offices own documents and are where Nora refers people.",
  },
  {
    term: "IRB, COI, IACUC",
    meaning:
      "Common policy areas: the Institutional Review Board (human subjects research), conflict of interest, and the Institutional Animal Care and Use Committee.",
  },
  {
    term: "RAG",
    meaning:
      "Retrieval-augmented generation: find the relevant policy passages first, then have a large language model (LLM) write an answer using only those passages, citing them.",
  },
  {
    term: "Chunk / embedding",
    meaning:
      "A chunk is a section-sized piece of a document, the unit RAG retrieves and cites. An embedding is a list of numbers representing a text's meaning, so similar texts have nearby embeddings.",
  },
  {
    term: "pgvector",
    meaning:
      "A PostgreSQL extension that stores embeddings and finds the nearest ones. It holds the embedding of every chunk that Ask searches.",
  },
  {
    term: "Full-text search / tsvector",
    meaning:
      "PostgreSQL's built-in keyword search. A `tsvector` is a pre-processed list of a document's words, which makes searching fast.",
  },
  {
    term: "Migration",
    meaning:
      "A versioned script (we use Alembic) that changes the database schema, so every database can be brought to the same structure.",
  },
  {
    term: "Seed data",
    meaning:
      "Two demo users plus the Link's real policy inventory, loaded by a script, so every developer's local database looks the same.",
  },
  {
    term: "Tag (subtopic)",
    meaning:
      "One of the Link's 77 subtopic labels, such as \"Training & Education\". Tags are shared across all nine topics; a document has up to five, and selecting a tag lists every policy that has it.",
  },
  {
    term: "Confidence gate",
    meaning:
      "The check between retrieval and the LLM in Ask: if the best passage's reranker score is below a threshold, no answer is written and the user is referred to an office instead.",
  },
  {
    term: "SPA",
    meaning:
      "Single-page application: the browser loads the React app once, and it then fetches data from the API as JSON.",
  },
];

// ---------------------------------------------------------------------------
// Architecture

export const ARCHITECTURE_PARTS: { name: string; status: Status; text: string }[] = [
  {
    name: "React app (frontend/)",
    status: "Built",
    text: "Runs in the user's browser. Researchers get Browse (topics and subtopic tags), Search, Ask, document pages, FAQs and Saved items; admins get the analytics Overview, the Policy Library, Content Management (add by link, review, publish, archive) and FAQ editing. Every page uses the real API.",
  },
  {
    name: "Web server (nginx or Vite)",
    status: "Built",
    text: "Serves the React app and forwards every `/api/*` request to FastAPI, so the browser only talks to one origin and no CORS setup is needed. Vite does this in development and nginx in production.",
  },
  {
    name: "FastAPI backend (backend/app/)",
    status: "Built",
    text: "All application logic, as a JSON API under `/api`: sign-in and roles, topics, tags and documents, Ask, feedback, saved items, FAQs, and the admin endpoints for documents, FAQs and analytics (with CSV export). Every interaction is logged for the dashboard, which only ever shows aggregates.",
  },
  {
    name: "PostgreSQL 17 + pgvector",
    status: "Built",
    text: "The only data store: 15 tables for users, content (documents, topics, tags, offices, FAQs), RAG chunks with their embeddings, and the questions, feedback, saved items and usage events behind the dashboard.",
  },
  {
    name: "RAG pipeline (backend/app/rag/)",
    status: "Built",
    text: "Ingestion splits each policy into section-sized chunks and embeds them. Ask retrieves with keyword (BM25) and vector search together, reranks, applies a confidence gate, has the LLM answer only from the top passages, and checks the answer cites them; otherwise it refers the user to the right office.",
  },
  {
    name: "AI models",
    status: "Built",
    text: "The embedding model (`BAAI/bge-small-en-v1.5`) and reranker (`BAAI/bge-reranker-base`) run locally inside the backend, so no policy text or question leaves the server to be searched. The answer-writing LLM is any OpenAI-compatible API and is off by default until UNC approves a provider; without it, Ask still shows the matching sources.",
  },
  {
    name: "UNC Shibboleth SSO",
    status: "Planned",
    text: "UNC's Onyen login. Not built: ITS needs details that depend on the production hostname in the client's CloudApps project. A mock login stands in for it, and switching is a configuration change plus one new provider module.",
  },
];

// One request traced through the code: a keyword search.
export const SEARCH_TRACE: { where: string; what: string }[] = [
  {
    where: "frontend/src/pages/researcher/SearchPage.tsx",
    what: "The researcher types \"irb exemption\". The page keeps the query in the URL (`/search?q=irb+exemption`) and calls `getDocuments({ q })`.",
  },
  {
    where: "frontend/src/pages/researcher/researcherApi.ts",
    what: "`getDocuments` builds the query string and calls `apiGet('/documents?q=irb+exemption')`. Pages never call `fetch` themselves.",
  },
  {
    where: "frontend/src/api/client.ts",
    what: "`apiGet` fetches the relative path `/api/documents?...`. The browser sends the `nora_session` cookie automatically. A non-2xx response becomes an `ApiError` carrying the status.",
  },
  {
    where: "frontend/vite.config.ts · frontend/nginx.conf.template",
    what: "The Vite dev proxy (or nginx in production) forwards `/api/*` to FastAPI on port 8000.",
  },
  {
    where: "backend/app/main.py",
    what: "`SessionMiddleware` verifies the cookie's signature and exposes its contents as `request.session`. The request reaches the documents router.",
  },
  {
    where: "backend/app/api/documents.py · backend/app/auth/dependencies.py",
    what: "The router's `Depends(get_current_user)` reads the user id from the session and loads the user, returning 401 if there is none or the account is disabled. `list_documents` validates the query parameters, then calls `search_documents()`.",
  },
  {
    where: "backend/app/api/documents.py · backend/app/models/content.py",
    what: "`search_documents()` builds a SQLAlchemy query: active documents whose `search_vector`, plus their topic and tag names joined in at weight B, matches `websearch_to_tsquery('english', q)`, ranked by `ts_rank_cd`, with each document's office, topics and tags loaded. The search is also logged to `usage_events` for the dashboard.",
  },
  {
    where: "PostgreSQL",
    what: "The GIN index on `documents.search_vector` finds the matches. Title matches outrank summary matches, which outrank body matches.",
  },
  {
    where: "backend/app/schemas/content.py → frontend/src/api/types.ts",
    what: "FastAPI serializes the rows through the `DocumentPage` Pydantic schema as `{ items, total }`, matching the TypeScript `Page<DocumentSummary>` type. The page renders each result with its citation, office and source link.",
  },
];

export const SIGNIN_FLOW: string[] = [
  "On load, `AuthProvider` calls `GET /api/me`. A 401 means signed out, so `RequireAuth` sends the user to `/signin`, remembering the page they wanted.",
  "The sign-in page posts an Onyen to `POST /api/auth/mock-login`. The backend trims and lowercases it, checks it against `[a-z0-9._-]{1,64}`, and calls `record_login()`, which finds or creates the user (new users are researchers) and stamps `last_login_at`.",
  "The backend stores only the user's id in the signed `nora_session` cookie (HTTP-only, SameSite=Lax, 8 hours, HTTPS-only in production) and returns the user.",
  "The frontend sends admins to `/admin` and researchers to `/`. `RequireRole` hides the admin area from researchers, but the backend's `require_role()` is what actually enforces it, returning 403.",
  "Every later request re-reads the user and role from the database, so disabling a user or changing their role takes effect immediately.",
];

export const ENVIRONMENTS: string[][] = [
  ["", "Local (Docker Compose)", "Production (Carolina CloudApps)"],
  ["Serves the React app", "Vite dev server, port 5173, hot reload", "nginx-unprivileged, port 8080"],
  ["Forwards /api/*", "Vite's `server.proxy`", "nginx `proxy_pass` to `BACKEND_URL`"],
  ["API", "uvicorn with `--reload`; migrates, seeds and indexes the policies on start", "uvicorn as a non-root user; run `alembic upgrade head`, the policy load and `python -m app.rag` before rollout"],
  ["Models", "downloaded into `backend/.cache` on first start", "`MODEL_CACHE_DIR` must point at a writable folder or volume"],
  ["Database", "`pgvector/pgvector:pg17` container", "PostgreSQL + pgvector, set up by the client's team"],
  ["Sign-in", "Mock login (`AUTH_PROVIDER=mock`)", "UNC Shibboleth SSO once built; production mode refuses to start with mock auth, so until then it runs as a pilot"],
  ["Data", "2 demo users, 10 offices, 9 topics, 77 tags and the Link's 197 policies", "The same policies, client-approved additions, and real users"],
];

// ---------------------------------------------------------------------------
// Code repository

export const LANGUAGES: { language: string; where: string; parts: string }[] = [
  {
    language: "Python 3.12",
    where: "`backend/`",
    parts: "The FastAPI backend: routers, auth, schemas, models, the RAG pipeline, analytics, migrations, seed script and tests.",
  },
  {
    language: "TypeScript (TSX)",
    where: "`frontend/src/`",
    parts: "The React app: pages, components, routing, auth and saved-item state, the API client, and Vitest tests.",
  },
  {
    language: "CSS",
    where: "`frontend/src/**/*.css`",
    parts: "Styles, as plain CSS files next to the components that use them, with shared variables in `theme.css`.",
  },
  {
    language: "SQL",
    where: "inside the Python code",
    parts: "Written mostly through SQLAlchemy. Raw SQL appears in the generated `search_vector` expressions, the CHECK constraints and some analytics aggregates.",
  },
  {
    language: "JSON",
    where: "`backend/app/seed/data/`, `backend/app/rag/data/`",
    parts: "The Link's policy inventory (197 policies with their full text), its 77 tags, and the questions the answer-quality evaluation uses.",
  },
  {
    language: "YAML, Dockerfile, nginx config",
    where: "repo root, `backend/`, `frontend/`, `.github/`",
    parts: "Docker Compose, the container images, the production web server and the CI workflows.",
  },
  {
    language: "Markdown",
    where: "`README.md`, `CLAUDE.md`, `docs/`",
    parts: "Setup instructions and the project's design records.",
  },
];

export const REPO_TREE = `Nora-Research-Policy-Navigator/
├── README.md              download, install, run, test (copied below)
├── CLAUDE.md              short project rules for contributors and AI assistants
├── docker-compose.yml     local stack: db, backend, frontend
├── .env.example           environment variables for local runs
├── .github/workflows/     ci.yml (lint, tests, migrations, image builds), branch-rules.yml
├── docs/                  design records: product, API, database, auth, RAG, deployment, decisions…
├── backend/               FastAPI app (Python)
│   ├── app/
│   │   ├── main.py        create_app(): middleware and routers
│   │   ├── config.py      settings from environment variables
│   │   ├── db.py          engine, Base, get_session()
│   │   ├── api/           routers: auth, topics, documents, taxonomy, ask, feedback, saved,
│   │   │                  faqs, admin_documents, analytics, health
│   │   ├── auth/          get_current_user, require_role, record_login
│   │   ├── models/        SQLAlchemy tables, one module per area
│   │   ├── schemas/       Pydantic request/response shapes
│   │   ├── rag/           chunking, embeddings, retrieval, reranking, llm, answer, ingest, evaluate
│   │   ├── analytics/     usage logging, dashboard queries, CSV export
│   │   ├── policy_repository.py  fetch and parse a Policy Repository article
│   │   └── seed/          python -m app.seed, plus data/policy_inventory.json, policy_tags.json
│   ├── scripts/           build_policy_inventory.py (from the Link's spreadsheet)
│   ├── alembic/versions/  database migrations
│   └── tests/             pytest suite (100% coverage required)
└── frontend/              React app (TypeScript, Vite)
    ├── nginx.conf.template production web server config
    └── src/
        ├── main.tsx, App.tsx  entry point and every route
        ├── api/           client.ts (fetch wrapper), types.ts (API shapes)
        ├── auth/          AuthProvider, useAuth, RequireAuth, RequireRole
        ├── saved/         SavedProvider: which documents and answers the user saved
        ├── layout/        AppLayout, header, sidebar, navItems.ts
        ├── pages/         SignIn, researcher/, admin/ (with charts/)
        └── components/    shared pieces for the researcher pages`;

export type Module = { path: string; status: Status; does: string; uses: string };

export const BACKEND_MODULES: Module[] = [
  {
    path: "app/main.py",
    status: "Built",
    does: "`create_app()` builds the FastAPI app: session middleware, optional CORS, and every router under `/api`. The mock login router is mounted only when `AUTH_PROVIDER=mock`.",
    uses: "config, api/*",
  },
  {
    path: "app/config.py",
    status: "Built",
    does: "`Settings` reads environment variables (and a local `.env`): database, auth, session, model and LLM settings. Refuses to start in production with mock auth or the development session secret.",
    uses: "nothing; used by everything",
  },
  {
    path: "app/db.py",
    status: "Built",
    does: "The SQLAlchemy engine, the `Base` class every model extends (with a constraint naming convention), and the `get_session()` dependency.",
    uses: "config",
  },
  {
    path: "app/api/",
    status: "Built",
    does: "One router per area. Researchers: `auth.py` (`/me`, `/auth/logout`, `/auth/mock-login`), `topics.py`, `documents.py` (browse and `search_documents()`), `taxonomy.py` (`/tags`, `/offices`), `ask.py` (`POST /ask`), `feedback.py`, `saved.py` and `faqs.py`. Admins: `admin_documents.py` (`/admin/documents`: add by link, edit, publish, archive, restore, confirmed delete), the admin half of `faqs.py` (`/admin/faqs`) and `analytics.py` (`/admin/analytics` and its CSV export). Plus `health.py`.",
    uses: "auth, models, schemas, rag, analytics, db",
  },
  {
    path: "app/auth/",
    status: "Built",
    does: "`get_current_user` (session → user, or 401), `require_role(role)` (or 403) and `record_login()` (find or create the user). Routes depend on these and never read cookies or headers themselves, so the auth provider can be swapped.",
    uses: "models, db",
  },
  {
    path: "app/models/",
    status: "Built",
    does: "The database tables as SQLAlchemy classes: `user.py`, `content.py` (offices, topics, documents, document_topics, document_chunks), `tags.py`, `faq.py`, `question.py` (questions and their citations), `feedback.py`, `saved_item.py` and `usage_event.py`. Every model must be imported in `__init__.py` so Alembic sees it.",
    uses: "db",
  },
  {
    path: "app/schemas/",
    status: "Built",
    does: "Pydantic models for request and response bodies, one module per area. They must match `docs/api.md` and `frontend/src/api/types.ts` exactly.",
    uses: "nothing",
  },
  {
    path: "app/rag/",
    status: "Built",
    does: "Ask, end to end. `chunking.py` splits a policy's Markdown into sections; `ingest.py` chunks and embeds changed documents (`python -m app.rag`); `retrieval.py` runs BM25 and vector search, merges them (reciprocal rank fusion) and reranks to the top 5; `answer.py` applies the confidence gate, calls the LLM, checks its citations, picks the referral office and logs the question. `embeddings.py`, `reranking.py` and `llm.py` are the swappable model interfaces, each with a fake for tests; `evaluate.py` measures retrieval and the gate (`python -m app.rag eval`).",
    uses: "models, config, AI models",
  },
  {
    path: "app/analytics/",
    status: "Built",
    does: "`logging.py` records logins, topic and document views and searches (`log_event()`, which never fails a request); `dashboard.py` computes every dashboard measure with SQL aggregates for a date range, never per user; `export.py` turns them into CSV.",
    uses: "models, db",
  },
  {
    path: "app/policy_repository.py",
    status: "Built",
    does: "Parses Policy Repository article links and fetches an article's title and text, keeping headings as Markdown for chunking. Used when an admin adds a document by link. An interface, so tests never touch the network.",
    uses: "nothing",
  },
  {
    path: "app/seed/",
    status: "Built",
    does: "`python -m app.seed` runs idempotent `seed_users`, `seed_content` and `seed_tags`: the 2 demo users, 10 offices, 9 topics, 77 tags and the Link's 197 policies from `data/policy_inventory.json`, matched by Repository article id so re-running updates rather than duplicates.",
    uses: "models, db",
  },
  {
    path: "alembic/",
    status: "Built",
    does: "Migrations, applied in order: pgvector → users → content tables → document_chunks → questions and citations → tags → feedback → saved items → usage events → FAQs → new document types → the `out_of_scope` outcome.",
    uses: "models (for autogenerate)",
  },
  {
    path: "tests/",
    status: "Built",
    does: "About 230 pytest tests against a real Postgres, at 100% line coverage. Each test runs in a transaction that is rolled back. `conftest.py` has the `db_session`, `client` and `make_user` fixtures and a `login(client, onyen)` helper; AI models and the Policy Repository are always faked.",
    uses: "everything",
  },
];

export const FRONTEND_MODULES: Module[] = [
  {
    path: "src/main.tsx, src/App.tsx",
    status: "Built",
    does: "The entry point (router and global CSS) and every route. All routes except `/signin` sit under `RequireAuth`; `/admin/*` also sits under `RequireRole role=\"admin\"`.",
    uses: "auth, layout, pages",
  },
  {
    path: "src/api/",
    status: "Built",
    does: "`client.ts`: `apiGet`, `apiPost`, `apiPut`, `apiPatch` and `apiDelete` over `fetch`, throwing `ApiError` with the status. `types.ts`: TypeScript versions of every API shape.",
    uses: "nothing",
  },
  {
    path: "src/auth/, src/saved/",
    status: "Built",
    does: "`AuthProvider` and `useAuth()` (the current user, `signIn`, `signOut`), the `RequireAuth` and `RequireRole` route guards, and `authApi.ts`. `SavedProvider` tracks which documents and answers the user has saved, so every Save button stays in sync.",
    uses: "api",
  },
  {
    path: "src/layout/",
    status: "Built",
    does: "`AppLayout` (header, sidebar and page), `UserMenu`, `NotFound`, and `navItems.ts`. A nav item without a `to` shows disabled with a \"Soon\" tag: Help & Support and Contact Compliance for researchers, and Topics, Users & Roles and Analytics & Reports for admins.",
    uses: "auth",
  },
  {
    path: "src/pages/SignIn.tsx",
    status: "Built",
    does: "The demo sign-in page, with an Onyen field and one-click researcher and admin demo buttons. It's deliberately styled as Nora, not as UNC's real login page.",
    uses: "auth",
  },
  {
    path: "src/pages/researcher/",
    status: "Built",
    does: "`HomePage` (Browse, Search and Ask side by side), `BrowsePage`, `TopicPage` (filter by subtopic tag), `TagPage`, `SearchPage`, `AskPage`, `DocumentPage`, `FaqPage` and `SavedPage`. All data comes through `researcherApi.ts`.",
    uses: "api, components, saved",
  },
  {
    path: "src/components/",
    status: "Built",
    does: "Shared pieces for the researcher pages: `TopicGrid`, `SearchBar`, `DocumentResultCard`, `AskSection`, `AnswerCard` (renders every Ask outcome and always shows the disclaimer), `AnswerFeedback`, `SaveButton`, `MarkdownText` (the one safe Markdown renderer), `OfficeContact` and more.",
    uses: "api, saved",
  },
  {
    path: "src/pages/admin/",
    status: "Built",
    does: "`AdminOverview` (the analytics dashboard with date ranges and CSV export; charts in `charts/` are plain SVG), `PolicyLibraryPage`, `ContentManagementPage`, `DocumentEditorPage`, `FaqListPage` and `FaqEditorPage`. All data comes through `adminApi.ts`.",
    uses: "api",
  },
];

export const MODULE_RULES: string[] = [
  "**The API shape lives in three places that change together:** `docs/api.md` (for people), `backend/app/schemas/` (FastAPI checks responses against it) and `frontend/src/api/types.ts` (the frontend build fails if code uses a field that isn't there).",
  "**Routes never read cookies or identity headers.** They depend on `get_current_user` or `require_role`, so replacing the mock login with UNC SSO doesn't touch them.",
  "**Pages never call `fetch`.** Researcher pages go through `researcherApi.ts` and admin pages through `adminApi.ts` (one function per endpoint), which use `api/client.ts`.",
  "**Roles come from Nora's database, never the identity provider.** The frontend hides admin UI, but only the backend's `require_role()` enforces access.",
  "**AI models and the Policy Repository sit behind interfaces** (`EmbeddingProvider`, `Reranker`, `LLMProvider`, `RepositoryClient`), so they can be swapped by configuration and are faked in every test.",
  "**Each model module is imported in `app/models/__init__.py`**, which is how Alembic finds tables for autogenerated migrations.",
];

// ---------------------------------------------------------------------------
// Data definitions

export const DATA_CONVENTIONS: string[] = [
  "The schema is defined in `backend/app/models/` and created by the migrations in `backend/alembic/versions/`. If this page and the code disagree, the code is right.",
  "Primary keys are `id bigint generated always as identity`: the database assigns them and they can't be set by hand.",
  "Constraint names follow a convention set in `app/db.py`, such as `pk_users`, `uq_users_onyen` and `ck_users_role_valid`, so later migrations can find them by name.",
  "Enumerations are stored as text with a CHECK constraint rather than Postgres enum types, which are harder to change in migrations.",
  "Timestamps are `timestamptz` (time zone aware). `created_at` defaults to `now()`.",
  "Content is archived (`status = 'archived'`), never deleted by normal app flows.",
];

export type Column = {
  name: string;
  type: string;
  nullable: boolean;
  defaultValue?: string;
  constraints?: string;
  use: string;
};

export type TableDef = { name: string; purpose: string; columns: Column[] };

export const TABLES: TableDef[] = [
  {
    name: "users",
    purpose:
      "Everyone who has signed in, and their role. Created by migration `6ddc0a734e48`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "The id stored in the session cookie." },
      { name: "onyen", type: "varchar(64)", nullable: false, constraints: "unique", use: "The person's UNC identity. Always lowercase and matching `[a-z0-9._-]{1,64}` (checked by the API, not the database). Comes from SSO later; the mock login supplies it now." },
      { name: "display_name", type: "varchar(200)", nullable: true, use: "Shown in the header. From SSO attributes, updated on login." },
      { name: "email", type: "varchar(320)", nullable: true, use: "Contact address, from SSO attributes." },
      { name: "role", type: "varchar(20)", nullable: false, defaultValue: "'researcher'", constraints: "CHECK in ('researcher', 'admin')", use: "What the user may do. Re-read on every request." },
      { name: "is_active", type: "boolean", nullable: false, defaultValue: "true", use: "A disabled user (false) gets 401 on every request and 403 at login." },
      { name: "created_at", type: "timestamptz", nullable: false, defaultValue: "now()", use: "First sign-in." },
      { name: "last_login_at", type: "timestamptz", nullable: true, use: "Set by `record_login()` on every sign-in; feeds user activity analytics." },
    ],
  },
  {
    name: "offices",
    purpose:
      "UNC offices that own documents and receive referrals. Created by migration `6de3ee5b4d8c`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "name", type: "varchar(200)", nullable: false, constraints: "unique", use: "Display name. The seed script matches offices by name." },
      { name: "description", type: "text", nullable: true, use: "Optional notes about the office." },
      { name: "email", type: "varchar(320)", nullable: true, use: "General office contact shown in referrals. Never an individual's address." },
      { name: "phone", type: "varchar(50)", nullable: true, use: "General office phone, shown in referrals." },
      { name: "url", type: "varchar(2000)", nullable: true, use: "The office's website." },
    ],
  },
  {
    name: "topics",
    purpose:
      "The shared taxonomy for browsing documents and, later, classifying questions, so analytics line up with content. Created by migration `6de3ee5b4d8c`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "slug", type: "varchar(100)", nullable: false, constraints: "unique", use: "URL identifier, such as `human-subjects-research` in `/browse/:slug` and `?topic=`." },
      { name: "name", type: "varchar(200)", nullable: false, use: "Display name, such as \"Human Research & IRB\"." },
      { name: "description", type: "text", nullable: false, defaultValue: "''", use: "One line shown on the topic card." },
      { name: "parent_id", type: "bigint", nullable: true, constraints: "FK → topics.id", use: "Unused: every topic is top-level, and subtopics are `tags` (below), shared across topics." },
      { name: "default_office_id", type: "bigint", nullable: true, constraints: "FK → offices.id", use: "The office shown on the topic page and used for referrals in that topic." },
      { name: "sort_order", type: "integer", nullable: false, defaultValue: "0", use: "Display order (ascending), then name." },
      { name: "is_active", type: "boolean", nullable: false, defaultValue: "true", use: "Inactive topics are hidden from the API." },
    ],
  },
  {
    name: "documents",
    purpose:
      "One row per source document: a policy, SOP, guidance page, FAQ, web page or job aid. Created by migration `6de3ee5b4d8c`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "Used in `/documents/:id`." },
      { name: "title", type: "varchar(500)", nullable: false, use: "Display title. Weighted highest in search." },
      { name: "doc_type", type: "varchar(20)", nullable: false, constraints: "CHECK in ('policy', 'standard', 'procedure', 'sop', 'guidance', 'faq', 'webpage', 'job_aid', 'other')", use: "Kind of document, shown as a badge." },
      { name: "citation", type: "varchar(200)", nullable: true, use: "Official number or reference, such as \"OHRE SOP 1301\"." },
      { name: "source_url", type: "varchar(2000)", nullable: true, use: "The official Policy Repository page users are sent to. Its article id is how the seed script and the admin \"add by link\" flow recognize a document." },
      { name: "summary", type: "text", nullable: true, use: "Short description for browse and search results. Weighted second in search." },
      { name: "content_text", type: "text", nullable: false, defaultValue: "''", use: "Full extracted text. Weighted lowest in search; the input to RAG chunking." },
      { name: "content_hash", type: "varchar(64)", nullable: true, use: "SHA-256 of `content_text`, in hex. Detects changed or duplicate uploads." },
      { name: "office_id", type: "bigint", nullable: true, constraints: "FK → offices.id", use: "The owning office." },
      { name: "status", type: "varchar(20)", nullable: false, defaultValue: "'draft'", constraints: "CHECK in ('draft', 'active', 'archived')", use: "Lifecycle: new documents added by link start as `draft`; publishing makes them `active`. Only `active` documents are returned to researchers." },
      { name: "is_authoritative", type: "boolean", nullable: false, defaultValue: "false", use: "Only documents that are both authoritative and active are used for answers." },
      { name: "replaced_by_id", type: "bigint", nullable: true, constraints: "FK → documents.id", use: "Points to the newer document that supersedes this one." },
      { name: "effective_date", type: "date", nullable: true, use: "When the policy took effect." },
      { name: "last_reviewed_at", type: "date", nullable: true, use: "Last content review, shown to users." },
      { name: "review_due_at", type: "date", nullable: true, use: "Next review date. Not filled yet: the Link's inventory has no review dates." },
      { name: "created_by, updated_by", type: "bigint", nullable: true, constraints: "FK → users.id", use: "The admin who added or last changed the document in the admin pages. Null for seeded rows." },
      { name: "created_at, updated_at", type: "timestamptz", nullable: false, defaultValue: "now()", use: "`updated_at` is reset on every ORM update." },
      { name: "search_vector", type: "tsvector", nullable: false, constraints: "generated, stored; GIN index", use: "Computed by Postgres from title (weight A), summary (B) and content_text (C) with the English dictionary. Search also matches topic and tag names at weight B, joined in at query time. Never written directly." },
    ],
  },
  {
    name: "document_topics",
    purpose:
      "Links documents to topics; a document can belong to several. Created by migration `6de3ee5b4d8c`.",
    columns: [
      { name: "document_id", type: "bigint", nullable: false, constraints: "PK part; FK → documents.id, ON DELETE CASCADE", use: "" },
      { name: "topic_id", type: "bigint", nullable: false, constraints: "PK part; FK → topics.id, ON DELETE CASCADE; indexed", use: "The index makes \"documents in this topic\" fast." },
    ],
  },
  {
    name: "tags",
    purpose:
      "Subtopics: the Link's 77 tags, shared across all nine topics. Created by migration `3405a4fb20ce`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "slug", type: "varchar(200)", nullable: false, constraints: "unique", use: "URL identifier, such as `training-education` in `/tags/:slug` and `?tag=`." },
      { name: "name", type: "varchar(200)", nullable: false, constraints: "unique", use: "Display name, such as \"Training & Education\". The inventory refers to tags by name." },
      { name: "definition", type: "text", nullable: true, use: "The Link's \"when to use\" text, shown as help text." },
    ],
  },
  {
    name: "document_tags",
    purpose:
      "Links documents to tags. Created by migration `3405a4fb20ce`.",
    columns: [
      { name: "document_id", type: "bigint", nullable: false, constraints: "PK part; FK → documents.id, ON DELETE CASCADE", use: "At most five tags per document (the Link's limit), enforced by the admin API." },
      { name: "tag_id", type: "bigint", nullable: false, constraints: "PK part; FK → tags.id, ON DELETE CASCADE; indexed", use: "The index makes \"every policy with this tag\" fast." },
    ],
  },
  {
    name: "document_chunks",
    purpose:
      "The RAG units: section-sized pieces of each active document, built by `python -m app.rag`. Created by migration `2743ef7700b3`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "document_id", type: "bigint", nullable: false, constraints: "FK → documents.id, ON DELETE CASCADE", use: "The document the chunk comes from." },
      { name: "chunk_index", type: "integer", nullable: false, constraints: "unique with document_id", use: "Order within the document." },
      { name: "section_heading", type: "text", nullable: false, use: "Heading path, such as \"2. Procedure > 2.1 Initial Determination\". Shown in citations." },
      { name: "context", type: "text", nullable: false, use: "\"Document title > section heading\", prepended to the text for embedding and search." },
      { name: "text, word_count", type: "text, integer", nullable: false, use: "The section's paragraphs, about 300 words at most; never cuts a paragraph." },
      { name: "content_hash", type: "varchar(64)", nullable: false, use: "The document's `content_hash` when the chunk was made. A mismatch means the document changed and must be re-chunked." },
      { name: "embedding", type: "vector(384)", nullable: false, use: "From `BAAI/bge-small-en-v1.5`. No vector index: an exact scan of about 2,500 chunks takes milliseconds." },
      { name: "search_vector", type: "tsvector", nullable: false, constraints: "generated, stored; GIN index", use: "context (A) and text (B)." },
    ],
  },
  {
    name: "faqs",
    purpose:
      "FAQs written and published by admins, never auto-generated. Created by migration `b66c25f7687d`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "question", type: "varchar(500)", nullable: false, use: "" },
      { name: "answer", type: "text", nullable: false, use: "Markdown, rendered with the same safe renderer as Ask answers." },
      { name: "topic_id", type: "bigint", nullable: true, constraints: "FK → topics.id, ON DELETE SET NULL", use: "The topic page it shows on. Required to publish." },
      { name: "status", type: "varchar(20)", nullable: false, defaultValue: "'draft'", constraints: "CHECK in ('draft', 'published', 'archived'); indexed with topic_id", use: "The same lifecycle as documents." },
      { name: "sort_order", type: "integer", nullable: false, defaultValue: "0", use: "Display order, then question." },
      { name: "created_by, updated_by", type: "bigint", nullable: true, constraints: "FK → users.id", use: "The admins who wrote and last changed it." },
      { name: "created_at, updated_at", type: "timestamptz", nullable: false, defaultValue: "now()", use: "" },
    ],
  },
  {
    name: "faq_documents",
    purpose: "The policies an FAQ cites. Created by migration `b66c25f7687d`.",
    columns: [
      { name: "faq_id", type: "bigint", nullable: false, constraints: "PK part; FK → faqs.id, ON DELETE CASCADE", use: "" },
      { name: "document_id", type: "bigint", nullable: false, constraints: "PK part; FK → documents.id, ON DELETE CASCADE; indexed", use: "Researchers only see the active ones." },
    ],
  },
  {
    name: "questions",
    purpose:
      "One row per Ask, written by `POST /api/ask`. Created by migration `b3f26accf7c2`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "Used by feedback and saved answers." },
      { name: "user_id", type: "bigint", nullable: true, constraints: "FK → users.id, ON DELETE SET NULL", use: "Nullable so questions can be anonymized (an open privacy question)." },
      { name: "question_text", type: "text", nullable: false, use: "" },
      { name: "topic_id", type: "bigint", nullable: true, constraints: "FK → topics.id, ON DELETE SET NULL", use: "The topic the user asked from, if any." },
      { name: "outcome", type: "varchar(20)", nullable: false, constraints: "CHECK in ('answered', 'referred', 'out_of_scope', 'no_answer', 'error')", use: "`referred`: about research but not covered, sent to Research Compliance Services. `out_of_scope`: not about research, sent to the University Policy Office. `error`: the LLM failed." },
      { name: "confidence", type: "double precision", nullable: false, use: "The best reranker score, 0 to 1, compared with the gate threshold." },
      { name: "relatedness", type: "double precision", nullable: true, use: "Cosine similarity of the closest chunk; decides `referred` vs `out_of_scope` when there's no LLM." },
      { name: "answer_text", type: "text", nullable: true, use: "Stored so admins can review weak answers." },
      { name: "referred_office_id", type: "bigint", nullable: true, constraints: "FK → offices.id, ON DELETE SET NULL", use: "The office a referral sent the user to." },
      { name: "model, prompt_version, latency_ms", type: "varchar, varchar, integer", nullable: false, use: "For comparing pipeline versions. `model` is null without an LLM." },
      { name: "parent_question_id", type: "bigint", nullable: true, constraints: "FK → questions.id", use: "Reserved for multi-turn follow-ups; unused." },
      { name: "created_at", type: "timestamptz", nullable: false, defaultValue: "now()", constraints: "indexed", use: "" },
    ],
  },
  {
    name: "question_citations",
    purpose:
      "The chunks retrieved for a question, best first, and whether the answer cited each. Drives \"most cited resources\". Created by migration `b3f26accf7c2`.",
    columns: [
      { name: "question_id, rank", type: "bigint, integer", nullable: false, constraints: "PK; question FK ON DELETE CASCADE", use: "Rank 1 is the best." },
      { name: "chunk_id", type: "bigint", nullable: true, constraints: "FK → document_chunks.id, ON DELETE SET NULL", use: "Null once re-chunking deletes the chunk." },
      { name: "document_id", type: "bigint", nullable: false, constraints: "FK → documents.id, ON DELETE CASCADE; indexed", use: "Kept alongside so counts survive re-chunking." },
      { name: "score", type: "double precision", nullable: false, use: "The reranker score." },
      { name: "was_cited", type: "boolean", nullable: false, use: "Whether the answer cited this chunk." },
    ],
  },
  {
    name: "feedback",
    purpose: "Helpful or not on an answer; only the asker can rate. Created by migration `f31dd62e0247`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "question_id, user_id", type: "bigint", nullable: false, constraints: "unique together; both FK ON DELETE CASCADE", use: "One rating per user per question, so `PUT` replaces it." },
      { name: "helpful", type: "boolean", nullable: false, use: "" },
      { name: "comment", type: "varchar(1000)", nullable: true, use: "Optional." },
      { name: "created_at, updated_at", type: "timestamptz", nullable: false, defaultValue: "now()", use: "`updated_at` changes when the rating is replaced." },
    ],
  },
  {
    name: "saved_items",
    purpose: "Documents and answers a researcher saved. Created by migration `1964bb3cf788`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "user_id", type: "bigint", nullable: false, constraints: "FK → users.id, ON DELETE CASCADE; indexed", use: "" },
      { name: "document_id, question_id", type: "bigint", nullable: true, constraints: "exactly one set (`ck_saved_items_one_target`); partial unique indexes per user; ON DELETE CASCADE", use: "What was saved. Saving the same thing twice returns the existing item." },
      { name: "created_at", type: "timestamptz", nullable: false, defaultValue: "now()", use: "The Saved page lists newest first." },
    ],
  },
  {
    name: "usage_events",
    purpose:
      "Every logged interaction except Asks (those are in `questions`), for the dashboard. Created by migration `dd2a43db592e`.",
    columns: [
      { name: "id", type: "bigint", nullable: false, constraints: "PK, identity", use: "" },
      { name: "user_id", type: "bigint", nullable: true, constraints: "FK → users.id, ON DELETE SET NULL", use: "Only ever counted; the dashboard never shows who." },
      { name: "event_type", type: "varchar(20)", nullable: false, constraints: "CHECK in ('login', 'topic_view', 'document_view', 'search'); indexed with created_at", use: "" },
      { name: "topic_id, document_id", type: "bigint", nullable: true, constraints: "FK, ON DELETE SET NULL", use: "What was viewed." },
      { name: "query, result_count", type: "text, integer", nullable: true, use: "Searches only: the text (trimmed, lowercased) and the number of matches." },
      { name: "created_at", type: "timestamptz", nullable: false, defaultValue: "now()", constraints: "indexed", use: "" },
    ],
  },
];

export const FIELD_RULES: string[] = [
  "A document appears to researchers only when `status = 'active'`. Draft and archived documents are invisible to them, and a topic's `document_count` counts only active documents.",
  "A document is used to answer questions only when `status = 'active'` **and** `is_authoritative = true`. Retrieval applies this filter at question time, so archiving takes effect immediately.",
  "`content_hash` must equal the SHA-256 of `content_text`; set it whenever `content_text` changes. Ingestion re-chunks any document whose chunks carry a different hash.",
  "`search_vector` is derived from `title`, `summary` and `content_text`, and Postgres recomputes it whenever they change.",
  "A document has at most five tags, and an FAQ needs a topic to be published. The admin API enforces both.",
  "A saved item points at exactly one document or one question (a CHECK constraint), and a user can save each thing once (partial unique indexes).",
  "Feedback is one rating per user per question (a unique constraint), and only the user who asked can rate.",
  "`replaced_by_id` should point to a different document, and the replaced document is normally archived. The database doesn't enforce either rule.",
  "`users.onyen` is stored trimmed and lowercase. The API normalizes it before every lookup, so `JDoe ` and `jdoe` are the same user.",
  "A topic's `default_office_id` is the office shown on its page. A document's `office_id` is the office that owns it, and an answer's contacts are the offices that own the policies it cites, plus Research Compliance Services.",
  "`review_due_at` should be after `last_reviewed_at` when both are set. Not enforced.",
];

export const SEED_FIELDS: { field: string; rule: string }[] = [
  { field: "article_id", rule: "The Policy Repository article id. It's the key: re-running the seed updates the document with this article instead of adding a copy." },
  { field: "title, doc_type, citation, summary", rule: "Copied into the matching `documents` columns. `doc_type` must be one of the allowed values." },
  { field: "source_url", rule: "The official article link the Link wants cited." },
  { field: "category", rule: "The Repository category, mapped to one of the 9 topics by `CATEGORY_TOPICS` in `app/seed/content.py`." },
  { field: "responsible_unit", rule: "The owning unit, mapped to one of the 10 offices by `UNIT_OFFICES`; a policy with no unit gets its topic's office." },
  { field: "tags", rule: "Up to five tag names from `policy_tags.json` (the Link's 77 tags with their definitions)." },
  { field: "content_text", rule: "The full text, with headings kept as Markdown so ingestion can chunk by section. The seed sets `content_hash`, `status = 'active'` and `is_authoritative = true`." },
];

export const ENV_VARS: { name: string; default: string; use: string }[] = [
  { name: "DATABASE_URL", default: "local Postgres on 5432", use: "SQLAlchemy connection string, `postgresql+psycopg://user:pass@host:port/db`." },
  { name: "ENVIRONMENT", default: "local", use: "`production` turns on HTTPS-only cookies and the startup safety checks." },
  { name: "AUTH_PROVIDER", default: "mock", use: "Which sign-in provider to use. Only `mock` exists; a `shibboleth` provider is the next step for production." },
  { name: "SESSION_SECRET", default: "a development value", use: "Signs the session cookie. Anyone who knows it can forge a login. Required in production (`openssl rand -hex 32`)." },
  { name: "SESSION_MAX_AGE_SECONDS", default: "28800 (8 hours)", use: "How long a sign-in lasts." },
  { name: "CORS_ORIGINS", default: "empty", use: "Only needed if the frontend is served from a different origin than the API." },
  { name: "EMBEDDING_PROVIDER, RERANKER_PROVIDER", default: "fastembed", use: "`fastembed` runs the local models; `fake` is for tests." },
  { name: "MODEL_CACHE_DIR", default: ".cache/models", use: "Where the downloaded models are kept. Must be writable: on OpenShift, point it at `/tmp` or a volume." },
  { name: "LLM_PROVIDER", default: "none", use: "`openai` turns on AI-written answers through any OpenAI-compatible API; `none` shows sources only." },
  { name: "LLM_BASE_URL, LLM_API_KEY, LLM_MODEL", default: "Groq's URL and a small model, no key", use: "The LLM to call. Use only a provider UNC approves." },
  { name: "POSTGRES_USER, _PASSWORD, _DB", default: "postgres, postgres, policy_navigator", use: "Docker Compose only: credentials for the local database container." },
  { name: "API_PROXY_TARGET", default: "http://localhost:8000", use: "Frontend development: where Vite forwards `/api`." },
  { name: "BACKEND_URL", default: "http://backend:8000", use: "Frontend production image: where nginx forwards `/api`." },
];

// ---------------------------------------------------------------------------
// Design rationale

export const DECISIONS: { title: string; decision: string; why: string; rejected?: string }[] = [
  {
    title: "A three-tier web app behind one origin",
    decision: "A React single-page app, a FastAPI JSON API and PostgreSQL. A proxy (Vite in development, nginx in production) serves the app and forwards `/api/*`, so the browser sees a single origin.",
    why: "Each tier can be built and tested on its own, and the same images run locally and on CloudApps. One origin means no CORS configuration, and cookies just work.",
    rejected: "A server-rendered framework, which would mix UI and API code that two pairs of teammates needed to build in parallel.",
  },
  {
    title: "Python and FastAPI for the backend",
    decision: "FastAPI with SQLAlchemy 2 and Alembic, on Python 3.12.",
    why: "The RAG work (embeddings, rerankers, LLM clients) lives in the Python ecosystem. FastAPI validates requests and responses with Pydantic and generates interactive API docs at `/api/docs`.",
  },
  {
    title: "One database: PostgreSQL with pgvector",
    decision: "PostgreSQL 17 stores users, content, embeddings and analytics, using pgvector for vector search and built-in full-text search for keywords.",
    why: "Under 200 documents and low traffic don't justify a second system. Keeping vectors next to the documents makes filtering (active, authoritative, topic) a normal SQL query.",
    rejected: "A separate vector database (Pinecone, Chroma), and Supabase as anything more than hosted Postgres.",
  },
  {
    title: "Authentication separated from authorization",
    decision: "A provider (mock now, Shibboleth later) establishes who the person is. Nora's own `users.role` decides what they may do. Routes depend only on `get_current_user` and `require_role`.",
    why: "SSO access was pending all semester. Building against an interface let us finish everything else, and switching to UNC SSO is one new provider plus `AUTH_PROVIDER=shibboleth`.",
  },
  {
    title: "A signed cookie holding only the user id",
    decision: "Starlette's `SessionMiddleware` signs a cookie containing just the user id. The user and role are re-read from the database on every request.",
    why: "Disabling a user or changing their role takes effect immediately, there's no token handling in the frontend, and no sessions table to maintain.",
    rejected: "JWTs stored in the browser, and a server-side sessions table (unless we later need to revoke sessions).",
  },
  {
    title: "A single role column",
    decision: "`users.role` is `researcher` or `admin`. The admin list is simply the users whose role is `admin`.",
    why: "There are two roles and nobody needs both, so `roles`, `user_roles` and `permissions` tables would add joins without any benefit.",
  },
  {
    title: "Documents, chunks, topics and offices as separate tables",
    decision: "`documents` are what admins manage and users see; `document_chunks` are what RAG retrieves. Topics are a shared taxonomy with many-to-many links, and offices are their own table.",
    why: "Admins edit whole documents while retrieval works on sections. Questions and documents sharing one taxonomy makes topic analytics line up with content, and both referrals and ownership need offices.",
  },
  {
    title: "Weighted full-text search in the database",
    decision: "A generated, stored `tsvector` with a GIN index, weighting title over summary over body, queried with `websearch_to_tsquery`.",
    why: "Fast keyword search with stemming and familiar syntax (quotes, `or`, `-word`) and no search service. Ask's keyword retrieval uses BM25 over chunks instead, because `ts_rank` let a common word repeated in one policy outrank the rare word that mattered.",
  },
  {
    title: "Archive instead of delete, and lifecycle fields on documents",
    decision: "Documents have `status`, `is_authoritative`, `replaced_by_id` and review dates, and normal flows never hard-delete.",
    why: "The client requires every source to have an owner and review cycle, outdated content to be replaceable and surfaced, and nothing deleted without explicit admin confirmation.",
  },
  {
    title: "Grounded answers or a referral, never a guess",
    decision: "Ask retrieves passages with BM25 keyword search and vector search, merges them (reciprocal rank fusion) and reranks to the top 5. If the best reranker score is below the gate (0.04), Nora writes no answer and refers the user: research questions to Research Compliance Services, others to the University Policy Office. Otherwise the LLM answers only from the numbered passages, and an answer that cites none isn't shown. Every answer shows a disclaimer.",
    why: "Researchers act on this guidance, so a wrong answer is worse than none. The gate also makes refusals free, since no LLM call is made. On our evaluation set, hybrid retrieval with the reranker found an expected policy in the top 5 for 20 of 20 answerable questions, against 12 for keyword search alone. The referral rule is the Link's (Nov 12).",
  },
  {
    title: "Local models, and an optional LLM",
    decision: "Embeddings with `BAAI/bge-small-en-v1.5` and reranking with `BAAI/bge-reranker-base` run locally through fastembed (ONNX, no PyTorch). The LLM sits behind `LLMProvider`, whose one implementation speaks the OpenAI API, and is off by default.",
    why: "UNC hasn't approved any AI provider. Local models are free, need no API key, and send no researcher data off the server; without an LLM, Ask still shows the matching sources. Any approved OpenAI-compatible provider (Azure OpenAI, a local server) is a configuration change. Tests use fake providers and never call real AI.",
  },
  {
    title: "Subtopics as one shared list of tags",
    decision: "The Link's 77 tags are their own table, shared across all nine topics, with up to five per document. A topic's subtopic filter is the set of tags its documents use.",
    why: "The Link's inventory tags policies across categories, and a tag selected anywhere should list every policy that has it. Tags carry the Link's definitions, shown as help text.",
    rejected: "Nested topics through `topics.parent_id`, which would force each tag under one topic.",
  },
  {
    title: "Analytics from event tables, aggregates only",
    decision: "Logins, views and searches go to `usage_events`, Asks to `questions`, and ratings to `feedback`. The dashboard computes every measure with SQL aggregates at request time and never returns a user id or per-user row.",
    why: "The client asked for usage patterns without exposing individual researchers. At this scale, live aggregates are fast enough, so there are no stats tables to keep in sync.",
  },
  {
    title: "Admins add documents by their Repository link",
    decision: "Content Management takes a Policy Repository article link, fetches the title and text, and creates a draft for review. The Repository stays the authoritative text; Nora never edits it.",
    why: "The Link wants Nora to cite the official Repository, and copying text by hand invites errors. Drafts let an admin check the topic, tags and office before researchers see it.",
  },
  {
    title: "Plain React with no UI or chart framework",
    decision: "React Router v7 in declarative mode, plain CSS with UNC colors as variables in `theme.css`, and the dashboard's line, bar and donut charts drawn in plain SVG.",
    why: "Few dependencies for the next team to learn or upgrade. Navy is used for text and links, and Carolina Blue only for accents, because Carolina Blue text on white fails contrast checks.",
  },
  {
    title: "The demo sign-in page doesn't imitate UNC's login",
    decision: "The mock sign-in uses Nora's own theme and is labeled \"Demo sign-in. UNC SSO will replace this.\"",
    why: "So the demo can never be mistaken for, or misused as, a real UNC login page.",
  },
  {
    title: "Tests against real Postgres, with 100% backend coverage",
    decision: "Backend tests run against a real Postgres database, each inside a transaction that's rolled back. CI fails below 100% line coverage.",
    why: "Full-text search, CHECK constraints and generated columns only behave correctly in real Postgres. Rolling back keeps tests independent and fast.",
  },
  {
    title: "Git flow enforced in CI",
    decision: "`feature/*` → `dev` → `qa` → `main`. A CI check rejects a PR into `qa` from anything but `dev`, into `main` from anything but `qa`, and into `dev` from a branch not named `<type>/<short-name>` (such as `feature/ask-endpoint`).",
    why: "`dev` is where work integrates, `qa` is what gets tested, and `main` is what's deployed.",
  },
  {
    title: "The client's team hosts Nora",
    decision: "UNC Research runs the Carolina CloudApps deployment (decided Oct 27, 2026). We keep the images OpenShift-ready and every setting configurable by environment variable.",
    why: "The service will outlive the course. Images run as non-root under any user id and write only to `/tmp`, as OpenShift requires.",
  },
];

export const DEPENDENCIES: { name: string; area: string; why: string }[] = [
  { name: "FastAPI", area: "Backend", why: "Web framework: routing, dependency injection (used for sessions and auth) and automatic API docs." },
  { name: "uvicorn", area: "Backend", why: "The server that runs FastAPI, with hot reload in development." },
  { name: "Pydantic + pydantic-settings", area: "Backend", why: "Validates request and response bodies, and reads settings from environment variables." },
  { name: "SQLAlchemy 2", area: "Backend", why: "ORM and query builder; keeps queries in Python and composable, as `search_documents()` shows." },
  { name: "psycopg 3", area: "Backend", why: "The PostgreSQL driver SQLAlchemy uses." },
  { name: "Alembic", area: "Backend", why: "Versioned schema migrations, autogenerated from the models." },
  { name: "pgvector (Python)", area: "Backend", why: "The `vector` column type for SQLAlchemy." },
  { name: "fastembed", area: "Backend", why: "Runs the embedding and reranker models locally on ONNX Runtime, without PyTorch, which keeps the image small." },
  { name: "rank-bm25", area: "Backend", why: "BM25 keyword retrieval for Ask; Postgres has no BM25." },
  { name: "openai", area: "Backend", why: "Client for the optional answer-writing LLM; works with any OpenAI-compatible provider." },
  { name: "itsdangerous", area: "Backend", why: "Signs the session cookie (required by Starlette's SessionMiddleware)." },
  { name: "pytest, pytest-cov, httpx", area: "Backend (dev)", why: "Tests, the coverage check, and FastAPI's test client." },
  { name: "Ruff", area: "Backend (dev)", why: "Linting and formatting in one fast tool." },
  { name: "React 19, react-dom", area: "Frontend", why: "UI library; the most widely known choice for a future team." },
  { name: "React Router 7", area: "Frontend", why: "Client-side routes and the nested auth and role guards." },
  { name: "Vite + @vitejs/plugin-react", area: "Frontend (dev)", why: "Dev server with hot reload and the `/api` proxy, and the production build." },
  { name: "TypeScript", area: "Frontend (dev)", why: "Type checks against `types.ts` catch API mismatches at build time." },
  { name: "Vitest, Testing Library, jsdom", area: "Frontend (dev)", why: "Component and page tests that run in Node, next to the code they test." },
  { name: "oxlint", area: "Frontend (dev)", why: "Fast linting." },
  { name: "PostgreSQL 17 + pgvector", area: "Infrastructure", why: "The database, as the `pgvector/pgvector:pg17` image locally." },
  { name: "Docker and Docker Compose", area: "Infrastructure", why: "Identical environments for every developer, CI and production." },
  { name: "nginx-unprivileged", area: "Infrastructure", why: "Production web server that runs as non-root, as OpenShift requires." },
  { name: "GitHub Actions", area: "Infrastructure", why: "CI: lint, tests, migrations, image builds and branch rules on every PR." },
  { name: "Hugging Face Hub", area: "External", why: "Where the embedding and reranker models download from on first use." },
  { name: "An OpenAI-compatible LLM API", area: "External (optional)", why: "Writes answers. Off until UNC approves a provider." },
  { name: "UNC Shibboleth SSO", area: "External (not built)", why: "Production sign-in with Onyens. Requested from UNC ITS; waits on the production hostname." },
  { name: "Carolina CloudApps", area: "External", why: "Production hosting, run by the client's team." },
];

export const NOT_DONE: { what: string; why: string }[] = [
  { what: "UNC single sign-on", why: "ITS registers Nora only once it has details that depend on the production hostname in the client's CloudApps project, which wasn't set up during the semester. Nora is handed off as a pilot with the mock login." },
  { what: "The optional (\"Perhaps\") requirements", why: "Each has a documented reason on the [Requirements Checklist](/checklist): most wait on the Link's data or decisions, UNC's AI provider approval, UNC SSO or the client's hosting." },
  { what: "Re-processing a document for Ask when an admin edits it", why: "Ingestion runs at every start (`python -m app.rag`) and only re-processes changed documents. Archiving takes effect immediately because retrieval filters at question time." },
  { what: "No Supabase Auth or other third-party login", why: "UNC SSO is the only identity source; roles stay in our database." },
  { what: "No roles or permissions tables", why: "Two roles, and nobody needs both." },
  { what: "No separate vector database or search service", why: "Postgres and an in-memory BM25 index handle both at our scale." },
  { what: "No live sync with the Policy Knowledge Base", why: "Out of scope. Admins choose and add documents by link, which keeps unapproved content out." },
  { what: "No stored analytics tables", why: "Dashboard numbers are SQL aggregates over the event tables. At this scale precomputed stats aren't needed." },
  { what: "No sessions table", why: "The signed cookie is enough until we need server-side revocation." },
  { what: "No Postgres enum types", why: "Text with a CHECK constraint is easier to change in a migration." },
  { what: "No CSS framework or chart library", why: "Fewer dependencies; the admin charts are small enough to draw in SVG." },
  { what: "No auto-published FAQs", why: "Admins review and write every FAQ, as the client requires." },
  { what: "No integration with IRB, COI or other enterprise systems, and no confidential records", why: "Out of scope; Nora uses only curated public or client-approved documents." },
  { what: "No MFA of our own, and English only", why: "UNC SSO provides MFA; multiple languages are out of scope." },
  { what: "No compliance determinations", why: "Nora gives informational guidance with sources and refers anything else to the responsible office." },
];

export const OPEN_QUESTIONS: string[] = [
  "**AI provider:** which LLM UNC approves for researchers' questions. Until then the LLM is off and Ask shows sources only. (client, ITS)",
  "**Privacy:** how long researchers' questions are kept, and whether they're anonymized after a period (`questions.user_id` is nullable for that). (client, ITS)",
  "**SSO:** ITS needs the SP's entityID, ACS URL and certificates, which depend on the production hostname. (client's team, ITS)",
  "**Hosting details:** Postgres with pgvector, outbound access to Hugging Face and the LLM, the image registry, hostname and secrets on CloudApps. (client's team)",
  "**Answer standards and testing:** the Link's final disclaimer and referral wording, and their own test questions to replace ours in the evaluation. (the Link)",
  "**Review cycles:** review dates for each policy, so overdue ones can be listed. (the Link)",
];

export const TASKS: { task: string; steps: string[] }[] = [
  {
    task: "Run Nora on your machine",
    steps: [
      "Install Docker, download or clone the repo, and run `docker compose up --build` from the repo root. The first start takes 2 to 5 minutes; wait for `Application startup complete`.",
      "Open http://localhost:5173 and sign in as `researcher1` or `admin1`. API docs are at http://localhost:8000/api/docs.",
      "Both servers hot-reload. `docker compose down -v` wipes the database; the next start re-creates, re-seeds and re-indexes it. Step-by-step instructions and a video are on the [Code page](/deliverables/code#setup).",
    ],
  },
  {
    task: "Add an API endpoint",
    steps: [
      "Write the request and response shapes in `docs/api.md` first.",
      "Add matching Pydantic models in `backend/app/schemas/` and TypeScript types in `frontend/src/api/types.ts`.",
      "Add the route to a router in `backend/app/api/` (or a new router, included in `create_app()` in `main.py`). Depend on `get_current_user`, or on `require_role(Role.ADMIN)` for admin routes.",
      "Write tests in `backend/tests/` using the `client` and `make_user` fixtures and the `login` helper. Coverage must stay at 100%.",
      "Add a function to `researcherApi.ts` or `adminApi.ts` and call it from the page.",
    ],
  },
  {
    task: "Add or change a table",
    steps: [
      "Edit or add a model in `backend/app/models/`; import any new module in `app/models/__init__.py`. Name CHECK constraints (`name=\"role_valid\"`).",
      "From `backend/`, run `alembic revision --autogenerate -m \"what changed\"`, then read the generated file and fix anything Alembic missed (for example, generated columns or extensions).",
      "Run `alembic upgrade head`, update the seed script if needed, and update `docs/database.md` and this document.",
      "If two branches each add a migration, set one's `down_revision` to the other's revision so Alembic doesn't end up with two heads.",
    ],
  },
  {
    task: "Add a frontend page",
    steps: [
      "Create the component in `frontend/src/pages/researcher/` or `pages/admin/`, with a `*.test.tsx` next to it.",
      "Add its route in `App.tsx`, inside the right `AppLayout` (and under `RequireRole` for admin pages).",
      "Give its item in `layout/navItems.ts` a `to` so it stops showing as \"Soon\".",
      "Use the variables in `theme.css` for colors and spacing; check it at phone width (the layout switches below 48rem).",
    ],
  },
  {
    task: "Add or update policies",
    steps: [
      "One at a time: an admin pastes the Repository link in Content Management, reviews the draft and publishes it. It reaches Ask the next time `python -m app.rag` runs (every start).",
      "In bulk, from a new Link spreadsheet: regenerate `policy_inventory.json` and `policy_tags.json` with `backend/scripts/build_policy_inventory.py`, then run `python -m app.seed` and `python -m app.rag`. Both are idempotent.",
    ],
  },
  {
    task: "Change the Ask pipeline",
    steps: [
      "Read `docs/rag.md`, especially its build log, which records every decision with evidence.",
      "Run `python -m app.rag eval` before and after the change, and keep it only if the numbers hold. Re-tune the gate threshold if the reranker, chunking or documents change.",
      "Replace the team's questions in `app/rag/data/eval_questions.json` with the Link's when they arrive.",
    ],
  },
  {
    task: "Switch to UNC SSO",
    steps: [
      "Add a Shibboleth provider that reads the identity headers set by the SSO proxy (trusting them only from the proxy), then calls `record_login()` and sets the session.",
      "Allow `shibboleth` in `Settings.auth_provider` and set `AUTH_PROVIDER=shibboleth`. The mock login router then isn't mounted.",
      "Point logout at the SSO logout URL. Routes need no changes. See `docs/auth.md`, which lists what ITS needs to register Nora.",
    ],
  },
];

export const GOTCHAS: string[] = [
  "Production refuses to start if `AUTH_PROVIDER=mock` or `SESSION_SECRET` is the development default. That's intentional; until SSO exists, run with a non-production `ENVIRONMENT` as a pilot, and keep it off the public internet, since anyone can sign in as `admin1`.",
  "On OpenShift the container can't write to `/app`, so set `MODEL_CACHE_DIR` to a writable folder (such as `/tmp/models`) or a volume, or the models can't download.",
  "The first start downloads the models and indexes every policy, which takes minutes. Sign-in shows error 502 until the backend logs `Application startup complete`.",
  "CI fails if backend coverage drops below 100%, if Ruff or oxlint finds issues, if migrations don't apply, or if either Docker image fails to build.",
  "Changing an API shape means changing `docs/api.md`, the Pydantic schema and `types.ts` in the same PR.",
  "Carolina Blue (`#4B9CD3`) is too light for text on white. Use navy for text and links.",
  "Each reranker scores on its own scale, so re-tune the confidence gate's threshold whenever the reranker changes.",
  "The project's design records in `docs/` are kept current with each change. When a decision is made, add a dated entry to `docs/decisions.md`.",
];

export const RELATED: { title: string; href: string; text: string }[] = [
  { title: "Specifications (D1)", href: "/deliverables/product-specification", text: "User stories and the functional, non-functional and interface requirements (the F, NF and I numbers referenced in code and docs)." },
  { title: "Test Plan (D3)", href: "/deliverables/test-plan", text: "What we test and how: unit, integration, system and acceptance testing." },
  { title: "User Manual (D4)", href: "/deliverables/user-manual", text: "Guides for researchers, administrators and developers, with how-to videos." },
  { title: "Code (D5)", href: "/deliverables/code", text: "The code package, with step-by-step setup instructions and a setup video." },
  { title: "Requirements Checklist", href: "/checklist", text: "Which requirements are built, and why the rest weren't." },
  { title: "Architecture Diagram (M7)", href: "/deliverables/architecture-diagram", text: "Our first, simpler architecture diagram, from the midterm." },
  { title: "Platform Selection (M6)", href: "/deliverables/platform-selection", text: "The alternatives we compared for each part of the stack." },
  { title: "System Metaphor (M5)", href: "/deliverables/system-metaphor", text: "Nora as a reference library: a quick mental model." },
  { title: "Client Handoff Plan (M8)", href: "/deliverables/client-handoff-plan", text: "How the code, hosting and accounts pass to UNC Research." },
];

export const REPO_DOCS: { file: string; text: string }[] = [
  { file: "docs/product.md", text: "Clients, users, product rules and the admin dashboard requirements" },
  { file: "docs/api.md", text: "Every endpoint's request and response" },
  { file: "docs/database.md", text: "The full schema, and which tables feed each dashboard measure" },
  { file: "docs/auth.md", text: "Mock login, UNC SSO plans and the admin list" },
  { file: "docs/frontend.md", text: "Routes, layout, navigation and styling rules" },
  { file: "docs/rag.md", text: "The Ask pipeline design, models, evaluation and build log" },
  { file: "docs/deployment.md", text: "Environments and CloudApps requirements" },
  { file: "docs/roadmap.md", text: "Milestones and what's built" },
  { file: "docs/decisions.md", text: "Dated decision log and open questions" },
];
