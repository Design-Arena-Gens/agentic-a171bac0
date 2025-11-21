"use client";

import { useState } from "react";

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function triggerPublish() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/publish", { method: "POST" });
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e: any) {
      setResult(e?.message ?? "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 800, margin: "40px auto", padding: 24 }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Agent de publication Blogger</h1>
      <p style={{ color: "#555", marginBottom: 24 }}>
        Publie chaque jour des articles en fran?ais ? partir des actualit?s tendances.
      </p>

      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={triggerPublish} disabled={loading} style={{ padding: "10px 16px", fontWeight: 600 }}>
          {loading ? "Publication en cours?" : "Publier maintenant"}
        </button>
        <a href="/api/health" style={{ alignSelf: "center", color: "#0070f3" }}>V?rifier l'?tat</a>
      </div>

      {result && (
        <pre style={{ marginTop: 24, background: "#f5f5f5", padding: 16, borderRadius: 8, whiteSpace: "pre-wrap" }}>
          {result}
        </pre>
      )}

      <section style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 20, marginBottom: 8 }}>Configuration requise</h2>
        <ul style={{ lineHeight: 1.8 }}>
          <li>Variables: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN, BLOGGER_BLOG_ID</li>
          <li>Optionnel: CRON_SECRET pour s?curiser l'endpoint cron</li>
        </ul>
      </section>
    </main>
  );
}
