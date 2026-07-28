import type { CSSProperties } from "react";

/** Parse " #08192B " or "#08192B #1B5491" into from/to. */
export function parseHeroBackground(value: string): {
  from: string;
  to: string;
} {
  const parts = value
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return {
    from: parts[0] || "#e8eef5",
    to: parts[1] || "",
  };
}

/** Store solid as "#08192B" or gradient as "#08192B #1B5491". */
export function formatHeroBackground(from: string, to: string): string {
  const a = from.trim() || "#e8eef5";
  const b = to.trim();
  return b ? `${a} ${b}` : a;
}

/** CSS for solid color or linear gradient. */
export function heroBackgroundStyle(value: string): CSSProperties {
  const { from, to } = parseHeroBackground(value);
  if (to) {
    return {
      background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
    };
  }
  return { backgroundColor: from };
}
