import { Fragment, useState } from "react";
import {
  BOQ_CHAPTERS,
  DISCREPANCIES,
  PROJECT_SUMMARY,
  FAKE_FILES,
} from "../fakeData";
import {
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  FileSpreadsheet,
  FileText,
  Info,
  Building2,
  Layers,
  DollarSign,
  BarChart3,
  Flag,
  Eye,
  X,
  Zap,
  Brain,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

function formatNumber(n: number) {
  return n.toLocaleString("he-IL");
}

function ConfidenceBadge({ confidence }: { confidence: number }) {
  if (confidence >= 0.9)
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <CheckCircle2 className="w-3 h-3" />
        {(confidence * 100).toFixed(0)}%
      </span>
    );
  if (confidence >= 0.7)
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
        <ShieldCheck className="w-3 h-3" />
        {(confidence * 100).toFixed(0)}%
      </span>
    );
  if (confidence >= 0.5)
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
        <AlertTriangle className="w-3 h-3" />
        {(confidence * 100).toFixed(0)}%
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
      <AlertTriangle className="w-3 h-3" />
      {(confidence * 100).toFixed(0)}%
    </span>
  );
}

function PricingSourceBadge({ source }: { source: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    supplier_bid: { label: "ספק", cls: "bg-emerald-500/10 text-emerald-400" },
    price_intel: { label: "PriceIntel", cls: "bg-primary-500/10 text-primary-400" },
    catalog_default: { label: "קטלוג", cls: "bg-amber-500/10 text-amber-400" },
  };
  const info = map[source] || { label: source, cls: "bg-slate-500/10 text-slate-400" };
  return (
    <span className={`text-xs px-1.5 py-0.5 rounded ${info.cls}`}>
      {info.label}
    </span>
  );
}

function ProjectSummaryPanel() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Building2 className="w-4 h-4 text-primary-400" />
          <span className="text-xs text-slate-500 uppercase tracking-wider">פרויקט</span>
        </div>
        <div className="text-lg font-semibold text-white">
          {PROJECT_SUMMARY.nameHe}
        </div>
        <div className="text-sm text-slate-400 mt-1">
          {PROJECT_SUMMARY.type === "Residential" ? "מגורים" : PROJECT_SUMMARY.type} | {PROJECT_SUMMARY.floors} קומות
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-violet-400" />
          <span className="text-xs text-slate-500 uppercase tracking-wider">שטח</span>
        </div>
        <div className="text-3xl font-bold text-white" dir="ltr">
          {PROJECT_SUMMARY.builtArea}
          <span className="text-base font-normal text-slate-500 mr-1">מ"ר</span>
        </div>
        <div className="text-sm text-slate-400 mt-1">
          מגרש: {PROJECT_SUMMARY.lotArea} מ"ר
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <span className="text-xs text-slate-500 uppercase tracking-wider">הערכה</span>
        </div>
        <div className="text-3xl font-bold text-white" dir="ltr">
          {(PROJECT_SUMMARY.costAvg / 1_000_000).toFixed(2)}
          <span className="text-base font-normal text-slate-500 mr-1">M ₪</span>
        </div>
        <div className="text-sm text-slate-400 mt-1">
          {formatNumber(PROJECT_SUMMARY.costPerM2)} ₪/מ"ר
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-slate-500 uppercase tracking-wider">עיבוד</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white">
            {PROJECT_SUMMARY.filesProcessed}
          </span>
          <span className="text-sm text-slate-500">קבצים</span>
        </div>
        <div className="text-sm text-slate-400 mt-1">
          {PROJECT_SUMMARY.llmCalls} קריאות AI | {PROJECT_SUMMARY.processingTime} שניות
        </div>
      </div>
    </div>
  );
}

