"use client";
import { useEffect, useState } from "react";

export default function Board() {
  const [themes, setThemes] = useState([]);
  const [insights, setInsights] = useState([]);
  useEffect(()=>{
    fetch("/api/insights").then(r=>r.json()).then(d=>{
      setThemes(d.themes);
      setInsights(d.insights);
    });
  },[]);
  const move = (id, theme_id) => {
    setInsights(prev => prev.map(i => i.insight_id===id ? {...i, theme_id} : i));
  };
  return (
    <div className="grid gap-6">
      <h1 className="text-xl font-semibold">Themes Board</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {themes.map(t => (
          <div key={t.theme_id} className="card p-4">
            <div className="font-semibold mb-2">{t.name}</div>
            <ul className="grid gap-3">
              {insights.filter(i=>i.theme_id===t.theme_id).map(i => (
                <li key={i.insight_id} className="border rounded-xl p-3">
                  <div className="text-sm font-medium">{i.text}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <label className="text-xs text-gray-500">Move to</label>
                    <select className="border rounded px-1 py-0.5 text-xs" value={i.theme_id} onChange={e=>move(i.insight_id, e.target.value)}>
                      {themes.map(tt => <option key={tt.theme_id} value={tt.theme_id}>{tt.name}</option>)}
                    </select>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="text-sm text-gray-600">Prototype stores changes in memory on the client.</div>
    </div>
  );
}