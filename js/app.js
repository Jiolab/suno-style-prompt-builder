const state = {}; // { categoryId: Set<string> または string }
const optionsPanel = document.getElementById("optionsPanel");
const promptOutput = document.getElementById("promptOutput");
const copyBtn = document.getElementById("copyBtn");
const resetBtn = document.getElementById("resetBtn");
const copyStatus = document.getElementById("copyStatus");

function initState() {
  CATEGORIES.forEach((cat) => {
    state[cat.id] = cat.multi ? new Set() : null;
  });
}

function renderCategory(cat) {
  const section = document.createElement("div");
  section.className = "category";

  const heading = document.createElement("h3");
  heading.textContent = cat.label;
  section.appendChild(heading);

  const chipList = document.createElement("div");
  chipList.className = "chip-list";

  cat.options.forEach((opt) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = opt;
    chip.dataset.value = opt;
    chip.addEventListener("click", () => toggleOption(cat, opt, chip));
    chipList.appendChild(chip);
  });

  section.appendChild(chipList);

  // 自由入力欄（カテゴリごとの追加キーワード）
  const customInput = document.createElement("input");
  customInput.type = "text";
  customInput.className = "custom-input";
  customInput.placeholder = `${cat.label}に自由入力を追加`;
  customInput.addEventListener("input", () => {
    state[cat.id + "_custom"] = customInput.value.trim();
    updatePrompt();
  });
  section.appendChild(customInput);

  return section;
}

function toggleOption(cat, value, chip) {
  if (cat.multi) {
    const set = state[cat.id];
    if (set.has(value)) {
      set.delete(value);
      chip.classList.remove("selected");
    } else {
      set.add(value);
      chip.classList.add("selected");
    }
  } else {
    const isAlreadySelected = state[cat.id] === value;
    // 同カテゴリ内の他chipの選択を解除
    chip.parentElement.querySelectorAll(".chip").forEach((c) => c.classList.remove("selected"));
    if (isAlreadySelected) {
      state[cat.id] = null;
    } else {
      state[cat.id] = value;
      chip.classList.add("selected");
    }
  }
  updatePrompt();
}

function buildPromptText() {
  const parts = [];

  CATEGORIES.forEach((cat) => {
    const value = state[cat.id];
    if (cat.multi) {
      if (value && value.size > 0) {
        parts.push(...Array.from(value));
      }
    } else if (value) {
      parts.push(value);
    }
    const custom = state[cat.id + "_custom"];
    if (custom) {
      parts.push(custom);
    }
  });

  return parts.join(", ");
}

function updatePrompt() {
  promptOutput.value = buildPromptText();
}

function resetAll() {
  initState();
  optionsPanel.querySelectorAll(".chip.selected").forEach((c) => c.classList.remove("selected"));
  optionsPanel.querySelectorAll(".custom-input").forEach((i) => (i.value = ""));
  updatePrompt();
  copyStatus.textContent = "";
}

async function copyPrompt() {
  const text = promptOutput.value;
  if (!text) return;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      promptOutput.select();
      document.execCommand("copy");
    }
    copyStatus.textContent = "コピーしました";
  } catch (err) {
    promptOutput.select();
    const ok = document.execCommand("copy");
    copyStatus.textContent = ok ? "コピーしました" : "コピーに失敗しました";
  }
  setTimeout(() => (copyStatus.textContent = ""), 2000);
}

function init() {
  initState();
  CATEGORIES.forEach((cat) => {
    optionsPanel.appendChild(renderCategory(cat));
  });
  copyBtn.addEventListener("click", copyPrompt);
  resetBtn.addEventListener("click", resetAll);
}

init();
