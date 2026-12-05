// Ethics 2: "Revised analysis", our team's follow-up to Ethics 1 for COMP 523
// (Dr. Paul Stotts). We applied the "Ethics Scenarios" and "What Can You Do?"
// tools to our own MyCity case and to another Section 1 team's Flo Health case.
//
// Strings may use **bold** and *italic*; the page renders them.

import type { Block, Section } from "./ethics";

// TODO: fill in the meeting date and everyone who attended.
export const MEETING = "**Team meeting:** [date], attended by [names: list everyone present]";

export const INTRO: Block[] = [
  "We read the \"Ethics Scenarios\" and \"What Can You Do?\" decks together, then applied their tools to one of our own Ethics 1 cases (New York City's MyCity chatbot) and to a case another Section 1 team chose (Flo Health's data sharing, Issue 12 in the section summary).",
];

export const SECTIONS: Section[] = [
  {
    heading: "Case A (ours): New York City's MyCity chatbot",
    parts: [
      {
        heading: "The case, briefly",
        blocks: [
          "In October 2023 NYC launched an AI chatbot to answer business owners' questions about city rules, drawing on more than 2,000 official pages. In March 2024 The Markup found that it confidently gave illegal advice: that employers could take workers' tips, that landlords could refuse Section 8 vouchers, and that stores could go cash-free. The city kept it online as a \"pilot\" and added disclaimers, then shut it down in early 2026 (Lecher, 2024; Lecher & Honan, 2026).",
        ],
      },
      {
        heading: "1. Legal or ethical?",
        blocks: [
          "*Legal but unethical.* No law forbids a government chatbot from being wrong, and the page carried a disclaimer. But deploying an untested tool under the city's name to give guidance on the law, and keeping it running after its errors were documented, was unethical. It also pushed users toward illegal acts, such as taking tips or refusing vouchers.",
        ],
      },
      {
        heading: "2. Moral issues?",
        blocks: [
          "Yes. Some people object to governments replacing human help with AI for high-stakes questions at all, while others see it as a reasonable way to reach more people. Spending about $600,000 of public money on an unreliable tool also struck some as wrong in itself, a concern separate from any professional ethics rule.",
        ],
      },
      {
        heading: "3. ACM principles violated",
        blocks: [
          {
            list: [
              "**1.2 Avoid harm:** wrong advice on tips, vouchers and cash was a foreseeable harm to business owners (fines, lawsuits) and to third parties such as workers and tenants.",
              "**1.3 Be honest and trustworthy:** presenting answers under the official city label, with only a small warning, overstated how reliable they were.",
              "**2.5 Give thorough evaluations of systems, impacts and risks:** basic legal questions exposed the errors, which suggests the system wasn't evaluated against the questions it was built to answer.",
              "**3.7 Take special care with systems that become society's infrastructure:** an official city service is public infrastructure, and residents reasonably rely on it.",
            ],
          },
        ],
      },
      {
        heading: "4. Four lenses",
        blocks: [
          {
            list: [
              "*Consequences:* faster answers for many users don't outweigh confident illegal advice repeated at scale. **Don't deploy as-is.**",
              "*Duties:* a government owes the public accurate information about its own laws, and a disclaimer isn't consent. **Wrong.**",
              "*Character:* an engineer with integrity doesn't ship unverified legal advice and then defend it. **Wrong.**",
              "*Fairness:* small business owners without lawyers bear the most risk, and workers and tenants who never used the bot had no say. **Unfair.**",
            ],
          },
          "All four lenses agree, so this is a clear case rather than a hard one.",
        ],
      },
      {
        heading: "5. Who decided, and who paid?",
        blocks: [
          "City leadership and its vendor decided to launch, and later to keep the bot public after The Markup's report. The risk fell on small business owners who followed its advice, and on their employees and tenants. Users saw only a small warning, and the third parties didn't know at all. The harm ranges from fines, which are recoverable, to denied housing or lost wages, which are hard to undo. Calling the errors a rare \"edge case\" would also be wrong: when ten Markup staffers asked the voucher question, all ten got the wrong answer.",
        ],
      },
      {
        heading: "6. Where should an engineer have acted?",
        blocks: [
          "Before launch, at **Step 2 (get the facts straight)**: build a test set of real legal questions with known answers. When it failed, the engineer should have moved to **Step 5 (bring a better option)** and **Step 6 (raise it in writing)**. Their email:",
          {
            email: {
              subject: "MyCity accuracy results before launch",
              body: "Hi [Project lead], I ran the bot against 50 common business-law questions with known answers, and it gave confidently wrong answers on several high-risk topics, including tip-taking, Section 8 vouchers and cash acceptance. Because users will read these answers as official city guidance, I don't think we should launch it as-is. I suggest we launch with those topics blocked or referred to a human, require a source link on every answer, and re-test before widening the scope. I've copied [Legal/Compliance] for their view, and I'm happy to walk through the results today.",
            },
          },
        ],
      },
      {
        heading: "Lesson for Nora",
        blocks: [
          "We apply this directly to our own project. Nora cites a source for every answer, refers questions it can't answer confidently to the compliance office, and labels its answers as guidance rather than official determinations. Before release we'll test it against real policy questions with known answers (Step 10: fix the process).",
        ],
      },
    ],
  },
  {
    heading: "Case B (another team's): Flo Health's data sharing",
    parts: [
      {
        heading: "The case, briefly",
        blocks: [
          "Flo is a period and fertility tracking app with more than 100 million users. Its privacy policy promised to keep users' health data private and use it only to run the app. In fact, from 2016 to 2019, third-party analytics and marketing SDKs embedded in the app sent in-app events to Facebook, Google, AppsFlyer and Flurry. Those events included when a user was having her period and whether she intended to get pregnant. The sharing stopped only after a 2019 Wall Street Journal report. In 2021 Flo settled with the FTC, which required it to get users' consent before sharing health data, notify affected users, and tell the companies that received the data to destroy it (FTC, 2021). In a class action, Google and Flo settled, and in August 2025 a federal jury found that Meta had violated California's privacy law by collecting the data through its SDK (TechCrunch, 2025; Bloomberg Law, 2025).",
        ],
      },
      {
        heading: "1. Legal or ethical?",
        blocks: [
          "*Illegal and unethical.* The FTC alleged that Flo misled users, and a jury found Meta's collection illegal under California's wiretapping law. Flo settled both without admitting wrongdoing. Legal outcome aside, sending intimate health data to advertising companies after explicitly promising not to is unethical.",
        ],
      },
      {
        heading: "2. Moral issues?",
        blocks: [
          "Yes. Reproductive data carries extra weight for many people, and since 2022 it can carry legal risk in some U.S. states, so some users see its exposure as a deep personal violation. Others see analytics SDKs as a normal trade for a free app. People also differ on how much responsibility users bear for not reading the fine print.",
        ],
      },
      {
        heading: "3. ACM principles violated",
        blocks: [
          {
            list: [
              "**1.6 Respect privacy:** intimate health data was used for purposes users never agreed to.",
              "**1.7 Honor confidentiality:** users entrusted the data to Flo on a promise of confidentiality, and it was disclosed anyway.",
              "**1.3 Be honest and trustworthy:** the privacy policy said one thing while the code did another.",
              "**2.5 Give thorough evaluations of systems and risks:** no one checked what each third-party SDK actually sent, or whether its terms let the receiving company use the data for its own purposes.",
            ],
          },
        ],
      },
      {
        heading: "4. Four lenses",
        blocks: [
          {
            list: [
              "*Consequences:* better analytics and ad targeting don't outweigh exposing millions of users' intimate data, which can't be pulled back once shared. **Wrong.**",
              "*Duties:* Flo made an explicit promise and broke it. **Wrong.**",
              "*Character:* an engineer with integrity doesn't ship code that contradicts the privacy policy. **Wrong.**",
              "*Fairness:* users bore all the risk while Flo and the ad companies got the benefit, and users had no way to opt out. **Unfair.**",
            ],
          },
          "All four agree, so like MyCity this is a clear case.",
        ],
      },
      {
        heading: "5. Who decided, and who paid?",
        blocks: [
          "Flo's leaders and engineers decided to embed the SDKs and send events labeled with health details. The SDK makers collected the data under terms that let them use it. The risk fell on millions of users, almost all women, who didn't know and couldn't stop it. The harm is severe and largely can't be undone: the FTC ordered recipients to destroy the data, but no one can verify that copies are gone.",
        ],
      },
      {
        heading: "6. Where should an engineer have acted?",
        blocks: [
          "At **Step 1 (notice something is off)** during code review, when someone added an analytics event carrying health details such as \"pregnancy goal\" to a Facebook SDK call. The reviewer should have blocked the merge, moved to **Step 5 (bring a better option)**, and raised it in writing to privacy or legal (**Step 6**). Their email:",
          {
            email: {
              subject: "Health data in third-party analytics events",
              body: "Hi [Engineering lead], while reviewing the analytics PR I found that our events send period timing and pregnancy-goal data to the Facebook and Google SDKs. Our privacy policy promises this data stays private and is used only to provide the app, and I'm not sure these SDKs' terms limit how those companies use it. I suggest we strip all health fields from third-party events, keep health analytics in-house, and add opt-in consent before any sharing. I've copied [Privacy/Legal] to confirm, and I'm holding approval on the PR until we decide.",
            },
          },
        ],
      },
      {
        heading: "Lesson for Nora",
        blocks: [
          "Nora logs the questions researchers ask, and those questions can be sensitive (for example, about a conflict of interest or a compliance problem). We keep that data in our own database for admins and don't send question text to third-party analytics.",
        ],
      },
    ],
  },
];