function CostRangeBar() {
  const { costLow, costAvg, costHigh } = PROJECT_SUMMARY;
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary-400" />
          <span className="text-sm font-medium text-white">טווח הערכת עלות</span>
        </div>
        <span className="text-xs text-slate-500">מבוסס על נתוני שוק PriceIntel</span>
      </div>
      <div className="relative h-8 bg-slate-800 rounded-full overflow-hidden mb-3" dir="ltr">
        <div
          className="absolute inset-y-0 bg-gradient-to-r from-emerald-500/30 via-primary-500/40 to-amber-500/30 rounded-full"
          style={{ left: "10%", right: "10%" }}
        />
        <div className="absolute inset-y-0 flex items-center" style={{ left: "10%" }}>
          <div className="w-0.5 h-full bg-emerald-400" />
        </div>
        <div className="absolute inset-y-0 flex items-center" style={{ left: "50%" }}>
          <div className="w-1 h-full bg-primary-400 rounded" />
        </div>
        <div className="absolute inset-y-0 flex items-center" style={{ left: "90%" }}>
          <div className="w-0.5 h-full bg-amber-400" />
        </div>
      </div>
      <div className="flex justify-between text-xs" dir="ltr">
        <div>
          <span className="text-emerald-400 font-medium">נמוך</span>
          <div className="text-slate-400">{formatNumber(costLow)} ₪</div>
        </div>
        <div className="text-center">
          <span className="text-primary-400 font-medium">ממוצע</span>
          <div className="text-slate-400">{formatNumber(costAvg)} ₪</div>
        </div>
        <div className="text-right">
          <span className="text-amber-400 font-medium">גבוה</span>
          <div className="text-slate-400">{formatNumber(costHigh)} ₪</div>
        </div>
      </div>
    </div>
  );
}

