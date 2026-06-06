const input = document.querySelector("#reflection-input");
const analyzeButton = document.querySelector("#analyze-button");
const sampleButton = document.querySelector("#sample-button");
const clearButton = document.querySelector("#clear-button");
const emptyState = document.querySelector("#empty-state");
const report = document.querySelector("#report");
const resultTitle = document.querySelector("#result-title");
const signalScore = document.querySelector("#signal-score");
const interestList = document.querySelector("#interest-list");
const valueList = document.querySelector("#value-list");
const energySummary = document.querySelector("#energy-summary");
const strengthList = document.querySelector("#strength-list");
const experimentList = document.querySelector("#experiment-list");

const sampleText = `I keep collecting notes about tools, learning systems, and how people choose their path. I enjoy explaining hard things in simple language and building small prototypes that make people feel less stuck.

At work I feel drained when everything is only about deadlines or status. I feel more alive when I can explore ideas, help someone understand themselves, or turn a vague problem into a practical next step.

I have been saving posts about AI literacy, privacy, career change, journaling, education, and open-source projects. I want to do something useful for people, but I do not want to build something creepy or judge people from their data.`;

const themes = [
  {
    label: "Learning and education",
    keywords: ["learn", "study", "school", "teach", "teacher", "education", "course", "skill", "literacy", "ฝึก", "เรียน", "สอน", "ครู", "นักเรียน"],
    experiments: [
      "Create a 7-day learning note about one topic you keep returning to.",
      "Explain one difficult idea in plain language and share it with a small audience."
    ]
  },
  {
    label: "Helping people",
    keywords: ["help", "support", "community", "people", "useful", "mentor", "guide", "ช่วย", "คนอื่น", "สังคม", "ประโยชน์"],
    experiments: [
      "Interview three people who feel stuck and map what kind of support they need.",
      "Turn one repeated problem into a public checklist or worksheet."
    ]
  },
  {
    label: "Building and technology",
    keywords: ["build", "code", "software", "prototype", "tool", "app", "ai", "open-source", "github", "ระบบ", "โค้ด", "โปรเจกต์", "เครื่องมือ"],
    experiments: [
      "Build a tiny prototype that solves one narrow pain point in under two days.",
      "Open an issue list with five small improvements and invite feedback."
    ]
  },
  {
    label: "Privacy and safety",
    keywords: ["privacy", "safe", "security", "consent", "data", "pdpa", "creepy", "guardrail", "ส่วนตัว", "ปลอดภัย", "ข้อมูล"],
    experiments: [
      "Write a one-page privacy boundary for the idea before adding features.",
      "Design the flow so raw personal text can be cleared in one action."
    ]
  },
  {
    label: "Creative direction",
    keywords: ["create", "music", "write", "design", "story", "creative", "art", "content", "เพลง", "เขียน", "ออกแบบ", "สร้าง"],
    experiments: [
      "Make three small artifacts in different styles and notice which one gives energy.",
      "Collect ten examples of work you wish you had made and look for patterns."
    ]
  },
  {
    label: "Career change",
    keywords: ["career", "job", "work", "deadline", "manager", "business", "resume", "interview", "งาน", "อาชีพ", "บริษัท", "เงินเดือน"],
    experiments: [
      "List three roles that use your current strengths in a healthier context.",
      "Talk to one person in a possible field and ask what a normal week feels like."
    ]
  }
];

const values = [
  { text: "Autonomy may matter when the notes mention control, freedom, or choosing your own direction.", keys: ["freedom", "control", "choice", "own", "independent", "อิสระ", "เลือก", "ตัวเอง"] },
  { text: "Contribution may matter when the notes return to helping, teaching, or building public value.", keys: ["help", "useful", "community", "teach", "public", "ช่วย", "ประโยชน์", "สังคม"] },
  { text: "Craft may matter when the notes mention quality, design, structure, or making something better.", keys: ["quality", "design", "better", "craft", "improve", "polish", "คุณภาพ", "พัฒนา"] },
  { text: "Clarity may matter when the notes focus on explaining, mapping, simplifying, or understanding.", keys: ["explain", "simple", "understand", "map", "clarity", "ชัด", "เข้าใจ", "อธิบาย"] }
];

