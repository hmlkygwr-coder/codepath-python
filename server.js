const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const root = __dirname;
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};
const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/ask") {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 30000) {
        res.writeHead(413, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ answer: "השאלה ארוכה מדי. נסו לשאול אותה במשפט קצר." }));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (res.writableEnded) return;
      let payload;
      try { payload = JSON.parse(body); }
      catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ answer: "לא הצלחתי להבין את השאלה." }));
        return;
      }
      const question = String(payload.question || "").trim();
      const code = String(payload.code || "").trim();
      const lesson = Number.isInteger(payload.lesson) ? payload.lesson : 0;
      const history = Array.isArray(payload.history)
        ? payload.history.slice(-8).map(item => String(item)).join(" ")
        : "";

      const lessons = [
        ["משתנה ושורה הדפסה", "משתנה הוא שם שמחזיק ערך. הדוגמה: message = \"שלום עולם\". print(message) מדפיס את הערך שקיים במשתנה.", "צור את המשתנה message עם הערך 'שלום עולם', והוסף print(message)."],
        ["מספרים וחשבונים", "בפייתון אפשר לחבר מספרים בעזרת +, לחסר בעזרת -, להכפיל בעזרת * ולחלק בעזרת /. דוגמה: sum = a + b.", "שמור את התוצאה במשתנה sum: sum = a + b."],
        ["מחרוזות ו־f-string", "מחרוזת היא טקסט. f-string מתחיל באות f ומכניס משתנה בסוגריים מסולסלים: f\"שלום, {name}!\"", "שמור את המשפט במשתנה greeting בעזרת f-string."],
        ["פונקציות ו־return", "פונקציה היא קטע קוד שניתן לקרוא בשמה. def מגדיר אותה, ו־return מחזיר תוצאה חזרה.", "הפונקציה צריכה לקבל פרמטרים ולהסתיים בשורת return התואמת למשימה."],
        ["תנאים", "התנאי if בודק האם משהו נכון. === לא קיים בפייתון—משווים שוויון בעזרת ==.", "השתמשו ב־if כדי לבדוק את התנאי המבוקש והחזירו True או False."],
        ["רשימות ולולאות", "רשימה מכילה כמה ערכים בסוגריים מרובעים. for name in names: עובר על כל איבר ברשימה.", "צרו רשימה חדשה והוסיפו אליה ערכים בעזרת append, או השתמשו ב־for."],
        ["סינון רשימה", "כדי לסנן רשימה, אפשר לבדוק כל איבר ולהוסיף אותו לרשימה חדשה רק אם התנאי מתקיים.", "בדקו number % 2 == 0, והוסיפו את המספר לרשימה רק אם התנאי נכון."],
        ["מילונים", "מילון מקשר מפתחות לערכים בסגנון {'name': 'Noa', 'age': 25}. לגשת לערך עושים person['name'].", "החזירו מילון עם המפתחות name ו־age, בערכים שהתקבלו בפרמטרים."]
      ];
      const info = lessons[Math.max(0, Math.min(lesson, lessons.length - 1))];
      const q = question.toLowerCase();
      let answer;

      if (/^(עוד )?(דוגמה|תן דוגמה|עוד דוגמה)$/.test(q)) {
        answer = `דוגמה לשלב ${lesson + 1}: ${lesson === 0 ? 'message = "שלום עולם"\nprint(message)' : lesson === 1 ? 'a = 4\nb = 3\nsum = a + b\nprint(sum)' : lesson === 2 ? 'name = "Dana"\ngreeting = f"שלום, {name}!"' : lesson === 3 ? 'def add(a, b):\n    return a + b' : lesson === 4 ? 'def is_even(n):\n    return n % 2 == 0' : lesson === 5 ? 'numbers = [1, 2, 3]\nfor n in numbers:\n    print(n)' : lesson === 6 ? 'evens = [n for n in numbers if n % 2 == 0]' : 'person = {"name": "Noa", "age": 25}'}`;
      } else if (/למה.*(הקוד|זה|לא עובד)|לא הבנתי/.test(q) && history) {
        answer = `נפרק את זה לשני צעדים: ראשית, ${info[1]} שנית, ${info[2]} אם עדיין לא ברור, כתבו לי איזה שורה גורמת לכם לעצור.`;
      } else if (/מה.*(עשית|עשיתם)|מה.*(קורה|בעיה)|תן.*עזרה|עזור/.test(q)) {
        answer = `השלב הנוכחי הוא ${info[0]}. ${info[1]} בקצרה: ${info[2]}`;
      } else if (/רמז|קצת רמז|לא יודע|מתחיל/.test(q)) {
        answer = `רמז קטן: ${info[2]} אל תעתיקו פתרון מלא—נסו להשלים רק את החלק החסר בדוגמה.`;
      } else if (/הסבר|מה זה|איך/.test(q) && /משתנ/.test(q)) {
        answer = "משתנה הוא שם שמחזיק מידע לזיכרון. למשל: name = 'Dana'. אחרי השורה הזו, name מציין את הטקסט Dana.";
      } else if (/print|מדפיס|הדפס/.test(q)) {
        answer = "print מציגה פלט במסוף. לדוגמה: print('שלום'). אפשר להדפיס משתנה: print(name).";
      } else if (/לולא|for |range/.test(q)) {
        answer = "לולאת for חוזרת על איברים. הדוגמה: for i in range(3): ואז בשורה הבאה, עם הזחה: print(i).";
      } else if (/פונקצ|def |return/.test(q)) {
        answer = "def מגדירה פונקציה. כתבו def add(a, b): בשורה אחת, והוסיפו את ההוראה המוזזת ארבעה רווחים מתחתיה, למשל return a + b.";
      } else if (/if|תנאי|זוגי|שווה/.test(q)) {
        answer = "תנאי מתחיל ב־if ומסתיים בנקודתיים. השוואת שוויון בפייתון היא ==. הדוגמה: if number % 2 == 0: ואז return True.";
      } else if (/רשימ|מערך|append|for/.test(q)) {
        answer = "רשימה היא אוסף בערכים בסוגריים מרובעים, למשל [1, 2, 3]. append מוסיף איבר: numbers.append(4).";
      } else if (/מילון|dict|dictionary/.test(q)) {
        answer = "מילון מחזיק מפתחות וערכים: person = {'name': 'Noa', 'age': 25}. ניגשים לערך בעזרת person['name'].";
      } else if (/בדוק|טעות|שגיא|למה/.test(q)) {
        if (!code) {
          answer = "העורך ריק כרגע. התחילו מהשורה הראשונה בדוגמה, ורק אחרי זה השלים את החלק שהמשימה מבקשת.";
        } else if (/pass|# כתבו/.test(code)) {
          answer = `הקוד עדיין מכיל pass או הערה במקום פתרון. החליפו את המקום הזה בשורה שמממשת את המשימה: ${info[2]}`;
        } else if (/SyntaxError|IndentationError|NameError|TypeError/.test(code)) {
          answer = "נראה שיש שגיאת מבנה בקוד. בדקו נקודתיים אחרי def או if, וזכרו להזיח שורות פנימיות בארבעה רווחים.";
        } else {
          answer = `אני רואה קוד חלקי. השלב הנוכחי דורש ${info[2]} השוו את הקוד לדוגמה: ${lessons[Math.max(0, lesson)][0]}`;
        }
      } else if (/מה.*השלב|לא理解|לא הבנתי|איך להמשיך/.test(q)) {
        answer = `${info[0]}: ${info[1]} המשימה שלכם: ${info[2]} לאחר שעוברים את הבדיקות, כפתור השלב הבא נפתח.`;
      } else if (/תודה|מעולה|תודה רבה/.test(q)) {
        answer = "בכיף! נסו את השלב הבא, ואם אתם נתקעים—אפשר לבקש רמז או להסביר את הקוד.";
      } else if (/שלום|היי|הי/.test(q)) {
        answer = "שלום! אני העוזר האישי שלכם לפייתון. אפשר לשאול אותי מה זה משתנה, print או לולאה, לבקש רמז, או לתת לי לבדוק את הקוד.";
      } else {
        answer = `אני מבין זאת כהשאלה על ${info[0]}: ${info[1]} נסחו את השאלה עם המילה משתנה, print, פונקציה, תנאי, רשימה או מילון כדי שאסביר יותר מדויק.`;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ answer }));
    });
    return;
  }
  if (req.method === "POST" && req.url === "/run") {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 100000) {
        res.writeHead(413, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "הקוד גדול מדי" }));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (res.writableEnded) return;
      let payload;
      try { payload = JSON.parse(body); }
      catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "בקשה לא תקינה" }));
        return;
      }
      if (typeof payload.code !== "string" || !Array.isArray(payload.tests)) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "נתוני קוד לא תקינים" }));
        return;
      }
      const tests = payload.tests.filter(test => typeof test === "string").slice(0, 20);
      const script = [
        "import json",
        "import traceback",
        payload.code,
        "tests = " + JSON.stringify(tests),
        "for index, test in enumerate(tests):",
        "    try:",
        "        if not eval(test):",
        "            print(json.dumps({'success': False, 'failedIndex': index}))",
        "            raise SystemExit(0)",
        "    except Exception:",
        "        print(json.dumps({'success': False, 'failedIndex': index, 'error': traceback.format_exc().splitlines()[-1]}))",
        "        raise SystemExit(0)",
        "print(json.dumps({'success': True, 'failedIndex': -1}))"
      ].join("\n");
      const python = spawn("python3", ["-I", "-c", script], { timeout: 3000 });
      let stdout = "";
      let stderr = "";
      python.stdout.on("data", chunk => { stdout += chunk; });
      python.stderr.on("data", chunk => { stderr += chunk; });
      python.on("close", code => {
        let result;
        try {
          result = JSON.parse(stdout.trim().split("\n").pop());
        } catch {
          result = { success: false, failedIndex: 0, error: stderr.split("\n").filter(Boolean).pop() || "שגיאה בסיבוב הקוד" };
        }
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(result));
      });
    });
    return;
  }
  const pathname = req.url.split("?")[0] === "/" ? "/index.html" : req.url.split("?")[0];
  const file = path.join(root, pathname);
  if (!file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  fs.readFile(file, (error, data) => {
    if (error) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});

const port = Number(process.env.PORT) || 4173;
server.listen(port, "0.0.0.0", () => {
  console.log(`Codepath running on port ${port}`);
});