function ChapterBreakdown() {
  const total = BOQ_CHAPTERS.reduce((s, c) => s + c.total, 0);
  const colors = [
    "bg-primary-500",
    "bg-violet-500",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-red-400",
    "bg-sky-500",
    "bg-pink-500",
  ];

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-primary-400" />
        <span className="text-sm font-medium text-white">עלות לפי פרק</span>
      </div>
      <div className="flex h-4 rounded-full overflow-hidden mb-4" dir="ltr">
        {BOQ_CHAPTERS.map((ch, i) => (
          <div
            key={ch.code}
            className={`${colors[i]} transition-all duration-500`}
            style={{ width: `${(ch.total / total) * 100}%` }}
            title={`${ch.nameHe}: ${formatNumber(ch.total)} ₪`}
          />
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {BOQ_CHAPTERS.map((ch, i) => (
          <div key={ch.code} className="flex items-center gap-2 text-xs">
            <div className={`w-2.5 h-2.5 rounded-sm ${colors[i]}`} />
            <span className="text-slate-300">{ch.nameHe}</span>
            <span className="text-slate-500 mr-auto" dir="ltr">
              {((ch.total / total) * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BOQTable() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["03", "04"]));
  const [reviewDetailId, setReviewDetailId] = useState<string | null>(null);

  const toggle = (code: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden mb-8">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">כתב כמויות</h3>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>{BOQ_CHAPTERS.reduce((s, c) => s + c.items.length, 0)} שורות</span>
          <span>|</span>
          <span>
            {BOQ_CHAPTERS.reduce((s, c) => s + c.items.filter((i) => i.needsReview).length, 0)}{" "}
            לבדיקה
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 sticky top-0 z-10">
            <tr className="text-right text-slate-500 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 font-medium w-24">קוד</th>
              <th className="px-4 py-3 font-medium">תיאור</th>
              <th className="px-4 py-3 font-medium w-16">יחידה</th>
              <th className="px-4 py-3 font-medium text-left w-20">כמות</th>
              <th className="px-4 py-3 font-medium text-left w-24">מחיר יח'</th>
              <th className="px-4 py-3 font-medium text-left w-28">סה"כ</th>
              <th className="px-4 py-3 font-medium text-center w-24">ביטחון</th>
              <th className="px-4 py-3 font-medium text-center w-20">מקור מחיר</th>
              <th className="px-4 py-3 font-medium w-10"></th>
            </tr>
          </thead>
          <tbody>
            {BOQ_CHAPTERS.map((chapter) => (
              <Fragment key={chapter.code}>
                <tr
                  className="bg-slate-800/50 cursor-pointer hover:bg-slate-800/70 transition-colors"
                  onClick={() => toggle(chapter.code)}
                >
                  <td className="px-4 py-3 font-mono font-semibold text-primary-400" dir="ltr">
                    {chapter.code}
                  </td>
                  <td className="px-4 py-3 font-medium text-white flex items-center gap-2">
                    {expanded.has(chapter.code) ? (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-500 rotate-180" />
                    )}
                    {chapter.nameHe}
                    <span className="text-slate-500 font-normal text-xs">
                      ({chapter.name})
                    </span>
                    {chapter.items.some((i) => i.needsReview) && (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    )}
                  </td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3 text-left font-semibold text-white" dir="ltr">
                    {formatNumber(chapter.total)} ₪
                  </td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                  <td className="px-4 py-3"></td>
                </tr>
                {expanded.has(chapter.code) &&
                  chapter.items.map((item) => (
                    <Fragment key={item.code}>
                      <tr
                        className={`border-b border-slate-800/30 hover:bg-slate-800/20 transition-colors ${
                          item.needsReview ? "bg-amber-500/[0.03]" : ""
                        }`}
                      >
                        <td className="px-4 py-2.5 font-mono text-xs text-slate-500 pr-8" dir="ltr">
                          {item.code}
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="text-slate-200">{item.descriptionHe}</div>
                          <div className="text-xs text-slate-500">
                            {item.description}
                          </div>
                        </td>
                        <td className="px-4 py-2.5 text-slate-400 text-xs">
                          {item.unit === "Complete" ? "קומפלט" :
                           item.unit === "unit" ? "יח'" :
                           item.unit === "ton" ? "טון" :
                           item.unit === "m" ? "מ'" : item.unit}
                        </td>
                        <td className="px-4 py-2.5 text-left text-slate-200 font-mono" dir="ltr">
                          {item.qty % 1 === 0 ? item.qty : item.qty.toFixed(1)}
                        </td>
                        <td className="px-4 py-2.5 text-left text-slate-300" dir="ltr">
                          {formatNumber(item.unitPrice)}
                        </td>
                        <td className="px-4 py-2.5 text-left text-white font-medium" dir="ltr">
                          {formatNumber(item.total)} ₪
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <ConfidenceBadge confidence={item.confidence} />
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <PricingSourceBadge source={item.pricingSource} />
                        </td>
                        <td className="px-4 py-2.5">
                          {item.needsReview && (
                            <button
                              onClick={() =>
                                setReviewDetailId(
                                  reviewDetailId === item.code ? null : item.code
                                )
                              }
                              className="p-1 rounded hover:bg-slate-700 transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5 text-amber-400" />
                            </button>
                          )}
                        </td>
                      </tr>
                      {reviewDetailId === item.code && item.needsReview && (
                        <tr>
                          <td colSpan={9} className="px-8 py-3 bg-amber-500/[0.05] border-b border-amber-500/10">
                            <div className="flex items-start gap-3">
                              <Flag className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                              <div>
                                <div className="text-sm font-medium text-amber-400 mb-1">
                                  דורש בדיקה
                                </div>
                                <div className="text-sm text-slate-300">
                                  {item.reviewReason}
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                  <button className="px-3 py-1 rounded text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">
                                    אישור
                                  </button>
                                  <button className="px-3 py-1 rounded text-xs bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20 transition-colors">
                                    עריכה
                                  </button>
                                  <button className="px-3 py-1 rounded text-xs bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors">
                                    דחייה
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
              </Fragment>
            ))}

            <tr className="bg-slate-800/80 border-t-2 border-slate-700">
              <td className="px-4 py-4"></td>
              <td className="px-4 py-4 font-bold text-white text-lg">סה"כ</td>
              <td className="px-4 py-4"></td>
              <td className="px-4 py-4"></td>
              <td className="px-4 py-4"></td>
              <td className="px-4 py-4 text-left font-bold text-white text-lg" dir="ltr">
                {formatNumber(BOQ_CHAPTERS.reduce((s, c) => s + c.total, 0))} ₪
              </td>
              <td className="px-4 py-4"></td>
              <td className="px-4 py-4"></td>
              <td className="px-4 py-4"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DiscrepanciesPanel() {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-amber-400" />
        <span className="text-sm font-semibold text-white">
          סתירות שזוהו ({DISCREPANCIES.length})
        </span>
      </div>
      <div className="space-y-3">
        {DISCREPANCIES.map((d, i) => (
          <div
            key={i}
            className="bg-amber-500/[0.04] border border-amber-500/10 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white">{d.field}</span>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-primary-400">
                  תוכנית: <strong>{d.planValue}</strong>
                </span>
                <X className="w-3 h-3 text-slate-600" />
                <span className="text-amber-400">
                  אחר: <strong>{d.supplierValue}</strong>
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400">{d.reason}</p>
            <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
              <span>מקור: {d.sourcePlan}</span>
              <span>מול: {d.sourceQuote}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SourceFilesPanel() {
  const classified = FAKE_FILES.filter((f) => f.classification !== "DUP");
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Info className="w-4 h-4 text-primary-400" />
        <span className="text-sm font-semibold text-white">
          קבצי מקור ({classified.length})
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {classified.slice(0, 12).map((f) => (
          <div
            key={f.id}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/30 text-xs"
          >
            <span
              className={`w-7 text-center px-1.5 py-0.5 rounded text-xs font-mono ${
                f.bucket === "A"
                  ? "bg-primary-500/20 text-primary-400"
                  : f.bucket === "B"
                    ? "bg-amber-500/20 text-amber-400"
                    : "bg-slate-500/20 text-slate-400"
              }`}
              dir="ltr"
            >
              {f.classification}
            </span>
            <span className="text-slate-300 truncate font-mono">
              {f.nameHe}
            </span>
            {f.classificationMethod === "llm_vision" ? (
              <Brain className="w-3 h-3 text-violet-400 mr-auto flex-shrink-0" />
            ) : (
              <Zap className="w-3 h-3 text-emerald-400 mr-auto flex-shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExportPanel() {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Download className="w-4 h-4 text-primary-400" />
        <span className="text-sm font-semibold text-white">ייצוא</span>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <button className="flex flex-col items-center gap-3 p-5 rounded-xl bg-primary-500/5 border border-primary-500/20 hover:bg-primary-500/10 transition-all group">
          <FileJson className="w-8 h-8 text-primary-400 group-hover:scale-110 transition-transform" />
          <div>
            <div className="text-sm font-medium text-white">JSON למערכת</div>
            <div className="text-xs text-slate-500 mt-0.5">
              POST ל-API של מערכת הקבלן
            </div>
          </div>
        </button>
        <button className="flex flex-col items-center gap-3 p-5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 hover:bg-emerald-500/10 transition-all group">
          <FileSpreadsheet className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-transform" />
          <div>
            <div className="text-sm font-medium text-white">דוח Excel</div>
            <div className="text-xs text-slate-500 mt-0.5">
              חוברת עבודה עם 4 גיליונות
            </div>
          </div>
        </button>
        <button className="flex flex-col items-center gap-3 p-5 rounded-xl bg-violet-500/5 border border-violet-500/20 hover:bg-violet-500/10 transition-all group">
          <FileText className="w-8 h-8 text-violet-400 group-hover:scale-110 transition-transform" />
          <div>
            <div className="text-sm font-medium text-white">סיכום PDF</div>
            <div className="text-xs text-slate-500 mt-0.5">
              תרשימים ופריטים לבדיקה
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

export function ResultsScreen() {
  const [tab, setTab] = useState<"boq" | "discrepancies" | "sources">("boq");

  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">תוצאות הערכה</h2>
          <div className="flex items-center gap-2">
            {(
              [
                { id: "boq" as const, label: "כתב כמויות", icon: Layers },
                { id: "discrepancies" as const, label: "סתירות", icon: AlertTriangle, count: DISCREPANCIES.length },
                { id: "sources" as const, label: "קבצי מקור", icon: Info },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  tab === t.id
                    ? "bg-slate-800 text-white"
                    : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/50"
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
                {"count" in t && t.count ? (
                  <span className="text-xs px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
                    {t.count}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        <ProjectSummaryPanel />
        <CostRangeBar />

        {tab === "boq" && (
          <>
            <ChapterBreakdown />
            <BOQTable />
          </>
        )}
        {tab === "discrepancies" && <DiscrepanciesPanel />}
        {tab === "sources" && <SourceFilesPanel />}

        <ExportPanel />
      </div>
    </div>
  );
}
