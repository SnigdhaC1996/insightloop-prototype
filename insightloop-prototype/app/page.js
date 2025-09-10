export default function Home() {
  return (
    <div className="grid gap-6">
      <div className="card p-8">
        <h1 className="text-3xl font-bold mb-2">Turn interviews into quote‑linked reports in minutes.</h1>
        <p className="text-gray-600 mb-6">Upload → Analyze → Review → Organize → Export</p>
        <div className="flex gap-3">
          <a className="btn btn-primary" href="/project">Start prototype</a>
          <a className="btn" href="/sample-report">See sample report</a>
        </div>
      </div>
      <div className="card p-6">
        <h2 className="font-semibold mb-2">Prototype scope</h2>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Mock API returns sample insights and themes</li>
          <li>Approve / merge / delete actions update client state</li>
          <li>Board supports moving cards via simple controls</li>
          <li>Export generates Markdown client-side</li>
        </ul>
      </div>
    </div>
  );
}