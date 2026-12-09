import { useEffect, useState } from "react";
import { InlineMath } from "../Math";
import styles from "./WantToPlayGame.module.css";

const SCRIPT =
  "You advertised that the latches in your company have mean breaking strength at least 50. Many people have bought your products because of your claim. I brought one, which was WEAK! Now, let's play a game. Go pick up 10 latches on the shelf behind you — they are all your products. Then you can measure their strengths using the machine in front of you. If you can show that your claim is true with a 95 percent confidence level, I will forgive you for selling me a weak latch and let you go. Otherwise, you are a liar — and now you have to pay for it!";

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
    <div className={styles.root}>
      <div className={styles.wrap}>
        <h1 className={styles.title}>I Want to Play a Game</h1>
        <p className={styles.subtitle}>Halloween · 95% lower confidence bound for mean latch strength</p>

        <div className={styles.maskWrap} aria-hidden="true">
          <svg
            className={`${styles.mask} ${speaking ? styles.maskSpeaking : ""}`}
            viewBox="0 0 160 170"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="faceGradExpo" cx="50%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#fff7ef" />
                <stop offset="70%" stopColor="#e8d5c4" />
                <stop offset="100%" stopColor="#cbb3a0" />
              </radialGradient>
            </defs>
            <path d="M42 48 C48 18, 112 18, 118 48 L108 52 C100 34, 60 34, 52 52 Z" fill="#111" />
            <path d="M70 28 C78 8, 98 10, 102 30 L94 34 C90 20, 78 18, 74 32 Z" fill="#0a0a0a" />
            <ellipse cx="80" cy="92" rx="52" ry="58" fill="url(#faceGradExpo)" stroke="#2a1212" strokeWidth="3" />
            <ellipse cx="58" cy="82" rx="11" ry="13" fill="#12080a" />
            <ellipse cx="102" cy="82" rx="11" ry="13" fill="#12080a" />
            <ellipse cx="61" cy="78" rx="3" ry="3.5" fill="#5a1a1a" opacity="0.55" />
            <ellipse cx="105" cy="78" rx="3" ry="3.5" fill="#5a1a1a" opacity="0.55" />
            <path
              d="M118 96 c-2-10,-12-14,-18-8 c-6 6,0 14,8 12 c6-2,8-10,2-14 c-5-3,-12 0,-12 7"
              fill="none"
              stroke="#b01010"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <ellipse cx="80" cy="100" rx="7" ry="5" fill="#d2b09a" stroke="#2a1212" strokeWidth="1.5" />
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
            <path className={styles.mouthOpen} d="M68 118 Q80 112 92 118" fill="#7a2030" opacity="0.85" />
          </svg>
        </div>

        <section className={styles.card}>
          <h2>Jigsaw’s message</h2>
          <div className={styles.voiceRow}>
            <button type="button" className={styles.play} disabled={speaking} onClick={onPlay}>
              {speaking ? "Speaking…" : "▶ Play Jigsaw"}
            </button>
          </div>
          <p className={styles.quote}>{SCRIPT}</p>
        </section>

        <section className={styles.card}>
          <h2>Your data</h2>
          <p className={styles.task}>
            You randomly pick 10 latches and measure breaking strengths (kg). The population SD{" "}
            <InlineMath tex={String.raw`\sigma`} /> is unknown; treat the sample as from a normal population with mean{" "}
            <InlineMath tex={String.raw`\mu`} />.
          </p>
          <p className={styles.data}>51, 55, 48, 53, 57, 50, 54, 49, 56, 52</p>
        </section>

        <section className={styles.card}>
          <h2>Task</h2>
          <p className={styles.task}>
            Give a <strong>95% lower confidence bound</strong> for <InlineMath tex={String.raw`\mu`} /> (write the
            interval as <InlineMath tex={String.raw`[L,\,\infty)`} />
            ). Then decide: does this support the claim <InlineMath tex={String.raw`\mu\ge 50`} /> at the 95% level?
          </p>
        </section>

        <details className={styles.solution} open>
          <summary>Solution</summary>
          <p>
            <InlineMath tex={String.raw`n=10,\ \bar{x}=52.5,\ s\approx 3.028,\ t_{0.05}(9)=1.833`} />
          </p>
          <p>
            <InlineMath
              tex={String.raw`L=\bar{x}-t_{0.05}(9)\,s/\sqrt{n}\approx 50.745\quad\Rightarrow\quad [50.745,\,\infty)`}
            />
          </p>
          <p>
            Since <InlineMath tex="L>50" />, the claim is supported — Jigsaw lets you go. Trap: do not use{" "}
            <InlineMath tex={String.raw`t_{0.025}(9)=2.262`} /> (that is for two-sided intervals).
          </p>
        </details>

        <p className={styles.footer}>No written submission · present in class · Happy Halloween</p>
      </div>
    </div>
  );
}
