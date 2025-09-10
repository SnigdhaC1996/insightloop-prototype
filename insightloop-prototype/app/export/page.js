"use client";
import { useEffect, useState } from "react";

function toMarkdown(themes, insights) {
  const top = themes.slice(0,5);
  let md = `# InsightLoop Report\n\nGenerated from prototype data.\n\n`;
  for (const t of top) {
    md += `## ${t.name}\n\n`;
    const items = insights.filter(i=>i.theme_id===t.theme_id).slice(0,3);
    for (const i of items) {
      md += `- **${i.text}** (severity ${i.severity}, conf ${(i.confidence*100).toFixed(0)}%)\n`;
      if (i.quotes?.length) {
        md += i.quotes.slice(0,2).map(q => `  > \"${q.text}\" (${q.start_ts})`).join("\n") + "\n";
      }
    }
    md += "\n";
  }
  return md;
}

export default function ExportPage() {
  const [data, setData] = useState(null);
  const [downloading, setDownloading] = useState(false);
  useEffect(()=>{
    fetch("/api/insights").then(r=>r.json()).then(setData);
  },[]);
  const download = () => {
    if (!data) return;
    setDownloading(true);
    const md = toMarkdown(data.themes, data.insights);
    const blob = new Blob([md], {type:"text/markdown"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "insightloop_report.md";
    a.click();
    URL.revokeObjectURL(url);
    setDownloading(false);
  };
  if (!data) return <div>Loading…</div>;
  return (
    <div className="card p-6">
      <h1 className="text-xl font-semibold mb-2">Export</h1>
      <p className="text-gray-600 mb-4">Generate a Markdown report of the Top 5 themes with quotes.</p>
      <button className="btn btn-primary" onClick={download} disabled={downloading}>
        {downloading ? "Generating…" : "Download Markdown"}
      </button>
    </div>
  );
}