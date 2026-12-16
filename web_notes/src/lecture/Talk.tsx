import { useEffect, useMemo, useState } from "react";
import styles from "./Talk.module.css";
import { SCENES } from "./scenes";

const TEXT_SCALE_KEY = "expo-web-notes-text-scale";
const TEXT_SCALES = [
  { zoom: 1, label: "Aa", title: "Text size: default" },
  { zoom: 1.25, label: "Aa+", title: "Text size: large (hall)" },
  { zoom: 1.5, label: "Aa++", title: "Text size: extra large" },
] as const;

const LIVE_URL = "https://kwtsang101016.github.io/talks/web_notes";

function readStoredScaleIndex(): number {
  try {
    const raw = localStorage.getItem(TEXT_SCALE_KEY);
    const value = raw == null ? 0 : Number(raw);
    if (Number.isInteger(value) && value >= 0 && value < TEXT_SCALES.length) return value;
  } catch {
    /* ignore */
  }
  return 0;
}

export function Talk() {
  const [index, setIndex] = useState(0);
  const [textScaleIndex, setTextScaleIndex] = useState(readStoredScaleIndex);
  const scene = SCENES[index];
  const progress = useMemo(() => ((index + 1) / SCENES.length) * 100, [index]);
  const textScale = TEXT_SCALES[textScaleIndex];

  const cycleTextScale = () => {
    setTextScaleIndex((current) => {
      const next = (current + 1) % TEXT_SCALES.length;
      try {
        localStorage.setItem(TEXT_SCALE_KEY, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        setIndex((value) => Math.min(SCENES.length - 1, value + 1));
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        setIndex((value) => Math.max(0, value - 1));
      }
      if (event.key === "Home") setIndex(0);
      if (event.key === "End") setIndex(SCENES.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const Scene = scene.Scene;

  return (
    <main className={styles.page} style={{ ["--stage-zoom" as string]: String(textScale.zoom) }}>
      <nav className={styles.nav} aria-label="Talk navigation">
        <a
          className={styles.brand}
          href="#cover"
          onClick={(event) => {
            event.preventDefault();
            setIndex(0);
          }}
        >
          S.H.I.F.T.
        </a>
        <div className={styles.navCenter}>
          <button className={styles.navBtn} type="button" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>
            ← PREV
          </button>
          <span className={styles.progress}>
            {String(index + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
          </span>
          <button
            className={styles.navBtn}
            type="button"
            disabled={index === SCENES.length - 1}
            onClick={() => setIndex((value) => value + 1)}
          >
            NEXT →
          </button>
          <button
            className={`${styles.toolBtn} ${textScaleIndex > 0 ? styles.toolBtnActive : ""}`}
            type="button"
            onClick={cycleTextScale}
            title={textScale.title}
            aria-label={textScale.title}
          >
            {textScale.label}
          </button>
          <a className={styles.liveLink} href={LIVE_URL} target="_blank" rel="noreferrer">
            LIVE SLIDES
          </a>
        </div>
        <select
          className={styles.jump}
          aria-label="Jump to slide"
          value={scene.id}
          onChange={(event) => setIndex(SCENES.findIndex((item) => item.id === event.target.value))}
        >
          {SCENES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.chapter} · {item.label}
            </option>
          ))}
        </select>
      </nav>
      <div className={styles.track} aria-hidden="true">
        <i style={{ width: `${progress}%` }} />
      </div>
      <div className={styles.stage}>
        <Scene />
      </div>
    </main>
  );
}
