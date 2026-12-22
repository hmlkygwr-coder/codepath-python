const lessons = [
  {
    title: "הדפסת הודעה",
    difficulty: "מאפס",
    description: "השלב הראשון: כתיבת קוד שמציג הודעה למסך.",
    teaching: "שלב 1: הפונקציה print מציגה טקסט במסוף. טקסט בפייתון מוקף בגרשיים.",
    example: 'message = "שלום עולם"\nprint(message)',
    hint: "שמרו את הטקסט במשתנה message והדפיסו אותו בעזרת print.",
    successText: "מצוין: משתנה מצביע על ערך, ו־print מציגה אותו במסוף.",
    failureText: "צרו משתנה בשם message עם הערך 'שלום עולם', ואז כתבו print(message).",
    starter: 'message = ""\n\n',
    tests: ["message == 'שלום עולם'"]
  },
  {
    title: "מספרים ופעולות",
    difficulty: "מאפס",
    description: "למדו לבצע פעולות חשבון ולשמור את התוצאה.",
    teaching: "שלב 2: במספרים אין גרשיים. ניתן לחבר (+), לחסר (-), להכפיל (*) ולחלק (/).",
    example: 'a = 4\nb = 3\nsum = a + b',
    hint: "צרו משתנה sum ששווה ל־a + b.",
    successText: "מצוין: הפעלתם חשבון ושמרתם את התוצאה במשתנה.",
    failureText: "הגדירו a = 4, b = 3 ו־sum = a + b.",
    starter: 'a = 4\nb = 3\nsum = 0\n',
    tests: ["sum == 7"]
  },
  {
    title: "מחרוזות",
    difficulty: "בסיסי",
    description: "שלבו שם בתוך משפט באמצעות f-string.",
    teaching: "שלב 3: f-string הוא מחרוזת שמתחילה באות f ומאפשרת להכניס משתנה בסוגריים מסולסלים.",
    example: 'name = "Dana"\ngreeting = f"שלום, {name}!"',
    hint: "כתבו greeting = f\"שלום, {name}!\".",
    successText: "מצוין: למדתם להשתמש ב־f-string כדי לשלב משתנה בתוך טקסט.",
    failureText: "ודאו שהמשתנה greeting מכיל 'שלום, Dana!' בעזרת f-string.",
    starter: 'name = "Dana"\ngreeting = ""\n',
    tests: ["greeting == 'שלום, Dana!'"]
  },
  {
    title: "פונקציה פשוטה",
    difficulty: "בסיסי",
    description: "כתבו בלוק קוד שניתן להריץ כמה פעמים.",
    teaching: "שלב 4: def יוצר פונקציה. הפרמטרים מתקבלים בסוגריים, ו־return מחזיר תוצאה.",
    example: 'def multiply(a, b):\n    return a * b',
    hint: "הגדירו def add(a, b): והחזירו את a + b.",
    successText: "מצוין: פונקציה מקבלת פרמטרים ומחזירה תוצאה עם return.",
    failureText: "ודאו שהפונקציה נקראת add ומחזירה את סכום שני הפרמטרים.",
    starter: 'def add(a, b):\n    # כתבו את הפתרון כאן\n    pass\n',
    tests: ["add(2, 3) == 5", "add(-4, 10) == 6"]
  },
  {
    title: "תנאים",
    difficulty: "בסיסי",
    description: "בצעו פעולה לפי תנאי.",
    teaching: "שלב 5: if בודק תנאי. == משווה ערכים, ו־% מחזיר שארית חלוקה.",
    example: 'if age >= 18:\n    print("מבוגר")',
    hint: "מספר זוגי מקיים number % 2 == 0.",
    successText: "מצוין: if מאפשר לקוד לבחור מסלול לפי תנאי.",
    failureText: "הפונקציה is_even צריכה להחזיר True לזוגי ו־False לשאר.",
    starter: 'def is_even(number):\n    # כתבו את הפתרון כאן\n    pass\n',
    tests: ["is_even(4) == True", "is_even(7) == False"]
  },
  {
    title: "רשימות",
    difficulty: "בסיסי",
    description: "צרו רשימה ועברו על איבריה.",
    teaching: "שלב 6: רשימה היא אוסף בסוגריים מרובעים. לולאת for עוברת על כל איבר.",
    example: 'colors = ["אדום", "ירוק"]\nfor color in colors:\n    print(color)',
    hint: "צרו רשימה חדשה והוסיפו מספר כפול בעזרת append.",
    successText: "מצוין: למדתם ליצור רשימה ולעבור עליה.",
    failureText: "הפונקציה double_numbers צריכה להחזיר רשימה חדשה שכל איבר בה מוכפל ב־2.",
    starter: 'def double_numbers(numbers):\n    # כתבו את הפתרון כאן\n    pass\n',
    tests: ["double_numbers([1, 2, 3]) == [2, 4, 6]", "double_numbers([]) == []"]
  },
  {
    title: "סינון רשימה",
    difficulty: "מתקדם מעט",
    description: "בחרו רק איברים שעונים על תנאי.",
    teaching: "שלב 7: comprehension יכול ליצור רשימה חדשה לפי תנאי בבת אחת.",
    example: 'evens = [n for n in numbers if n % 2 == 0]',
    hint: "צרו רשימה ריקה והוסיפו אליה מספרים זוגיים.",
    successText: "מצוין: למדתם לסנן רשימה ולהשאיר רק איברים מתאימים.",
    failureText: "הפונקציה get_evens צריכה להחזיר רק מספרים עם שארית 0 בחילוק ב־2.",
    starter: 'def get_evens(numbers):\n    # כתבו את הפתרון כאן\n    pass\n',
    tests: ["get_evens([1, 2, 3, 4]) == [2, 4]", "get_evens([]) == []"]
  },
  {
    title: "מילונים",
    difficulty: "מתקדם מעט",
    description: "קבצו מידע שקשור זה לזה.",
    teaching: "שלב 8: מילון מחזיק זוגות של מפתח וערך, למשל {'name': 'Noa', 'age': 25}.",
    example: 'person = {"name": "Noa", "age": 25}\nprint(person["name"])',
    hint: "החזירו מילון עם המפתחות name ו־age.",
    successText: "מצוין: למדתם להשתמש במילון כדי לאחסן ולהחזיר נתונים בעלי שם.",
    failureText: "הפונקציה create_person צריכה להחזיר מילון עם name ו־age.",
    starter: 'def create_person(name, age):\n    # כתבו את הפתרון כאן\n    pass\n',
    tests: ["create_person('Noa', 25)['name'] == 'Noa'", "create_person('Noa', 25)['age'] == 25"]
  }
];

