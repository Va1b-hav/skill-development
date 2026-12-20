import { SUBJECTS } from "./questions.js";
import { evaluateAnswer, getOverallGrade } from "./evaluator.js";

const state = {
  subject: null,
  questionIndex: 0,
  results: [],
  submittedCurrent: false
};

const els = {
  themeToggle: document.getElementById("theme-toggle"),
  themeIcon: document.getElementById("theme-icon"),
  brandHome: document.getElementById("brand-home"),

  viewHome: document.getElementById("view-home"),
  viewExam: document.getElementById("view-exam"),
  viewSummary: document.getElementById("view-summary"),

  subjectGrid: document.getElementById("subject-grid"),

  examSubjectName: document.getElementById("exam-subject-name"),
  stepDots: document.getElementById("step-dots"),
  examProgress: document.getElementById("exam-progress"),
  examProgressText: document.getElementById("exam-progress-text"),
  btnExitExam: document.getElementById("btn-exit-exam"),

  questionStageBadge: document.getElementById("question-stage-badge"),
  questionText: document.getElementById("question-text"),
  hintBox: document.getElementById("hint-box"),
  questionHint: document.getElementById("question-hint"),

  answerForm: document.getElementById("answer-form"),
  answerInput: document.getElementById("answer-input"),
  wordCounter: document.getElementById("word-counter"),
  inputError: document.getElementById("input-error"),
  btnDictate: document.getElementById("btn-dictate"),
  btnSubmitAnswer: document.getElementById("btn-submit-answer"),

  feedbackPanel: document.getElementById("feedback-panel"),
  feedbackScoreBadge: document.getElementById("feedback-score-badge"),
  feedbackTier: document.getElementById("feedback-tier"),
  feedbackRemark: document.getElementById("feedback-remark"),
  feedbackMisconception: document.getElementById("feedback-misconception"),
  feedbackMisconceptionText: document.getElementById("feedback-misconception-text"),
  feedbackArticulation: document.getElementById("feedback-articulation"),
  feedbackArticulationText: document.getElementById("feedback-articulation-text"),
  coveredList: document.getElementById("covered-list"),
  missedList: document.getElementById("missed-list"),
  modelAnswerText: document.getElementById("model-answer-text"),
  btnNextQuestion: document.getElementById("btn-next-question"),

  summarySubjectLabel: document.getElementById("summary-subject-label"),
  summaryAvgScore: document.getElementById("summary-avg-score"),
  summaryGradeTitle: document.getElementById("summary-grade-title"),
  summaryGradeDesc: document.getElementById("summary-grade-desc"),
  btnRetake: document.getElementById("btn-retake"),
  btnChooseAnother: document.getElementById("btn-choose-another"),
  btnCopyTranscript: document.getElementById("btn-copy-transcript"),
  copyStatus: document.getElementById("copy-status"),
  breakdownList: document.getElementById("breakdown-list")
};

/* ---------- Theme ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  els.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("vivasim-theme", theme);
}

function initTheme() {
  const saved = localStorage.getItem("vivasim-theme");
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
    return;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

els.themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* ---------- Navigation ---------- */
function showView(viewName) {
  els.viewHome.hidden = viewName !== "home";
  els.viewExam.hidden = viewName !== "exam";
  els.viewSummary.hidden = viewName !== "summary";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Home / Subject Picker ---------- */
function renderSubjects() {
  els.subjectGrid.innerHTML = "";
  for (const subject of SUBJECTS) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "subject-card";

    const icon = document.createElement("span");
    icon.className = "subject-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = subject.icon;

    const title = document.createElement("h3");
    title.textContent = subject.title;

    const sub = document.createElement("p");
    sub.textContent = subject.subtitle;

    const cta = document.createElement("span");
    cta.className = "subject-cta";
    cta.textContent = `Start 5-Question Viva →`;

    card.append(icon, title, sub, cta);
    card.addEventListener("click", () => startViva(subject));
    els.subjectGrid.appendChild(card);
  }
}

/* ---------- Exam Flow ---------- */
function startViva(subject) {
  state.subject = subject;
  state.questionIndex = 0;
  state.results = [];
  state.submittedCurrent = false;
  showView("exam");
  renderCurrentQuestion();
}

function renderStepDots() {
  els.stepDots.innerHTML = "";
  const total = state.subject.questions.length;
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.className = "step-dot";
    if (i < state.questionIndex) {
      dot.classList.add("done");
    } else if (i === state.questionIndex) {
      dot.classList.add("active");
    }
    els.stepDots.appendChild(dot);
  }
}

