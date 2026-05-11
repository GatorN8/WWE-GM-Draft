"use client";
import { useEffect, useState } from "react";
import { GlobalMenu, PlayerBanner, AppHeader } from "../../lib/ui";

export default function GlobalNewsPage() {
  const [articles,setArticles] = useState([]);
  const [loading,setLoading] = useState(true);
  const [filter,setFilter] = useState("All");

  async function load() {
    setLoading(true);
    const data = await fetch("/api/news").then(r=>r.json()).catch(()=>({articles:[]}));
    setArticles(data.articles || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const categories = ["All", ...Array.from(new Set(articles.map(a=>a.category)))];
  const shown = filter === "All" ? articles : articles.filter(a=>a.category===filter);

  return (
    <main className="page">
      <PlayerBanner />
      <GlobalMenu />
      <AppHeader eyebrow="Global hub" title="News & Quick Reads">
        Live WWE headlines that users can read in-app or open at the source site.
      </AppHeader>

      <section className="grid-3">
        <div className="news-item"><strong>Scoring Use</strong><p className="small">Use official results for points. Use recaps for context and momentum.</p></div>
        <div className="news-item"><strong>Rumor Use</strong><p className="small">Use rumors for planning only. Do not finalize scoring from rumors.</p></div>
        <div className="news-item"><strong>Weekly Setup</strong><p className="small">Check previews before locking who you expect on Raw or SmackDown.</p></div>
      </section>

      <section className="card" style={{marginTop:16}}>
        <strong>Latest Headlines</strong>
        <p className="small">Auto-refreshes from current news feeds. Click any item to read the full source.</p>
        <button onClick={load}>{loading ? "Loading..." : "Refresh News"}</button>
        <select style={{marginTop:10}} value={filter} onChange={e=>setFilter(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
      </section>

      <section className="article-grid">
        {shown.map((a, idx) => (
          <div className="article-card" key={idx}>
            <div className="kicker">{a.category} · {a.source || "News"}</div>
            <strong>{a.title}</strong>
            <p className="small">{a.quick_read}</p>
            {a.link && <a className="small" href={a.link} target="_blank">Read full article</a>}
          </div>
        ))}
      </section>
    </main>
  );
}