export const cn = (...classes: (string | false | undefined | null)[]): string =>
  classes.filter(Boolean).join(" ");

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatDate(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

// 简单哈希（非安全，仅演示）
export function simpleHash(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

// Levenshtein 距离
export function levenshtein(a: string, b: string): number {
  const an = a.trim().toLowerCase();
  const bn = b.trim().toLowerCase();
  if (an === bn) return 0;
  if (an.length === 0) return bn.length;
  if (bn.length === 0) return an.length;
  const dp: number[] = Array.from({ length: bn.length + 1 }, (_, i) => i);
  for (let i = 1; i <= an.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= bn.length; j++) {
      const tmp = dp[j];
      dp[j] = an[i - 1] === bn[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[bn.length];
}

export function similarityScore(target: string, spoken: string): number {
  if (!spoken) return 0;
  const distance = levenshtein(target, spoken);
  const maxLen = Math.max(target.length, spoken.length);
  const sim = 1 - distance / maxLen;
  return Math.max(0, Math.round(sim * 100));
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function levelFromXp(xp: number): string {
  if (xp < 200) return "A1";
  if (xp < 500) return "A2";
  if (xp < 1000) return "B1";
  if (xp < 2000) return "B2";
  if (xp < 4000) return "C1";
  return "C2";
}
