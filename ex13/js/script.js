function layLoiChao(gio) {
  if (gio >= 5 && gio < 11) {
    return "Chào buổi sáng";
  }
  if (gio >= 11 && gio < 13) {
    return "Chào buổi trưa";
  }
  if (gio >= 13 && gio < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function capNhatChuSo(elementId, chuSo, nhan) {
  const img = document.getElementById(elementId);
  if (!img) {
    return;
  }
  img.src = `images/0${chuSo}.gif`;
  img.alt = `${nhan}: ${chuSo}`;
}

function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const gioChuc = Math.floor(gio / 10);
  const gioDonVi = gio % 10;
  const phutChuc = Math.floor(phut / 10);
  const phutDonVi = phut % 10;
  const giayChuc = Math.floor(giay / 10);
  const giayDonVi = giay % 10;

  capNhatChuSo("hour-tens", gioChuc, "Chữ số hàng chục giờ");
  capNhatChuSo("hour-ones", gioDonVi, "Chữ số hàng đơn vị giờ");
  capNhatChuSo("minute-tens", phutChuc, "Chữ số hàng chục phút");
  capNhatChuSo("minute-ones", phutDonVi, "Chữ số hàng đơn vị phút");
  capNhatChuSo("second-tens", giayChuc, "Chữ số hàng chục giây");
  capNhatChuSo("second-ones", giayDonVi, "Chữ số hàng đơn vị giây");

  const greetingEl = document.getElementById("greeting-text");
  if (greetingEl) {
    greetingEl.textContent = layLoiChao(gio);
  }
}

capNhat();
setInterval(capNhat, 1000);
