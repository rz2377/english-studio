"use strict";

const form = document.querySelector("#quiz");
const explanations = [
  "С завершённым действием в конкретное время используем Past Simple: shut down.",
  "Сигнал зафиксирован, но причину он не доказывает."
];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let score = 0;
  [...form.querySelectorAll("fieldset")].forEach((field, i) => {
    const correct = field.querySelector("input:checked")?.value === field.dataset.answer;
    score += Number(correct);
    field.querySelector(".feedback").textContent =
      (correct ? "Верно. " : "Попробуй ещё раз. ") + explanations[i];
  });
  document.querySelector("#quiz-status").textContent = `Верных ответов: ${score} из 2.`;
});

const draft = document.querySelector("#draft");
const draftStatus = document.querySelector("#draft-status");
const draftKey = "english-studio.engineering.shift-report.v1";
try {
  draft.value = localStorage.getItem(draftKey) ?? "";
  draftStatus.textContent = "Черновик сохраняется только в этом браузере.";
} catch {
  draftStatus.textContent = "В этом режиме черновик не сохраняется после закрытия страницы.";
}
draft.addEventListener("input", () => {
  try {
    localStorage.setItem(draftKey, draft.value);
    draftStatus.textContent = "Черновик сохранён в этом браузере.";
  } catch {
    draftStatus.textContent = "Не удалось сохранить черновик. Скопируй его перед закрытием.";
  }
});

const speech = window.speechSynthesis;
const speak = document.querySelector("#speak");
const stop = document.querySelector("#stop");
const audioStatus = document.querySelector("#audio-status");
let current;
function finishAudio(message) {
  current = undefined;
  speak.disabled = false;
  stop.disabled = true;
  audioStatus.textContent = message;
}
if (!speech || typeof SpeechSynthesisUtterance !== "function") {
  speak.disabled = true;
  audioStatus.textContent = "Озвучка недоступна. Открой текст и прочитай его вслух.";
} else {
  speak.addEventListener("click", () => {
    speech.cancel();
    const utterance = new SpeechSynthesisUtterance(document.querySelector("#report").textContent.trim());
    utterance.lang = "en-GB";
    utterance.rate = 0.85;
    current = utterance;
    utterance.onend = () => {
      if (current === utterance) finishAudio("Готово.");
    };
    utterance.onerror = () => {
      if (current === utterance) finishAudio("Озвучка недоступна. Открой текст и прочитай его вслух.");
    };
    speak.disabled = true;
    stop.disabled = false;
    audioStatus.textContent = "Воспроизводится…";
    speech.speak(utterance);
  });
  stop.addEventListener("click", () => {
    finishAudio("Остановлено.");
    speech.cancel();
  });
  window.addEventListener("pagehide", () => speech.cancel());
}
