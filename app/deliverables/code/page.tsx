import SectionHeading from "@/components/SectionHeading";
import { STATUS_STYLES, findDeliverable } from "@/lib/deliverables";
import {
  SETUP_INTRO,
  SETUP_STEPS,
  SETUP_VIDEO_ID,
  SETUP_VIDEO_URL,
  TROUBLESHOOTING,
  ZIP_URL,
} from "@/lib/setup";
import { Inline } from "../design-document/Markdown";

const REPO = "https://github.com/jerrywen2005/Nora-Research-Policy-Navigator";
const DOC = (path: string) => `${REPO}/blob/dev/${path}`;

const LINKS = [
  { label: "Repository on GitHub", href: REPO },
  // The .zip is of dev, the repository's default branch, which holds the final code.
  { label: "Download the code (.zip)", href: ZIP_URL },
  { label: "Setup video", href: SETUP_VIDEO_URL },
  { label: "README: install and run", href: `${REPO}#download-and-install` },
];

const CONTENTS = [
  ["backend/", "FastAPI app (Python 3.12): API routes, the RAG pipeline, auth, Alembic migrations, seed data and pytest tests."],
  ["frontend/", "React + TypeScript app built with Vite, its Vitest tests, and the nginx config for the production image."],
  ["docs/", "Design docs: API contract, database schema, auth, RAG pipeline, deployment, roadmap and decision log."],
  ["docker-compose.yml", "The local stack: PostgreSQL 17 with pgvector, the backend and the frontend."],
  [".github/workflows/", "CI: lint, tests with 100% backend coverage, the frontend build, and both Docker images."],
];

const DOCS = [
  { label: "Docs index", href: DOC("docs/README.md") },
  { label: "API contract", href: DOC("docs/api.md") },
  { label: "Database schema", href: DOC("docs/database.md") },
  { label: "RAG pipeline", href: DOC("docs/rag.md") },
  { label: "Deployment on Carolina CloudApps", href: DOC("docs/deployment.md") },
  { label: "Decision log", href: DOC("docs/decisions.md") },
];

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

      <section
        id="setup"
        className="mx-auto flex w-full max-w-3xl scroll-mt-24 flex-col gap-4 text-left"
      >
        <SectionHeading>Unpack, Install and Run</SectionHeading>
        <p className="text-sm text-[var(--foreground)]/70">{SETUP_INTRO}</p>

        <div className="aspect-video w-full overflow-hidden rounded-2xl card-surface">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${SETUP_VIDEO_ID}`}
            title="Nora: setting up and running locally"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="text-center text-xs text-[var(--foreground)]/60">
          The setup video has no narration, and it ends once Nora is running. The written steps
          below explain each part, including how to stop Nora (Ctrl+C) and how to reset its data
          (<code>docker compose down -v</code>) in step 7.
        </p>

        <ol className="flex flex-col gap-4">
          {SETUP_STEPS.map((step, i) => (
            <li key={step.title} className="rounded-2xl card-surface p-6">
              <h3 className="font-semibold text-[var(--navy)]">
                <span className="mr-2 text-[var(--carolina-ink)]">Step {i + 1}.</span>
                {step.title}
              </h3>
              {step.command && (
                <pre className="mt-3 overflow-x-auto rounded-lg bg-[var(--navy)] px-4 py-3 text-sm text-white">
                  <code>{step.command}</code>
                </pre>
              )}
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-[var(--foreground)]/80 marker:text-[var(--carolina)]">
                {step.details.map((d) => (
                  <li key={d}>
                    <Inline text={d} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <h3 className="mt-4 text-lg font-semibold text-[var(--navy)]">If something goes wrong</h3>
        <ul className="flex flex-col gap-3 rounded-2xl card-surface p-6 text-sm">
          {TROUBLESHOOTING.map((t) => (
            <li key={t.problem}>
              <p className="font-semibold text-[var(--navy)]">
                <Inline text={t.problem} />
              </p>
              <p className="mt-0.5 text-[var(--foreground)]/80">
                <Inline text={t.fix} />
              </p>
            </li>
          ))}
        </ul>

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
