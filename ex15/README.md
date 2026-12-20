# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex15/`

## Yêu cầu đề bài

Xây dựng trang `index.html` mô phỏng một **máy tính bỏ túi (Calculator)** hoạt động thực tế (không sử dụng ảnh ngoài):

- **Vỏ máy tính (`<div class="may-tinh">`):** Rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng sâu `0 20px 50px rgba(0, 0, 0, 0.5)`.
- **Màn hình hiển thị (`.man-hinh`):** Nền xanh rêu tối (`#022c22`), chữ xanh lá sáng (`#4ade80`), phông monospace, căn phải, gồm 2 dòng:
  - Dòng trên (`.phep-tinh`): hiển thị biểu thức đang nhập (ví dụ `12+8×3`).
  - Dòng dưới (`.ket-qua`): hiển thị kết quả cỡ lớn `34px` (ví dụ `36`).
- **Bàn phím lưới 4 cột × 5 hàng (`grid-template-columns: repeat(4, 1fr)`):**
  - Các nút số `0–9` và dấu `.` (nền xám xanh `#25313f`), trong đó nút `0` kéo dài 2 cột (`grid-column: span 2`).
  - Các nút phép tính `+`, `−`, `×`, `÷`, `%`, `( )` (nền xanh dương `#0d6efd`).
  - Nút `C` xóa sạch màn hình (nền đỏ `#dc2626`) và nút `=` tính kết quả (nền xanh lá `#16a34a`).
- **Xử lý JavaScript (`js/script.js`):** Lắng nghe sự kiện bấm nút và bàn phím, phân tích và tính giá trị biểu thức toán học an toàn (recursive descent parser, không dùng `eval`), xử lý lỗi chia cho `0`.

## Cấu trúc thư mục

```text
ex15/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục `ex15/` bằng trình duyệt web hoặc sử dụng extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 15](../assets/ex15-demo.png)
