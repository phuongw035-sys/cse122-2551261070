const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");

if (form && resultBox) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const skillInput = form.querySelector('input[name="kn"]:checked');
    const kyNang = skillInput ? skillInput.value : "";

    resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    resultBox.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    resultBox.classList.add("d-none");
    resultBox.textContent = "";
  });
}
