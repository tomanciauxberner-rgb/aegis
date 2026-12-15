import type { RiskLevel } from "@/types";
export const RISK_SCORE: Record<string, number> = {
  minimal: 1,
  low: 2,
  medium: 3,
  high: 4,
  critical: 5,
};
export function levelForScore(s: number): RiskLevel {
  if (s >= 20) return "critical";
  if (s >= 12) return "high";
  if (s >= 6) return "medium";
  if (s >= 3) return "low";
  return "minimal";
}

export function riskScore(likelihood: string, severity: string): RiskLevel {
  return levelForScore(RISK_SCORE[likelihood] * RISK_SCORE[severity]);
}
