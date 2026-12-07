// Written setup instructions for running Nora on one computer, shown on the Code page next to the
// setup video. The video has no narration, so these steps carry the explanation. Text supports
// `code` spans.

export const SETUP_VIDEO_ID = "oj2R8gpDwOo";
export const SETUP_VIDEO_URL = `https://www.youtube.com/watch?v=${SETUP_VIDEO_ID}`;

export const ZIP_URL =
  "https://github.com/jerrywen2005/Nora-Research-Policy-Navigator/archive/refs/heads/dev.zip";

export type SetupStep = {
  title: string;
  details: string[];
  // A command to type, shown in its own block.
  command?: string;
};

export const SETUP_INTRO =
  "These steps run Nora on a single Mac, Windows or Linux computer with demo accounts, for trying it out or developing it. The setup video shows the same steps without narration. You need an internet connection for the first start, and a few gigabytes of free disk space.";

export const SETUP_STEPS: SetupStep[] = [
  {
    title: "Install Docker Desktop and start it",
    details: [
      "Download Docker Desktop from [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/) and install it. On a Mac, pick the Apple chip or Intel chip version to match your Mac (Apple menu → About This Mac). On Windows, accept the installer's offer to set up WSL 2. On Linux, install Docker Engine with the Compose plugin instead.",
      "Open Docker Desktop and wait until it shows `Engine running` at the bottom left. Leave it open while you use Nora.",
    ],
  },
  {
    title: "Download and unzip the code",
    details: [
      "Click **Download the code (.zip)** at the top of this page. It saves `Nora-Research-Policy-Navigator-dev.zip`, usually to your Downloads folder.",
      "Unzip it. On a Mac, double-click it. On Windows, right-click it and choose **Extract All**. You get a folder named `Nora-Research-Policy-Navigator-dev`.",
      "If you use git, you can instead run `git clone https://github.com/jerrywen2005/Nora-Research-Policy-Navigator.git`.",
    ],
  },
  {
    title: "Open a terminal in that folder",
    details: [
      "On a Mac, open the Terminal app, type `cd ` (with a space after it), drag the unzipped folder into the Terminal window, and press Return.",
      "On Windows, open the unzipped folder in File Explorer, right-click an empty spot inside it and choose **Open in Terminal**.",
      "Check that you're in the right place: `ls` (Mac and Linux) or `dir` (Windows) should list `docker-compose.yml`, `backend` and `frontend`.",
    ],
  },
  {
    title: "Start Nora",
    command: "docker compose up --build",
    details: [
      "Type the command above and press Return. The terminal fills with log messages from three services: `db` (the database), `backend` (the API) and `frontend` (the website). Leave this window open; closing it stops Nora.",
    ],
  },
  {
    title: "Wait 2 to 5 minutes for the first start",
    details: [
      "**The first start usually takes 2 to 5 minutes** (about 3 minutes in our setup video), and longer on a slow connection. Docker downloads and builds the images, then the backend creates the database, loads the demo accounts and the 197 policies, downloads the embedding model (about 130 MB), and indexes every policy for Ask.",
      "**Nora is ready when the terminal shows `Application startup complete`.** Just before it you'll see `Ingestion done: 197 documents re-chunked`.",
      "The website starts first, so `Local: http://localhost:5173/` appears early. If you open it and sign in before the backend is ready, you'll see **Sign-in failed (error 502)**, and the terminal shows `http proxy error` and `ECONNREFUSED`. That only means the backend is still starting: wait for `Application startup complete` and try again.",
      "Some messages look alarming but are harmless: `Failed to persist telemetry device ID`, `You are sending unauthenticated requests to the HF Hub`, and, after an unclean stop, `database system was not properly shut down; automatic recovery in progress`.",
    ],
  },
  {
    title: "Open Nora and sign in",
    details: [
      "Open [http://localhost:5173](http://localhost:5173) in your browser.",
      "Type `researcher1` and sign in (there is no password). You land on the researcher home with **Browse**, **Search** and **Ask**.",
      "Sign out and sign in as `admin1` to see the admin side: the analytics overview, the Policy Library, Content Management and FAQs.",
      "This demo sign-in is for local use only. A real deployment uses UNC single sign-on.",
    ],
  },
  {
    title: "Stop Nora, and start it again later",
    details: [
      "To stop, press **Ctrl+C** in the terminal and wait for the services to stop.",
      "To start again, open a terminal in the same folder and run `docker compose up`. Later starts take well under a minute, because everything is already downloaded and only changed policies are re-indexed. Wait for `Application startup complete` again before signing in.",
      "To start over with fresh demo data, run `docker compose down -v` (this deletes Nora's local database), then `docker compose up --build`.",
    ],
  },
  {
    title: "Optional: AI-written answers in Ask",
    details: [
      "Without an AI provider, Ask still finds and shows the matching policy sections, but doesn't write an answer.",
      "To turn on written answers, copy `.env.example` to a new file named `.env` in the same folder, fill in the `LLM_PROVIDER`, `LLM_API_KEY` and related settings as its comments describe, and start Nora again with `docker compose up --build`. Never share or commit the `.env` file.",
    ],
  },
];

export const TROUBLESHOOTING: { problem: string; fix: string }[] = [
  {
    problem: "`Cannot connect to the Docker daemon` or `Is the docker daemon running?`",
    fix: "Docker Desktop isn't running. Open it, wait for `Engine running`, and run the command again.",
  },
  {
    problem: "`failed to resolve reference` or `no such host`",
    fix: "Docker can't reach the internet to download images. Check your connection, turn off any VPN, then quit and reopen Docker Desktop and try again.",
  },
  {
    problem: "`port is already allocated` or `address already in use`",
    fix: "Another program is using port 5173, 8000 or 5432, often another copy of Nora or a local PostgreSQL. Stop the other copy with `docker compose down` in its folder, or quit that program, then try again.",
  },
  {
    problem: "Sign-in failed (error 502)",
    fix: "The backend is still starting. Wait until the terminal shows `Application startup complete`, then sign in again.",
  },
  {
    problem: "`Could not load model BAAI/bge-small-en-v1.5` with `Permission denied`",
    fix: "Your copy of the code is from before Dec 7, 2026, when this was fixed. Download the .zip again, then run `docker compose down -v` and `docker compose up --build` in the new folder.",
  },
];
