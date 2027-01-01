"use strict";
// All state lives in memory. Nothing is stored or sent by the application.
const bank = window.QUESTION_BANK;
const config = window.QUIZ_CONFIG;
const state = {
  lang: (navigator.language || "").startsWith("tr") ? "tr" : "en",
  step: 0,
  id: randomId(),
  // Half of the participants get set A first and half get set B first, so a
  // difference in difficulty between the sets does not look like learning.
  order: randomInt(2) === 0 ? "AB" : "BA",
  sebis: Array(8).fill(null),
  sus: Array(10).fill(null),
  responses: { pre: [], training: [], post: [] },
  startedAt: null,
  finishedAt: null
};
const first = state.order === "AB" ? bank.a : bank.b;
const second = state.order === "AB" ? bank.b : bank.a;
const steps = [
  { type: "consent" }, { type: "sebis" },
  { type: "intro", phase: "pre" }, ...first.map((question, n) => ({ type: "question", phase: "pre", question, n })),
  { type: "intro", phase: "training" }, ...bank.training.map((question, n) => ({ type: "question", phase: "training", question, n })),
  { type: "intro", phase: "post" }, ...second.map((question, n) => ({ type: "question", phase: "post", question, n })),
  { type: "sus" }, { type: "end" }
];
const optionOrders = new Map([...bank.a, ...bank.training, ...bank.b].map(q => [q.id, shuffle([0, 1, 2, 3])]));
const view = document.getElementById("view");
const dialog = document.getElementById("feedback");

function randomInt(max) { return crypto.getRandomValues(new Uint32Array(1))[0] % max; }
function randomId() { return Array.from(crypto.getRandomValues(new Uint8Array(6)), b => b.toString(16).padStart(2, "0")).join(""); }
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) { const k = randomInt(i + 1); [list[i], list[k]] = [list[k], list[i]]; }
  return list;
}
function t(key) { return window.TEXTS[state.lang][key]; }
function local(value) { return typeof value === "string" ? value : value[state.lang]; }

// Text is only ever added with textContent, so it can never run as HTML.
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "text") node.textContent = value;
    else if (key === "onclick" || key === "onchange") node[key] = value;
    else if (value === true) node.setAttribute(key, "");
    else if (value !== false && value != null) node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function advanceToNextStep() {
  state.step += 1;
  render();
  window.scrollTo(0, 0);
  view.focus();
}

function handleAnswerSubmission(selectedIndex, currentQuestion, phase) {
  const responses = state.responses[phase];
  if (responses.some(r => r.questionId === currentQuestion.id)) return; // ignore double clicks
  const isCorrect = selectedIndex === currentQuestion.correctIndex;
  responses.push({ questionId: currentQuestion.id, selectedIndex, isCorrect });
  if (phase === "training") {
    displayFeedbackModal({
      status: isCorrect ? t("correct") : t("incorrect"),
      explanation: local(currentQuestion.feedback),
      cssClass: isCorrect ? "modal-success" : "modal-error"
    });
  } else {
    advanceToNextStep();
  }
}

function displayFeedbackModal({ status, explanation, cssClass }) {
  dialog.className = cssClass;
  document.getElementById("fb-title").textContent = status;
  document.getElementById("fb-text").textContent = explanation;
  document.getElementById("fb-next").textContent = t("next");
  dialog.showModal();
}
dialog.addEventListener("close", advanceToNextStep);
document.getElementById("fb-next").onclick = () => dialog.close();

function score(phase) { return state.responses[phase].filter(r => r.isCorrect).length; }
function calculateSus(answers) {
  return answers.reduce((sum, value, i) => sum + (i % 2 === 0 ? value - 1 : 5 - value), 0) * 2.5;
}
function buildSummary() {
  return JSON.stringify({
    v: 1, id: state.id, lang: state.lang, order: state.order,
    minutes: Math.round((state.finishedAt - state.startedAt) / 6000) / 10,
    sebis: state.sebis,
    pre: state.responses.pre.map(r => [r.questionId, r.selectedIndex]),
    training: state.responses.training.map(r => [r.questionId, r.selectedIndex]),
    post: state.responses.post.map(r => [r.questionId, r.selectedIndex]),
    sus: state.sus
  });
}

function renderConsent() {
  const button = el("button", { class: "primary", type: "button", text: t("start"), disabled: true, onclick: () => { state.startedAt = Date.now(); advanceToNextStep(); } });
  const box = el("input", { type: "checkbox", id: "agree", onchange: () => { button.disabled = !box.checked; } });
  view.append(
    el("h1", { text: t("consentTitle") }), ...t("consent").map(text => el("p", { text })),
    el("p", { class: "muted", text: `${t("researcher")}: ${config.researcher}${config.contact ? ", " + config.contact : ""}` }),
    el("div", { class: "check" }, box, el("label", { for: "agree", text: t("agree") })), button);
}