const saved = JSON.parse(localStorage.getItem("codepath-python-progress") || "{}");
let progress = saved.completed || [];
let todayCount = saved.todayCount || 0;
let currentLesson = lessons.findIndex((_, index) => !progress.includes(index));
if (currentLesson === -1) currentLesson = lessons.length - 1;

const els = {
  lessonNumber: document.querySelector("#lessonNumber"),
  difficulty: document.querySelector("#difficulty"),
  lessonTitle: document.querySelector("#lessonTitle"),
  lessonDescription: document.querySelector("#lessonDescription"),
  lessonTeaching: document.querySelector("#lessonTeaching"),
  lessonExample: document.querySelector("#lessonExample"),
  hintText: document.querySelector("#hintText"),
  codeEditor: document.querySelector("#codeEditor"),
  prev: document.querySelector("#prevButton"),
  next: document.querySelector("#nextButton"),
  run: document.querySelector("#runButton"),
  status: document.querySelector("#consoleStatus"),
  levelProgress: document.querySelector("#levelProgress"),
  progressText: document.querySelector("#progressText"),
  levelLabel: document.querySelector("#levelLabel"),
  todayCount: document.querySelector("#todayCount"),
  feedback: document.querySelector("#learningFeedback")
};

function renderLesson() {
  const lesson = lessons[currentLesson];
  els.lessonNumber.textContent = `שלב ${currentLesson + 1}`;
  els.difficulty.textContent = lesson.difficulty;
  els.lessonTitle.textContent = lesson.title;
  els.lessonDescription.textContent = lesson.description;
  els.lessonTeaching.innerHTML = `<strong>מה לומדים עכשיו</strong>${lesson.teaching}`;
  els.lessonExample.textContent = lesson.example;
  els.hintText.textContent = lesson.hint;
  els.hintText.hidden = true;
  els.codeEditor.value = localStorage.getItem(`codepath-python-code-${currentLesson}`) || lesson.starter;
  els.prev.disabled = currentLesson === 0;
  els.next.textContent = currentLesson === lessons.length - 1 ? "סיום המסלול" : "שלב הבא ←";
  els.next.disabled = !progress.includes(currentLesson);
  els.status.className = "console-status";
  els.status.innerHTML = "<span></span> מוכן לבדיקה";
  els.feedback.hidden = true;
  els.feedback.className = "learning-feedback";
  els.feedback.textContent = "";
  updateStats();
}

