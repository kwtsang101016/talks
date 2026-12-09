import styles from "../Talk.module.css";
import { SceneFrame } from "./shared";

const CAT_URL = "https://vibecoding-cat.onrender.com/";
const VIBE_SLIDES = "https://kwtsang101016.github.io/activities/vibecoding2026/";
const CODEBUDDY = "https://www.codebuddy.ai/ide";
const WORKBUDDY = "https://www.workbuddy.cn/ide/";
const GITHUB_SIGNUP = "https://github.com/signup";
const RENDER_SIGNUP = "https://render.com/";

const GITHUB_PROMPT = `Create a small interactive teaching web app in this folder (Vite + React + TypeScript is fine).

Requirements:
1) A multi-page slide deck with keyboard ← → navigation
2) One interactive plot or quiz page students can try in the browser
3) Clean classroom-ready text sizing
4) Configure the production base path for GitHub Pages as /REPO_NAME/APP_NAME/
5) Build the site and help me push it to my GitHub account so it is public at
   https://MY_USERNAME.github.io/REPO_NAME/APP_NAME/

Do not upload secrets. Guide me through any clicks I must do myself (create repo / enable Pages).`;

const RENDER_PROMPT = `I want to create a Render account and deploy a small webpage that collects students' realtime responses in class (for example seating / attendance or anonymous polls).

Please guide me step-by-step:
1) How to sign up for Render and what free-tier limits matter for a class demo
2) What kind of app to deploy (static vs a tiny web service)
3) How to connect a GitHub repo and deploy
4) How to open the public URL and test a response from a phone
5) Stop after each major step and wait for me to confirm before continuing

Do not assume I already know IDE/work mode — explain any terminal or dashboard clicks clearly.`;

const SHEET_PROMPT = `I want to log anonymous slide / page visits from a static teaching website into a Google Sheet (no student names or IDs).

Please guide me step-by-step:
1) Create a Google Sheet with columns: timestamp, sessionId, page, project, userAgent
2) Create an Apps Script web app with a doPost that appends one row per visit
3) Deploy the web app with access set appropriately for a public class site
4) Show me the front-end snippet that POSTs JSON on page change, failing silently if offline
5) Stop after each major step and wait for me to confirm before continuing

Never collect personal identifiers. Keep the instructions suitable for a non-programmer following an AI IDE.`;

export function RenderIntroScene() {
  return (
    <SceneFrame kicker="Pillar 2 · Render" title="Realtime classroom responses">
      <div className={styles.promptList}>
        <div className={styles.promptItem}>
          <strong>Question</strong>
          <p>How can we know if students have tried the questions and exercises — live, in class?</p>
        </div>
        <div className={styles.promptItem}>
          <strong>Answer</strong>
          <p>
            That can be done with functions hosted on <strong>Render</strong> (free tier): a shared session where
            students send responses in realtime — not only passive page opens.
          </p>
        </div>
      </div>
      <div className={styles.note} style={{ marginTop: 20 }}>
        I will illustrate with a vibe-coding workshop I held before:{" "}
        <a className={styles.inlineLink} href={CAT_URL} target="_blank" rel="noreferrer">
          vibecoding-cat.onrender.com
        </a>
      </div>
      <p className={styles.muted} style={{ marginTop: 14 }}>
        Open the CAT on your phone if you like — it is the same idea as the STA2002 live classroom layer.
      </p>
    </SceneFrame>
  );
}

export function UsageLogScene() {
  return (
    <SceneFrame kicker="Pillar 3 · Google Sheet" title="What the usage log columns mean">
      <p className={styles.muted} style={{ marginTop: 10, maxWidth: 900 }}>
        Anonymous visit rows (example columns). No student names or SIDs.
      </p>
      <div className={styles.logGrid}>
        <article className={styles.card}>
          <p className={styles.cardNum}>01 · timestamp</p>
          <h2>When</h2>
          <p>When that page/scene was visited (server or client time written to the Sheet).</p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>02 · sessionId</p>
          <h2>One browser visit</h2>
          <p>
            A random id stored in the browser for this tab/session. It groups page views from the same continuous visit
            without naming the person. Closing the tab or clearing site data usually starts a new sessionId.
          </p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>03 · page</p>
          <h2>Which slide</h2>
          <p>Which page / scene index (or label) was opened — so you can see where attention went.</p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>04 · project</p>
          <h2>Which deck</h2>
          <p>Which set of slides / app sent the event (e.g. STA2002 introduction vs this Expo talk).</p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>05 · userAgent</p>
          <h2>Browser string</h2>
          <p>
            The browser’s User-Agent (browser + OS family). The <em>same device and browser</em> usually sends the same
            string — but so do many other students on the same Chrome/Windows build. It is <strong>not</strong> a
            reliable unique student id, and it is easy to over-count or under-count if you treat it as a headcount.
          </p>
        </article>
      </div>
      <div className={styles.aside}>
        <strong>Can userAgent tell me how many students visited?</strong> Only very roughly. Prefer counting distinct{" "}
        <code>sessionId</code> values over a time window as “visits”, and treat any “unique users” estimate as a soft
        lower/upper bound — never as a roster.
      </div>
    </SceneFrame>
  );
}

