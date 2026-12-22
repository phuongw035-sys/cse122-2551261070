# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex17/`

## Yêu cầu đề bài

Xây dựng trang `index.html` gồm biểu mẫu **“Đăng ký tài khoản”** bằng HTML5, CSS3 và JavaScript (không sử dụng ảnh ngoài) với 4 trường dữ liệu:

1. **Họ và tên:** Không được để trống (tối thiểu 2 ký tự).
2. **Email:** Phải đúng định dạng địa chỉ thư điện tử chuẩn (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
3. **Mật khẩu:** Phải có ít nhất 6 ký tự.
4. **Xác nhận mật khẩu:** Phải không rỗng và khớp chính xác với ô **Mật khẩu** ở trên.

Yêu cầu phản hồi trực quan:

- **Khung biểu mẫu (`<form class="the-dk">`):** Rộng `560px`, viền `#fed7aa`, bo góc `12px`, nền `#FFFFFF` đặt trên nền trang `#fff7ed`.
- **Ô nhập trạng thái lỗi (`input.loi`):** Viền `2px solid #dc2626`, nền `#fef2f2`, kết hợp `<div class="tb loi">` chữ `#dc2626` hiển thị `✗ [Lý do lỗi cụ thể]`.
- **Ô nhập trạng thái đúng (`input.ok`):** Viền `2px solid #16a34a`, nền `#ffffff`, kết hợp `<div class="tb ok">` chữ `#16a34a` hiển thị `✓ Hợp lệ`.
- **Nút Đăng ký (`<button type="submit">`):** Nền `#c2410c`, chữ `#FFFFFF`, rộng `100%`, bo góc `8px`.
- Kiểm tra ngay khi bấm nút **Đăng ký** và cả khi người dùng gõ sửa (`input` event).

## Cấu trúc thư mục

```text
ex17/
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
   cd cse122-2551261070/ex17
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 17](../assets/ex17-demo.png)
