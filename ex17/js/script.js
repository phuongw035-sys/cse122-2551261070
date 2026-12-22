(() => {
  const form = document.getElementById("register-form");
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirm-password");
  const formStatus = document.getElementById("form-status");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldState(inputEl, msgEl, isValid, message) {
    inputEl.classList.remove("ok", "loi");
    msgEl.classList.remove("ok", "loi");

    if (isValid) {
      inputEl.classList.add("ok");
      msgEl.classList.add("ok");
      msgEl.textContent = "✓ Hợp lệ";
    } else {
      inputEl.classList.add("loi");
      msgEl.classList.add("loi");
      msgEl.textContent = `✗ ${message}`;
    }

    return isValid;
  }

  function validateFullName() {
    const value = fullNameInput.value.trim();
    const msgEl = document.getElementById("full-name-msg");

    if (!value) {
      return setFieldState(
        fullNameInput,
        msgEl,
        false,
        "Họ và tên không được để trống",
      );
    }
    if (value.length < 2) {
      return setFieldState(
        fullNameInput,
        msgEl,
        false,
        "Họ và tên phải có ít nhất 2 ký tự",
      );
    }
    return setFieldState(fullNameInput, msgEl, true);
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const msgEl = document.getElementById("email-msg");

    if (!value) {
      return setFieldState(
        emailInput,
        msgEl,
        false,
        "Email không được để trống",
      );
    }
    if (value.includes("@") && !value.split("@")[1]?.includes(".")) {
      return setFieldState(
        emailInput,
        msgEl,
        false,
        "Email không hợp lệ (thiếu tên miền)",
      );
    }
    if (!emailPattern.test(value)) {
      return setFieldState(
        emailInput,
        msgEl,
        false,
        "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)",
      );
    }
    return setFieldState(emailInput, msgEl, true);
  }

  function validatePassword() {
    const value = passwordInput.value;
    const msgEl = document.getElementById("password-msg");

    if (value.length < 6) {
      return setFieldState(
        passwordInput,
        msgEl,
        false,
        "Mật khẩu phải có ít nhất 6 ký tự",
      );
    }
    return setFieldState(passwordInput, msgEl, true);
  }

  function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    const msgEl = document.getElementById("confirm-password-msg");

    if (!value) {
      return setFieldState(
        confirmPasswordInput,
        msgEl,
        false,
        "Vui lòng xác nhận mật khẩu",
      );
    }
    if (value !== passwordInput.value) {
      return setFieldState(
        confirmPasswordInput,
        msgEl,
        false,
        "Mật khẩu xác nhận không khớp",
      );
    }
    return setFieldState(confirmPasswordInput, msgEl, true);
  }

  const validatorMap = new Map([
    [fullNameInput, validateFullName],
    [emailInput, validateEmail],
    [passwordInput, validatePassword],
    [confirmPasswordInput, validateConfirmPassword],
  ]);

  form.addEventListener("input", (event) => {
    const validate = validatorMap.get(event.target);
    if (!validate) {
      return;
    }

    formStatus.textContent = "";
    validate();

    // Re-check confirm password live when password changes if already touched
    if (
      event.target === passwordInput &&
      (confirmPasswordInput.value.length > 0 ||
        confirmPasswordInput.classList.contains("loi") ||
        confirmPasswordInput.classList.contains("ok"))
    ) {
      validateConfirmPassword();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    let allValid = true;

    validatorMap.forEach((validate, input) => {
      const ok = validate();
      if (!ok) {
        allValid = false;
        if (!firstInvalid) {
          firstInvalid = input;
        }
      }
    });

    if (!allValid) {
      formStatus.textContent = "";
      firstInvalid.focus();
      return;
    }

    formStatus.textContent = "✓ Đăng ký tài khoản thành công!";
  });
})();
