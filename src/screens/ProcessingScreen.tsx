import { useState, useEffect, useRef } from "react";
import { FAKE_FILES } from "../fakeData";
import {
  Inbox,
  Tags,
  ScanLine,
  Merge,
  Calculator,
  TreePine,
  DollarSign,
  ShieldCheck,
  FileOutput,
  CheckCircle2,
  Loader2,
  Circle,
  Brain,
  Zap,
  FileText,
  Image,
  AlertTriangle,
} from "lucide-react";

const PIPELINE_STEPS_HE = [
  { id: 1, name: "קליטה ונרמול", description: "סריקת קבצים, זיהוי כפילויות, המרת פורמטים", duration: 3000 },
  { id: 2, name: "סיווג", description: "תיוג קבצים לפי סוג באמצעות כללים + ראייה ממוחשבת", duration: 4000 },
  { id: 3, name: "חילוץ נתונים", description: "שליפת נתונים מובנים מתוכניות ומסמכים", duration: 8000 },
  { id: 4, name: "נרמול ומיזוג", description: "בניית מודל פרויקט אחוד מכל המקורות", duration: 3000 },
  { id: 5, name: "חישוב כמויות", description: "המרת רכיבים לפריטי עבודה לפי נורמות", duration: 4000 },
  { id: 6, name: "הרכבת כתב כמויות", description: "מבנה 7 פרקים לפי היררכיית הקטלוג", duration: 3000 },
  { id: 7, name: "תמחור", description: "שליפת מחירי שוק + הצלבה עם הצעות ספקים", duration: 3000 },
  { id: 8, name: "אימות", description: "בדיקות צולבות של כמויות, סימון חריגות", duration: 2000 },
  { id: 9, name: "הפקת פלט", description: "יצירת JSON, Excel ו-PDF", duration: 2000 },
];

const STEP_ICONS = [Inbox, Tags, ScanLine, Merge, Calculator, TreePine, DollarSign, ShieldCheck, FileOutput];