export function IdeWorkModeScene() {
  return (
    <SceneFrame kicker="Setup · Mindset" title="IDE / Work mode">
      <div className={styles.note}>
        To set up these tools, you need the <strong>IDE / Work mode</strong> of an AI coding tool — the agent edits files
        in a real project, runs commands, and iterates with you. Chat copy-paste alone is usually not enough.
      </div>
      <div className={styles.three} style={{ marginTop: 20 }}>
        <article className={styles.card}>
          <p className={styles.cardNum}>What I use</p>
          <h2>Cursor</h2>
          <p>Strong agent IDE for teaching stacks. Free limited use; paid for heavy daily work.</p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>Try free</p>
          <h2>CodeBuddy</h2>
          <p>International IDE with a free quota — good if Work mode is new to you.</p>
          <p style={{ marginTop: 12 }}>
            <a className={styles.inlineLinkDark} href={CODEBUDDY} target="_blank" rel="noreferrer">
              codebuddy.ai/ide
            </a>
          </p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>Try free</p>
          <h2>WorkBuddy</h2>
          <p>Related China-facing IDE option with enough free quota to practice the same workflow.</p>
          <p style={{ marginTop: 12 }}>
            <a className={styles.inlineLinkDark} href={WORKBUDDY} target="_blank" rel="noreferrer">
              workbuddy.cn/ide
            </a>
          </p>
        </article>
      </div>
    </SceneFrame>
  );
}

export function GithubSetupScene() {
  return (
    <SceneFrame kicker="Setup · GitHub" title="GitHub account + first publish prompt">
      <ol className={styles.orderedList}>
        <li>
          Create a free account at{" "}
          <a className={styles.inlineLinkDark} href={GITHUB_SIGNUP} target="_blank" rel="noreferrer">
            github.com/signup
          </a>
        </li>
        <li>Open your AI IDE on an empty project folder</li>
        <li>Paste a prompt like the one below and follow the agent’s steps</li>
      </ol>
      <p className={styles.cardNum} style={{ marginTop: 18 }}>
        Sample prompt
      </p>
      <pre className={styles.promptCard}>{GITHUB_PROMPT}</pre>
      <div className={styles.aside}>
        For a fuller workshop walkthrough (data → single HTML → Pages), see{" "}
        <a className={styles.inlineLinkDark} href={VIBE_SLIDES} target="_blank" rel="noreferrer">
          kwtsang101016.github.io/activities/vibecoding2026
        </a>
        .
      </div>
    </SceneFrame>
  );
}

export function RenderSetupScene() {
  return (
    <SceneFrame kicker="Setup · Render" title="Create a Render account (guided)">
      <ul className={styles.bulletList}>
        <li>Do this after you are comfortable with IDE / Work mode.</li>
        <li>This is usually not a one-prompt job — expect a short back-and-forth with the agent.</li>
        <li>
          Start at{" "}
          <a className={styles.inlineLinkDark} href={RENDER_SIGNUP} target="_blank" rel="noreferrer">
            render.com
          </a>
          .
        </li>
      </ul>
      <p className={styles.cardNum} style={{ marginTop: 18 }}>
        Sample prompt
      </p>
      <pre className={styles.promptCard}>{RENDER_PROMPT}</pre>
    </SceneFrame>
  );
}

export function SheetSetupScene() {
  return (
    <SceneFrame kicker="Setup · Google Sheet" title="Wire usage logs (guided)">
      <ul className={styles.bulletList}>
        <li>Also multi-step: Sheet → Apps Script → deploy → front-end POST.</li>
        <li>Ask the agent to pause after each step so you can click through Google’s UI safely.</li>
      </ul>
      <p className={styles.cardNum} style={{ marginTop: 18 }}>
        Sample prompt
      </p>
      <pre className={styles.promptCard}>{SHEET_PROMPT}</pre>
    </SceneFrame>
  );
}
