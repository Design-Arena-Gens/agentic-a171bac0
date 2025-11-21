import { NextResponse } from "next/server";

export async function GET() {
  const missing: string[] = [];
  for (const key of [
    "GOOGLE_CLIENT_ID",
    "GOOGLE_CLIENT_SECRET",
    "GOOGLE_REFRESH_TOKEN",
    "BLOGGER_BLOG_ID"
  ]) {
    if (!process.env[key]) missing.push(key);
  }

  return NextResponse.json({
    ok: true,
    time: new Date().toISOString(),
    env: {
      missing,
      hasCronSecret: Boolean(process.env.CRON_SECRET)
    }
  });
}
