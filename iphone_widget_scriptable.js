// ============================================================
// English Studio — Виджет для iPhone 16 Pro Max (Scriptable)
// Стиль Duolingo: показывает текущий день, XP, прогресс Недели 1
// и меняет настроение к вечеру, если урок ещё не пройден!
// ============================================================

const APP_URL = "https://rz2377.github.io/english-studio/";

// true = тап по виджету открывает тренажёр на ВЕСЬ экран (без рамок Safari!)
// false = открывает в обычном Safari
const OPEN_FULLSCREEN_IN_APP = true;

// НЕОБЯЗАТЕЛЬНО: вставь свой ключ GitHub (ghp_...) из кнопки «☁️ Облако»,
// чтобы виджет в реальном времени знал, прошёл ли ты сегодняшний урок!
// (Можно также вставить ключ в поле "Parameter" при настройке виджета на экране iPhone.)
const GITHUB_TOKEN = (args.widgetParameter && args.widgetParameter.trim()) || "";

const GIST_FILE = "english_studio_v2_sync.json";
const DAY_TITLES = [
  "",
  "Глагол BE (am/is/are, was/were)",
  "Прошлое: Действие (did / -ed)",
  "Обычно vs Прямо сейчас",
  "Топ-12 неправильных глаголов",
  "Предлоги in / at / on",
  "Живые вопросы (Do/Did/Are)",
  "Финальный зачёт Недели 1 🏆"
];

function getLocalDateStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getCachePath() {
  const fm = FileManager.local();
  return fm.joinPath(fm.documentsDirectory(), "english_studio_widget_cache.json");
}

function readCache() {
  try {
    const fm = FileManager.local();
    const p = getCachePath();
    if (fm.fileExists(p)) return JSON.parse(fm.readString(p));
  } catch {}
  return null;
}

function writeCache(obj) {
  try {
    const fm = FileManager.local();
    fm.writeString(getCachePath(), JSON.stringify(obj));
  } catch {}
}

async function fetchProgress() {
  if (!GITHUB_TOKEN) return readCache();
  try {
    const req = new Request("https://api.github.com/gists?per_page=50");
    req.headers = {
      "Authorization": `token ${GITHUB_TOKEN}`,
      "Accept": "application/vnd.github+json",
      "User-Agent": "EnglishStudioWidget"
    };
    const gists = await req.loadJSON();
    if (!Array.isArray(gists)) return readCache();
    const found = gists.find(g => g.files && g.files[GIST_FILE]);
    if (!found) return readCache();

    const fullReq = new Request(`https://api.github.com/gists/${found.id}`);
    fullReq.headers = req.headers;
    const full = await fullReq.loadJSON();
    const content = full?.files?.[GIST_FILE]?.content;
    if (!content) return readCache();
    const parsed = JSON.parse(content);
    writeCache(parsed);
    return parsed;
  } catch {
    return readCache();
  }
}

