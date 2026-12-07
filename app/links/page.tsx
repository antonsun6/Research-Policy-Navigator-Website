import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";

type RelatedLink = {
  title: string;
  url: string;
  description?: string;
};

type LinkCategory = {
  title: string;
  links: RelatedLink[];
};

// Group links by category, e.g. "UNC Research Policies", "Technologies".
const CATEGORIES: LinkCategory[] = [
  {
    title: "COMP 523",
    links: [
      {
        title: "COMP 523 course website",
        url: "https://www.cs.unc.edu/~stotts/COMP523-F26/",
        description: "Course home page for Fall 2026.",
      },
      {
        title: "Deliverables",
        url: "https://www.cs.unc.edu/~stotts/COMP523-F26/deliverables.html",
        description: "The course's list of required project deliverables.",
      },
      {
        title: "Team rules guidelines",
        url: "https://www.cs.unc.edu/~stotts/COMP523-F26/teamRules.html",
        description: "Course guidance on writing team behavior and coding rules.",
      },
    ],
  },
  {
    title: "UNC Research Policy",
    links: [
      {
        title: "UNC Policy Knowledge Base: Research",
        url: "https://policies.unc.edu/TDClient/2833/Portal/KB/Category/21680/Research",
        description:
          "UNC's research policy repository, the source material for Nora.",
      },
      {
        title: "UNC Research branding",
        url: "https://research.unc.edu/news/branding/",
        description:
          "Official UNC Research logos, images, and brand guidelines for Nora's UI.",
      },
    ],
  },
  {
    title: "Our Project",
    links: [
      {
        title: "Project code repository",
        url: "https://github.com/jerrywen2005/Nora-Research-Policy-Navigator",
        description: "GitHub repository for Nora.",
      },
      {
        title: "Download the code (.zip)",
        url: "https://github.com/jerrywen2005/Nora-Research-Policy-Navigator/archive/refs/heads/dev.zip",
        description:
          "Nora's final code as one package. Install steps are in its README and on the Code deliverable page.",
      },
      {
        title: "Setup video",
        url: "https://www.youtube.com/watch?v=oj2R8gpDwOo",
        description:
          "Downloading, installing and running Nora on one computer (no narration; the written steps are on the Code page).",
      },
      {
        title: "Team website repository",
        url: "https://github.com/antonsun6/Research-Policy-Navigator-Website",
        description: "GitHub repository for this website.",
      },
      {
        title: "Team project document",
        url: "https://docs.google.com/document/d/1562NoqD9J1R6apC7jzX5-mpf5bDjDKMDAfLQm35i0H4/edit?usp=sharing",
        description: "Our shared Google Doc with project and team materials.",
      },
      {
        title: "Midterm presentation slides",
        url: "https://docs.google.com/presentation/d/1O0Orxlok_bTgrbHaOwihrkK2-lytLHTvkFrpDAPimJw/edit?usp=sharing",
        description: "Our Oct 5 midterm presentation (Google Slides). Every presentation is on the Presentations page.",
      },
      {
        title: "RAG tech talk slides",
        url: "https://docs.google.com/presentation/d/1-YEBa96vZCVtgozI1HmThTfhyBN8rXVg/edit?usp=sharing&ouid=109504961829361109080&rtpof=true&sd=true",
        description: "Our Nov 2 tech talk on Retrieval-Augmented Generation.",
      },
      {
        title: "RAG tech talk demo code",
        url: "https://github.com/jerrywen2005/Rag-Demo-Tech-Talk",
        description: "The small RAG app we demoed live in the tech talk.",
      },
      {
        title: "Final presentation video",
        url: "https://youtu.be/fm2RD6Y5J54",
        description: "Our COMP 523 final demo presentation of Nora.",
      },
      {
        title: "Final presentation slides",
        url: "https://docs.google.com/presentation/d/1_nwbMVSePidEtaLNk1rxLQuuSnSN9FlM/edit?usp=sharing&ouid=109504961829361109080&rtpof=true&sd=true",
        description: "The PowerPoint deck used in our final presentation video.",
      },
      {
        title: "Midterm demo video",
        url: "https://www.youtube.com/watch?v=_PJUcRrzcuw",
        description: "Our Oct 13 Zoom demo of Nora's first two workflows to Jeanne Lovmo.",
      },
    ],
  },
];

export default function LinksPage() {
  return (
    <div className="flex flex-col gap-12">
      <PageHeader eyebrow="Related Links" title="Resources">
        External resources we reference for this project: UNC research policy
        material, similar projects, and the technologies we build with.
      </PageHeader>

      {CATEGORIES.length === 0 ? (
        <EmptyState>Related links will be posted here.</EmptyState>
      ) : (
        CATEGORIES.map((category) => (
          <section key={category.title} className="flex flex-col gap-6">
            <SectionHeading>{category.title}</SectionHeading>
            <ul className="mx-auto flex w-full max-w-3xl flex-col gap-3 text-left">
              {category.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-2xl card-surface p-5 transition-colors hover:border-[var(--carolina)]"
                  >
                    <p className="font-semibold text-[var(--navy)]">
                      {link.title}
                      <span className="ml-1 text-[var(--carolina)]">↗</span>
                    </p>
                    {link.description && (
                      <p className="mt-1 text-sm text-[var(--foreground)]/70">
                        {link.description}
                      </p>
                    )}
                    <p className="mt-1 truncate text-xs text-[var(--foreground)]/40">
                      {link.url}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
