import { createServerFn } from "@tanstack/react-start";
import { firmValue } from "./value";

export type LiveRuleStamp = {
  id: string;
  checkedAt: string;
  source: string;
  lines: string[];
  ok: boolean;
};

const cache = new Map<string, { at: number; stamp: LiveRuleStamp }>();
const TTL = 30 * 60 * 1000;

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…" };

export function decodeEntities(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code: string) => {
    if (code[0] === "#") {
      const n = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
    }
    return NAMED[code.toLowerCase()] ?? m;
  });
}

// Promo banners, coupon codes and menu text are not rules.
const NOISE = /\b(code|coupon|promo|discount|sale|xmas|black friday|cyber|giveaway|sign up|log ?in|get funded now|buy now|start challenge)\b|% off/i;

export function linesFrom(html: string) {
  const text = decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<(nav|header|footer|noscript|svg)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ");
  const bits = text.split(/(?<=[.?!])\s+/);
  const hit = bits.filter(
    (line) =>
      /drawdown|daily loss|max(?:imum)? loss|profit target|minimum .{0,12}day|trading day|consistency/i.test(line) &&
      /\d/.test(line) &&
      !NOISE.test(line) &&
      line.trim().length >= 25,
  );
  return [...new Set(hit.map((line) => line.trim().slice(0, 220)))].slice(0, 5);
}

export const getLiveRuleStamp = createServerFn({ method: "POST" })
  .validator((input: { firmId?: string }) => ({ firmId: String(input.firmId || "") }))
  .handler(async ({ data }) => {
    const source = firmValue(data.firmId).terms;
    const host = (() => {
      try {
        return new URL(source).hostname;
      } catch {
        return "";
      }
    })();
    if (!host || !/^https:/.test(source)) {
      return { id: data.firmId, checkedAt: new Date().toISOString(), source, lines: [], ok: false } satisfies LiveRuleStamp;
    }
    const hit = cache.get(data.firmId);
    if (hit && Date.now() - hit.at < TTL) return hit.stamp;
    try {
      const res = await fetch(source, {
        headers: { Accept: "text/html", "User-Agent": "PropDesk/1.0" },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(String(res.status));
      const stamp: LiveRuleStamp = {
        id: data.firmId,
        checkedAt: new Date().toISOString(),
        source,
        lines: linesFrom(await res.text()),
        ok: true,
      };
      cache.set(data.firmId, { at: Date.now(), stamp });
      return stamp;
    } catch {
      const stamp: LiveRuleStamp = {
        id: data.firmId,
        checkedAt: new Date().toISOString(),
        source,
        lines: [],
        ok: false,
      };
      return stamp;
    }
  });
