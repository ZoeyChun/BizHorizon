import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./ScoreGauge.module.css";

export type RiskLevel = "high" | "medium" | "low";

export interface ScoreGaugeProps {
  /** 0–100. The displayed score and arc fill both use this value. */
  score: number;
  /** Risk tier — controls color scheme. */
  risk: RiskLevel;
  /** Label shown in the badge pill, e.g. "High Risk". */
  label: string;
  /** Increment to replay the entry animation. */
  animationKey?: number;
  /** Card styling for standalone demos; embedded removes chrome for in-page use. */
  variant?: "card" | "embedded";
  /** Default = hero gauge; compact = domain card mini gauge. */
  size?: "default" | "compact";
  /** Scales the SVG while preserving layout proportions. */
  scale?: number;
  className?: string;
}

const SVG_W = 227;
const SVG_H = 180;
const CX = 113.526;
const CY = 121.53;
const R_OUTER = 95.53;
const R_INNER = 76.43;
const R_DARK = R_OUTER - 5;
const POINTER_R = 63;
const START_DEG = 160;
const SWEEP_DEG = 220;
const TRACK_COLOR = "#EBF1F0";
const DURATION = 1400;

/** Figma mini gauge: 80×54 arc column inside 128px rail */
const COMPACT_GAUGE_W = 80;
const COMPACT_R_OUTER = R_OUTER;
const COMPACT_R_INNER = R_OUTER - 26;
const COMPACT_R_DARK = R_OUTER - 6;
const COMPACT_POINTER_R = R_OUTER - 2;
const COMPACT_VIEW_H = 154;

const PALETTE: Record<RiskLevel, { fill: string; border: string; badgeBg: string }> = {
  high: { fill: "#F1C1C1", border: "#D43B42", badgeBg: "#EDD5D5" },
  medium: { fill: "#F6DFA3", border: "#F0AB21", badgeBg: "#F6DFA3" },
  low: { fill: "#D5EBDB", border: "#4DCE78", badgeBg: "#D5EBDB" },
};

const toRad = (d: number) => (d * Math.PI) / 180;

function polar(angleDeg: number, r: number): [number, number] {
  const a = toRad(angleDeg);
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

function sectorPath(startDeg: number, endDeg: number, rOuter: number, rInner: number): string {
  const sweep = ((endDeg - startDeg) + 360) % 360;
  if (sweep < 0.05) return "";
  const lg = sweep > 180 ? 1 : 0;
  const [osx, osy] = polar(startDeg, rOuter);
  const [oex, oey] = polar(endDeg, rOuter);
  const [iex, iey] = polar(endDeg, rInner);
  const [isx, isy] = polar(startDeg, rInner);
  return (
    `M ${osx} ${osy} ` +
    `A ${rOuter} ${rOuter} 0 ${lg} 1 ${oex} ${oey} ` +
    `L ${iex} ${iey} ` +
    `A ${rInner} ${rInner} 0 ${lg} 0 ${isx} ${isy} Z`
  );
}

export function toGaugeRisk(label: string): RiskLevel {
  if (label.toLowerCase().includes("high")) return "high";
  if (label.toLowerCase().includes("medium")) return "medium";
  return "low";
}

export function ScoreGauge({
  score,
  risk,
  label,
  animationKey = 0,
  variant = "embedded",
  size = "default",
  scale,
  className,
}: ScoreGaugeProps) {
  const isCompact = size === "compact";
  const resolvedScale = scale ?? (isCompact ? COMPACT_GAUGE_W / SVG_W : 1);
  const [animVal, setAnimVal] = useState(0);
  const rafRef = useRef<number>(0);
  const t0Ref = useRef<number | null>(null);

  useEffect(() => {
    setAnimVal(0);
    t0Ref.current = null;
    const tick = (now: number) => {
      if (t0Ref.current === null) t0Ref.current = now;
      const raw = Math.min((now - t0Ref.current) / DURATION, 1);
      const eased = 1 - Math.pow(1 - raw, 4);
      setAnimVal(score * eased);
      if (raw < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [score, animationKey]);

  const pal = PALETTE[risk];
  const fillEnd = START_DEG + (animVal / 100) * SWEEP_DEG;
  const showFill = animVal > 0.3;

  const outerR = isCompact ? COMPACT_R_OUTER : R_OUTER;
  const innerR = isCompact ? COMPACT_R_INNER : R_INNER;
  const darkR = isCompact ? COMPACT_R_DARK : R_DARK;
  const pointerR = isCompact ? COMPACT_POINTER_R : POINTER_R;

  const trackPath = sectorPath(START_DEG, START_DEG + SWEEP_DEG, outerR, innerR);
  const fillLightPath = sectorPath(START_DEG, fillEnd, outerR, innerR);
  const fillDarkPath = sectorPath(START_DEG, fillEnd, outerR, darkR);
  const [px, py] = polar(fillEnd, pointerR);
  const ptrRot = fillEnd + 90;

  const viewHeight = isCompact ? COMPACT_VIEW_H : SVG_H;

  const wrapperClass = [
    styles.wrapper,
    variant === "card" ? styles.card : styles.embedded,
    isCompact ? styles.compact : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const svgStyle: CSSProperties = {
    width: SVG_W * resolvedScale,
    height: viewHeight * resolvedScale,
  };

  const gaugeVisual = (
    <div className={isCompact ? styles.compactVisual : undefined}>
      <svg
        width={SVG_W * resolvedScale}
        height={viewHeight * resolvedScale}
        viewBox={`0 0 ${SVG_W} ${viewHeight}`}
        className={styles.svg}
        style={svgStyle}
        aria-hidden
      >
        <path d={trackPath} fill={TRACK_COLOR} />
        {showFill ? (
          <>
            <path d={fillLightPath} fill={pal.fill} />
            <path d={fillDarkPath} fill={pal.border} />
            <polygon
              points={isCompact ? "0,-5 4.2,2.5 -4.2,2.5" : "0,-9.5 8.2,4.75 -8.2,4.75"}
              fill={pal.border}
              transform={`translate(${px},${py}) rotate(${ptrRot})`}
            />
          </>
        ) : null}
        {!isCompact ? (
          <>
            <text
              x={CX}
              y={97}
              textAnchor="middle"
              dominantBaseline="middle"
              className={styles.scoreText}
            >
              {Math.round(animVal)}
            </text>
            <foreignObject x={CX - 62} y={123} width={124} height={20}>
              <div className={styles.badgeWrap}>
                <span className={styles.badge} style={{ background: pal.badgeBg }}>
                  {label}
                </span>
              </div>
            </foreignObject>
          </>
        ) : null}
      </svg>
      {isCompact ? (
        <span className={styles.compactScore} aria-hidden>
          {Math.round(animVal)}
        </span>
      ) : null}
    </div>
  );

  return (
    <div className={wrapperClass}>
      {gaugeVisual}
      {isCompact ? (
        <span className={styles.compactBadge} style={{ background: pal.badgeBg }}>
          {label}
        </span>
      ) : null}
    </div>
  );
}

export default ScoreGauge;
