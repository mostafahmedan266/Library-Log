/**
 * اختبار تكاملي — حلول الأسئلة 1–4
 * الأجزاء النظرية: quiz3-NOTES.md
 */

"use strict";

// =============================================================================
// السؤال 1 — سجل المكتبة
// =============================================================================

/** @type {{ id: number, title: string, author: string, year: number }[]} */
let books = [
  { id: 1, title: "مقدمة في الخوارزميات", author: "أحمد علي", year: 2019 },
  { id: 2, title: "أساسيات الشبكات", author: "سارة محمد", year: 2021 },
  { id: 3, title: "تصميم واجهات المستخدم", author: "خالد حسن", year: 2023 },
];

/**
 * سنة صحيحة: عدد صحيح بين 1000 والسنة الحالية.
 * @param {unknown} y
 * @returns {boolean}
 */
function isValidYear(y) {
  if (typeof y !== "number" || !Number.isInteger(y)) return false;
  const current = new Date().getFullYear();
  return y >= 1000 && y <= current;
}

/**
 * @param {{ title: string, author: string, year: number }} book
 * @returns {string}
 */
function formatBook(book) {
  return `${book.title} — ${book.author} (${book.year})`;
}

/**
 * إضافة كتاب دون تعديل المصفوفة الأصلية (نمط وظيفي).
 * @param {typeof books} prev
 * @param {{ title: string, author: string, year: number }} draft
 */
function addBook(prev, draft) {
  const nextId = prev.length === 0 ? 1 : Math.max(...prev.map((b) => b.id)) + 1;
  const row = {
    id: nextId,
    title: draft.title,
    author: draft.author,
    year: draft.year,
  };
  return [...prev, row];
}

/**
 * إفراغ الـ ul مسموح هنا فقط؛ ثم بناء العناصر بأمان.
 * @param {typeof books} list
 */
function renderBooks(list) {
  const ul = document.getElementById("bookList");
  if (!ul) return;
  ul.innerHTML = "";
  for (const book of list) {
    const li = document.createElement("li");
    li.textContent = formatBook(book);
    ul.appendChild(li);
  }
}

function initQuestion1() {
  const titleEl = document.getElementById("title");
  const authorEl = document.getElementById("author");
  const yearEl = document.getElementById("year");
  const btn = document.getElementById("addBtn");
  const msg = document.getElementById("msg");

  if (!titleEl || !authorEl || !yearEl || !btn || !msg) return;

  renderBooks(books);

  btn.addEventListener("click", () => {
    msg.textContent = "";
    msg.classList.remove("ok", "error");

    const title = titleEl.value.trim();
    const author = authorEl.value.trim();
    const yearRaw = yearEl.value.trim();

    if (!title || !author || !yearRaw) {
      msg.textContent = "يرجى تعبئة العنوان والمؤلف والسنة.";
      msg.classList.add("error");
      return;
    }

    const year = Number(yearRaw);
    if (!isValidYear(year)) {
      msg.textContent =
        "السنة يجب أن تكون عددًا صحيحًا بين 1000 والسنة الحالية.";
      msg.classList.add("error");
      return;
    }

    books = addBook(books, { title, author, year });
    msg.textContent = "تمت الإضافة بنجاح.";
    msg.classList.add("ok");
    titleEl.value = "";
    authorEl.value = "";
    yearEl.value = "";
    renderBooks(books);
  });
}

// =============================================================================
// السؤال 2 — محلل الإدخال
// =============================================================================

/**
 * تحليل النص: أسطر غير فارغة بعد trim؛ تمييز رقم / نص.
 * الأرقام: Number بعد trim؛ رفض NaN.
 * عرض المجموع: كسور بـ toFixed(2) عند الحاجة (تحدي).
 */
function analyzeLines(text) {
  const trimmed = text.trim();
  const lines = trimmed
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  let sum = 0;
  let numCount = 0;
  let textCount = 0;

  for (const line of lines) {
    const n = Number(line);
    // Number("12") ok؛ Number("12px") → NaN؛ الفاصلة العشرية "." فقط (سلوك Number القياسي)
    if (!Number.isNaN(n) && Number.isFinite(n)) {
      sum += n;
      numCount += 1;
    } else {
      textCount += 1;
    }
  }

  return {
    processedLines: lines.length,
    numCount,
    sum,
    textCount,
  };
}

