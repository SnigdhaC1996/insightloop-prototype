"use client";
import { useEffect, useState } from "react";

export default function Review() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch("/api/insights").then(r=>r.json()).then(d=>{
      const lows = d.insights.filter(i=>i.confidence < 0.8);
      setItems(lows);
    });
  }, []);
  const approve = (id) => setItems(prev => prev.filter(i=>i.insight_id!==id));
  const del = (id) => setItems(prev => prev.filter(i=>i.insight_id!==id));
  return (
    <div className="card p-6">
      <h1 className="text-xl font-semibold mb-4">Review Queue (low confidence)</h1>
      {items.length===0 ? <div>No items to review.</div> : (
        <ul className="grid gap-3">
          {items.map(i=> (
            <li key={i.insight_id} className="border rounded-xl p-4">
              <div className="font-medium">{i.text}</div>
              <div className="text-xs text-gray-500">Confidence: {(i.confidence*100).toFixed(0)}%</div>
              <div className="mt-2 flex gap-2">
                <button className="btn btn-primary" onClick={()=>approve(i.insight_id)}>Approve</button>
                <button className="btn" onClick={()=>del(i.insight_id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}