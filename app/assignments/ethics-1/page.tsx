import { Fragment } from "react";
import Link from "next/link";
import { STATUS_STYLES, type DeliverableStatus } from "@/lib/deliverables";
import * as ethics1 from "./ethics";
import * as ethics2 from "./ethics2";
import type { Block, Section } from "./ethics";

// Both ethics assignments live on this page; the jump links and the
// Assignments index link to these anchors.
const PAPERS = [
  { id: "ethics-1", label: "Ethics 1: Ethics in Software Engineering" },
  { id: "ethics-2", label: "Ethics 2: Revised analysis" },
];

// Renders **bold** and *italic* inside a string.
function Inline({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((piece, i) => {
    if (piece.startsWith("**") && piece.endsWith("**") && piece.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[var(--navy)]">
          {piece.slice(2, -2)}
        </strong>
      );
    }
    if (piece.startsWith("*") && piece.endsWith("*") && piece.length > 2) {
      return <em key={i}>{piece.slice(1, -1)}</em>;
    }
    return <Fragment key={i}>{piece}</Fragment>;
  });
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") {
    return (
      <p className="leading-relaxed text-[var(--foreground)]/80">
        <Inline text={block} />
      </p>
    );
  }
  if ("list" in block) {
    const List = block.ordered ? "ol" : "ul";
    return (
      <List
        className={`flex flex-col gap-2 pl-5 leading-relaxed text-[var(--foreground)]/80 ${
          block.ordered ? "list-decimal" : "list-disc"
        }`}
      >
        {block.list.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </List>
    );
  }
  if ("email" in block) {
    return (
      <div className="overflow-hidden rounded-xl border border-[var(--border)] border-l-4 border-l-[var(--carolina)]">
        <p className="border-b border-[var(--border)] bg-[var(--carolina-soft)]/50 px-4 py-2.5 text-sm text-[var(--navy)]">
          <span className="font-semibold">Subject:</span> {block.email.subject}
        </p>
        <p className="px-4 py-3 text-sm leading-relaxed text-[var(--foreground)]/80">
          {block.email.body}
        </p>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full text-sm">
        <thead className="bg-[var(--carolina-soft)]/50 text-left text-[var(--navy)]">
          <tr>
            {block.table.head.map((cell) => (
              <th key={cell} className="px-4 py-2.5 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map(([failure, response]) => (
            <tr key={failure} className="border-t border-[var(--border)] align-top">
              <td className="px-4 py-2.5 text-[var(--foreground)]/70">{failure}</td>
              <td className="px-4 py-2.5 text-[var(--foreground)]/80">{response}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PaperHeader({
  id,
  status,
  title,
  children,
}: {
  id: string;
  status: DeliverableStatus;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="flex scroll-mt-20 flex-col items-center gap-4">
      <span
        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
      >
        {status}
      </span>
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--navy)]">{title}</h2>
      {children}
    </div>
  );
}

function Paper({
  intro,
  sections,
  references,
  extraSource,
}: {
  intro: Block[];
  sections: Section[];
  references: { citation: string; url: string }[];
  extraSource?: string;
}) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 text-left">
      <section className="flex flex-col gap-4 rounded-2xl card-surface px-6 py-6 sm:px-8">
        {intro.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
      </section>

      {sections.map((section) => (
        <section key={section.heading} className="overflow-hidden rounded-2xl card-surface">
          <header className="border-b border-[var(--border)] border-l-4 border-l-[var(--navy)] bg-[var(--carolina-soft)]/50 px-6 py-4 sm:px-8">
            <h3 className="text-xl font-semibold tracking-tight text-[var(--navy)]">
              {section.heading}
            </h3>
          </header>
          <div className="flex flex-col gap-6 px-6 py-6 sm:px-8">
            {section.parts.map((part, i) => (
              <div key={part.heading ?? i} className="flex flex-col gap-3">
                {part.heading && (
                  <h4 className="font-semibold text-[var(--navy)]">{part.heading}</h4>
                )}
                {part.blocks.map((block, j) => (
                  <BlockView key={j} block={block} />
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="rounded-2xl card-surface px-6 py-6 sm:px-8">
        <h3 className="text-xl font-semibold tracking-tight text-[var(--navy)]">References</h3>
        <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-[var(--foreground)]/80">
          {references.map((ref) => (
            <li key={ref.url}>
              {ref.citation}{" "}
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-[var(--carolina-ink)] hover:underline"
              >
                {ref.url}
              </a>
            </li>
          ))}
          {extraSource && <li>{extraSource}</li>}
        </ul>
      </section>
    </article>
  );
}

export default function EthicsPage() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-center gap-3">
        <Link href="/assignments" className="text-sm text-[var(--carolina-ink)] hover:underline">
          ← All assignments
        </Link>
        <nav
          aria-label="Ethics assignments"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm"
        >
          {PAPERS.map((paper, i) => (
            <a
              key={paper.id}
              href={`#${paper.id}`}
              className="font-medium text-[var(--foreground)]/60 transition-colors hover:text-[var(--navy)]"
            >
              <span className="mr-1.5 text-[var(--carolina-ink)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              {paper.label}
            </a>
          ))}
        </nav>
      </div>

      <PaperHeader id="ethics-1" status="Delivered" title={PAPERS[0].label}>
        <p className="text-sm text-[var(--foreground)]/60">
          {ethics1.AUTHORS.join(", ")} · COMP 523, Dr. Paul Stotts
        </p>
      </PaperHeader>
      <Paper
        intro={ethics1.INTRO}
        sections={ethics1.SECTIONS}
        references={ethics1.REFERENCES}
      />

      <hr className="mx-auto w-full max-w-3xl border-[var(--border)]" />

      <PaperHeader id="ethics-2" status="In Progress" title={PAPERS[1].label}>
        <p className="text-sm text-[var(--foreground)]/60">
          {ethics1.AUTHORS.join(", ")} · COMP 523, Dr. Paul Stotts
        </p>
        <p className="text-sm text-[var(--foreground)]/60">
          <Inline text={ethics2.MEETING} />
        </p>
      </PaperHeader>
      <Paper
        intro={ethics2.INTRO}
        sections={ethics2.SECTIONS}
        references={ethics2.REFERENCES}
        extraSource={ethics2.COURSE_SOURCES}
      />
    </div>
  );
}
