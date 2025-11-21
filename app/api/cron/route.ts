import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

async function triggerPublish() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? "https://agentic-a171bac0.vercel.app"}/api/publish`, {
    method: "POST",
    // Forward nothing sensitive
    headers: { "Content-Type": "application/json" },
    cache: "no-store"
  });
  return res.json();
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  if (process.env.CRON_SECRET) {
    if (!token || token !== process.env.CRON_SECRET) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    const data = await triggerPublish();
    return NextResponse.json({ ok: true, data });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message ?? String(e) }, { status: 500 });
  }
}
