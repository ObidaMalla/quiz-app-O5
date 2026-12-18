// عنوان بنص متدرّج اللون
export const titleSx = {
  fontWeight: 700,
  lineHeight: 1.4,
  background: "linear-gradient(90deg, #ff6ec7, #a78bfa)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

// ستايل البطاقة الرئيسية المشترك بين الشاشات
export const cardSx = {
  p: { xs: 3, sm: 4 },
  width: "100%",
  maxWidth: 460,
  textAlign: "center",
  animation: "popIn 0.45s ease both",
};

// لون لكل مستوى (حسب الـ id تبعه بملف الأسئلة)
const LEVEL_COLORS = {
  easy: "#2ee6a6",
  medium: "#ffb74d",
  hard: "#ff5c7a",
};

// إذا ضفت مستوى جديد ما إله لون، بياخد البنفسجي
export const getLevelColor = (id) => LEVEL_COLORS[id] ?? "#a78bfa";