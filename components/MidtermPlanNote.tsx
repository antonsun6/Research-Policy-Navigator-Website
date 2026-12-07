import Link from "next/link";

// Shown on milestones written for the midterm (Oct 5) that we kept as a record of the plan rather
// than updating as the build changed.
export default function MidtermPlanNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-left text-sm text-amber-900">
      <p className="font-semibold">This is our midterm plan, from early October.</p>
      <p className="mt-1">
        {children} Our{" "}
        <Link href="/presentations" className="font-medium underline underline-offset-2">
          final presentation
        </Link>{" "}
        and the{" "}
        <a
          href="https://github.com/jerrywen2005/Nora-Research-Policy-Navigator/tree/dev/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline underline-offset-2"
        >
          repository&apos;s docs
        </a>{" "}
        describe the architecture as built.
      </p>
    </div>
  );
}
