export interface FakeFile {
  id: string;
  name: string;
  nameHe: string;
  format: string;
  size: string;
  classification?: string;
  classificationLabel?: string;
  classificationMethod?: "filename_rule" | "llm_vision";
  confidence?: number;
  bucket?: "A" | "B" | "C";
}

export const FAKE_FILES: FakeFile[] = [
  { id: "f1", name: "Sheet-קרקע.pdf", nameHe: "Sheet-קרקע.pdf", format: "PDF", size: "2.3 MB", classification: "A1", classificationLabel: "Architectural Floor Plan", classificationMethod: "filename_rule", confidence: 0.98, bucket: "A" },
  { id: "f2", name: "Sheet-קומה.pdf", nameHe: "Sheet-קומה.pdf", format: "PDF", size: "2.1 MB", classification: "A1", classificationLabel: "Architectural Floor Plan", classificationMethod: "filename_rule", confidence: 0.98, bucket: "A" },
  { id: "f3", name: "חתכים A-A B-B.pdf", nameHe: "חתכים A-A B-B.pdf", format: "PDF", size: "1.8 MB", classification: "A2", classificationLabel: "Sections & Facades", classificationMethod: "filename_rule", confidence: 0.95, bucket: "A" },
  { id: "f4", name: "חזיתות דרום מזרח.pdf", nameHe: "חזיתות דרום מזרח.pdf", format: "PDF", size: "1.5 MB", classification: "A2", classificationLabel: "Sections & Facades", classificationMethod: "filename_rule", confidence: 0.95, bucket: "A" },
  { id: "f5", name: "תוכנית פיתוח.pdf", nameHe: "תוכנית פיתוח.pdf", format: "PDF", size: "3.1 MB", classification: "A3", classificationLabel: "Site Development", classificationMethod: "filename_rule", confidence: 0.97, bucket: "A" },
  { id: "f6", name: "חשמל-קרקע.pdf", nameHe: "חשמל-קרקע.pdf", format: "PDF", size: "2.8 MB", classification: "A4", classificationLabel: "Electrical Plan", classificationMethod: "filename_rule", confidence: 0.99, bucket: "A" },
  { id: "f7", name: "חשמל קומה ראשונה.pdf", nameHe: "חשמל קומה ראשונה.pdf", format: "PDF", size: "2.6 MB", classification: "A4", classificationLabel: "Electrical Plan", classificationMethod: "filename_rule", confidence: 0.99, bucket: "A" },
  { id: "f8", name: "אינסטלציה.pdf", nameHe: "אינסטלציה.pdf", format: "PDF", size: "2.2 MB", classification: "A5", classificationLabel: "Plumbing Plan", classificationMethod: "filename_rule", confidence: 0.97, bucket: "A" },
  { id: "f9", name: "תקרה מפלס +3.15.pdf", nameHe: "תקרה מפלס +3.15.pdf", format: "PDF", size: "4.5 MB", classification: "A6", classificationLabel: "Structural Plan", classificationMethod: "filename_rule", confidence: 0.93, bucket: "A" },
  { id: "f10", name: "כלונסאות יסודות.pdf", nameHe: "כלונסאות יסודות.pdf", format: "PDF", size: "3.8 MB", classification: "A7", classificationLabel: "Foundation Plan", classificationMethod: "filename_rule", confidence: 0.96, bucket: "A" },
  { id: "f11", name: "גגות.pdf", nameHe: "גגות.pdf", format: "PDF", size: "1.2 MB", classification: "A8", classificationLabel: "Roof Plan", classificationMethod: "filename_rule", confidence: 0.98, bucket: "A" },
  { id: "f12", name: "מיזוג אוויר.pdf", nameHe: "מיזוג אוויר.pdf", format: "PDF", size: "1.9 MB", classification: "A9", classificationLabel: "HVAC Plan", classificationMethod: "filename_rule", confidence: 0.94, bucket: "A" },
  { id: "f13", name: "כתב כמויות ראשי.xlsx", nameHe: "כתב כמויות ראשי.xlsx", format: "XLSX", size: "450 KB", classification: "B1", classificationLabel: "Existing BOQ", classificationMethod: "filename_rule", confidence: 0.99, bucket: "B" },
  { id: "f14", name: "הצעת מחיר אשרף חשמל.pdf", nameHe: "הצעת מחיר אשרף חשמל.pdf", format: "PDF", size: "320 KB", classification: "B2", classificationLabel: "Supplier Quote", classificationMethod: "filename_rule", confidence: 0.97, bucket: "B" },
  { id: "f15", name: "הצעת מחיר כבאות.pdf", nameHe: "הצעת מחיר כבאות.pdf", format: "PDF", size: "280 KB", classification: "B2", classificationLabel: "Supplier Quote", classificationMethod: "filename_rule", confidence: 0.95, bucket: "B" },
  { id: "f16", name: "מפרט טכני.docx", nameHe: "מפרט טכני.docx", format: "DOCX", size: "180 KB", classification: "B4", classificationLabel: "Tech Specification", classificationMethod: "filename_rule", confidence: 0.98, bucket: "B" },
  { id: "f17", name: "רשימת אלומיניום.xlsx", nameHe: "רשימת אלומיניום.xlsx", format: "XLSX", size: "95 KB", classification: "B5", classificationLabel: "Aluminum Schedule", classificationMethod: "filename_rule", confidence: 0.96, bucket: "B" },
  { id: "f18", name: "PHOTO-001.jpg", nameHe: "PHOTO-001.jpg", format: "JPG", size: "3.8 MB", classification: "B3", classificationLabel: "Handwritten Notes", classificationMethod: "llm_vision", confidence: 0.82, bucket: "B" },
  { id: "f19", name: "PHOTO-002.jpg", nameHe: "PHOTO-002.jpg", format: "JPG", size: "4.1 MB", classification: "B2", classificationLabel: "Photographed Quote", classificationMethod: "llm_vision", confidence: 0.78, bucket: "B" },
  { id: "f20", name: "PHOTO-003.jpg", nameHe: "PHOTO-003.jpg", format: "JPG", size: "3.5 MB", classification: "B3", classificationLabel: "Handwritten Pricing", classificationMethod: "llm_vision", confidence: 0.75, bucket: "B" },
  { id: "f21", name: "חוזה קבלן.pdf", nameHe: "חוזה קבלן.pdf", format: "PDF", size: "650 KB", classification: "C", classificationLabel: "Contract (Skipped)", classificationMethod: "filename_rule", confidence: 0.99, bucket: "C" },
  { id: "f22", name: "פריסת תשלומים.xlsx", nameHe: "פריסת תשלומים.xlsx", format: "XLSX", size: "120 KB", classification: "C", classificationLabel: "Payment Schedule (Skipped)", classificationMethod: "filename_rule", confidence: 0.99, bucket: "C" },
  { id: "f23", name: "Sheet-קרקע(1).pdf", nameHe: "Sheet-קרקע(1).pdf", format: "PDF", size: "2.3 MB", classification: "DUP", classificationLabel: "Duplicate of Sheet-קרקע.pdf", classificationMethod: "filename_rule", confidence: 1.0, bucket: "C" },
];

