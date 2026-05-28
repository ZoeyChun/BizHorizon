import type { CSSProperties } from "react";
import styles from "./FontAwesomeIcon.module.css";

export type FaStyle = "regular" | "solid";

export type FaIconName =
  | "arrow-left"
  | "arrow-down-to-line"
  | "arrow-trend-down"
  | "arrow-trend-up"
  | "badge-check"
  | "chart-mixed"
  | "chevron-down"
  | "chevron-right"
  | "chevron-up"
  | "chevrons-right"
  | "circle-question"
  | "clock-rotate-left"
  | "cog"
  | "database"
  | "folder-arrow-up"
  | "list"
  | "location-dot";

const ICONS: Record<FaIconName, string> = {
  "arrow-left": "\uf060",
  "arrow-down-to-line": "\uf33d",
  "arrow-trend-down": "\ue097",
  "arrow-trend-up": "\ue098",
  "badge-check": "\uf336",
  "chart-mixed": "\uf643",
  "chevron-down": "\uf078",
  "chevron-right": "\uf054",
  "chevron-up": "\uf077",
  "chevrons-right": "\uf324",
  "circle-question": "\uf059",
  "clock-rotate-left": "\uf1da",
  "cog": "\uf013",
  "database": "\uf1c0",
  "folder-arrow-up": "\ue054",
  "list": "\uf03a",
  "location-dot": "\uf3c5",
};

const SOLID_ICONS = new Set<FaIconName>(["badge-check", "arrow-left"]);

export interface FontAwesomeIconProps {
  icon: FaIconName;
  style?: FaStyle;
  size?: number;
  className?: string;
  color?: string;
}

export function FontAwesomeIcon({
  icon,
  style,
  size = 16,
  className,
  color,
}: FontAwesomeIconProps) {
  const resolvedStyle: FaStyle = style ?? (SOLID_ICONS.has(icon) ? "solid" : "regular");
  const inlineStyle: CSSProperties = {
    fontSize: size,
    color,
  };

  return (
    <span
      className={[
        styles.icon,
        resolvedStyle === "solid" ? styles.solid : styles.regular,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={inlineStyle}
      aria-hidden
    >
      {ICONS[icon]}
    </span>
  );
}

export default FontAwesomeIcon;
