"use client";
import { useState } from "react";

export default function Project() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const onUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setStatus("queued");
    setTimeout(() => setStatus("processing"), 600);
    setTimeout(() => setStatus("done"), 1800);
  };
  return (
    <div className="grid gap-6">
      <div className="card p-6">
        <h1 className="text-xl font-semibold mb-2">Upload interviews</h1>
        <form onSubmit={onUpload} className="flex items-center gap-3">
          <input type="file" onChange={(e)=>setFile(e.target.files?.[0] ?? null)} className="text-sm" />
          <button className="btn btn-primary" type="submit">Upload</button>
          <span className="text-sm text-gray-600">Status: <b>{status}</b></span>
        </form>
        <p className="text-xs text-gray-500 mt-2">Accepted: .txt, .docx, .m4a/.mp3/.wav (mocked in prototype)</p>
      </div>
      <div className="card p-6">
        <h2 className="font-semibold mb-2">Next</h2>
        <p className="text-gray-700">Head to <a href="/analyze" className="underline">Analyze</a> to see insights from sample data.</p>
      </div>
    </div>
  );
}