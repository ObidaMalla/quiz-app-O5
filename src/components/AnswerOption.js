import { memo } from "react";
import ButtonBase from "@mui/material/ButtonBase";

const LETTERS = ["أ", "ب", "ج", "د", "هـ", "و"];

// شكل البطاقة حسب حالتها
const STYLES = {
  idle: {
    border: "rgba(255,255,255,0.14)",
    bg: "rgba(255,255,255,0.04)",
    badge: "rgba(255,255,255,0.12)",
  },
  correct: {
    border: "#2ee6a6",
    bg: "rgba(46,230,166,0.16)",
    badge: "#2ee6a6",
  },
  wrong: {
    border: "#ff5c7a",
    bg: "rgba(255,92,122,0.16)",
    badge: "#ff5c7a",
  },
  dimmed: {
    border: "rgba(255,255,255,0.08)",
    bg: "rgba(255,255,255,0.02)",
    badge: "rgba(255,255,255,0.08)",
  },
};

function AnswerOption({ text, index, status, disabled, onSelect }) {
  const s = STYLES[status];
  const mark =
    status === "correct" ? "✓" : status === "wrong" ? "✕" : LETTERS[index];

  return (
    <ButtonBase
      disabled={disabled}
      onClick={() => onSelect(index)}
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "flex-start",
        gap: 1.5,
        textAlign: "right",
        p: "12px 14px",
        mb: 1.5,
        borderRadius: "14px",
        color: "#fff",
        fontFamily: "inherit",
        fontSize: "1.1rem",
        border: `1px solid ${s.border}`,
        background: s.bg,
        opacity: status === "dimmed" ? 0.45 : 1,
        transition: "all 0.15s",
        animation: status === "wrong" ? "shake 0.4s" : "none",
        "&:hover": disabled
          ? {}
          : {
              borderColor: "#e024bd",
              background: "rgba(224,36,189,0.1)",
              transform: "translateY(-2px)",
            },
      }}
    >
      <span
        style={{
          width: 34,
          height: 34,
          flexShrink: 0,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          background: s.badge,
          color: status === "correct" ? "#0f0a1f" : "#fff",
        }}
      >
        {mark}
      </span>
      <span>{text}</span>
    </ButtonBase>
  );
}

export default memo(AnswerOption);