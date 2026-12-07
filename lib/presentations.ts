// Every class and client presentation, newest first. Shown on the Presentations page and the
// Deliverables page.

export type PresentationLink = { label: string; href: string };

export type Presentation = {
  date: string; // Shown as written, e.g. "Sun, Dec 6, 2026".
  title: string;
  audience: string;
  summary: string;
  links: PresentationLink[];
};

export const FINAL_VIDEO_URL = "https://youtu.be/fm2RD6Y5J54";
export const FINAL_SLIDES_PPTX_URL =
  "https://docs.google.com/presentation/d/1_nwbMVSePidEtaLNk1rxLQuuSnSN9FlM/edit?usp=sharing&ouid=109504961829361109080&rtpof=true&sd=true";

export const PRESENTATIONS: Presentation[] = [
  {
    date: "Sun, Dec 6, 2026",
    title: "Final presentation",
    audience: "COMP 523",
    summary:
      "A recorded walkthrough of Nora: the problem it solves, a demo of every researcher and admin feature, how the RAG pipeline works, the stack and hosting, who built what, and where the project stands at handoff.",
    links: [
      { label: "Video (YouTube)", href: FINAL_VIDEO_URL },
      { label: "Slides (PowerPoint)", href: FINAL_SLIDES_PPTX_URL },
    ],
  },
  {
    date: "Thu, Nov 19, 2026",
    title: "Steering Group showcase",
    audience: "The client's research compliance Steering Group",
    summary:
      "A live demo of the full researcher experience, including subtopic tags, for the Steering Group that oversees the Research Policy Navigator Link. This demo was given live and wasn't recorded; the final presentation video shows the same features.",
    links: [],
  },
  {
    date: "Sun, Nov 15, 2026",
    title: "MVP video demo",
    audience: "Our coach, Vinir Rai (recorded on Zoom)",
    summary:
      "Our formal MVP demo video, recorded on Zoom and sent to our coach: a walkthrough of Nora's workflows and the requirements we built.",
    links: [{ label: "Video (YouTube)", href: "https://www.youtube.com/watch?v=ZDu8ulMhtOQ" }],
  },
  {
    date: "Thu, Nov 12, 2026",
    title: "MVP demo",
    audience: "Our coach, Vinir Rai (live on a call)",
    summary:
      "A live demo of the MVP, which had to have every functional requirement and at least 75% of the non-functional requirements working, checked off against the requirements checklist on this site. It was demoed live on the call and wasn't recorded.",
    links: [{ label: "Requirements checklist", href: "/checklist" }],
  },
  {
    date: "Mon, Nov 2, 2026",
    title: "Tech talk: Retrieval-Augmented Generation (RAG)",
    audience: "COMP 523",
    summary:
      "What RAG is, why Nora uses it, the ways to build it and where it's used, with a live demo of a small RAG app answering UNC research policy questions with citations.",
    links: [
      {
        label: "Slides (PowerPoint)",
        href: "https://docs.google.com/presentation/d/1-YEBa96vZCVtgozI1HmThTfhyBN8rXVg/edit?usp=sharing&ouid=109504961829361109080&rtpof=true&sd=true",
      },
      { label: "Demo code (GitHub)", href: "https://github.com/jerrywen2005/Rag-Demo-Tech-Talk" },
    ],
  },
  {
    date: "Tue, Oct 13, 2026",
    title: "Midterm demo",
    audience: "Our client, Jeanne Lovmo (recorded on Zoom)",
    summary:
      "Our first working demo, recorded on Zoom with Jeanne and submitted as the Oct 14 demo video: mock sign-in with separate researcher and admin views, then browsing topics and searching policies.",
    links: [{ label: "Video (YouTube)", href: "https://www.youtube.com/watch?v=_PJUcRrzcuw" }],
  },
  {
    date: "Mon, Oct 5, 2026",
    title: "Midterm presentation",
    audience: "COMP 523",
    summary:
      "The problem and our users, the system metaphor and UI mockups, the planned architecture, and our platform choices.",
    links: [
      {
        label: "Slides (Google Slides)",
        href: "https://docs.google.com/presentation/d/1O0Orxlok_bTgrbHaOwihrkK2-lytLHTvkFrpDAPimJw/edit?usp=sharing",
      },
      {
        label: "Earlier draft",
        href: "https://docs.google.com/presentation/d/1GuRE6Fun3bqSqhxmSSWdqnYrIDVIcVi9l0g0fTJ22U4/edit?usp=sharing",
      },
    ],
  },
];
