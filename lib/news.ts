import Parser from "rss-parser";

export type NewsItem = {
  title: string;
  link: string;
  pubDate?: string;
  source?: string;
  snippet?: string;
};

const FEEDS = [
  // Google News RSS FR
  "https://news.google.com/rss?hl=fr&gl=FR&ceid=FR:fr",
  // Monde
  "https://news.google.com/rss/headlines/section/topic/WORLD?hl=fr&gl=FR&ceid=FR:fr",
  // Tech
  "https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=fr&gl=FR&ceid=FR:fr"
];

function normalizeTitle(title: string): string {
  return title.replace(/\s+/g, " ").trim();
}

export async function fetchTrendingNews(limit = 10): Promise<NewsItem[]> {
  const parser = new Parser();
  const all: NewsItem[] = [];

  for (const url of FEEDS) {
    try {
      const feed = await parser.parseURL(url);
      for (const item of feed.items) {
        if (!item.title || !item.link) continue;
        all.push({
          title: normalizeTitle(item.title),
          link: item.link,
          pubDate: item.pubDate ?? undefined,
          source: (item as any).source ?? feed.title ?? undefined,
          snippet: item.contentSnippet ?? undefined
        });
      }
    } catch {
      // ignore individual feed failures
    }
  }

  // Deduplicate by title
  const seen = new Set<string>();
  const unique = all.filter((n) => {
    const key = n.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Sort by recency if available
  unique.sort((a, b) => {
    const da = a.pubDate ? Date.parse(a.pubDate) : 0;
    const db = b.pubDate ? Date.parse(b.pubDate) : 0;
    return db - da;
  });

  return unique.slice(0, limit);
}
