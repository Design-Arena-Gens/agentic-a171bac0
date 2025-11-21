import { NextResponse } from "next/server";
import { fetchTrendingNews } from "@lib/news";
import { renderPostHtml, renderTitle } from "@lib/render";
import { publishToBlogger } from "@lib/blogger";

export async function POST() {
  const blogId = process.env.BLOGGER_BLOG_ID;
  if (!blogId) {
    return NextResponse.json({ ok: false, error: "BLOGGER_BLOG_ID manquant" }, { status: 500 });
  }

  const items = await fetchTrendingNews(12);
  if (items.length === 0) {
    return NextResponse.json({ ok: false, error: "Aucune actualit? trouv?e" }, { status: 500 });
  }

  const title = renderTitle(new Date());
  const html = renderPostHtml(items);

  try {
    const result = await publishToBlogger({
      blogId,
      title,
      contentHtml: html,
      labels: ["Tendances", "Actualit?s"],
      isDraft: process.env.PUBLISH_AS_DRAFT === "1"
    });
    return NextResponse.json({ ok: true, result });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message ?? String(e) }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, hint: "POST pour publier maintenant" });
}
