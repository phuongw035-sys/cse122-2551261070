const toggleButton = document.getElementById("theme-toggle");
const statusText = document.getElementById("theme-status");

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

if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("toi");
    updateThemeUI(!isCurrentlyDark);
  });
}