function ClassificationBadge({ bucket, classification }: { bucket?: string; classification?: string }) {
  const colors: Record<string, string> = {
    A: "bg-primary-500/20 text-primary-400 border-primary-500/30",
    B: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    C: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded border ${colors[bucket || "C"] || colors.C}`} dir="ltr">
      {classification || "C"}
    </span>
  );
}

function ExtractionVisual({ fileIndex }: { fileIndex: number }) {
  const file = FAKE_FILES.filter((f) => f.bucket !== "C" && f.classification !== "DUP")[fileIndex % 15];
  if (!file) return null;

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
      <div className="flex items-center gap-2 mb-3">
        {file.format === "JPG" ? (
          <Image className="w-4 h-4 text-emerald-400" />
        ) : (
          <FileText className="w-4 h-4 text-red-400" />
        )}
        <span className="text-sm text-slate-300 font-mono">{file.nameHe}</span>
        {file.classificationMethod === "llm_vision" && (
          <Brain className="w-3.5 h-3.5 text-violet-400 mr-auto" />
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-slate-900/50 rounded px-2 py-1.5">
          <span className="text-slate-500">סוג: </span>
          <span className="text-slate-300">{file.classificationLabel}</span>
        </div>
        <div className="bg-slate-900/50 rounded px-2 py-1.5">
          <span className="text-slate-500">ביטחון: </span>
          <span className={file.confidence && file.confidence > 0.8 ? "text-emerald-400" : "text-amber-400"}>
            {((file.confidence || 0) * 100).toFixed(0)}%
          </span>
        </div>
      </div>
    </div>
  );
}

function StepDetail({ stepId }: { stepId: number }) {
  switch (stepId) {
    case 1:
      return (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {FAKE_FILES.slice(0, 8).map((f) => (
            <div key={f.id} className="flex items-center gap-2 text-xs px-3 py-1.5 bg-slate-800/30 rounded">
              <Zap className="w-3 h-3 text-amber-400" />
              <span className="text-slate-400">קולט</span>
              <span className="text-slate-200 font-mono">{f.nameHe}</span>
              {f.classification === "DUP" && (
                <span className="mr-auto text-amber-400 text-xs">כפילות זוהתה</span>
              )}
            </div>
          ))}
        </div>
      );
    case 2:
      return (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {FAKE_FILES.filter((f) => f.classification !== "DUP").slice(0, 8).map((f) => (
            <div key={f.id} className="flex items-center gap-2 text-xs px-3 py-1.5 bg-slate-800/30 rounded">
              <ClassificationBadge bucket={f.bucket} classification={f.classification} />
              <span className="text-slate-200 font-mono">{f.nameHe}</span>
              <span className="mr-auto flex items-center gap-1">
                {f.classificationMethod === "llm_vision" ? (
                  <><Brain className="w-3 h-3 text-violet-400" /><span className="text-violet-400">ראייה AI</span></>
                ) : (
                  <><Zap className="w-3 h-3 text-emerald-400" /><span className="text-emerald-400">כלל</span></>
                )}
              </span>
            </div>
          ))}
        </div>
      );
    case 3:
      return (
        <div className="grid grid-cols-2 gap-3">
          <ExtractionVisual fileIndex={0} />
          <ExtractionVisual fileIndex={5} />
        </div>
      );
    case 4:
      return (
        <div className="space-y-2">
          {[
            { label: "נתונים אדריכליים", files: 4, status: "מוזג" },
            { label: "נתונים קונסטרוקטיביים", files: 3, status: "מוזג" },
            { label: "נתוני חשמל", files: 2, status: "conflict" },
            { label: "נתוני אינסטלציה", files: 1, status: "מוזג" },
            { label: "הצעות ספקים", files: 3, status: "נוסף לאינדקס" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-xs px-3 py-2 bg-slate-800/30 rounded">
              <Merge className="w-3.5 h-3.5 text-primary-400" />
              <span className="text-slate-200">{item.label}</span>
              <span className="text-slate-500">{item.files} מקורות</span>
              <span className="mr-auto">
                {item.status === "conflict" ? (
                  <span className="flex items-center gap-1 text-amber-400">
                    <AlertTriangle className="w-3 h-3" /> 1 סתירה
                  </span>
                ) : (
                  <span className="text-emerald-400">{item.status}</span>
                )}
              </span>
            </div>
          ))}
        </div>
      );
    case 5:
      return (
        <div className="space-y-2">
          {[
            { norm: "N001", input: "קיר חוץ 68 מ'", output: "בניית בלוקים 20 ס\"מ", qty: "183.6 מ\"ר" },
            { norm: "N010", input: "שטח חדרים 187 מ\"ר", output: "ריצוף פנים", qty: "374 מ\"ר" },
            { norm: "N030", input: "תקרה 187 מ\"ר × 25 ס\"מ", output: "בטון C30", qty: "46.75 מ\"ק" },
            { norm: "N032", input: "תקרה 187 מ\"ר", output: "ברזל זיון", qty: "9,350 ק\"ג" },
            { norm: "N050", input: "50 נקודות תאורה", output: "נקודת חשמל", qty: "50 יח'" },
          ].map((item) => (
            <div key={item.norm} className="grid grid-cols-[60px_1fr_1fr_80px] gap-2 text-xs px-3 py-2 bg-slate-800/30 rounded items-center">
              <span className="text-violet-400 font-mono" dir="ltr">{item.norm}</span>
              <span className="text-slate-400">{item.input}</span>
              <span className="text-slate-200">{item.output}</span>
              <span className="text-left text-emerald-400">{item.qty}</span>
            </div>
          ))}
        </div>
      );
    case 6:
      return (
        <div className="space-y-1.5">
          {[
            { code: "01", name: "עבודות מוקדמות", lines: 5 },
            { code: "02", name: "יסודות", lines: 4 },
            { code: "03", name: "שלד", lines: 8 },
            { code: "04", name: "חשמל", lines: 8 },
            { code: "05", name: "גמר", lines: 10 },
            { code: "06", name: "אינסטלציה וסניטריה", lines: 9 },
            { code: "07", name: "פיתוח חוץ", lines: 5 },
          ].map((ch) => (
            <div key={ch.code} className="flex items-center gap-2 text-xs px-3 py-2 bg-slate-800/30 rounded">
              <TreePine className="w-3 h-3 text-emerald-400" />
              <span className="text-primary-400 font-mono w-6" dir="ltr">{ch.code}</span>
              <span className="text-slate-200">{ch.name}</span>
              <span className="mr-auto text-slate-500">{ch.lines} שורות</span>
            </div>
          ))}
        </div>
      );
    case 7:
      return (
        <div className="space-y-2">
          {[
            { source: "הצעת ספק", count: 12, textCls: "text-emerald-400", bgCls: "bg-emerald-500/10", barCls: "bg-emerald-400" },
            { source: "PriceIntel API", count: 28, textCls: "text-primary-400", bgCls: "bg-primary-500/10", barCls: "bg-primary-400" },
            { source: "ברירת מחדל קטלוג", count: 6, textCls: "text-amber-400", bgCls: "bg-amber-500/10", barCls: "bg-amber-400" },
            { source: "ללא מחיר", count: 3, textCls: "text-red-400", bgCls: "bg-red-500/10", barCls: "bg-red-400" },
          ].map((item) => (
            <div key={item.source} className="flex items-center gap-3 text-xs px-3 py-2 bg-slate-800/30 rounded">
              <DollarSign className={`w-3.5 h-3.5 ${item.textCls}`} />
              <span className="text-slate-200">{item.source}</span>
              <div className="flex-1 mx-2">
                <div className={`h-1.5 rounded-full ${item.bgCls}`}>
                  <div className={`h-full rounded-full ${item.barCls}`} style={{ width: `${(item.count / 49) * 100}%` }} />
                </div>
              </div>
              <span className={item.textCls}>{item.count} שורות</span>
            </div>
          ))}
        </div>
      );
    case 8:
      return (
        <div className="space-y-2">
          {[
            { level: "גבוה (0.9+)", count: 18, dotCls: "bg-emerald-400", textCls: "text-emerald-400" },
            { level: "בינוני (0.7-0.9)", count: 22, dotCls: "bg-primary-400", textCls: "text-primary-400" },
            { level: "בסיסי (0.5-0.7)", count: 5, dotCls: "bg-amber-400", textCls: "text-amber-400" },
            { level: "סתירה — דורש בדיקה", count: 4, dotCls: "bg-red-400", textCls: "text-red-400" },
          ].map((item) => (
            <div key={item.level} className="flex items-center gap-3 text-xs px-3 py-2 bg-slate-800/30 rounded">
              <div className={`w-2 h-2 rounded-full ${item.dotCls}`} />
              <span className="text-slate-200">{item.level}</span>
              <span className={`mr-auto ${item.textCls} font-medium`}>{item.count}</span>
            </div>
          ))}
        </div>
      );
    case 9:
      return (
        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 rounded-lg border border-primary-500/20 bg-primary-500/5 text-center">
            <FileOutput className="w-6 h-6 mx-auto mb-2 text-primary-400" />
            <div className="text-sm font-medium text-slate-200">JSON למערכת</div>
            <div className="text-xs text-slate-500 mt-1">מוכן לייבוא API</div>
          </div>
          <div className="p-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-center">
            <FileText className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
            <div className="text-sm font-medium text-slate-200">דוח Excel</div>
            <div className="text-xs text-slate-500 mt-1">חוברת 4 גיליונות</div>
          </div>
          <div className="p-4 rounded-lg border border-violet-500/20 bg-violet-500/5 text-center">
            <FileText className="w-6 h-6 mx-auto mb-2 text-violet-400" />
            <div className="text-sm font-medium text-slate-200">סיכום PDF</div>
            <div className="text-xs text-slate-500 mt-1">עם תרשימים ודגלים</div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function ProcessingScreen({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (completed) return;

    const stepDuration = PIPELINE_STEPS_HE[currentStep]?.duration || 3000;
    const tickMs = 50;
    const totalTicks = stepDuration / tickMs;
    let tick = 0;

    intervalRef.current = setInterval(() => {
      tick++;
      setStepProgress(Math.min((tick / totalTicks) * 100, 100));

      if (tick >= totalTicks) {
        clearInterval(intervalRef.current);
        if (currentStep < PIPELINE_STEPS_HE.length - 1) {
          setCurrentStep((s) => s + 1);
          setStepProgress(0);
        } else {
          setCompleted(true);
        }
      }
    }, tickMs);

    return () => clearInterval(intervalRef.current);
  }, [currentStep, completed]);

  const totalProgress =
    ((currentStep + stepProgress / 100) / PIPELINE_STEPS_HE.length) * 100;

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-10">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-2xl font-semibold text-white">
              {completed ? "העיבוד הושלם" : "צינור עיבוד"}
            </h2>
            <span className="text-sm text-slate-500">
              {completed
                ? "כל 9 השלבים הושלמו"
                : `שלב ${currentStep + 1} מתוך ${PIPELINE_STEPS_HE.length}`}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-l from-primary-500 to-violet-500 rounded-full transition-all duration-300"
              style={{ width: `${totalProgress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-[280px_1fr] gap-8">
          <div className="space-y-1">
            {PIPELINE_STEPS_HE.map((step, i) => {
              const Icon = STEP_ICONS[i];
              const isActive = i === currentStep && !completed;
              const isDone = i < currentStep || completed;

              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-primary-500/10 border border-primary-500/20"
                      : isDone
                        ? "bg-slate-800/30"
                        : "opacity-40"
                  }`}
                >
                  <div className="w-7 h-7 flex items-center justify-center flex-shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : isActive ? (
                      <Loader2 className="w-5 h-5 text-primary-400 animate-spin" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-600" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-medium ${
                        isActive
                          ? "text-white"
                          : isDone
                            ? "text-slate-300"
                            : "text-slate-600"
                      }`}
                    >
                      {step.name}
                    </div>
                    {(isActive || isDone) && (
                      <div className="text-xs text-slate-500 truncate">
                        {step.description}
                      </div>
                    )}
                  </div>
                  {isActive && (
                    <span className="mr-auto text-xs text-primary-400 font-mono flex-shrink-0" dir="ltr">
                      {stepProgress.toFixed(0)}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            {!completed ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center">
                    {(() => {
                      const Icon = STEP_ICONS[currentStep];
                      return <Icon className="w-5 h-5 text-primary-400" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      שלב {currentStep + 1}: {PIPELINE_STEPS_HE[currentStep].name}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {PIPELINE_STEPS_HE[currentStep].description}
                    </p>
                  </div>
                  {(currentStep === 2 || currentStep === 1) && (
                    <div className="mr-auto flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-violet-500/10 border border-violet-500/20">
                      <Brain className="w-3.5 h-3.5 text-violet-400" />
                      <span className="text-xs text-violet-400">AI פעיל</span>
                    </div>
                  )}
                  {currentStep !== 2 && currentStep !== 1 && (
                    <div className="mr-auto flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                      <Zap className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-xs text-emerald-400">דטרמיניסטי</span>
                    </div>
                  )}
                </div>
                <StepDetail stepId={currentStep + 1} />
              </>
            ) : (
              <div className="text-center py-10">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  העיבוד הושלם בהצלחה
                </h3>
                <p className="text-slate-400 mb-2">
                  23 קבצים עובדו | 16 קריאות AI | 49 שורות כתב כמויות נוצרו
                </p>
                <p className="text-sm text-amber-400 mb-6">
                  4 פריטים לבדיקה | 3 סתירות זוהו
                </p>
                <button
                  onClick={onComplete}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary-600 to-violet-600 hover:from-primary-500 hover:to-violet-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-primary-500/20"
                >
                  צפה בתוצאות
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
