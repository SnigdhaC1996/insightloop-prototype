export const metadata = {
  title: "InsightLoop Prototype",
  description: "Upload → Analyze → Review → Board → Export",
};
import "./globals.css";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <div className="container py-4 flex items-center justify-between">
            <a href="/" className="font-semibold">InsightLoop</a>
            <nav className="flex gap-3 text-sm">
              <a href="/project" className="hover:underline">Project</a>
              <a href="/analyze" className="hover:underline">Analyze</a>
              <a href="/review" className="hover:underline">Review</a>
              <a href="/board" className="hover:underline">Board</a>
              <a href="/export" className="hover:underline">Export</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
      </body>
    </html>
  );
}