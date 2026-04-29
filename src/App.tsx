import { useState } from "react";
import { UploadScreen } from "./screens/UploadScreen";
import { ProcessingScreen } from "./screens/ProcessingScreen";
import { ResultsScreen } from "./screens/ResultsScreen";

type Screen = "upload" | "processing" | "results";

const SCREEN_LABELS: Record<Screen, string> = {
  upload: "העלאה",
  processing: "עיבוד",
  results: "תוצאות",
};

export function App() {
  const [screen, setScreen] = useState<Screen>("upload");

  return (
    <div className="min-h-screen bg-slate-950" dir="rtl">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-white tracking-tight">BuildScan AI</span>
            <span className="text-xs text-slate-500 hidden sm:inline">מתוכניות לכתב כמויות</span>
          </div>
          <div className="flex items-center gap-1">
            {(["upload", "processing", "results"] as Screen[]).map((s, i) => (
              <button
                key={s}
                onClick={() => setScreen(s)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  screen === s
                    ? "bg-slate-800 text-white"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {i + 1}. {SCREEN_LABELS[s]}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="pt-14">
        {screen === "upload" && <UploadScreen onStart={() => setScreen("processing")} />}
        {screen === "processing" && <ProcessingScreen onComplete={() => setScreen("results")} />}
        {screen === "results" && <ResultsScreen />}
      </main>
    </div>
  );
}
