import { useState, useEffect, useCallback } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useSnackbar } from "notistack";
import { useQuiz } from "../context/quizContext";
import AnswerOption from "./AnswerOption";
import { cardSx, getLevelColor } from "../styles";

export default function QuestionScreen() {
  const { state, dispatch } = useQuiz();
  const { enqueueSnackbar } = useSnackbar();

  const level = state.levels[state.levelIndex];
  const question = level.questions[state.questionIndex];
  const levelColor = getLevelColor(level.id);

  const isLastQuestion = state.questionIndex === level.questions.length - 1;
  const isLastLevel = state.levelIndex === state.levels.length - 1;

  // الوقت المتبقي
  const [timeLeft, setTimeLeft] = useState(level.seconds);

  // 1) العدّ التنازلي (بيوقف لما يجاوب)
  useEffect(() => {
    if (state.isAnswered) return;

    // setInterval شغلة خارج React، فمنحطها جوّا useEffect
    const id = setInterval(() => {
      setTimeLeft((t) => Math.max(t - 1, 0));
    }, 1000);

    // دالة التنظيف: بتقتل المؤقّت القديم
    return () => clearInterval(id);
  }, [question.id, state.isAnswered]);

  // 2) لما يوصل الوقت صفر ولسا ما جاوب
  useEffect(() => {
    if (timeLeft === 0 && !state.isAnswered) {
      dispatch({ type: "answered", payload: { selectedIndex: null } });
    }
  }, [timeLeft, state.isAnswered, dispatch]);

  // 3) رسالة صح أو غلط
  useEffect(() => {
    if (!state.isAnswered) return;

    if (state.selectedIndex === null) {
      enqueueSnackbar("خلص الوقت!", { variant: "warning" });
    } else if (state.selectedIndex === question.correctIndex) {
      enqueueSnackbar(`صح! +${level.points}`, { variant: "success" });
    } else {
      enqueueSnackbar("غلط", { variant: "error" });
    }
  }, [
    state.isAnswered,
    state.selectedIndex,
    question.correctIndex,
    level.points,
    enqueueSnackbar,
  ]);

  // useCallback: نفس الدالة بين الرسمات، حتى memo يشتغل
  const handleSelect = useCallback(
    (index) => {
      dispatch({ type: "answered", payload: { selectedIndex: index } });
    },
    [dispatch],
  );

  const isLow = timeLeft / level.seconds <= 0.3;
  const barColor = isLow ? "#ff5c7a" : "#e024bd";

  return (
    <Paper elevation={0} sx={{ ...cardSx, maxWidth: 560 }}>
      {/* الشريط العلوي: المستوى والنقاط */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 6,
        }}
      >
        <Chip
          label={`المستوى: ${level.name}`}
          size="small"
          sx={{
            color: levelColor,
            background: `${levelColor}1f`,
            border: `1px solid ${levelColor}66`,
            fontWeight: 700,
          }}
        />
        <div
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.08)",
            fontWeight: 700,
          }}
        >
          ⭐ {state.score}
        </div>
      </div>

      <Typography variant="body2" sx={{ opacity: 0.7, mb: 2, textAlign: "right" }}>
        سؤال {state.questionIndex + 1} من {level.questions.length}
      </Typography>

      {/* شريط الوقت مع الرقم */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 12,
            borderRadius: 6,
            background: "rgba(255,255,255,0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              background: barColor,
              transformOrigin: "right",
              animation: `shrink ${level.seconds}s linear forwards`,
              animationPlayState: state.isAnswered ? "paused" : "running",
              boxShadow: `0 0 12px ${barColor}`,
            }}
          />
        </div>
        <span
          style={{
            minWidth: 52,
            fontWeight: 700,
            color: barColor,
            textAlign: "left",
          }}
        >
          ⏱ {timeLeft}
        </span>
      </div>

      {/* السؤال */}
      <div
        style={{
          padding: "20px 16px",
          borderRadius: 16,
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.08)",
          marginBottom: 20,
        }}
      >
        <Typography variant="h5" sx={{ lineHeight: 1.7 }}>
          {question.text}
        </Typography>
      </div>

      {/* الأجوبة */}
      {question.options.map((option, index) => {
        let status = "idle";
        if (state.isAnswered) {
          if (index === question.correctIndex) status = "correct";
          else if (index === state.selectedIndex) status = "wrong";
          else status = "dimmed";
        }

        return (
          <AnswerOption
            key={index}
            text={option}
            index={index}
            status={status}
            disabled={state.isAnswered}
            onSelect={handleSelect}
          />
        );
      })}

      {state.isAnswered && (
        <Button
          variant="contained"
          size="large"
          fullWidth
          sx={{ mt: 1 }}
          onClick={() => dispatch({ type: "next" })}
        >
          {isLastQuestion && isLastLevel ? "إنهاء 🏁" : "التالي ←"}
        </Button>
      )}
    </Paper>
  );
}