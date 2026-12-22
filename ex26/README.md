# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex26/`

## Yêu cầu đề bài

Sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JS nạp dạng `type="module"`) để thiết kế biểu mẫu *“Đăng ký Câu lạc bộ Lập trình Web”*:

- **Thẻ biểu mẫu (`.card.club-card.shadow-sm.mx-auto`):** Căn giữa trang với `.club-card { max-width: 720px; }`, phần đầu `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` và phần thân `.card-body.p-7`.
- **Lưới biểu mẫu (`#frmClb.row.g-5` với `data-bs-validate`):**
  - Hàng 1 (`.md:col-6`): *Họ và tên* (`#hoTen`, `required`) và *Mã sinh viên* (`#maSv`, `required`).
  - Hàng 2 (`.md:col-6`): *Email* (`#email`, `type="email"`, `required`) và *Lớp* (`<select id="lop" class="form-control">` gồm `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`).
  - Hàng 3 (`.col-12.form-group`): *Kỹ năng yêu thích* với 3 radio nằm ngang (`.d-flex.flex-wrap.gap-7`, `input.radio`): `HTML5 / CSS3` (mặc định `checked`), `JavaScript`, `Bootstrap 6`.
  - Hàng 4 (`.col-12`): *Mục tiêu tham gia* (`textarea.form-control`, `rows="3"`).
  - Hàng 5 (`.col-12.form-field`): Ô đánh dấu `input.check` (`checked`, `required`) kèm nhãn *“Tôi cam kết tham gia đầy đủ các buổi sinh hoạt CLB”*.
  - Hàng 6 (`.col-12.text-end`): Nút *“Nhập lại”* (`button.btn-solid.theme-secondary.me-3`) và *“Đăng ký ngay”* (`button.btn-solid.theme-success`).
- **Tương tác JavaScript (`js/script.js`):** Chặn tải lại trang, kiểm tra hợp lệ bằng `checkValidity()`, hiển thị thông báo `#ketQua.alert.theme-success` với nội dung `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …`, và ẩn thông báo khi bấm *“Nhập lại”*.

## Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex26
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 26](../assets/ex26-demo.png)