function saveCode() {
  localStorage.setItem(`codepath-python-code-${currentLesson}`, els.codeEditor.value);
}

els.codeEditor.addEventListener("input", saveCode);
els.codeEditor.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = els.codeEditor.selectionStart;
    els.codeEditor.setRangeText("    ", start, els.codeEditor.selectionEnd, "end");
  }
});

document.querySelector("#hintButton").addEventListener("click", () => {
  els.hintText.hidden = !els.hintText.hidden;
});

document.querySelector("#resetButton").addEventListener("click", () => {
  els.codeEditor.value = lessons[currentLesson].starter;
  saveCode();
  els.next.disabled = true;
  els.status.className = "console-status";
  els.status.innerHTML = "<span></span> הקוד אופס";
  els.feedback.hidden = true;
});

els.prev.addEventListener("click", () => {
  if (currentLesson > 0) { currentLesson--; renderLesson(); }
});

els.next.addEventListener("click", () => {
  if (!progress.includes(currentLesson)) return;
  if (currentLesson < lessons.length - 1) { currentLesson++; renderLesson(); }
  else document.querySelector('[data-view="progress"]').click();
});

const aiMessages = document.querySelector("#aiMessages");
const aiInput = document.querySelector("#aiInput");

function addAiMessage(text, role = "bot") {
  const message = document.createElement("div");
  message.className = `ai-message ${role}`;
  message.textContent = text;
  aiMessages.appendChild(message);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

async function aiResponse(question) {
  const lesson = lessons[currentLesson];
  const code = els.codeEditor.value;
  const history = Array.from(aiMessages.querySelectorAll(".ai-message"))
    .slice(-8)
    .map(element => element.textContent.trim())
    .filter(Boolean);
  try {
    const response = await fetch("/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        code,
        lesson: currentLesson,
        history
      })
    });
    if (response.ok) {
      const result = await response.json();
      if (result.answer) return result.answer;
    }
  } catch {
    // Falls back to the local beginner-friendly response engine below.
  }

  const lowered = question.toLowerCase();

  if (lowered.includes("רמז") || lowered.includes("עזרה")) {
    return `רמז לשלב: ${lesson.hint}`;
  }
  if (lowered.includes("הסבר") || lowered.includes("מה עושים")) {
    return `${lesson.teaching} המשימה הנוכחית: ${lesson.description}`;
  }
  if (lowered.includes("טעות") || lowered.includes("קוד") || lowered.includes("בדוק")) {
    if (!code.trim()) return "נראה שעורך הקוד ריק. התחילו מהתחלה לפי דוגמת השלב.";
    if (code.includes("pass") || code.includes("# כתבו")) {
      return "עדיין נשארה נקודת כתיבה או pass בקוד. החליפו אותה בשורה שמבצעת את המשימה.";
    }
    if (currentLesson === 0 && (!code.includes("message") || !code.includes("שלום עולם"))) {
      return "בשלב הזה צריכם משתנה בשם message ושורת print(message).";
    }
    if (currentLesson === 1 && !code.includes("sum")) {
      return "שמרו את התוצאה במשתנה sum בעזרת sum = a + b.";
    }
    if (currentLesson === 2 && !code.includes("greeting")) {
      return "שמרו את התוצאה במשתנה greeting והשתמשו ב־f-string.";
    }
    if (currentLesson >= 3 && !code.includes("return")) {
      return "פונקציה כאן צריכה להחזיר ערך בעזרת מילת המפתח return.";
    }
    return `הקוד נראה חלקית. נסו להתחיל מהדוגמה של השלב: ${lesson.example}`;
  }
  if (lowered.includes("מה") && lowered.includes("משתנה")) {
    return "משתנה הוא שם שמצביע על ערך. לדוגמה: name = \"Dana\".";
  }
  if (lowered.includes("print") || lowered.includes("מדפיס")) {
    return "print מציג ערך או טקסט במסוף. לדוגמה: print(\"שלום\")";
  }
  if (lowered.includes("לולאה") || lowered.includes("for")) {
    return "לולאה for חוזרת פעם אחת על כל איבר. לדוגמה: for i in range(3): print(i)";
  }
  return `בשלב הנוכחי אנחנו לומדים: ${lesson.teaching} שאלו אותי על משתנה, print, לולאה או בקשו רמז.`;
}

document.querySelector("#aiForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const question = aiInput.value.trim();
  if (!question) return;
  addAiMessage(question, "user");
  aiInput.value = "";
  addAiMessage("חושב...", "bot");
  aiResponse(question).then(answer => {
    aiMessages.lastElementChild.textContent = answer;
  });
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    const question = button.dataset.prompt;
    addAiMessage(question, "user");
    addAiMessage("חושב...", "bot");
    aiResponse(question).then(answer => {
      aiMessages.lastElementChild.textContent = answer;
    });
  });
});

