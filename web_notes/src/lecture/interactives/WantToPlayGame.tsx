import { useEffect, useState } from "react";
import { InlineMath } from "../Math";
import styles from "../Talk.module.css";

const SCRIPT =
  "You advertised that the latches in your company have mean breaking strength at least 50. Many people have bought your products because of your claim. I brought one, which was WEAK! Now, let's play a game. Go pick up 10 latches on the shelf behind you — they are all your products. Then you can measure their strengths using the machine in front of you. If you can show that your claim is true with a 95 percent confidence level, I will forgive you for selling me a weak latch and let you go. Otherwise, you are a liar — and now you have to pay for it!";

const DATA = "51, 55, 48, 53, 57, 50, 54, 49, 56, 52";
const LIVE_URL = "https://kwtsang101016.github.io/dote2011/inclass/ex2_wanttoplayagame/";

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const english = voices.filter((v) => /^en\b/i.test(v.lang) || /english/i.test(v.name));
  const pool = english.length ? english : voices;
  const male = pool.filter((v) => /male|daniel|david|mark|george|thomas|fred|rishi/i.test(v.name));
  const notFemale = pool.filter((v) => !/female|woman|zira|samantha|karen|moira|tessa|veena|fiona/i.test(v.name));
  return male[0] || notFemale[0] || pool[0] || null;
}

export function WantToPlayGame() {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const speak = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(SCRIPT);
    utter.rate = 0.88;
    utter.pitch = 0.55;
    utter.volume = 1;
    const voice = pickVoice(window.speechSynthesis.getVoices());
    if (voice) utter.voice = voice;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const onPlay = () => {
    const voices = window.speechSynthesis?.getVoices?.() || [];
    if (!voices.length && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => speak();
      window.speechSynthesis.getVoices();
    }
    speak();
  };

  return (
    <div className={styles.jigsawWrap}>
      <div className={styles.jigsawMeta}>
        <span>DOTE2011 · In-class Ex2 · Halloween</span>
        <a href={LIVE_URL} target="_blank" rel="noreferrer">
          Open full exercise ↗
        </a>
      </div>

      <div className={styles.jigsawGrid}>
        <div className={styles.jigsawLeft}>
          <svg
            className={`${styles.mask} ${speaking ? styles.maskSpeaking : ""}`}
            viewBox="0 0 160 170"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="faceGradExpo" cx="50%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#fff7ef" />
                <stop offset="70%" stopColor="#e8d5c4" />
                <stop offset="100%" stopColor="#cbb3a0" />
              </radialGradient>
            </defs>
            <path d="M42 48 C48 18, 112 18, 118 48 L108 52 C100 34, 60 34, 52 52 Z" fill="#111" />
            <ellipse cx="80" cy="92" rx="52" ry="58" fill="url(#faceGradExpo)" stroke="#2a1212" strokeWidth="3" />
            <ellipse cx="58" cy="82" rx="11" ry="13" fill="#12080a" />
            <ellipse cx="102" cy="82" rx="11" ry="13" fill="#12080a" />
            <path
              className={styles.mouthClosed}
              d="M62 120 Q80 132 98 120"
              fill="none"
              stroke="#2a1212"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <ellipse
              className={styles.mouthOpen}
              cx="80"
              cy="124"
              rx="16"
              ry="14"
              fill="#2a0a0a"
              stroke="#2a1212"
              strokeWidth="2.5"
            />
          </svg>
          <button className={styles.jigsawPlay} type="button" disabled={speaking} onClick={onPlay}>
            {speaking ? "Speaking…" : "▶ Play Jigsaw (AI voice)"}
          </button>
          <p className={styles.muted} style={{ marginTop: 10 }}>
            Voice via the browser’s speech synthesis — generated for the exercise, no paid audio API.
          </p>
        </div>

        <div>
          <div className={styles.jigsawCard}>
            <p className={styles.cardNum}>Data</p>
            <p className={styles.monoBlock}>{DATA}</p>
            <p className={styles.muted} style={{ marginTop: 8 }}>
              <InlineMath tex="n=10" />, <InlineMath tex={String.raw`\sigma`} /> unknown, normal
              population.
            </p>
          </div>
          <div className={styles.jigsawCard} style={{ marginTop: 12 }}>
            <p className={styles.cardNum}>Task</p>
            <p style={{ margin: 0, lineHeight: 1.5 }}>
              Give a <strong>95% lower confidence bound</strong> for <InlineMath tex={String.raw`\mu`} />{" "}
              as <InlineMath tex={String.raw`[L,\infty)`} />. Does it support{" "}
              <InlineMath tex={String.raw`\mu\ge 50`} />?
            </p>
          </div>
          <details className={styles.jigsawSolution}>
            <summary>Solution (for after the try)</summary>
            <p>
              <InlineMath tex={String.raw`\bar{x}=52.5,\ s\approx 3.028,\ t_{0.05}(9)=1.833`} />
            </p>
            <p>
              <InlineMath tex={String.raw`L\approx 50.745\Rightarrow [50.745,\infty)`} />. Since{" "}
              <InlineMath tex="L>50" />, the claim is supported.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
