import { useEffect, useMemo, useState } from "react";
import { DisplayMath, InlineMath } from "../Math";
import styles from "../Talk.module.css";

const XS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

function sampleNormal(sigma: number): number {
  if (sigma <= 0) return 0;
  const u = Math.random() || 1e-12;
  const v = Math.random() || 1e-12;
  return sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function freshErrors(sigma2: number): number[] {
  const sigma = Math.sqrt(Math.max(0, sigma2));
  return XS.map(() => sampleNormal(sigma));
}

export function LinearRegressionDemo() {
  const [alpha, setAlpha] = useState(0);
  const [beta, setBeta] = useState(0.5);
  const [sigma2, setSigma2] = useState(1);
  const [errors, setErrors] = useState(() => freshErrors(1));
  const [reshuffleToken, setReshuffleToken] = useState(0);

  useEffect(() => {
    setErrors(freshErrors(sigma2));
  }, [sigma2, reshuffleToken]);

  const points = useMemo(
    () =>
      XS.map((x, i) => ({
        x,
        y: alpha + beta * x + errors[i],
        mean: alpha + beta * x,
      })),
    [alpha, beta, errors],
  );

  const ys = points.flatMap((p) => [p.y, p.mean]);
  const yMin = Math.min(...ys, -1) - 0.5;
  const yMax = Math.max(...ys, 1) + 0.5;

  const W = 640;
  const H = 360;
  const pad = { l: 48, r: 18, t: 18, b: 42 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const xTo = (x: number) => pad.l + ((x - 1) / 9) * innerW;
  const yTo = (y: number) => pad.t + ((yMax - y) / (yMax - yMin || 1)) * innerH;
  const linePath = `M ${xTo(1)} ${yTo(alpha + beta * 1)} L ${xTo(10)} ${yTo(alpha + beta * 10)}`;

  return (
    <div className={styles.demoSplit}>
      <div>
        <div className={styles.formulaBox}>
          <DisplayMath tex={String.raw`Y=\alpha+\beta X+\varepsilon,\quad \varepsilon\sim N(0,\sigma^2)`} />
          <p className={styles.muted} style={{ marginTop: 10 }}>
            Fixed design points <InlineMath tex={String.raw`X=1,2,\ldots,10`} />. The red line is{" "}
            <InlineMath tex={String.raw`E(Y\mid X)=\alpha+\beta X`} />. Errors redraw only when{" "}
            <InlineMath tex={String.raw`\sigma^2`} /> changes (or you reshuffle).
          </p>
        </div>

        <label className={styles.sliderRow}>
          <span>
            <InlineMath tex={String.raw`\alpha`} /> = {alpha.toFixed(2)}
          </span>
          <input
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
          />
        </label>
        <label className={styles.sliderRow}>
          <span>
            <InlineMath tex={String.raw`\beta`} /> = {beta.toFixed(2)}
          </span>
          <input
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={beta}
            onChange={(e) => setBeta(Number(e.target.value))}
          />
        </label>
        <label className={styles.sliderRow}>
          <span>
            <InlineMath tex={String.raw`\sigma^2`} /> = {sigma2.toFixed(2)}
          </span>
          <input
            type="range"
            min={0}
            max={5}
            step={0.05}
            value={sigma2}
            onChange={(e) => setSigma2(Number(e.target.value))}
          />
        </label>
        <button
          className={styles.toolBtn}
          type="button"
          onClick={() => setReshuffleToken((n) => n + 1)}
          style={{ marginTop: 12 }}
        >
          RESHUFFLE ERRORS
        </button>
      </div>

      <div className={styles.plotCard} aria-label="Scatter plot of Y versus X">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img">
          <rect x={0} y={0} width={W} height={H} fill="#faf5ff" />
          <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#1e1b4b" strokeWidth={3} />
          <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#1e1b4b" strokeWidth={3} />
          {[1, 4, 7, 10].map((x) => (
            <text key={x} x={xTo(x)} y={H - 14} textAnchor="middle" className={styles.axisLabel}>
              {x}
            </text>
          ))}
          <text x={pad.l - 10} y={yTo(yMax)} textAnchor="end" className={styles.axisLabel}>
            {yMax.toFixed(1)}
          </text>
          <text x={pad.l - 10} y={yTo(yMin)} textAnchor="end" className={styles.axisLabel}>
            {yMin.toFixed(1)}
          </text>
          <path d={linePath} stroke="#e11d48" strokeWidth={4} fill="none" />
          {points.map((p) => (
            <circle key={p.x} cx={xTo(p.x)} cy={yTo(p.y)} r={7} fill="#1e1b4b" stroke="#c4b5fd" strokeWidth={2} />
          ))}
          <text x={W - pad.r} y={28} textAnchor="end" className={styles.plotLegend}>
            red = E(Y | X)
          </text>
        </svg>
      </div>
    </div>
  );
}
