 import { LEVELS } from "../data/questions";

// حالة اللعبة أول ما تبلّش
export const initialState = {
  // وين نحنا: "start" بداية، "playing" عم نلعب
  status: "start",
    playerName: "",

  // رقم المستوى الحالي (0 = سهل)
  levelIndex: 0,
  // رقم السؤال الحالي (0 = أول سؤال)
  questionIndex: 0,
  // مجموع النقاط
  score: 0,
  // عدد الأجوبة الصح
  correctCount: 0,
  // رقم الخيار اللي اختاره اللاعب (null = ما اختار شي)
  selectedIndex: null,
  // هل السؤال انجاوب؟
  isAnswered: false,

    levels: LEVELS,

};

// بياخد الحالة الحالية والحدث، وبيرجّع الحالة الجديدة
export default function quizReducer(state, action) {
  // منشوف شو نوع الحدث
  switch (action.type) {
    // اللاعب كبس "ابدأ"
    case "started": {
      // منصفّر كل شي ومنبلّش اللعب
      return { ...initialState, status: "playing",    playerName: action.payload.name,    levels: action.payload.levels,

 };
 
    }

    // اللاعب جاوب أو خلص الوقت
    case "answered": {
        if (state.status !== "playing") return state;

      // إذا جاوب قبل، ما منغيّر شي
      if (state.isAnswered) return state;

      // المستوى الحالي
const level = state.levels[state.levelIndex];      // السؤال الحالي
      const question = level.questions[state.questionIndex];
      // هل اختار الجواب الصح؟ (true أو false)
      const isCorrect = action.payload.selectedIndex === question.correctIndex;

      // منرجّع حالة جديدة
      return {
        // منسخ القيم القديمة
        ...state,
        // منعلّم إنو جاوب
        isAnswered: true,
        // منحفظ اختياره (null لو خلص الوقت)
        selectedIndex: action.payload.selectedIndex,
        // إذا صح منزيد نقاط المستوى
        score: isCorrect ? state.score + level.points : state.score,
        // إذا صح منزيد عدد الأجوبة الصح
        correctCount: isCorrect ? state.correctCount + 1 : state.correctCount,
      };
    }
    case "next": {
        if (state.status !== "playing") return state;


       
const level = state.levels[state.levelIndex];
const isLastQuestion = state.questionIndex === level.questions.length - 1;
const isLastLevel = state.levelIndex === state.levels.length - 1;
  // نفس المستوى، السؤال التالي
  if (!isLastQuestion) {
    return {
      ...state,
      questionIndex: state.questionIndex + 1,
      selectedIndex: null,
      isAnswered: false,
    };
  }

  // خلص المستوى، منروح للي بعده
 /* if (!isLastLevel) {
    return {
      ...state,
      levelIndex: state.levelIndex + 1,
      questionIndex: 0,
      selectedIndex: null,
      isAnswered: false,
    };
  }*/
 // خلص المستوى، بس لسا في مستويات بعده
if (!isLastLevel) {
  return { ...state, status: "levelComplete" };
}

  // خلصت كل المستويات
  return { ...state, status: "finished" };
}
case "restarted": {
  return initialState;
}
// اللاعب كبس "كمّل" بعد شاشة المستوى
case "continued": {
  return {
    ...state,
    status: "playing",
    levelIndex: state.levelIndex + 1,
    questionIndex: 0,
    selectedIndex: null,
    isAnswered: false,
  };
}

    // حدث ما منعرفه
    default: {
      // منرمي خطأ فيه اسم الحدث
      throw Error("Unknown action: " + action.type);
    }
  }
}