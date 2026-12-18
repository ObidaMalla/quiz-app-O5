//correctIndex يعني رقم مكان الجواب الصح جوّا مصفوفة options.
export const LEVELS = [
  {
    id: "easy",
    name: "سهل",
    points: 10,
    seconds: 15,
    questions: [
      {
        id: "e1",
        text: "شو عاصمة سوريا؟",
        options: ["حلب", "دمشق", "حمص", "اللاذقية"],
        correctIndex: 1,
      },
    /*  {
        id: "e2",
        text: "كم عدد أيام الأسبوع؟",
        options: ["7", "6", "9", "8"],
        correctIndex: 0,
      },
      {
        id: "e3",
        text: "أي كوكب منسميه الكوكب الأحمر؟",
        options: ["المريخ", "الزهرة", "المشتري", "زحل"],
        correctIndex: 0,
      },
      {
        id: "e4",
        text: "شو أكبر محيط بالعالم؟",
        options: ["الهادي", "الأطلسي", "الهندي", "المتجمد الشمالي"],
        correctIndex: 0,
      },
      {
        id: "e5",
        text: "كم عدد حروف الأبجدية العربية؟",
        options: ["26", "28", "30", "32"],
        correctIndex: 1,
      },*/
    ],
  },
  {
    id: "medium",
    name: "متوسط",
    points: 20,
    seconds: 12,
    questions: [
      {
        id: "m1",
        text: "شو عاصمة اليابان؟",
        options: ["أوساكا", "طوكيو", "كيوتو", "سابورو"],
        correctIndex: 1,
      },
   /*   {
        id: "m2",
        text: "مين رسم لوحة الموناليزا؟",
        options: ["بيكاسو", "فان غوخ", "دافنشي", "مايكل أنجلو"],
        correctIndex: 2,
      },
      {
        id: "m3",
        text: "شو الرمز الكيميائي للذهب؟",
        options: ["Ag", "Au", "Fe", "Gd"],
        correctIndex: 1,
      },
      {
        id: "m4",
        text: "شو أكبر كوكب بالمجموعة الشمسية؟",
        options: ["زحل", "نبتون", "المشتري", "الأرض"],
        correctIndex: 2,
      },
      {
        id: "m5",
        text: "بأي سنة بدأت الحرب العالمية الثانية؟",
        options: ["1914", "1939", "1945", "1929"],
        correctIndex: 1,
      },*/
    ],
  },
  {
    id: "hard",
    name: "صعب",
    points: 30,
    seconds: 10,
    questions: [
      {
        id: "h1",
        text: "مين كتب رواية «مئة عام من العزلة»؟",
        options: [
          "غابرييل غارسيا ماركيز",
          "باولو كويلو",
          "نجيب محفوظ",
          "إيزابيل الليندي",
        ],
        correctIndex: 0,
      },
     /* {
        id: "h2",
        text: "شو أصغر عدد أولي؟",
        options: ["0", "1", "2", "3"],
        correctIndex: 2,
      },
      {
        id: "h3",
        text: "كم عدد عظام جسم الإنسان البالغ؟",
        options: ["186", "206", "226", "256"],
        correctIndex: 1,
      },
      {
        id: "h4",
        text: "مين اخترع الهاتف حسب المشهور؟",
        options: ["إديسون", "تسلا", "غراهام بيل", "ماركوني"],
        correctIndex: 2,
      },
      
    /*{}    id: "h5",
        text: "شو أسرع حيوان بري؟",
        options: ["الأسد", "الفهد", "الغزال", "الحصان"],
        correctIndex: 1,
      },
      {
        id: "h6",
        text: "شو لغة البرمجة اللي بيشتغل فيها Flutter؟",
        options: ["JavaScript", "Dart", "C++", "Java"],
        correctIndex: 1,
      },
      {
        id: "h7",
        text: "ما هو معنى ال api",
        options: [
          "الوسيط الذي يربط الfrontEnd and BackEnd",
          "لغة برمجة ",
          "أداة ذكاء اصطناعي",
          "hook in react",
        ],
        correctIndex: 0,
      },*/
    ]
  }
];
