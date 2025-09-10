"use client";
import { useEffect, useState } from "react";

export default function Analyze() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [persona, setPersona] = useState("All");
  useEffect(() => {
    fetch("/api/insights").then(r=>r.json()).then(d=>{
      setData(d);
      setLoading(false);
    });
  }, []);
  if (loading) return <div>Loading…</div>;
  const insights = data.insights.filter(i => persona==="All" || i.persona===persona);
  const personas = ["All", ...Array.from(new Set(data.insights.map(i=>i.persona).filter(Boolean)))];
  return (
    <div className="grid gap-6">
      <div className="card p-6">
        <h1 className="text-xl font-semibold mb-2">Insights</h1>
        <div className="flex items-center gap-3 mb-4">
          <label className="text-sm text-gray-600">Persona</label>
          <select className="border rounded px-2 py-1" value={persona} onChange={e=>setPersona(e.target.value)}>
            {personas.map(p=><option key={p} value={p}>{p}</option>)}
          </select>
          <span className="text-sm text-gray-500">Count: {insights.length}</span>
        </div>
        <ul className="grid gap-3">
          {insights.map(i=>(
            <li key={i.insight_id} className="card p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium">{i.text}</div>
                  <div className="text-xs text-gray-500">Persona: {i.persona ?? "—"} • Severity: {i.severity} • Confidence: {(i.confidence*100).toFixed(0)}%</div>
                  <ul className="mt-2 text-sm text-gray-700">
                    {i.quotes.map((q,idx)=>(<li key={idx} className="border-l-2 pl-2 italic">“{q.text}” <span className="text-xs not-italic text-gray-500">({q.start_ts})</span></li>))}
                  </ul>
                </div>
                <a href="/review" className="btn">Review</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="card p-4 text-sm text-gray-600">
        Data is mocked via <code>/api/insights</code>. In the real app this will reflect your uploads.
      </div>
    </div>
  );
}