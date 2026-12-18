import { useState } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Slider from "@mui/material/Slider";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useQuiz } from "../context/quizContext";
import useLocalStorage from "../hooks/useLocalStorage";
import { titleSx, cardSx, getLevelColor } from "../styles";
//shuffle
import { LEVELS } from "../data/questions";
import { shuffleLevels } from "../utils/shuffle";

// الحد الأقصى لطول الاسم (منحطه بمتغيّر حتى نغيّره من مكان واحد)
const MAX_NAME = 15;


export default function StartScreen() {
  const { dispatch } = useQuiz();
  const [name, setName] = useLocalStorage("quiz-player-name", "");
  const [best] = useLocalStorage("quiz-best-score", 0);

  // مجموع كل الأسئلة بكل المستويات
  const total = LEVELS.reduce((sum, level) => sum + level.questions.length, 0);
  // أقل عدد: سؤال واحد على الأقل من كل مستوى
  const min = LEVELS.length;

  // كم سؤال بدو اللاعب (بالأول: كلهم)
  const [count, setCount] = useState(total);

  // أزرار سريعة: بس الأرقام اللي بتناسب حجم البنك
  const quickCounts = [10, 25, 50].filter((n) => n >= min && n < total);

  return (
    <Paper elevation={0} sx={cardSx}>
      {/* أيقونة دائرية */}
      <div
        style={{
          width: 76,
          height: 76,
          margin: "0 auto 16px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 38,
          background: "linear-gradient(135deg, #e024bd, #7c5cff)",
          boxShadow: "0 0 32px rgba(224, 36, 189, 0.5)",
        }}
      >
        🧠
      </div>

      <Typography variant="h3" sx={{ ...titleSx, mb: 1 }}>
        مسابقة المعلومات
      </Typography>
      <Typography sx={{ opacity: 0.7, mb: 2 }}>
        اختبر معلوماتك وتحدّى نفسك
      </Typography>

      {best > 0 && (
        <Chip
          label={`أفضل نتيجة: ${best}`}
          color="warning"
          variant="outlined"
          sx={{ mb: 2 }}
        />
      )}

      {/* بطاقات المستويات */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${LEVELS.length}, 1fr)`,
          gap: 8,
          marginBottom: 24,
        }}
      >
        {LEVELS.map((level) => {
const color = getLevelColor(level.id);          return (
            <div
              key={level.id}
              style={{
                padding: "10px 4px",
                borderRadius: 14,
                border: `1px solid ${color}55`,
                background: `${color}14`,
              }}
            >
              <div style={{ color, fontWeight: 700 }}>{level.name}</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                {level.points} نقطة
              </div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                {level.seconds} ثانية
              </div>
            </div>
          );
        })}
      </div>

      <TextField
        label="شو اسمك؟"
        value={name}
        onChange={(e) => setName(e.target.value)}
        slotProps={{ htmlInput: { maxLength: MAX_NAME } }}
        helperText={`${name.length}/${MAX_NAME}`}
        fullWidth
        sx={{ mb: 3 }}
      />

      {/* اختيار عدد الأسئلة */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <Typography sx={{ opacity: 0.8 }}>عدد الأسئلة</Typography>
        <Typography variant="h4" sx={{ ...titleSx }}>
          {count}
        </Typography>
      </div>

      {/* direction ltr حتى السلايدر يمشي من اليسار لليمين بشكل طبيعي */}
      <div dir="ltr" style={{ padding: "0 8px" }}>
        <Slider
          value={count}
          min={min}
          max={total}
          onChange={(e, value) => setCount(value)}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: 8,
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 24,
        }}
      >
        {quickCounts.map((n) => (
          <Chip
            key={n}
            label={n}
            clickable
            color="primary"
            variant={count === n ? "filled" : "outlined"}
            onClick={() => setCount(n)}
          />
        ))}
        <Chip
          label="الكل"
          clickable
          color="primary"
          variant={count === total ? "filled" : "outlined"}
          onClick={() => setCount(total)}
        />
      </div>

      <Button
        variant="contained"
        size="large"
        fullWidth
        disabled={name.trim().length < 2}
        onClick={() =>
          dispatch({
            type: "started",
            payload: {
              name: name.trim().slice(0, MAX_NAME),
              levels: shuffleLevels(LEVELS, count),
            },
          })
        }
      >
        ابدأ التحدّي
      </Button>
    </Paper>
  );
}