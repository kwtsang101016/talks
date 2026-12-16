import styles from "../Talk.module.css";
import { SceneFrame } from "./shared";

const LIVE_URL = "https://kwtsang101016.github.io/talks/web_notes";
const LIVE_URL_DISPLAY = "kwtsang101016.github.io/talks/web_notes";

export function CoverScene() {
  return (
    <section className={`${styles.scene} ${styles.cover}`} id="cover">
      <div className={styles.coverInner}>
        <p className={styles.kicker}>CUHK Shenzhen</p>
        <h1 className={styles.coverTitle}>S.H.I.F.T.</h1>
        <p className={styles.coverSubtitle}>Self-Hosted Instructor Free Tools</p>
        <p className={styles.coverTagline}>
          Interactive lectures · live class layer · usage logs — tools you host, change, and share
        </p>
        <div className={styles.coverMeta}>
          <p className={styles.coverAuthors}>Ka Wai Tsang</p>
          <p className={styles.coverAffiliation}>
            School of Data Science, The Chinese University of Hong Kong, Shenzhen
          </p>
        </div>
        <div className={styles.liveUrlBox}>
          <p className={styles.liveUrlLabel}>Follow along on your device</p>
          <div className={styles.liveUrlRow}>
            <img
              className={styles.liveQr}
              src={`${import.meta.env.BASE_URL}shift-live-qr.png`}
              alt="QR code linking to the live talk slides"
              width={168}
              height={168}
            />
            <div className={styles.liveUrlText}>
              <p className={styles.liveUrlHint}>Scan the QR code, or type:</p>
              <a className={styles.liveUrl} href={LIVE_URL} target="_blank" rel="noreferrer">
                {LIVE_URL_DISPLAY}
              </a>
            </div>
          </div>
        </div>
        <p className={styles.hint}>I will wait a moment for everyone to open the link · then ← → or NEXT</p>
      </div>
    </section>
  );
}

export function FreeToolsScene() {
  return (
    <SceneFrame kicker="Today’s stack" title="Three FREE tools">
      <p className={styles.muted} style={{ marginTop: 14, maxWidth: 860 }}>
        I will first demonstrate how I use these tools in STA2002, then walk through the prompts that set them up.
      </p>
      <div className={styles.three}>
        <article className={styles.card}>
          <p className={styles.cardNum}>01 · HOSTING</p>
          <h2>GitHub</h2>
          <p>Main body of the lecture notes: interactive HTML pages on GitHub Pages (KaTeX, practice, games, handouts).</p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>02 · LIVE CLASS</p>
          <h2>Render</h2>
          <p>Real-time interactive classroom layer on the free tier: shared seating / attendance and in-class polls.</p>
        </article>
        <article className={styles.card}>
          <p className={styles.cardNum}>03 · USAGE</p>
          <h2>Google Sheet</h2>
          <p>Lightweight check of how students use the slides: anonymous session / scene logs, no student IDs.</p>
        </article>
      </div>
      <div className={styles.note}>
        Next: three <strong>GitHub-only</strong> demos (simulation, MC game, AI-voice exercise) → then Render → usage
        logs → setup prompts.
      </div>
      <div className={styles.aside}>
        <strong>Aside.</strong> I have also implemented an AI Tutor for STA2002, but that is not free — so it is not part
        of today’s discussion.
      </div>
    </SceneFrame>
  );
}
