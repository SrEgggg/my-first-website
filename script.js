// Run interactive features once the HTML document has finished loading.
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initGreetingDemo();
  initClickCounter();
  initChecklist();
  initFooterYear();
});

/**
 * Toggle between Light and Dark themes and remember the user's choice.
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const applyTheme = (theme) => {
    if (theme === "dark") {
      document.documentElement.dataset.theme = "dark";
      toggleBtn.textContent = "Light Mode";
    } else {
      delete document.documentElement.dataset.theme;
      toggleBtn.textContent = "Dark Mode";
    }
  };

  const savedTheme = localStorage.getItem("theme");
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    const nextTheme = isDark ? "light" : "dark";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
  });
}

/**
 * Display a safe personalized greeting when the user clicks the button or presses Enter.
 */
function initGreetingDemo() {
  const nameInput = document.getElementById("name-input");
  const greetBtn = document.getElementById("greet-btn");
  const output = document.getElementById("greeting-output");
  if (!nameInput || !greetBtn || !output) return;

  const showGreeting = () => {
    const name = nameInput.value.trim();
    output.textContent = name
      ? `Hello, ${name}! Your JavaScript file is working properly.`
      : "Please enter a name first so I can greet you.";
  };

  greetBtn.addEventListener("click", showGreeting);
  nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      showGreeting();
    }
  });
}

/**
 * Simple click counter with increment and reset controls.
 */
function initClickCounter() {
  const countEl = document.getElementById("click-count");
  const incrementBtn = document.getElementById("counter-btn");
  const resetBtn = document.getElementById("reset-btn");
  if (!countEl || !incrementBtn || !resetBtn) return;

  let count = 0;

  incrementBtn.addEventListener("click", () => {
    count += 1;
    countEl.textContent = String(count);
  });

  resetBtn.addEventListener("click", () => {
    count = 0;
    countEl.textContent = "0";
  });
}

/**
 * Persist GitHub Pages checklist progress in localStorage and update the counter badge.
 */
function initChecklist() {
  const progressEl = document.getElementById("checklist-progress");
  const checkboxes = Array.from(document.querySelectorAll(".step-checkbox"));
  if (!progressEl || checkboxes.length === 0) return;

  const storageKey = "gh-pages-checklist";
  let savedState = {};
  try {
    savedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    savedState = {};
  }

  const updateProgress = () => {
    const completed = checkboxes.filter((box) => box.checked).length;
    progressEl.textContent = `${completed} / ${checkboxes.length} completed`;
  };

  checkboxes.forEach((box) => {
    const stepId = box.dataset.step;
    if (stepId && savedState[stepId]) {
      box.checked = true;
    }

    box.addEventListener("change", () => {
      if (stepId) {
        savedState[stepId] = box.checked;
        localStorage.setItem(storageKey, JSON.stringify(savedState));
      }
      updateProgress();
    });
  });

  updateProgress();
}

/**
 * Keep the footer copyright year up to date automatically.
 */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
