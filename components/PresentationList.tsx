import { PRESENTATIONS } from "@/lib/presentations";

export default function PresentationList() {
  return (
    <ul className="mx-auto flex w-full max-w-3xl flex-col gap-3 text-left">
      {PRESENTATIONS.map((p) => (
        <li key={p.title} className="rounded-2xl card-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--carolina-ink)]">
            {p.date} · {p.audience}
          </p>
          <h3 className="mt-1 font-semibold text-[var(--navy)]">{p.title}</h3>
          <p className="mt-1 text-sm text-[var(--foreground)]/70">{p.summary}</p>
          {p.links.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {p.links.map((link) => {
                const external = !link.href.startsWith("/");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="rounded-full card-surface px-3 py-1.5 text-sm font-medium text-[var(--navy)] transition-colors hover:border-[var(--carolina)]"
                  >
                    {link.label}
                    <span className="ml-1 text-[var(--carolina)]">{external ? "↗" : "→"}</span>
                  </a>
                );
              })}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
