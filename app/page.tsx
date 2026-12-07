import Link from "next/link";
import FinalPresentationVideo from "@/components/FinalPresentationVideo";
import NextMeeting from "@/components/NextMeeting";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import WeeksIn from "@/components/WeeksIn";
import {
  DELIVERABLES,
  DELIVERED_COUNT,
  NEXT_DELIVERABLE,
} from "@/lib/deliverables";

const STATS: { label: string; value: React.ReactNode; small?: boolean }[] = [
  { label: "Weeks in", value: <WeeksIn /> },
  { label: "Next meeting", value: <NextMeeting />, small: true },
  { label: "Deliverables shipped", value: `${DELIVERED_COUNT} of ${DELIVERABLES.length}` },
  {
    label: "Next milestone",
    value: NEXT_DELIVERABLE
      ? `${NEXT_DELIVERABLE.id} · ${NEXT_DELIVERABLE.title}`
      : "All delivered",
    small: true,
  },
];

const QUICK_LINKS = [
  {
    href: "/team",
    title: "Team & Contacts",
    description: "Who's on the project, roles, and how to reach the client.",
  },
  {
    href: "/schedule",
    title: "Scheduling & Timeline",
    description: "Coach check-ins, client meetings, and internal syncs.",
  },
  {
    href: "/journal",
    title: "Meetings & Decisions",
    description: "Summaries of each meeting, decisions made, and action items.",
  },
  {
    href: "/deliverables",
    title: "Deliverables",
    description: "Our five formal deliverables and eight milestones, including the code.",
  },
  {
    href: "/presentations",
    title: "Presentations",
    description: "Our final presentation video and slides, and every earlier presentation and demo.",
  },
  {
    href: "/assignments",
    title: "Assignments",
    description: "Other COMP 523 assignments, like the ethics assignment.",
  },
  {
    href: "/rules",
    title: "Team Rules",
    description: "How our team communicates, meets, and shares work.",
  },
  {
    href: "/links",
    title: "Related Links",
    description: "Policy resources, similar projects, and tech references.",
  },
];

export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-16">
      <PageHeader eyebrow="Team A - COMP 523" title="Nora the Policy Navigator">
        An AI-assisted policy navigator helping UNC researchers get fast,
        source-grounded answers to compliance questions.
      </PageHeader>

      <section className="mx-auto flex max-w-3xl flex-col gap-5">
        <SectionHeading>Our Project</SectionHeading>
        <p className="text-base leading-relaxed text-[var(--foreground)]/75">
          Nora is a web application designed to help
          UNC researchers quickly find and understand research-related
          policies and guidance. Instead of searching across numerous policy
          documents, websites, FAQs, and resources, researchers can ask
          questions in plain language and receive concise, source-grounded
          answers with citations and links to the relevant UNC Research
          materials.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <SectionHeading>Final Presentation</SectionHeading>
        <p className="mx-auto max-w-2xl text-center text-sm text-[var(--foreground)]/70">
          Our final demo presentation video: what Nora does, a walkthrough of
          the application, and the state we&apos;re leaving the project in.
          The slides we used are linked below the video.
        </p>
        <FinalPresentationVideo />
      </section>

      <section className="mx-auto grid w-full max-w-4xl grid-cols-2 overflow-hidden rounded-2xl card-surface sm:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-5 py-6 ${i > 0 ? "sm:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t sm:border-t-0" : ""} border-[var(--border)]`}
          >
            <p
              className={`flex min-h-9 items-center justify-center font-semibold tracking-tight text-[var(--navy)] ${
                stat.small ? "text-lg leading-tight" : "text-3xl"
              }`}
            >
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[var(--foreground)]/50">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-6">
        <SectionHeading>Jump to</SectionHeading>
        <div className="mx-auto grid w-full max-w-4xl gap-4 sm:grid-cols-3">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-2xl card-surface p-6 transition-colors hover:border-[var(--carolina)]"
            >
              <h3 className="font-semibold text-[var(--navy)]">
                {link.title}
                <span className="ml-1 inline-block text-[var(--carolina)] transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </h3>
              <p className="mt-2 text-sm text-[var(--foreground)]/60">
                {link.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
