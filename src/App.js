import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { SnackbarProvider } from "notistack";

//Context Provider
import QuizProvider from "./context/quizContext";

//Start Screen
import { useQuiz } from "./context/quizContext";
import StartScreen from "./components/StartScreen";
//QuestionScreen
import QuestionScreen from "./components/QuestionScreen";
//Result Screen
import ResultScreen from "./components/ResultScreen";
//Level Screen
import LevelScreen from "./components/LevelScreen";

const theme = createTheme({
  typography: {
    fontFamily: '"A", sans-serif',
    button: { textTransform: "none", fontWeight: 700, fontSize: "1.05rem" },
  },
  shape: { borderRadius: 18 },
  palette: {
    mode: "dark",
    primary: { main: "#e024bd" },
    secondary: { main: "#7c5cff" },
    success: { main: "#2ee6a6" },
    error: { main: "#ff5c7a" },
    warning: { main: "#ffb74d" },
    background: { default: "#0f0a1f", paper: "#1c1233" },
  },
  components: {
    // كل Paper بالتطبيق بيصير بطاقة زجاجية
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: "rgba(28, 18, 51, 0.72)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.45)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { padding: "12px 24px", borderRadius: 14 },
        // الزر الأساسي: تدرّج وردي إلى بنفسجي
        containedPrimary: {
          background: "linear-gradient(135deg, #e024bd, #7c5cff)",
          boxShadow: "0 8px 24px rgba(224, 36, 189, 0.35)",
          "&:hover": {
            background: "linear-gradient(135deg, #f23ad0, #8f72ff)",
            boxShadow: "0 10px 28px rgba(224, 36, 189, 0.5)",
          },
          "&.Mui-disabled": {
            background: "rgba(255, 255, 255, 0.1)",
            boxShadow: "none",
          },
        },
      },
    },
  },
});

function Screens() {
  const { state } = useQuiz();

  if (state.status === "start") return <StartScreen />;
  if (state.status === "playing") {
    //الـ key هو نص مركّب من رقم المستوى ورقم السؤال:
    //اول key1"0-0" key2"0-1" اي المستوى الأول السؤال الأول اي unique ket
    //بدونه اذا خلص الوقت مرة timeLift يتم المحافظة عليه اي لا يوجد نجديد للموقت ويعتبر كل الاسئلة التالية تم انتهاء الوقت فيها
    return (
      <QuestionScreen key={`${state.levelIndex}-${state.questionIndex}`} />
    );
  }
  if (state.status === "levelComplete") return <LevelScreen />;
  if (state.status === "finished") return <ResultScreen />;

  return null;
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <SnackbarProvider
        maxSnack={2}
        autoHideDuration={1500}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <QuizProvider>
          <div className="App">
            <Screens />
          </div>
        </QuizProvider>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;