function renderInlineCode(el, text) {
  el.textContent = "";
  const parts = text.split(/`([^`]+)`/g);
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      const code = document.createElement("code");
      code.textContent = parts[i];
      el.appendChild(code);
    } else if (parts[i]) {
      el.appendChild(document.createTextNode(parts[i]));
    }
  }
}

function renderCurrentQuestion() {
  const questions = state.subject.questions;
  const q = questions[state.questionIndex];
  const num = state.questionIndex + 1;
  const total = questions.length;

  state.submittedCurrent = false;

  els.examSubjectName.textContent = `${state.subject.icon} ${state.subject.title}`;
  renderStepDots();

  els.examProgress.max = total;
  els.examProgress.value = num;
  els.examProgressText.textContent = `Question ${num} of ${total}`;

  els.questionStageBadge.textContent = `Stage ${q.level} · ${q.stage}`;
  renderInlineCode(els.questionText, q.question);
  renderInlineCode(els.questionHint, q.hint);
  els.hintBox.open = false;

  els.answerInput.value = "";
  els.answerInput.disabled = false;
  els.btnSubmitAnswer.disabled = false;
  els.btnSubmitAnswer.textContent = "Submit Answer";
  els.inputError.hidden = true;
  els.feedbackPanel.hidden = true;
  updateWordCounter();

  window.scrollTo({ top: 0, behavior: "smooth" });
  els.answerInput.focus();
}

function updateWordCounter() {
  const text = els.answerInput.value.trim();
  const count = text ? text.split(/\s+/).length : 0;
  els.wordCounter.textContent = `${count} ${count === 1 ? "word" : "words"}`;
}

els.answerInput.addEventListener("input", () => {
  updateWordCounter();
  if (!els.inputError.hidden && els.answerInput.value.trim().length > 0) {
    els.inputError.hidden = true;
  }
});

els.answerInput.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !state.submittedCurrent) {
    e.preventDefault();
    els.answerForm.requestSubmit();
  }
});

function renderConceptList(listEl, items, emptyMessage) {
  listEl.innerHTML = "";
  if (items.length === 0) {
    const li = document.createElement("li");
    li.className = "empty-note";
    li.textContent = emptyMessage;
    listEl.appendChild(li);
    return;
  }
  for (const label of items) {
    const li = document.createElement("li");
    li.textContent = label;
    listEl.appendChild(li);
  }
}

els.answerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (state.submittedCurrent) return;

  const rawAnswer = els.answerInput.value.trim();
  if (!rawAnswer) {
    els.inputError.hidden = false;
    els.answerInput.focus();
    return;
  }

  const q = state.subject.questions[state.questionIndex];
  const evaluation = evaluateAnswer(q, rawAnswer);

  state.submittedCurrent = true;
  state.results.push({
    question: q,
    userAnswer: rawAnswer,
    evaluation
  });

  els.answerInput.disabled = true;
  els.btnSubmitAnswer.disabled = true;
  els.btnSubmitAnswer.textContent = "Submitted";

  // Populate instant feedback
  els.feedbackScoreBadge.textContent = `${evaluation.score}%`;
  els.feedbackScoreBadge.className = `score-badge ${evaluation.tier.tone}`;
  els.feedbackTier.textContent = `${evaluation.tier.label} Response`;
  renderInlineCode(els.feedbackRemark, evaluation.followUpRemark);

  if (evaluation.misconceptionAlert) {
    els.feedbackMisconceptionText.textContent = evaluation.misconceptionAlert;
    els.feedbackMisconception.hidden = false;
  } else {
    els.feedbackMisconception.hidden = true;
  }

  if (evaluation.articulationNote) {
    els.feedbackArticulationText.textContent = evaluation.articulationNote;
    els.feedbackArticulation.hidden = false;
  } else {
    els.feedbackArticulation.hidden = true;
  }

  renderConceptList(
    els.coveredList,
    evaluation.coveredConcepts,
    "No key rubric concepts detected yet."
  );
  renderConceptList(
    els.missedList,
    evaluation.missedConcepts,
    "All key rubric concepts covered!"
  );

  renderInlineCode(els.modelAnswerText, evaluation.modelAnswer);

  const isLast = state.questionIndex === state.subject.questions.length - 1;
  els.btnNextQuestion.textContent = isLast ? "View Viva Summary →" : "Next Question →";

  els.feedbackPanel.hidden = false;
  els.feedbackPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

els.btnNextQuestion.addEventListener("click", () => {
  if (state.questionIndex < state.subject.questions.length - 1) {
    state.questionIndex += 1;
    renderCurrentQuestion();
  } else {
    renderSummary();
  }
});

/* ---------- Summary ---------- */
function renderSummary() {
  showView("summary");
  els.copyStatus.textContent = "";

  const totalScore = state.results.reduce((acc, r) => acc + r.evaluation.score, 0);
  const avgScore = Math.round(totalScore / state.results.length);
  const grade = getOverallGrade(avgScore);

  els.summarySubjectLabel.textContent = `${state.subject.icon} ${state.subject.title} · Viva Complete`;
  els.summaryAvgScore.textContent = `${avgScore}%`;
  els.summaryGradeTitle.textContent = grade.title;
  els.summaryGradeDesc.textContent = grade.summary;

  els.breakdownList.innerHTML = "";
  for (const item of state.results) {
    const details = document.createElement("details");
    details.className = "breakdown-item";

    const summary = document.createElement("summary");
    const qTitle = document.createElement("span");
    qTitle.className = "breakdown-q-title";
    qTitle.textContent = `Q${item.question.level} (${item.question.stage}): ${item.question.question}`;

    const scoreTag = document.createElement("span");
    scoreTag.className = `breakdown-score-tag ${item.evaluation.tier.tone}`;
    scoreTag.textContent = `${item.evaluation.score}%`;

    summary.append(qTitle, scoreTag);

    const body = document.createElement("div");
    body.className = "breakdown-body";

    const pAnswer = document.createElement("p");
    const strongAns = document.createElement("strong");
    strongAns.textContent = "Your answer: ";
    pAnswer.append(strongAns, document.createTextNode(item.userAnswer));

    const pFeedback = document.createElement("p");
    const strongFb = document.createElement("strong");
    strongFb.textContent = "Examiner note: ";
    const spanFb = document.createElement("span");
    renderInlineCode(spanFb, item.evaluation.followUpRemark);
    pFeedback.append(strongFb, spanFb);

    const pModel = document.createElement("p");
    const strongMod = document.createElement("strong");
    strongMod.textContent = "Model oral answer: ";
    const spanMod = document.createElement("span");
    renderInlineCode(spanMod, item.evaluation.modelAnswer);
    pModel.append(strongMod, spanMod);

    body.append(pAnswer, pFeedback, pModel);
    details.append(summary, body);
    els.breakdownList.appendChild(details);
  }
}

els.btnRetake.addEventListener("click", () => {
  if (state.subject) startViva(state.subject);
});

els.btnChooseAnother.addEventListener("click", () => showView("home"));
els.btnExitExam.addEventListener("click", () => showView("home"));
els.brandHome.addEventListener("click", (e) => {
  e.preventDefault();
  showView("home");
});

els.btnCopyTranscript.addEventListener("click", async () => {
  const avgScore = Math.round(
    state.results.reduce((acc, r) => acc + r.evaluation.score, 0) / state.results.length
  );
  const lines = [
    `# VivaSim Transcript — ${state.subject.title}`,
    `Overall Score: ${avgScore}% (${getOverallGrade(avgScore).title})`,
    ""
  ];
  for (const r of state.results) {
    lines.push(`## Q${r.question.level} (${r.question.stage}) — ${r.evaluation.score}%`);
    lines.push(`**Question:** ${r.question.question}`);
    lines.push(`**Your Answer:** ${r.userAnswer}`);
    lines.push(`**Covered:** ${r.evaluation.coveredConcepts.join(", ") || "None"}`);
    lines.push(`**Missed:** ${r.evaluation.missedConcepts.join(", ") || "None"}`);
    lines.push(`**Model Answer:** ${r.evaluation.modelAnswer}`);
    lines.push("");
  }

  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    els.copyStatus.textContent = "Transcript copied to clipboard!";
  } catch {
    els.copyStatus.textContent = "Clipboard access unavailable in this browser context.";
  }
});

/* ---------- Optional Speech Dictation ---------- */
function initDictation() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return;

  els.btnDictate.hidden = false;
  let recognition = null;
  let listening = false;

  els.btnDictate.addEventListener("click", () => {
    if (state.submittedCurrent) return;
    if (listening && recognition) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    listening = true;
    els.btnDictate.textContent = "⏹️ Stop Dictating";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const existing = els.answerInput.value.trim();
      els.answerInput.value = existing ? `${existing} ${transcript}` : transcript;
      updateWordCounter();
    };

    recognition.onend = () => {
      listening = false;
      els.btnDictate.textContent = "🎙️ Dictate";
    };

    recognition.onerror = () => {
      listening = false;
      els.btnDictate.textContent = "🎙️ Dictate";
    };

    recognition.start();
  });
}

/* ---------- Boot ---------- */
initTheme();
renderSubjects();
initDictation();
showView("home");