export const PIPELINE_STEPS = [
  { id: 1, name: "Ingest & Normalize", description: "Scanning files, deduplicating, converting formats", icon: "inbox", duration: 3000 },
  { id: 2, name: "Classify", description: "Tagging files by type using rules + AI vision", icon: "tags", duration: 4000 },
  { id: 3, name: "Extract", description: "Pulling structured data from plans & documents", icon: "scan", duration: 8000 },
  { id: 4, name: "Normalize & Merge", description: "Building unified project model from all sources", icon: "merge", duration: 3000 },
  { id: 5, name: "Quantity Calculation", description: "Converting elements to work items via norms", icon: "calculator", duration: 4000 },
  { id: 6, name: "BOQ Assembly", description: "Structuring into 7-chapter catalog hierarchy", icon: "tree", duration: 3000 },
  { id: 7, name: "Pricing", description: "Fetching reference prices + overlay supplier quotes", icon: "dollar", duration: 3000 },
  { id: 8, name: "Validation", description: "Cross-checking quantities, flagging discrepancies", icon: "shield", duration: 2000 },
  { id: 9, name: "Output Generation", description: "Producing JSON, Excel, and PDF outputs", icon: "file-output", duration: 2000 },
];

export interface BOQChapter {
  code: string;
  name: string;
  nameHe: string;
  total: number;
  items: BOQLine[];
}