export const REFERENCES: { citation: string; url: string }[] = [
  {
    citation:
      "Association for Computing Machinery. (2018). ACM code of ethics and professional conduct.",
    url: "https://www.acm.org/code-of-ethics",
  },
  {
    citation:
      "Lecher, C. (2024, March 29). NYC's AI chatbot tells businesses to break the law. The Markup.",
    url: "https://themarkup.org/artificial-intelligence/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law",
  },
  {
    citation:
      "Lecher, C., & Honan, K. (2026, January 30). Mamdani to kill the NYC AI chatbot we caught telling businesses to break the law. The Markup.",
    url: "https://themarkup.org/artificial-intelligence/2026/01/30/mamdani-to-kill-the-nyc-ai-chatbot-we-caught-telling-businesses-to-break-the-law",
  },
  {
    citation:
      "Federal Trade Commission. (2021, January 13). Developer of popular women's fertility-tracking app settles FTC allegations that it misled consumers about the disclosure of their health data.",
    url: "https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about",
  },
  {
    citation:
      "TechCrunch. (2025, August 5). Jury rules Meta violated California privacy laws by quietly collecting Flo users' menstrual health data.",
    url: "https://techcrunch.com/2025/08/05/jury-rules-meta-violated-california-privacy-laws-by-collecting-menstrual-health-data-from-flo",
  },
  {
    citation:
      "Bloomberg Law. (2025, August 8). Meta's health privacy trial loss spotlights power of wiretapping law.",
    url: "https://news.bloomberglaw.com/litigation/metas-health-privacy-trial-loss-spotlights-power-of-wiretapping",
  },
];

// Course decks; cited without a link.
export const COURSE_SOURCES =
  "Stotts, D. (2026). Ethics Scenarios, What Can You Do? and Section 1 ethics issues. COMP 523 lecture decks.";
