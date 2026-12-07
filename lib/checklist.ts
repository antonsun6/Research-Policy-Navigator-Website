// Which D1 requirements are built. The requirement text comes from the product specification
// (app/deliverables/product-specification/spec.ts); this file only records progress. Tick an
// item by setting `done: true` when its work is merged to Nora's dev branch, and add a note when
// part of it is still open.

export type ChecklistStatus = {
  done: boolean;
  note?: string;
};

export const CHECKLIST_UPDATED = "Dec 7, 2026";

// Unticked items carry the documented reason they weren't completed, as our coach asked on Nov 12.
export const CHECKLIST_STATUS: Record<string, ChecklistStatus> = {
  // Functional, Definite
  F1: { done: true },
  F2: { done: true },
  F3: { done: true },
  F4: { done: true },
  F5: { done: true },
  F6: { done: true },
  F7: { done: true },
  F8: { done: true },
  F9: { done: true },
  F10: { done: true },
  // Every part of the spec text is built. Ask searches only active, authoritative documents at
  // question time, so archiving takes effect at once; a newly published document is indexed on the
  // next `python -m app.rag` run, which happens at every start.
  F11: { done: true },

  // Functional, Perhaps (optional in D1)
  F12: {
    done: false,
    note: "Dropped for the semester. Matching everyday terms means running the Ask retrieval models (about 7 s on a laptop CPU) on every search, which would break the 1-second search target (NF5). Whether that's affordable depends on the server the client's team provides on Carolina CloudApps, which wasn't set up during the semester. Recommended for the next team once that hardware is known.",
  },
  F13: {
    done: false,
    note: "Dropped: depends on data from the Link. Documents can store a review-due date, but the Link's policy inventory (197 policies, Oct 28) has no review dates or review cycles to load, so there was nothing to list as overdue. Once the Link supplies review cycles, listing overdue documents on the dashboard is a small addition.",
  },
  F14: {
    done: false,
    note: "Dropped: waiting on the Link. This requirement only starts once the Link decides how conflicting, outdated or duplicate content should be handled and who is notified, and that decision wasn't made during the semester.",
  },
  F15: {
    done: false,
    note: "Not built this semester: we put our time into the Definite requirements first. The dashboard already filters by date range and shows questions and views by topic. A topic filter is listed as future work for the next COMP 523 team.",
  },
  F16: {
    done: false,
    note: "Dropped: depends on UNC ITS and the client's hosting. ITS registers Nora for single sign-on only once it has our SP's entityID, ACS URL and certificates, and those depend on the production hostname in the client's Carolina CloudApps project, which the client's team owns and hadn't set up. The code is ready for it: sign-in is behind a provider setting, and a mock Onyen sign-in stands in until then.",
  },
  F17: {
    done: false,
    note: "Dropped: depends on UNC approving an AI provider. Suggesting follow-up questions needs an LLM, and UNC hasn't approved one for researchers' questions, so Nora ships with the LLM off by default.",
  },
  F18: {
    done: false,
    note: "Dropped: depends on UNC approving an AI provider. Answering a follow-up that refers to the previous answer needs an LLM, and UNC hasn't approved one, so Nora ships with the LLM off by default.",
  },
  F19: {
    done: false,
    note: "Dropped: needs real usage. Grouping similar questions is only meaningful with real researchers' questions, and there are none until the client's team deploys Nora for researchers. The dashboard already lists the most frequently asked questions as FAQ candidates.",
  },
  F20: {
    done: false,
    note: "Not built this semester: we put our time into the Definite requirements first. Archiving keeps old documents instead of deleting them (NF7), but metadata changes aren't logged. Listed as future work for the next COMP 523 team.",
  },
  F21: {
    done: false,
    note: "Dropped: depends on UNC single sign-on (F16). Adding admins by Onyen only works once sign-in uses real UNC identities; until then the admin list is set at deployment.",
  },

  // Non-functional, Definite
  NF1: { done: true },
  NF2: { done: true },
  NF3: {
    done: false,
    note: "The evaluation is built and runs, but its target can't be checked as written: it must run on the Link's sample questions, which the Link never provided. On our own 20 answerable questions the right policy is in the top five for 20 of 20, meeting that target. Telling research questions from non-research ones needs an LLM (41 of 42 sorted correctly with one), but UNC hasn't approved a provider; without one, 31 of 39 out-of-scope questions are referred, below the 90% target.",
  },
  NF4: { done: true },
  NF5: {
    done: false,
    note: "Answer time depends on two things outside our control: the server Nora runs on (the client's Carolina CloudApps project, which wasn't set up during the semester) and the AI provider UNC approves. On a laptop CPU, retrieval alone takes about 7 s (median), before the LLM writes the answer, so it couldn't be measured or tuned on the real environment. Faster answers are listed as future work.",
  },
  NF6: { done: true },
  NF7: { done: true },
  NF8: { done: true },
  NF9: { done: true },
  // CI enforces lint and 100% backend coverage. Handoff docs: the README, the repository's docs/,
  // the Design Document, the Client Handoff Plan, and the setup guide and videos.
  NF10: { done: true },
};