export interface BOQLine {
  code: string;
  description: string;
  descriptionHe: string;
  unit: string;
  qty: number;
  unitPrice: number;
  total: number;
  confidence: number;
  needsReview: boolean;
  reviewReason?: string;
  source: string;
  pricingSource: string;
}

export const BOQ_CHAPTERS: BOQChapter[] = [
  {
    code: "01",
    name: "Preliminary Works",
    nameHe: "עבודות מוקדמות",
    total: 45000,
    items: [
      { code: "01.01.001", description: "Site fencing and signage", descriptionHe: "גידור אתר ושילוט", unit: "Complete", qty: 1, unitPrice: 6500, total: 6500, confidence: 0.95, needsReview: false, source: "norm", pricingSource: "price_intel" },
      { code: "01.01.002", description: "Temporary facilities", descriptionHe: "מבנים זמניים", unit: "Complete", qty: 1, unitPrice: 12000, total: 12000, confidence: 0.90, needsReview: false, source: "norm", pricingSource: "price_intel" },
      { code: "01.02.001", description: "Demolition & site clearance", descriptionHe: "פינוי ויישור קרקע", unit: "m²", qty: 520, unitPrice: 25, total: 13000, confidence: 0.85, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "01.03.001", description: "Soil testing", descriptionHe: "בדיקות קרקע", unit: "Complete", qty: 1, unitPrice: 8500, total: 8500, confidence: 0.92, needsReview: false, source: "norm", pricingSource: "catalog_default" },
      { code: "01.04.001", description: "Building permit fees", descriptionHe: "אגרות היתר בניה", unit: "Complete", qty: 1, unitPrice: 5000, total: 5000, confidence: 0.88, needsReview: false, source: "norm", pricingSource: "catalog_default" },
    ],
  },
  {
    code: "02",
    name: "Foundation",
    nameHe: "יסודות",
    total: 185000,
    items: [
      { code: "02.01.001", description: "Bored piles Ø60cm, depth 12m", descriptionHe: "כלונסאות קוטר 60 ס\"מ, עומק 12 מ'", unit: "unit", qty: 35, unitPrice: 2800, total: 98000, confidence: 0.72, needsReview: true, reviewReason: "Low confidence — structural plan partially unreadable", source: "plan_extract", pricingSource: "supplier_bid" },
      { code: "02.02.001", description: "Pile caps", descriptionHe: "כותרות כלונסאות", unit: "m³", qty: 14.4, unitPrice: 1800, total: 25920, confidence: 0.78, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "02.03.001", description: "Grade beams", descriptionHe: "קורות יסוד", unit: "m³", qty: 20.8, unitPrice: 1650, total: 34320, confidence: 0.80, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "02.04.001", description: "Foundation rebar", descriptionHe: "ברזל זיון ליסודות", unit: "ton", qty: 4.2, unitPrice: 6500, total: 27300, confidence: 0.75, needsReview: false, source: "plan_extract", pricingSource: "price_intel" },
    ],
  },
  {
    code: "03",
    name: "Structure",
    nameHe: "שלד",
    total: 298000,
    items: [
      { code: "03.01.001", description: "Concrete slab — ground floor", descriptionHe: "יציקת תקרה — קומת קרקע", unit: "m³", qty: 46.75, unitPrice: 1200, total: 56100, confidence: 0.88, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "03.01.002", description: "Concrete slab — first floor", descriptionHe: "יציקת תקרה — קומה א'", unit: "m³", qty: 46.75, unitPrice: 1200, total: 56100, confidence: 0.88, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "03.02.001", description: "Formwork", descriptionHe: "תבניות", unit: "m²", qty: 374, unitPrice: 120, total: 44880, confidence: 0.85, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "03.03.001", description: "Structural rebar", descriptionHe: "ברזל זיון שלד", unit: "ton", qty: 9.35, unitPrice: 6500, total: 60775, confidence: 0.70, needsReview: true, reviewReason: "Rebar quantity conflict: plan shows 4,602kg, norm calculation gives 9,350kg", source: "plan_extract", pricingSource: "price_intel" },
      { code: "03.04.001", description: "Columns", descriptionHe: "עמודים", unit: "m³", qty: 8.5, unitPrice: 2200, total: 18700, confidence: 0.82, needsReview: false, source: "plan_extract", pricingSource: "price_intel" },
      { code: "03.05.001", description: "Beams", descriptionHe: "קורות", unit: "m³", qty: 12.3, unitPrice: 2000, total: 24600, confidence: 0.80, needsReview: false, source: "plan_extract", pricingSource: "price_intel" },
      { code: "03.06.001", description: "Masonry — external walls 20cm", descriptionHe: "בניה — קירות חוץ 20 ס\"מ", unit: "m²", qty: 183.6, unitPrice: 180, total: 33048, confidence: 0.90, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "03.06.002", description: "Masonry — internal walls 10cm", descriptionHe: "בניה — קירות פנים 10 ס\"מ", unit: "m²", qty: 113.4, unitPrice: 110, total: 12474, confidence: 0.90, needsReview: false, source: "calculated", pricingSource: "price_intel" },
    ],
  },
  {
    code: "04",
    name: "Electrical",
    nameHe: "חשמל",
    total: 89500,
    items: [
      { code: "04.01.001", description: "Regular light points", descriptionHe: "נקודות תאורה רגילות", unit: "unit", qty: 50, unitPrice: 200, total: 10000, confidence: 0.78, needsReview: true, reviewReason: "Plan shows 50, supplier quote shows 75 — supplier may include 1st floor", source: "plan_count", pricingSource: "supplier_bid" },
      { code: "04.01.002", description: "Recessed light points", descriptionHe: "נקודות תאורה שקועות", unit: "unit", qty: 23, unitPrice: 750, total: 17250, confidence: 0.82, needsReview: false, source: "plan_count", pricingSource: "supplier_bid" },
      { code: "04.02.001", description: "Standard outlets", descriptionHe: "שקעים רגילים", unit: "unit", qty: 60, unitPrice: 200, total: 12000, confidence: 0.85, needsReview: false, source: "plan_count", pricingSource: "supplier_bid" },
      { code: "04.02.002", description: "Power outlets", descriptionHe: "שקעי כוח", unit: "unit", qty: 8, unitPrice: 350, total: 2800, confidence: 0.85, needsReview: false, source: "plan_count", pricingSource: "supplier_bid" },
      { code: "04.03.001", description: "Switches (all types)", descriptionHe: "מפסקים (כל הסוגים)", unit: "unit", qty: 28, unitPrice: 250, total: 7000, confidence: 0.80, needsReview: false, source: "plan_count", pricingSource: "supplier_bid" },
      { code: "04.04.001", description: "Data points", descriptionHe: "נקודות מחשב", unit: "unit", qty: 20, unitPrice: 300, total: 6000, confidence: 0.85, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "04.05.001", description: "Main electrical panel 3-phase", descriptionHe: "לוח חשמל ראשי תלת-פאזי", unit: "unit", qty: 1, unitPrice: 8500, total: 8500, confidence: 0.90, needsReview: false, source: "plan_extract", pricingSource: "supplier_bid" },
      { code: "04.06.001", description: "AC connections", descriptionHe: "נקודות מזגן", unit: "unit", qty: 7, unitPrice: 450, total: 3150, confidence: 0.85, needsReview: false, source: "plan_count", pricingSource: "supplier_bid" },
    ],
  },
  {
    code: "05",
    name: "Finishing",
    nameHe: "גמר",
    total: 312000,
    items: [
      { code: "05.01.001", description: "Internal plastering", descriptionHe: "טיח פנים", unit: "m²", qty: 594, unitPrice: 65, total: 38610, confidence: 0.92, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "05.01.002", description: "External rendering", descriptionHe: "טיח חוץ", unit: "m²", qty: 183.6, unitPrice: 85, total: 15606, confidence: 0.90, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "05.02.001", description: "Interior floor tiling", descriptionHe: "ריצוף פנים", unit: "m²", qty: 374, unitPrice: 145, total: 54230, confidence: 0.88, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "05.02.002", description: "Wall tiling (wet rooms)", descriptionHe: "חיפוי קירות (חדרים רטובים)", unit: "m²", qty: 85, unitPrice: 165, total: 14025, confidence: 0.82, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "05.03.001", description: "Interior painting (2 coats)", descriptionHe: "צביעה פנים (2 שכבות)", unit: "m²", qty: 594, unitPrice: 35, total: 20790, confidence: 0.92, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "05.03.002", description: "External painting (2 coats)", descriptionHe: "צביעה חוץ (2 שכבות)", unit: "m²", qty: 183.6, unitPrice: 45, total: 8262, confidence: 0.90, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "05.04.001", description: "Interior doors (complete)", descriptionHe: "דלתות פנים (כולל משקוף)", unit: "unit", qty: 7, unitPrice: 2200, total: 15400, confidence: 0.95, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "05.04.002", description: "Entrance door (security)", descriptionHe: "דלת כניסה (מאובטחת)", unit: "unit", qty: 1, unitPrice: 4500, total: 4500, confidence: 0.95, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "05.04.003", description: "Safe room door", descriptionHe: "דלת ממ\"ד", unit: "unit", qty: 1, unitPrice: 6800, total: 6800, confidence: 0.95, needsReview: false, source: "plan_count", pricingSource: "catalog_default" },
      { code: "05.05.001", description: "Aluminum windows", descriptionHe: "חלונות אלומיניום", unit: "m²", qty: 28.8, unitPrice: 1200, total: 34560, confidence: 0.85, needsReview: false, source: "plan_extract", pricingSource: "supplier_bid" },
    ],
  },
  {
    code: "06",
    name: "Plumbing & Sanitary",
    nameHe: "אינסטלציה וסניטריה",
    total: 78000,
    items: [
      { code: "06.01.001", description: "Water supply points (cold)", descriptionHe: "נקודות אספקת מים (קרים)", unit: "unit", qty: 12, unitPrice: 450, total: 5400, confidence: 0.82, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "06.01.002", description: "Water supply points (hot)", descriptionHe: "נקודות אספקת מים (חמים)", unit: "unit", qty: 8, unitPrice: 500, total: 4000, confidence: 0.82, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "06.02.001", description: "Drainage points", descriptionHe: "נקודות ניקוז", unit: "unit", qty: 14, unitPrice: 550, total: 7700, confidence: 0.78, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "06.03.001", description: "Toilets (supply + install)", descriptionHe: "אסלות (אספקה + התקנה)", unit: "unit", qty: 3, unitPrice: 2500, total: 7500, confidence: 0.90, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "06.03.002", description: "Wash basins (supply + install)", descriptionHe: "כיורי רחצה (אספקה + התקנה)", unit: "unit", qty: 3, unitPrice: 1800, total: 5400, confidence: 0.90, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "06.03.003", description: "Showers", descriptionHe: "מקלחונים", unit: "unit", qty: 2, unitPrice: 3200, total: 6400, confidence: 0.88, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "06.03.004", description: "Bathtub", descriptionHe: "אמבטיה", unit: "unit", qty: 1, unitPrice: 4500, total: 4500, confidence: 0.88, needsReview: false, source: "plan_count", pricingSource: "price_intel" },
      { code: "06.04.001", description: "Wet room waterproofing", descriptionHe: "איטום חדרים רטובים", unit: "m²", qty: 32, unitPrice: 180, total: 5760, confidence: 0.85, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "06.05.001", description: "Solar water heater", descriptionHe: "דוד שמש", unit: "unit", qty: 1, unitPrice: 8500, total: 8500, confidence: 0.90, needsReview: false, source: "plan_extract", pricingSource: "price_intel" },
    ],
  },
  {
    code: "07",
    name: "External Works",
    nameHe: "פיתוח חוץ",
    total: 125000,
    items: [
      { code: "07.01.001", description: "Paving (interlocking pavers)", descriptionHe: "ריצוף חוץ (משתלבים)", unit: "m²", qty: 85, unitPrice: 220, total: 18700, confidence: 0.88, needsReview: false, source: "plan_extract", pricingSource: "price_intel" },
      { code: "07.02.001", description: "Perimeter fence (block + metal)", descriptionHe: "גדר היקפית (בלוק + מתכת)", unit: "m", qty: 92, unitPrice: 650, total: 59800, confidence: 0.85, needsReview: false, source: "plan_extract", pricingSource: "price_intel" },
      { code: "07.03.001", description: "Retaining wall", descriptionHe: "קיר תומך", unit: "m³", qty: 18, unitPrice: 1500, total: 27000, confidence: 0.80, needsReview: false, source: "calculated", pricingSource: "price_intel" },
      { code: "07.04.001", description: "Landscaping & garden", descriptionHe: "גינון ופיתוח שטח ירוק", unit: "m²", qty: 248, unitPrice: 45, total: 11160, confidence: 0.75, needsReview: true, reviewReason: "Garden area estimate from site plan — low extraction confidence", source: "plan_extract", pricingSource: "catalog_default" },
      { code: "07.05.001", description: "Driveway", descriptionHe: "כניסת רכב", unit: "m²", qty: 30, unitPrice: 280, total: 8400, confidence: 0.85, needsReview: false, source: "plan_extract", pricingSource: "price_intel" },
    ],
  },
];

