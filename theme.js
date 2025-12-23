const themes = ["light", "dark", "premium"];
let currentThemeIndex = 0;

const body = document.body;
const toggleBtn = document.querySelector(".theme-toggle");

// Carrega tema salvo
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  body.classList.add(`theme-${savedTheme}`);
  currentThemeIndex = themes.indexOf(savedTheme);
}

// Aplica dark automático se não houver tema salvo
if (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches) {
  body.classList.add("theme-dark");
  currentThemeIndex = 1;
}

// Toggle manual
toggleBtn.addEventListener("click", () => {
  body.classList.remove(
    "theme-light",
    "theme-dark",
    "theme-premium"
  );

  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  const nextTheme = themes[currentThemeIndex];

  body.classList.add(`theme-${nextTheme}`);
  localStorage.setItem("theme", nextTheme);
});
