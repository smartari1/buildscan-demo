import { useState } from "react";
import { FAKE_FILES } from "../fakeData";
import {
  Upload,
  FileText,
  Image,
  Table,
  FileSpreadsheet,
  ArrowLeft,
  FolderOpen,
  Sparkles,
} from "lucide-react";

function FileIcon({ format }: { format: string }) {
  switch (format) {
    case "PDF":
      return <FileText className="w-4 h-4 text-red-400" />;
    case "JPG":
      return <Image className="w-4 h-4 text-emerald-400" />;
    case "XLSX":
      return <FileSpreadsheet className="w-4 h-4 text-emerald-400" />;
    case "DOCX":
      return <Table className="w-4 h-4 text-primary-400" />;
    default:
      return <FileText className="w-4 h-4 text-slate-400" />;
  }
}

export function UploadScreen({ onStart }: { onStart: () => void }) {
  const [dropped, setDropped] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = () => {
    setDropped(true);
    setDragOver(false);
  };

  const filesByFormat = FAKE_FILES.reduce(
    (acc, f) => {
      acc[f.format] = (acc[f.format] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        {!dropped ? (
          <div className="w-full max-w-2xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                הערכת עלויות בניה מבוססת AI
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                מתוכניות לכתב כמויות
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-violet-400">
                  בדקות
                </span>
              </h1>
              <p className="text-lg text-slate-400 max-w-lg mx-auto">
                גררו את תיקיית הפרויקט — תוכניות, מפרטים, הצעות מחיר —
                וקבלו כתב כמויות מובנה מוכן למערכת הניהול שלכם.
              </p>
            </div>

            <div
              onClick={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                handleDrop();
              }}
              className={`relative border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-300 group ${
                dragOver
                  ? "border-primary-400 bg-primary-500/10 scale-[1.02]"
                  : "border-slate-700 hover:border-slate-500 bg-slate-900/50 hover:bg-slate-900"
              }`}
            >
              <div
                className={`w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  dragOver
                    ? "bg-primary-500/20"
                    : "bg-slate-800 group-hover:bg-slate-700"
                }`}
              >
                <Upload
                  className={`w-7 h-7 transition-colors ${
                    dragOver ? "text-primary-400" : "text-slate-400"
                  }`}
                />
              </div>
              <p className="text-white font-medium text-lg mb-2">
                גררו את תיקיית הפרויקט לכאן
              </p>
              <p className="text-slate-500 text-sm">
                תוכניות PDF, קבצי Excel/Word, תמונות — אנחנו מטפלים בהכל
              </p>
              <p className="text-slate-600 text-xs mt-4">
                לחצו כדי לדמות העלאת פרויקט
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[
                { label: "תוכניות ושרטוטים", icon: "PDF", desc: "קומות, חתכים, חשמל" },
                { label: "מסמכים", icon: "XLSX", desc: "כמויות, מפרטים, לוחות" },
                { label: "תמונות והערות", icon: "JPG", desc: "צילומי אתר, הצעות בכתב יד" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/50"
                >
                  <div className="text-xs font-mono text-slate-500 mb-1" dir="ltr">
                    .{item.icon.toLowerCase()}
                  </div>
                  <div className="text-sm font-medium text-slate-300">
                    {item.label}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <FolderOpen className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-semibold text-white">
                קבצי פרויקט זוהו
              </h2>
              <span className="mr-auto text-sm text-slate-500">
                {FAKE_FILES.length} קבצים
              </span>
            </div>

            <div className="flex gap-3 mb-6">
              {Object.entries(filesByFormat).map(([fmt, count]) => (
                <div
                  key={fmt}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm"
                >
                  <FileIcon format={fmt} />
                  <span className="text-slate-300">{count}</span>
                  <span className="text-slate-500 font-mono" dir="ltr">.{fmt.toLowerCase()}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden mb-6">
              <div className="max-h-[400px] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-slate-900">
                    <tr className="text-right text-slate-500 border-b border-slate-800">
                      <th className="px-4 py-3 font-medium">קובץ</th>
                      <th className="px-4 py-3 font-medium">פורמט</th>
                      <th className="px-4 py-3 font-medium text-left">גודל</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FAKE_FILES.map((file) => (
                      <tr
                        key={file.id}
                        className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="px-4 py-2.5 flex items-center gap-2">
                          <FileIcon format={file.format} />
                          <span className="text-slate-200 font-mono text-xs">
                            {file.nameHe}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400" dir="ltr">
                            {file.format}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-left text-slate-500" dir="ltr">
                          {file.size}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              onClick={onStart}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-violet-600 hover:from-primary-500 hover:to-violet-500 text-white font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-200 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30"
            >
              התחל עיבוד
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
