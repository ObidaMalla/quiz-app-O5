import { useMemo, useState, useEffect, useRef } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useQuiz } from "../context/quizContext";
import useLocalStorage from "../hooks/useLocalStorage";
import { titleSx, cardSx } from "../styles";

const MEDALS = ["🥇", "🥈", "🥉"];

// بطاقة إحصائية صغيرة
function Stat({ label, value }) {
  return (
    <div
      style={{
        flex: 1,
        padding: "12px 4px",
        borderRadius: 14,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>{label}</div>
      <div style={{ fontWeight: 700 }}>{value}</div>
    </div>
  );
}

export default function ResultScreen() {
  const { state, dispatch } = useQuiz();

  const maxScore = useMemo(
    () =>
      state.levels.reduce(
        (sum, level) => sum + level.questions.length * level.points,
        0,
      ),
    [state.levels],
  );

  const totalQuestions = useMemo(
    () => state.levels.reduce((sum, level) => sum + level.questions.length, 0),
    [state.levels],
  );

  const percent = Math.round((state.score / maxScore) * 100);

  let message;
  let emoji;
  if (percent === 100) {
    message = "ممتاز! علامة كاملة";
    emoji = "🏆";
  } else if (percent >= 90) {
    message = "تقريباً كاملة!";
    emoji = "🌟";
  } else if (percent >= 70) {
    message = "حلو كتير، شاطر";
    emoji = "🎉";
  } else if (percent >= 40) {
    message = "مقبول، جرّب مرة تانية وبتتحسّن";
    emoji = "👍";
  } else {
    message = "لسا بدك شوي تدريب، ما تيأس";
    emoji = "💪";
  }

  const [best, setBest] = useLocalStorage("quiz-best-score", 0);
  const [previousBest] = useState(best);
  const isNewRecord = state.score > previousBest;

  useEffect(() => {
    if (state.score > best) setBest(state.score);
  }, [state.score, best, setBest]);

  const [board, setBoard] = useLocalStorage("quiz-leaderboard", []);
  const myId = state.playerName.trim().toLowerCase();
  const savedRef = useRef(false);

  useEffect(() => {
    if (savedRef.current) return;
    savedRef.current = true;

    setBoard((prev) => {
      const old = prev.find((e) => e.id === myId);
      if (old && old.score >= state.score) return prev;

      const others = prev.filter((e) => e.id !== myId);
      const entry = { id: myId, name: state.playerName, score: state.score };

      return [...others, entry].sort((a, b) => b.score - a.score).slice(0, 100);
    });
  }, [myId, state.playerName, state.score, setBoard]);

  const myRank = board.findIndex((e) => e.id === myId) + 1;
  const top5 = board.slice(0, 5);

  return (
    <Paper elevation={0} sx={cardSx}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        برافو يا {state.playerName}
      </Typography>

      {/* حلقة النسبة: conic-gradient بيرسم دائرة ملوّنة بقد النسبة */}
      <div
        style={{
          width: 170,
          height: 170,
          margin: "0 auto 16px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `conic-gradient(#e024bd ${percent * 3.6}deg, rgba(255,255,255,0.1) 0)`,
          boxShadow: "0 0 32px rgba(224,36,189,0.35)",
        }}
      >
        <div
          style={{
            width: 136,
            height: 136,
            borderRadius: "50%",
            background: "#1c1233",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 30 }}>{emoji}</div>
          <Typography variant="h4" sx={titleSx}>
            {percent}%
          </Typography>
        </div>
      </div>

      <Typography variant="h6" sx={{ mb: 2 }}>
        {message}
      </Typography>

      {isNewRecord && (
        <Chip
          label="رقم قياسي جديد! 🎉"
          color="success"
          sx={{ mb: 2, fontWeight: 700 }}
        />
      )}

      {/* بطاقات الإحصائيات */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <Stat label="النقاط" value={`${state.score} / ${maxScore}`} />
        <Stat label="الصح" value={`${state.correctCount} / ${totalQuestions}`} />
        <Stat label="أفضل نتيجة" value={best} />
      </div>

      <Typography variant="h6" sx={{ mb: 1 }}>
        لوحة النتائج
      </Typography>

      <div style={{ marginBottom: 24, textAlign: "right" }}>
        {top5.map((entry, index) => (
          <div
            key={entry.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 12px",
              marginBottom: 4,
              borderRadius: 12,
              background:
                entry.id === myId
                  ? "rgba(224,36,189,0.25)"
                  : "rgba(255,255,255,0.04)",
              border:
                entry.id === myId
                  ? "1px solid rgba(224,36,189,0.6)"
                  : "1px solid transparent",
            }}
          >
            <span>
              {MEDALS[index] ?? `${index + 1}.`} {entry.name}
            </span>
            <span style={{ fontWeight: 700 }}>{entry.score}</span>
          </div>
        ))}

        {myRank > 5 && (
          <Typography sx={{ mt: 2, opacity: 0.85, textAlign: "center" }}>
            مركزك {myRank} من {board.length}. المركز الخامس عنده{" "}
            {board[4]?.score} نقطة ونتيجتك {state.score}.
          </Typography>
        )}
      </div>

      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={() => dispatch({ type: "restarted" })}
      >
        العب من جديد 🔄
      </Button>
    </Paper>
  );
}