import Link from "next/link";

// Shown on milestones written for the midterm (Oct 5) that we kept as a record of the plan rather
// than updating as the build changed.
export default function MidtermPlanNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-left text-sm text-amber-900">
      <p className="font-semibold">This is our midterm plan, from early October.</p>
      <p className="mt-1">
        {children} The{" "}
        <Link
          href="/deliverables/design-document"
          className="font-medium underline underline-offset-2"
        >
          Design Document
        </Link>{" "}
        describes the architecture as built.
      </p>
    </div>
  );
}
