const THEME_STORAGE_KEY = "ex22-theme";
const toggleButton = document.getElementById("theme-toggle");
const statusText = document.getElementById("theme-status");

function getSavedThemeIsDark() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return document.body.classList.contains("toi");
}

function saveTheme(isDark) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

function updateThemeUI(isDark) {
  document.body.classList.toggle("toi", isDark);
  document.body.classList.toggle("sang", !isDark);

  if (toggleButton) {
    toggleButton.setAttribute("aria-checked", String(isDark));
  }

  if (statusText) {
    statusText.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }
}

updateThemeUI(getSavedThemeIsDark());

if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("toi");
    const nextIsDark = !isCurrentlyDark;
    updateThemeUI(nextIsDark);
    saveTheme(nextIsDark);
  });
}