export const DISCREPANCIES = [
  {
    field: "Electrical — Regular Lights",
    planValue: 50,
    supplierValue: 75,
    sourcePlan: "חשמל-קרקע.pdf",
    sourceQuote: "הצעת מחיר אשרף חשמל.pdf",
    reason: "Supplier may include first floor which was extracted separately",
  },
  {
    field: "Structural Rebar",
    planValue: "4,602 kg",
    supplierValue: "9,350 kg",
    sourcePlan: "תקרה מפלס +3.15.pdf",
    sourceQuote: "Norm calculation",
    reason: "Plan schedule shows per-level, norm calculates total building — investigate if plan is partial",
  },
  {
    field: "Foundation Piles Count",
    planValue: 35,
    supplierValue: 38,
    sourcePlan: "כלונסאות יסודות.pdf",
    sourceQuote: "PHOTO-001.jpg (handwritten)",
    reason: "Handwritten note may include 3 test piles not on the drawing",
  },
];

export const PROJECT_SUMMARY = {
  name: "Gershon Family Residence — Sha'ar Ha'Amakim",
  nameHe: "משפ' גרשון — שער העמקים",
  type: "Residential",
  builtArea: 187,
  floors: 2,
  lotArea: 520,
  costLow: 1_100_000,
  costAvg: 1_450_000,
  costHigh: 1_800_000,
  costPerM2: 7_754,
  filesProcessed: 23,
  filesA: 12,
  filesB: 8,
  filesC: 3,
  llmCalls: 16,
  processingTime: 47,
};
