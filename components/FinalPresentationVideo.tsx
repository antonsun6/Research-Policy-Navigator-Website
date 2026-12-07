// Our COMP 523 final demo presentation video (due Sun, Dec 6) and the slides
// shown in it.
export const FINAL_PRESENTATION_URL = "https://youtu.be/fm2RD6Y5J54";
export const FINAL_SLIDES_URL = "/presentations/Nora-Final-Presentation.pdf";
const EMBED_URL = "https://www.youtube-nocookie.com/embed/fm2RD6Y5J54";

const LINKS = [
  { href: FINAL_SLIDES_URL, label: "Presentation slides (PDF)" },
  { href: FINAL_PRESENTATION_URL, label: "Watch on YouTube" },
];

export default function FinalPresentationVideo() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <div className="aspect-video w-full overflow-hidden rounded-2xl card-surface">
        <iframe
          src={EMBED_URL}
          title="Nora: COMP 523 final presentation"
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full card-surface px-4 py-2 text-sm font-medium text-[var(--navy)] transition-colors hover:border-[var(--carolina)]"
          >
            {link.label}
            <span className="ml-1 text-[var(--carolina)]">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
