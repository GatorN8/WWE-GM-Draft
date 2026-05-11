const FEEDS = [
  ["WWE Top News", "https://news.google.com/rss/search?q=WWE%20when%3A3d&hl=en-US&gl=US&ceid=US:en"],
  ["Raw News", "https://news.google.com/rss/search?q=WWE%20Raw%20preview%20results%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["SmackDown News", "https://news.google.com/rss/search?q=WWE%20SmackDown%20preview%20results%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["NXT News", "https://news.google.com/rss/search?q=WWE%20NXT%20preview%20results%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["PLE / Premium Live Event", "https://news.google.com/rss/search?q=WWE%20PLE%20card%20matches%20premium%20live%20event%20when%3A14d&hl=en-US&gl=US&ceid=US:en"],
  ["Champions / Titles", "https://news.google.com/rss/search?q=WWE%20champion%20title%20change%20when%3A14d&hl=en-US&gl=US&ceid=US:en"],
  ["Injury / Return Watch", "https://news.google.com/rss/search?q=WWE%20injury%20return%20debut%20when%3A14d&hl=en-US&gl=US&ceid=US:en"]
];

function decodeHtml(s = "") {
  return s
    .replace(/<!\[CDATA\[/g, "")
    .replace(/\]\]>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function tag(item, name) {
  const re = new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`, "i");
  const match = item.match(re);
  return decodeHtml(match ? match[1].trim() : "");
}

function summarize(title) {
  const clean = title.replace(/ - [^-]+$/,"").trim();
  if (/preview|card|match|advertised|set for/i.test(clean)) return "Preview/card item: useful for expected appearances and weekly show setup.";
  if (/results|winner|defeat|retains|champion|title/i.test(clean)) return "Results/champion item: useful for scoring, title changes, cash boosts, and momentum.";
  if (/injury|return|debut|released|signed/i.test(clean)) return "Roster status item: check waivers, inactive risk, or possible bonus value.";
  if (/rumor|report|expected|plans|spoiler/i.test(clean)) return "Rumor/context item: useful for planning, but not final scoring proof.";
  return "News item: review for roster momentum, storyline value, or fantasy impact.";
}

export async function GET() {
  const all = [];
  for (const [category, url] of FEEDS) {
    try {
      const res = await fetch(url, { next: { revalidate: 600 } });
      const xml = await res.text();
      const items = xml.match(/<item>[\\s\\S]*?<\\/item>/g) || [];
      for (const item of items.slice(0, 10)) {
        const title = tag(item, "title");
        const link = tag(item, "link");
        const pubDate = tag(item, "pubDate");
        const source = tag(item, "source");
        if (title && link) all.push({ category, title, link, pubDate, source, quick_read: summarize(title) });
      }
    } catch (e) {
      all.push({ category, title: "Could not load feed", link: "", pubDate: "", source: "System", quick_read: e.message });
    }
  }

  const seen = new Set();
  const deduped = all.filter(x => {
    const key = x.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 36);

  return Response.json({ updated_at: new Date().toISOString(), articles: deduped });
}