async function buildWidget() {
  const st = (await fetchProgress()) || { completedDays: {}, lastCompletedDate: "", xp: 0 };
  const today = getLocalDateStr();
  const hour = new Date().getHours();
  const completedCount = Object.keys(st.completedDays || {}).length;
  const doneToday = st.lastCompletedDate === today && completedCount > 0;
  const allDone = completedCount >= 7;
  const currentDay = doneToday ? Math.min(7, completedCount) : Math.min(7, completedCount + 1);
  const xp = st.xp || 0;
  const isSmall = config.widgetFamily === "small";

  const w = new ListWidget();
  w.url = OPEN_FULLSCREEN_IN_APP ? (URLScheme.forRunningScript() + "?open=1") : APP_URL;
  w.setPadding(14, 16, 14, 16);

  // Mood & Dynamic Gradient (Duolingo-style urgency!)
  const grad = new LinearGradient();
  grad.locations = [0, 1];
  grad.startPoint = new Point(0, 0);
  grad.endPoint = new Point(1, 1);

  let moodEmoji = "🎯";
  let statusText = `День ${currentDay} ждёт тебя!`;
  let accentHex = "#38bdf8";

  if (allDone) {
    grad.colors = [new Color("#064e3b"), new Color("#0f172a")];
    moodEmoji = "🏆";
    statusText = "Неделя 1 пройдена!";
    accentHex = "#34d399";
  } else if (doneToday) {
    grad.colors = [new Color("#052e26"), new Color("#0f172a")];
    moodEmoji = "✅";
    statusText = "На сегодня готово!";
    accentHex = "#10b981";
  } else if (hour >= 21) {
    grad.colors = [new Color("#450a0a"), new Color("#1e1b4b")];
    moodEmoji = "🔥";
    statusText = "Не забудь про урок!";
    accentHex = "#fb7185";
  } else if (hour >= 18) {
    grad.colors = [new Color("#3b1d06"), new Color("#0f172a")];
    moodEmoji = "⏰";
    statusText = "Время для 20 минут!";
    accentHex = "#f59e0b";
  } else {
    grad.colors = [new Color("#0c1933"), new Color("#111827")];
    moodEmoji = "🎯";
    statusText = `Пора начать День ${currentDay}`;
    accentHex = "#38bdf8";
  }
  w.backgroundGradient = grad;

  // Top Header Row
  const top = w.addStack();
  top.centerAlignContent();

  const brand = top.addText("EN STUDIO");
  brand.font = Font.blackSystemFont(11);
  brand.textColor = new Color(accentHex);

  top.addSpacer();

  const xpBadge = top.addText(`⚡ ${xp} XP`);
  xpBadge.font = Font.boldSystemFont(11);
  xpBadge.textColor = new Color("#fbbf24");

  w.addSpacer(8);

  // Main Center Section
  const hero = w.addStack();
  hero.centerAlignContent();

  const ico = hero.addText(moodEmoji);
  ico.font = Font.systemFont(isSmall ? 26 : 34);
  hero.addSpacer(10);

  const col = hero.addStack();
  col.layoutVertically();

  const title = col.addText(statusText);
  title.font = Font.boldSystemFont(isSmall ? 14 : 18);
  title.textColor = Color.white();
  title.lineLimit = 2;

  const subStr = allDone
    ? "Пора открывать Неделю 2!"
    : doneToday
      ? `Отдыхай! День ${Math.min(7, completedCount + 1)} откроется завтра`
      : `Неделя 1 • День ${currentDay}: ${DAY_TITLES[currentDay] || ""}`;
  const sub = col.addText(subStr);
  sub.font = Font.mediumSystemFont(isSmall ? 11 : 12);
  sub.textColor = new Color("#cbd5e1");
  sub.lineLimit = isSmall ? 2 : 1;

  w.addSpacer();

  // Week Progress Dots (7 Days Visual Bar)
  const dotsRow = w.addStack();
  dotsRow.centerAlignContent();
  for (let d = 1; d <= 7; d++) {
    const done = Boolean(st.completedDays && st.completedDays[String(d)]);
    const isCur = !doneToday && d === currentDay;
    const dot = dotsRow.addText(done ? "●" : (isCur ? "◉" : "○"));
    dot.font = Font.boldSystemFont(isSmall ? 13 : 15);
    dot.textColor = done
      ? new Color("#10b981")
      : isCur ? new Color(accentHex) : new Color("#475569");
    if (d < 7) dotsRow.addSpacer(isSmall ? 4 : 7);
  }

  dotsRow.addSpacer();

  const counter = dotsRow.addText(`${completedCount}/7 дн`);
  counter.font = Font.boldSystemFont(11);
  counter.textColor = new Color("#94a3b8");

  // Refresh widget every ~30 minutes
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
  return w;
}

if (config.runsInWidget) {
  const widget = await buildWidget();
  Script.setWidget(widget);
} else if (args.queryParameters && args.queryParameters.open === "1") {
  const wv = new WebView();
  await wv.loadURL(APP_URL);
  await wv.present(true);
} else {
  const widget = await buildWidget();
  await widget.presentMedium();
}
Script.complete();