const strengths = [
  { text: "Pattern noticing: you may be good at seeing repeated signals across messy information.", keys: ["pattern", "signal", "notes", "collect", "map", "สังเกต", "ข้อมูล", "รวบรวม"] },
  { text: "Translation: you may be good at turning complex ideas into language people can use.", keys: ["explain", "simple", "teach", "guide", "อธิบาย", "ง่าย", "สอน"] },
  { text: "Prototyping: you may be good at turning vague ideas into small working tests.", keys: ["build", "prototype", "tool", "mvp", "ทดลอง", "สร้าง", "เครื่องมือ"] },
  { text: "Careful judgment: you may naturally notice ethical, privacy, or misuse risks.", keys: ["privacy", "safe", "risk", "pdpa", "creepy", "ปลอดภัย", "เสี่ยง"] }
];

function normalize(text) {
  return text.toLowerCase();
}

function countMatches(text, keywords) {
  return keywords.reduce((total, keyword) => total + (text.includes(keyword.toLowerCase()) ? 1 : 0), 0);
}

function uniqueTop(items, text, fallbackCount = 3) {
  const scored = items
    .map((item) => ({ ...item, score: countMatches(text, item.keywords || item.keys) }))
    .sort((a, b) => b.score - a.score);

  const matched = scored.filter((item) => item.score > 0);
  return (matched.length ? matched : scored).slice(0, fallbackCount);
}

function getEnergy(text) {
  const drainWords = ["drained", "tired", "burnout", "deadline", "status", "stuck", "unhappy", "เหนื่อย", "หมดไฟ", "ไม่มีความสุข", "ตัน"];
  const aliveWords = ["alive", "energy", "enjoy", "curious", "excited", "meaning", "useful", "สนุก", "มีพลัง", "อยาก", "ชอบ"];
  const drains = drainWords.filter((word) => text.includes(word));
  const alive = aliveWords.filter((word) => text.includes(word));

  if (alive.length > drains.length) {
    return "The text has stronger signals around curiosity and energy than avoidance. Use that momentum to design one small experiment this week.";
  }

  if (drains.length > alive.length) {
    return "The text contains friction or drain signals. Treat those as design constraints: the next step should be small, reversible, and lower-pressure.";
  }

  return "The text shows a mixed signal. A useful next step is to compare what gives energy with what creates resistance, then test one direction lightly.";
}

function renderList(node, items) {
  node.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item.text;
    node.appendChild(li);
  });
}

function renderChips(node, items) {
  node.innerHTML = "";
  items.forEach((item) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = item.label;
    node.appendChild(chip);
  });
}

function renderExperiments(node, selectedThemes) {
  node.innerHTML = "";
  const experiments = selectedThemes.flatMap((theme) => theme.experiments).slice(0, 4);
  experiments.forEach((experiment, index) => {
    const card = document.createElement("div");
    card.className = "experiment";

    const title = document.createElement("strong");
    title.textContent = `Experiment ${index + 1}`;

    const body = document.createElement("span");
    body.textContent = experiment;

    card.append(title, body);
    node.appendChild(card);
  });
}

function analyze() {
  const raw = input.value.trim();
  const text = normalize(raw);

  if (!raw) {
    input.focus();
    return;
  }

  const wordCount = raw.split(/\s+/).filter(Boolean).length;
  const score = Math.max(10, Math.min(99, Math.round(wordCount * 1.6)));
  const selectedThemes = uniqueTop(themes, text, 4);
  const selectedValues = uniqueTop(values, text, 3);
  const selectedStrengths = uniqueTop(strengths, text, 3);

  resultTitle.textContent = "Signal map";
  signalScore.textContent = String(score);
  renderChips(interestList, selectedThemes);
  renderList(valueList, selectedValues);
  energySummary.textContent = getEnergy(text);
  renderList(strengthList, selectedStrengths);
  renderExperiments(experimentList, selectedThemes);

  emptyState.classList.add("hidden");
  report.classList.remove("hidden");
}

analyzeButton.addEventListener("click", analyze);

sampleButton.addEventListener("click", () => {
  input.value = sampleText;
  analyze();
});

clearButton.addEventListener("click", () => {
  input.value = "";
  resultTitle.textContent = "Waiting for signal";
  signalScore.textContent = "0";
  report.classList.add("hidden");
  emptyState.classList.remove("hidden");
  input.focus();
});
