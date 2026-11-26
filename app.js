const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
const themeToggle = document.getElementById("theme-toggle");
const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() {
  return systemDarkQuery.matches ? "dark" : "light";
}

function getRenderedScheme() {
  const current = metaColorScheme?.content;
  if (current === "light" || current === "dark") {
    return current;
  }
  return getSystemScheme();
}

function applyScheme(value) {
  if (!metaColorScheme) return;
  metaColorScheme.content = value === "light" || value === "dark" ? value : "light dark";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const target = getRenderedScheme() === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        applyScheme("light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        applyScheme(target);
      }
    } catch (_) {
      applyScheme(target === system ? "light dark" : target);
    }
  });
}

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    applyScheme(event.newValue ?? "light dark");
  }
});

const counterBtn = document.getElementById("counter-btn");
const resetBtn = document.getElementById("reset-btn");
const counterValue = document.getElementById("counter-value");
let count = 0;

if (counterBtn && counterValue) {
  counterBtn.addEventListener("click", () => {
    count += 1;
    counterValue.textContent = String(count);
  });
}

if (resetBtn && counterValue) {
  resetBtn.addEventListener("click", () => {
    count = 0;
    counterValue.textContent = "0";
  });
}
