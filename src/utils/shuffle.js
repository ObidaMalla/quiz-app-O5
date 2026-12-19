export function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

// limits = أقصى عدد أسئلة بكل مستوى، مثلاً [5, 5, 7]
export function splitCount(count, limits) {
  const sizes = limits.map(() => 0); // حصة كل مستوى، بالأول 0
  let left = count;                  // كم سؤال لسا لازم نوزّع

  while (left > 0) {
    let gave = false; // هل وزّعنا ولا سؤال بهاي الدورة؟

    for (let i = 0; i < sizes.length && left > 0; i++) {
      if (sizes[i] < limits[i]) {
        sizes[i]++;
        left--;
        gave = true;
      }
    }

    if (!gave) break; // كل المستويات امتلت
  }

  return sizes;
}
export function shuffleLevels(levels, count, categories) {
  // 1) منبقي بس الأسئلة من الأنواع المختارة، ومنشيل أي مستوى صار فاضي
  const filtered = levels
    .map((level) => ({
      ...level,
      questions: level.questions.filter((q) => categories.includes(q.type)),
    }))
    .filter((level) => level.questions.length > 0);

  // 2) منقسم العدد على المستويات حسب المتاح بكل واحد
  const sizes = splitCount(
    count,
    filtered.map((level) => level.questions.length),
  );

  // 3) منخلط ومنقص حصة كل مستوى
  return filtered.map((level, i) => ({
    ...level,
    questions: shuffle(level.questions).slice(0, sizes[i]),
  }));
}