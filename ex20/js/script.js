document.addEventListener("DOMContentLoaded", () => {
  const previewImage = document.getElementById("preview-image");
  const buttonBar = document.querySelector(".thanh-nut");
  const buttons = buttonBar ? buttonBar.querySelectorAll(".effect-btn") : [];

  if (!previewImage || !buttonBar || buttons.length === 0) {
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

  buttonBar.addEventListener("click", (event) => {
    const button = event.target.closest(".effect-btn");
    if (!button || !buttonBar.contains(button)) {
      return;
    }
    applyEffect(button);
  });
});