function formatSum(sum) {
  if (Number.isInteger(sum)) return String(sum);
  return sum.toFixed(2);
}

function renderStats(result) {
  const stats = document.getElementById("stats");
  if (!stats) return;
  stats.textContent = "";
  const pre = document.createElement("pre");
  const lines = [
    "عدد الأسطر المعالجة: " + result.processedLines,
    "عدد الأرقام: " + result.numCount,
    "مجموع الأرقام: " + formatSum(result.sum),
    "عدد النصوص غير الرقمية: " + result.textCount,
  ];
  pre.textContent = lines.join("\n");
  stats.appendChild(pre);
}

function runAnalyze() {
  const raw = document.getElementById("raw");
  if (!raw) return;
  const result = analyzeLines(raw.value);
  renderStats(result);
}

function initQuestion2() {
  const raw = document.getElementById("raw");
  const btn = document.getElementById("analyze");
  if (!raw || !btn) return;

  btn.addEventListener("click", runAnalyze);

  raw.addEventListener("keydown", (e) => {
    const isEnter = e.key === "Enter" || e.key === "NumpadEnter";
    if (e.ctrlKey && isEnter) {
      e.preventDefault();
      runAnalyze();
    }
  });
}

// =============================================================================
// السؤال 3 — قائمة مهام + تفويض
// =============================================================================

/** @type {{ id: number, title: string, done: boolean }[]} */
let tasks = [];
let nextTaskId = 1;

function renderTaskList() {
  const ul = document.getElementById("tasks");
  if (!ul) return;
  ul.innerHTML = "";

  for (const t of tasks) {
    const li = document.createElement("li");
    li.dataset.id = String(t.id);
    if (t.done) li.classList.add("done");

    const span = document.createElement("span");
    span.className = "title";
    span.textContent = t.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "toggle";
    toggleBtn.textContent = t.done ? "لم يتم" : "تم";

    li.appendChild(span);
    li.appendChild(toggleBtn);
    ul.appendChild(li);
  }
}

function initQuestion3() {
  const titleInput = document.getElementById("taskTitle");
  const addBtn = document.getElementById("addTask");
  const ul = document.getElementById("tasks");
  const hint = document.getElementById("hint");

  if (!titleInput || !addBtn || !ul) return;

  addBtn.addEventListener("click", () => {
    if (hint) hint.textContent = "";
    const title = titleInput.value.trim();
    if (!title) {
      console.warn("عنوان المهمة فارغ.");
      if (hint) {
        hint.textContent = "أدخل عنوانًا غير فارغ.";
        hint.classList.add("warn");
      }
      return;
    }
    tasks.push({ id: nextTaskId++, title, done: false });
    titleInput.value = "";
    renderTaskList();
  });

  ul.addEventListener("click", (e) => {
    const toggle = e.target.closest("button.toggle");
    if (!toggle) return;
    const li = toggle.closest("li");
    if (!li || !li.dataset.id) return;
    const id = Number(li.dataset.id);
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    task.done = !task.done;
    renderTaskList();
  });
}

// =============================================================================
// السؤال 4 — جزء ب: وصول آمن لعنصر قد يكون null
// =============================================================================

/**
 * لماذا يفشل: querySelector قد يرجع null → قراءة textContent ترمي TypeError.
 * الحل: التحقق قبل الاستخدام.
 */
function safeSetTextContent(selector, text) {
  const el = document.querySelector(selector);
  if (el) el.textContent = text;
  return el !== null;
}

function initQuestion4() {
  const out = document.getElementById("q4-safe-output");
  const ok = safeSetTextContent("#maybeMissing", "Hello");
  if (out) {
    out.textContent = ok
      ? "تم التعيين (العنصر وُجد)."
      : "العنصر #maybeMissing غير موجود — لم يُنفَّذ أي تعيين (لا خطأ).";
  }
}

// =============================================================================
// تشغيل
// =============================================================================

function init() {
  initQuestion1();
  initQuestion2();
  initQuestion3();
  initQuestion4();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
