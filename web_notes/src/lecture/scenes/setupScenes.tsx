import styles from "../Talk.module.css";
import { SceneFrame } from "./shared";

const CAT_URL = "https://vibecoding-cat.onrender.com/";
const VIBE_SLIDES = "https://kwtsang101016.github.io/activities/vibecoding2026/";
const CODEBUDDY = "https://www.codebuddy.ai/ide";
const WORKBUDDY = "https://www.workbuddy.cn/ide/";
const GITHUB_SIGNUP = "https://github.com/signup";
const RENDER_SIGNUP = "https://render.com/";

const GITHUB_PROMPT = `Create a small interactive teaching web app in this folder.

Requirements:
1) A multi-page slide deck with keyboard ← → navigation
2) One interactive plot or quiz page students can try in the browser
3) Clean classroom-ready text sizing
4) Configure the production base path for GitHub Pages as /REPO_NAME/APP_NAME/
5) Build the site and help me push it to my GitHub account so it is public at
   https://MY_USERNAME.github.io/REPO_NAME/APP_NAME/

Guide me through any clicks I must do myself (create repo / enable Pages).`;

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
    <SceneFrame kicker="Pillar 2 · Live class" title="Realtime classroom responses">
      <div className={styles.promptList}>
        <div className={styles.promptItem}>
          <strong>Question</strong>
          <p>How can we know if students have tried the questions and exercises — live, in class?</p>
        </div>
        <div className={styles.promptItem}>
          <strong>Answer</strong>
          <p>It can be done by using the functions in Render.</p>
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
      <figure className={styles.sheetFigure}>
        <img
          src={`${import.meta.env.BASE_URL}usage-log-sheet.png`}
          alt="Google Sheet usage_log with columns timestamp, sessionId, page, project, userAgent"
        />
      </figure>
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
          <p>The browser’s User-Agent (browser + OS family).</p>
        </article>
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

const CREATE_SKILL_PROMPT = `I have a working teaching stack for STA2002 in this workspace
(web lecture notes on GitHub Pages, Render CAT for live class responses,
Google Sheet usage logs, and an optional AI tutor pack).

Please create a Cursor Skill that captures this reusable framework so I can
apply it to a future course without re-explaining everything from scratch.

Requirements:
1) Create a personal skill under ~/.cursor/skills/teaching-stack-sta2002/
   with a SKILL.md (YAML frontmatter + clear step-by-step body)
2) description should say WHAT the skill does and WHEN to use it
   (e.g. "scaffold interactive lecture notes + CAT + usage logs like STA2002")
3) Encode the workflow I already like: folder layout, Vite base path for Pages,
   deploy checklist, Render CAT outline, Sheet log columns, what to copy vs invent
4) Do NOT hard-code course content — the skill should ask for the new course’s
   materials folder and adapt names/URLs from that input
5) Keep the skill concise; put long reference detail in reference.md if needed
6) Show me the finished SKILL.md and tell me how to invoke it next time`;

const USE_SKILL_PROMPT = `Use the teaching-stack-sta2002 skill.

New course materials are in:
  PATH/TO/NEW_COURSE_MATERIALS

Please set up a similar stack for this course:
- interactive web lecture notes (GitHub Pages)
- Render CAT for live classroom responses
- anonymous Google Sheet usage logging
- optional AI tutor pack only if it fits the materials

Follow the skill’s checklist. Ask me before creating accounts or pushing public repos.
Stop after each major pillar and wait for my confirmation.`;

export function SkillSaveScene() {
  return (
    <SceneFrame kicker="Reuse · Reality check" title="First time still takes work">
      <div className={styles.note}>
        Even with good prompts, getting all the tools ready with an AI IDE still takes time — clicks,
        fixes, and a few rounds of “almost right.”
      </div>
      <div className={styles.three} style={{ marginTop: 20 }}>
        <article className={styles.card}>
          <p className={styles.cardNum}>01</p>
          <h2>Build once</h2>
          <p>Walk through GitHub / Render / Sheet until the stack feels classroom-ready.</p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>02</p>
          <h2>Save the framework</h2>
          <p>
            When you are happy with the pattern, do not only keep the repo — save the{" "}
            <strong>procedure</strong> as a Skill.
          </p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>03</p>
          <h2>Reuse next course</h2>
          <p>Point at new materials + invoke the skill, instead of rewriting a long free-form prompt.</p>
        </article>
      </div>
      <div className={styles.aside} style={{ marginTop: 18 }}>
        <strong>SKILL.md ≈ a packaged, reusable prompt</strong> — plus a short description so the agent
        knows when to load it, and (optionally) helper files. You write it once; later chats can reload the
        same instructions without you pasting them again.
      </div>
    </SceneFrame>
  );
}

export function SkillCreateScene() {
  return (
    <SceneFrame kicker="Reuse · Create Skill" title="Sample prompt: save as SKILL.md">
      <ul className={styles.bulletList}>
        <li>Run this after your first course stack already works.</li>
        <li>The agent should inspect what you built and turn the workflow into a Skill.</li>
      </ul>
      <p className={styles.cardNum} style={{ marginTop: 18 }}>
        Sample prompt
      </p>
      <pre className={styles.promptCard}>{CREATE_SKILL_PROMPT}</pre>
    </SceneFrame>
  );
}

export function SkillUseScene() {
  return (
    <SceneFrame kicker="Reuse · Next course" title="Sample prompt: use the Skill">
      <ul className={styles.bulletList}>
        <li>Replace the materials path with the new course folder.</li>
        <li>Name the skill explicitly so the agent loads your saved checklist.</li>
      </ul>
      <p className={styles.cardNum} style={{ marginTop: 18 }}>
        Sample prompt
      </p>
      <pre className={styles.promptCard}>{USE_SKILL_PROMPT}</pre>
    </SceneFrame>
  );
}