function renderScale(name, title, intro, low, high) {
  const answers = state[name];
  const button = el("button", { class: "primary", type: "button", text: t("next"), disabled: answers.includes(null), onclick: () => {
    if (name === "sus") state.finishedAt = Date.now();
    advanceToNextStep();
  } });
  view.append(el("h1", { text: t(title) }), el("p", { text: t(intro) }));
  t(name).forEach((text, i) => {
    const scale = el("div", { class: "scale" });
    for (let value = 1; value <= 5; value++) {
      const input = el("input", { type: "radio", name: `${name}-${i}`, value, checked: answers[i] === value,
        onchange: () => { answers[i] = value; button.disabled = answers.includes(null); } });
      scale.append(el("label", {}, input, String(value)));
    }
    view.append(el("fieldset", {}, el("legend", { text: `${i + 1}. ${text}` }), scale,
      el("div", { class: "ends muted" }, el("span", { text: "1 = " + t(low) }), el("span", { text: "5 = " + t(high) }))));
  });
  view.append(button);
}

function renderIntro(phase) {
  const key = { pre: "pre", training: "train", post: "post" }[phase];
  view.append(el("h1", { text: t(key + "Title") }), el("p", { text: t(key + "Intro") }),
    el("button", { class: "primary", type: "button", text: t("next"), onclick: advanceToNextStep }));
}

function renderStimulus(s) {
  const box = el("div", { class: "stimulus" });
  if (s.type === "email") {
    box.append(el("div", { class: "meta", text: `${t("from")}: ${s.from}` }), el("div", { class: "meta", text: `${t("subject")}: ${local(s.subject)}` }), el("div", { text: local(s.body) }));
    if (s.link) box.append(el("div", { class: "fake-link", text: s.link }));
  } else {
    if (s.url) box.append(el("div", { class: "meta", text: s.url }));
    box.append(el("div", {}, el("strong", { text: local(s.title) })), el("div", { text: local(s.body) }));
  }
  return box;
}

function renderQuestion({ phase, question, n }) {
  view.append(el("p", { class: "muted", text: `${t("q")} ${n + 1} ${t("of")} 6` }));
  if (question.stimulus) view.append(renderStimulus(question.stimulus));
  view.append(el("h1", { text: local(question.prompt) }));
  for (const index of optionOrders.get(question.id)) {
    view.append(el("button", { class: "option", type: "button", text: question.options[state.lang][index], onclick: () => handleAnswerSubmission(index, question, phase) }));
  }
}

function renderEnd() {
  const summary = buildSummary();
  const area = el("textarea", { readonly: true, id: "summary", "aria-label": t("endTitle") });
  area.value = summary;
  const status = el("span", { role: "status", class: "muted" });
  const copy = el("button", { class: "primary", type: "button", text: t("copy"), onclick: async () => {
    area.select();
    let done = false;
    try { await navigator.clipboard.writeText(summary); done = true; } catch { done = document.execCommand("copy"); }
    status.textContent = done ? t("copied") : t("copyFail");
  } });
  const save = el("button", { class: "link", type: "button", text: t("download"), onclick: () => {
    const url = URL.createObjectURL(new Blob([summary], { type: "application/json" }));
    el("a", { href: url, download: `quiz-${state.id}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } });
  const actions = el("div", { class: "actions" }, copy);
  if (/^https:\/\//.test(config.formUrl)) actions.append(el("a", { class: "primary", href: config.formUrl, target: "_blank", rel: "noopener noreferrer", text: t("openForm") }));
  actions.append(save, status);
  view.append(el("h1", { text: t("endTitle") }), el("p", { text: config.formUrl ? t("endForm") : t("endNoForm") }), area, actions,
    el("p", { text: `${t("before")}: ${score("pre")} / 6` }), el("p", { text: `${t("after")}: ${score("post")} / 6` }),
    el("p", { text: `SUS: ${calculateSus(state.sus)} / 100` }), el("p", { text: t("thanks") }));
}

function render() {
  const step = steps[state.step];
  document.documentElement.lang = state.lang;
  document.title = t("title");
  document.getElementById("app-title").textContent = t("title");
  const lang = document.getElementById("lang");
  lang.textContent = t("other");
  lang.hidden = state.step > 0; // one language per participant
  const percent = Math.round(state.step / (steps.length - 1) * 100);
  document.getElementById("fill").style.width = percent + "%";
  document.getElementById("bar").setAttribute("aria-valuenow", percent);
  view.replaceChildren();
  if (step.type === "consent") renderConsent();
  else if (step.type === "sebis") renderScale("sebis", "sebisTitle", "sebisIntro", "never", "always");
  else if (step.type === "sus") renderScale("sus", "susTitle", "susIntro", "disagree", "agreeEnd");
  else if (step.type === "intro") renderIntro(step.phase);
  else if (step.type === "question") renderQuestion(step);
  else renderEnd();
}
document.getElementById("lang").onclick = () => { state.lang = state.lang === "en" ? "tr" : "en"; render(); };
window.addEventListener("beforeunload", event => { if (state.step > 0) event.preventDefault(); });
render();
