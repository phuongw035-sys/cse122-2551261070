document.addEventListener("DOMContentLoaded", () => {
  const previewImage = document.getElementById("preview-image");
  const buttons = document.querySelectorAll(".effect-btn");

  if (!previewImage || buttons.length === 0) {
    return;
  }

  const applyEffect = (selectedButton) => {
    const effectName = selectedButton.dataset.effect;
    if (!effectName) {
      return;
    }

    buttons.forEach((button) => {
      const isActive = button === selectedButton;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    previewImage.className = `effect-target effect-${effectName}`;
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => applyEffect(button));
  });
});
