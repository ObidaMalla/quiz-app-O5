import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useQuiz } from "../context/quizContext";
import { titleSx, cardSx, getLevelColor } from "../styles";

export default function LevelScreen() {
  const { state, dispatch } = useQuiz();

  // levelIndex لسا على المستوى اللي خلص (continued هو اللي بينقله)
  const finished = state.levels[state.levelIndex];
  const upcoming = state.levels[state.levelIndex + 1];
  const upcomingColor = getLevelColor(upcoming.id);

  return (
    <Paper elevation={0} sx={cardSx}>
      <div style={{ fontSize: 56, marginBottom: 8 }}>🎉</div>

      <Typography variant="h4" sx={{ ...titleSx, mb: 1 }}>
        خلصت مستوى {finished.name}
      </Typography>

      <Typography sx={{ opacity: 0.8, mb: 2 }}>
        نقاطك لهلق: ⭐ {state.score}
      </Typography>

      {/* نقاط التقدّم: وحدة لكل مستوى */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          marginBottom: 24,
        }}
      >
        {state.levels.map((level, i) => (
          <div
            key={level.id}
            style={{
              width: 36,
              height: 8,
              borderRadius: 4,
              background:
                i <= state.levelIndex
                  ? getLevelColor(level.id)
                  : "rgba(255,255,255,0.15)",
            }}
          />
        ))}
      </div>

      {/* بطاقة المستوى الجاي */}
      <div
        style={{
          padding: 16,
          borderRadius: 16,
          marginBottom: 24,
          border: `1px solid ${upcomingColor}66`,
          background: `${upcomingColor}14`,
        }}
      >
        <Typography sx={{ opacity: 0.7, fontSize: 14 }}>المستوى الجاي</Typography>
        <Typography variant="h5" sx={{ color: upcomingColor, fontWeight: 700 }}>
          {upcoming.name}
        </Typography>
        <Typography sx={{ opacity: 0.85 }}>
          كل سؤال بـ {upcoming.points} نقطة، وعندك {upcoming.seconds} ثانية بس
        </Typography>
      </div>

      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={() => dispatch({ type: "continued" })}
      >
        كمّل ←
      </Button>
    </Paper>
  );
}