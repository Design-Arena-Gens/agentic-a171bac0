import dayjs from "dayjs";
import sanitizeHtml from "sanitize-html";
import type { NewsItem } from "@lib/news";

export function renderTitle(date = new Date()): string {
  return `Les tendances du jour - ${dayjs(date).format("DD MMMM YYYY")}`;
}

export function renderPostHtml(items: NewsItem[]): string {
  const safe = items.map((it) => ({
    title: sanitizeHtml(it.title),
    link: sanitizeHtml(it.link),
    snippet: it.snippet ? sanitizeHtml(it.snippet) : undefined,
    source: it.source ? sanitizeHtml(it.source) : undefined,
    pubDate: it.pubDate ? sanitizeHtml(it.pubDate) : undefined
  }));

  const parts: string[] = [];
  parts.push(`<p>Voici une s?lection ?ditoriale des actualit?s tendances du jour, r?sum?es en style journalistique et pr?tes ? lire en quelques minutes.</p>`);

  parts.push(`<ol>`);
  for (const it of safe) {
    const lines: string[] = [];
    lines.push(`<strong><a href="${it.link}" target="_blank" rel="noopener">${it.title}</a></strong>`);
    if (it.snippet) lines.push(`<div>${it.snippet}</div>`);
    const meta: string[] = [];
    if (it.source) meta.push(it.source);
    if (it.pubDate) meta.push(new Date(it.pubDate).toLocaleString("fr-FR"));
    if (meta.length) lines.push(`<div style="color:#666">${meta.join(" ? ")}</div>`);
    parts.push(`<li style="margin: 12px 0">${lines.join(" ")}</li>`);
  }
  parts.push(`</ol>`);

  parts.push(`<hr/>`);
  parts.push(`<p style="color:#666">G?n?r? automatiquement ? partir de sources d'actualit?s publiques. Les titres et liens m?nent vers les articles complets.</p>`);

  return parts.join("\n");
}
