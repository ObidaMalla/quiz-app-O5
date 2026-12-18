import { useState, useEffect } from "react";

//key اسم الخانة اللي بتنحفظ فيها القيمة بالمتصفح
export default function useLocalStorage(key, initialValue) {
    //useState(() => {...}): إعطاء دالة للـ useState معناها "نفّذها مرة وحدة بس أول ما ينبني الكومبوننت". هون منقرأ القيمة المحفوظة، وإذا ما في شي (أول مرة) منستخدم initialValue.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}