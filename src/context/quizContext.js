import { createContext, useContext, useReducer } from "react";
import quizReducer, { initialState } from "../reducers/quizReducer";

const QuizContext = createContext(null);

export default function QuizProvider({ children }) {
    //"هاي الدالة اللي بتقرر كيف تتغير البيانات" → quizReducer
    //state = البيانات الحالية (بالأول بتكون نفس initialState)
    //dispatch = زر بتضغطه لما بدك تغيّر البيانات
    //const [count, setCount] = useState(0); مقارنة بسيطة
    //بجملة وحدة: السطر هاد بيعمل useState بس ذكي، بدل ما تغيّر البيانات بإيدك، بتبعت "طلب" (dispatch) والدالة بتنفّذه.
  const [state, dispatch] = useReducer(quizReducer, initialState);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used inside QuizProvider");
  return ctx;
}