document.querySelector("#aiClose").addEventListener("click", (event) => {
  const panel = event.currentTarget.closest(".ai-panel");
  panel.classList.toggle("minimized");
  event.currentTarget.textContent = panel.classList.contains("minimized") ? "+" : "×";
});

els.run.addEventListener("click", async () => {
  const code = els.codeEditor.value;
  saveCode();
  els.status.className = "console-status";
  els.status.innerHTML = "<span></span> מריץ בדיקות...";
  try {
    const response = await fetch("/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, tests: lessons[currentLesson].tests })
    });
    const result = await response.json();
    if (result.success) {
      els.status.className = "console-status success";
      els.status.innerHTML = "<span></span> כל הבדיקות עברו!";
      els.feedback.className = "learning-feedback success";
      els.feedback.textContent = `${lessons[currentLesson].successText} עכשיו עברו לשלב הבא כדי להמשיך.`;
      els.feedback.hidden = false;
      els.next.disabled = false;
      addAiMessage(`הבדיקה עברה! ${lessons[currentLesson].successText}`);
      if (!progress.includes(currentLesson)) {
        progress.push(currentLesson);
        todayCount++;
        saveProgress();
        updateStats();
        renderProgress();
      }
    } else {
      els.status.className = "console-status error";
      els.status.innerHTML = `<span></span> נכשלה בדיקה ${result.failedIndex + 1} מתוך ${lessons[currentLesson].tests.length}`;
      els.feedback.className = "learning-feedback error";
      els.feedback.textContent = `${lessons[currentLesson].failureText}${result.error ? ` שגיאה: ${result.error}` : ""}`;
      els.feedback.hidden = false;
      addAiMessage(`לא עברנו את בדיקה ${result.failedIndex + 1}. ${lessons[currentLesson].failureText}`);
    }
  } catch (error) {
    els.status.className = "console-status error";
    els.status.innerHTML = "<span></span> לא ניתן להריץ את הבדיקות";
    els.feedback.className = "learning-feedback error";
    els.feedback.textContent = "לא הצליח להתחבר למנוע Python. נסו שוב.";
    els.feedback.hidden = false;
  }
});

function saveProgress() {
  localStorage.setItem("codepath-python-progress", JSON.stringify({ completed: progress, todayCount }));
}

function updateStats() {
  const percent = Math.round((progress.length / lessons.length) * 100);
  els.levelProgress.style.width = `${percent}%`;
  els.progressText.textContent = `${progress.length} מתוך ${lessons.length} שלבים`;
  els.levelLabel.textContent = percent === 100 ? "מתקדם" : percent >= 50 ? "מתחיל+" : "מתחיל";
  els.todayCount.textContent = todayCount;
  document.querySelector("#completionPercent").textContent = `${percent}%`;
  document.querySelector("#completionRing").style.background = `conic-gradient(var(--primary) ${percent}%, #e9ebf1 ${percent}%`;
}

function renderProgress() {
  const container = document.querySelector("#progressLessons");
  container.innerHTML = lessons.map((lesson, index) => `
    <button class="progress-item ${progress.includes(index) ? "done" : ""}" data-index="${index}">
      <span class="progress-check">${progress.includes(index) ? "✓" : index + 1}</span>
      <strong>${lesson.title}</strong>
      <small>${progress.includes(index) ? "הושלם" : lesson.difficulty}</small>
    </button>
  `).join("");
  container.querySelectorAll(".progress-item").forEach(item => {
    item.addEventListener("click", () => {
      const index = Number(item.dataset.index);
      const firstIncomplete = lessons.findIndex((_, i) => !progress.includes(i));
      if (index > firstIncomplete && firstIncomplete !== -1) return;
      currentLesson = index;
      document.querySelector('[data-view="learn"]').click();
      renderLesson();
    });
  });
  updateStats();
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const isLearn = button.dataset.view === "learn";
    document.querySelector("#learnView").hidden = !isLearn;
    document.querySelector("#progressView").hidden = isLearn;
    document.querySelector("#pageTitle").textContent = isLearn ? "לומדים קוד - Python" : "ההתקדמות שלכם";
  });
});

document.querySelector("#themeToggle").addEventListener("click", (event) => {
  document.body.classList.toggle("dark");
  event.currentTarget.textContent = document.body.classList.contains("dark") ? "☾" : "☀";
});

renderLesson();
renderProgress();
