import SectionHeading from "@/components/SectionHeading";
import { STATUS_STYLES, findDeliverable } from "@/lib/deliverables";

const REPO = "https://github.com/jerrywen2005/Nora-Research-Policy-Navigator";
// dev is the repository's default branch and holds the final code.
const ZIP = `${REPO}/archive/refs/heads/dev.zip`;
const DOC = (path: string) => `${REPO}/blob/dev/${path}`;

const LINKS = [
  { label: "Repository on GitHub", href: REPO },
  { label: "Download the code (.zip)", href: ZIP },
  { label: "README: install and run", href: `${REPO}#download-and-install` },
];

const CONTENTS = [
  ["backend/", "FastAPI app (Python 3.12): API routes, the RAG pipeline, auth, Alembic migrations, seed data and pytest tests."],
  ["frontend/", "React + TypeScript app built with Vite, its Vitest tests, and the nginx config for the production image."],
  ["docs/", "Design docs: API contract, database schema, auth, RAG pipeline, deployment, roadmap and decision log."],
  ["docker-compose.yml", "The local stack: PostgreSQL 17 with pgvector, the backend and the frontend."],
  [".github/workflows/", "CI: lint, tests with 100% backend coverage, the frontend build, and both Docker images."],
];

const STEPS = [
  "Install Docker Desktop (Mac or Windows) or Docker Engine (Linux).",
  "Download the .zip above and unzip it, or clone the repository with git.",
  "In the unzipped folder, run `docker compose up --build`. The first run downloads the images and an embedding model, which takes a few minutes.",
  "Open http://localhost:5173 and sign in with the demo accounts `researcher1` or `admin1` (no password).",
  "Optional: for AI-written answers in Ask, copy `.env.example` to `.env` and set the `LLM_` settings it describes. Without them, Ask still shows the matching policy sections.",
];

const DOCS = [
  { label: "Docs index", href: DOC("docs/README.md") },
  { label: "API contract", href: DOC("docs/api.md") },
  { label: "Database schema", href: DOC("docs/database.md") },
  { label: "RAG pipeline", href: DOC("docs/rag.md") },
  { label: "Deployment on Carolina CloudApps", href: DOC("docs/deployment.md") },
  { label: "Decision log", href: DOC("docs/decisions.md") },
];

function Code({ text }: { text: string }) {
  // Renders `backticked` spans as code.
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") ? (
          <code key={i} className="rounded bg-[var(--carolina-soft)] px-1 py-0.5 text-[0.85em]">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-full card-surface px-4 py-2 text-sm font-medium text-[var(--navy)] transition-colors hover:border-[var(--carolina)]"
    >
      {label}
      <span className="ml-1 text-[var(--carolina)]">↗</span>
    </a>
  );
}

export default function CodePage() {
  const item = findDeliverable("D5");

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="font-mono text-xs font-semibold text-[var(--carolina-ink)]">
            {item.id}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[item.status]}`}
          >
            {item.status}
          </span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--navy)]">{item.title}</h2>
        <p className="mx-auto max-w-2xl text-[var(--foreground)]/70">{item.summary}</p>
        <div className="flex flex-wrap justify-center gap-3">
          {LINKS.map((l) => (
            <ExternalLink key={l.href} {...l} />
          ))}
        </div>
        <p className="mx-auto max-w-2xl text-center text-xs text-[var(--foreground)]/60">
          The final code is on the <code>dev</code> branch, the repository&apos;s default. The
          repository moves to UNC Research at the handoff on Tue, Dec 8, and GitHub redirects these
          links to its new home.
        </p>
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 text-left">
        <SectionHeading>What&apos;s in the Package</SectionHeading>
        <ul className="flex flex-col gap-2 rounded-2xl card-surface p-6 text-sm">
          {CONTENTS.map(([path, text]) => (
            <li key={path}>
              <code className="font-semibold text-[var(--navy)]">{path}</code>
              <span className="text-[var(--foreground)]/70"> — {text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 text-left">
        <SectionHeading>Unpack, Install and Run</SectionHeading>
        <ol className="flex list-decimal flex-col gap-2 rounded-2xl card-surface p-6 pl-10 text-sm text-[var(--foreground)]/80">
          {STEPS.map((step) => (
            <li key={step}>
              <Code text={step} />
            </li>
          ))}
        </ol>
        <p className="text-sm text-[var(--foreground)]/70">
          The README in the package has these steps, how to run without Docker, and the test and
          lint commands. Installing on Carolina CloudApps is covered in the deployment doc and the{" "}
          <a
            href="/deliverables/client-handoff-plan"
            className="font-medium text-[var(--carolina-ink)] underline underline-offset-2"
          >
            Client Handoff Plan
          </a>
          .
        </p>
      </section>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <SectionHeading>Developer Documentation</SectionHeading>
        <div className="flex flex-wrap justify-center gap-3">
          {DOCS.map((l) => (
            <ExternalLink key={l.href} {...l} />
          ))}
        </div>
      </section>
    </div>
  );
}
