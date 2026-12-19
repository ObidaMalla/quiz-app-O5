import { religion } from "./religion";
import { sports } from "./sports";
import { programming } from "./programming";
import { math } from "./math";
import { science } from "./science";
// نقاط ووقت كل مستوى بمكان واحد
const LEVEL_SETTINGS = [
  { id: "easy", name: "سهل", points: 10, seconds: 30 },
  { id: "medium", name: "متوسط", points: 20, seconds: 25 },
  { id: "hard", name: "صعب", points: 30, seconds: 20 },
];

// اسم المفتاح هو نوع الأسئلة (لازم يطابق id بملف categories.js)
const BANK = { religion, sports, programming, math, science };
export const LEVELS = LEVEL_SETTINGS.map((level) => ({
  ...level,
  // بنلف على كل نوع، وبنجيب أسئلة هالمستوى منه، وبنحط عليها type و id
  questions: Object.entries(BANK).flatMap(([type, byLevel]) =>
    (byLevel[level.id] ?? []).map((q, i) => ({
      ...q,
      type,
      id: `${level.id}-${type}-${i + 1}`,
    })),
  ),
}));
console.log(LEVELS.map((l) => `${l.name}: ${l.questions.length}`));