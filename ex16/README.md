# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex16/`

## Yêu cầu đề bài

Xây dựng trang `index.html` ứng dụng **Danh sách việc cần làm (To-do App)** bằng HTML5, CSS3 và JavaScript (không sử dụng ảnh ngoài):

- **Khung ứng dụng (`<article class="ung-dung">`):** Rộng `600px`, nền `#FFFFFF`, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- **Phần đầu (`<header>`):** Nền tím đậm (`#6d28d9`), chữ trắng, `padding: 18px 24px`, tiêu đề *“Danh sách việc cần làm”* và mô tả phụ.
- **Thanh nhập công việc mới (`<form class="thanh-nhap">`):** Gồm ô `<input>` (`flex: 1`) và nút **“Thêm”** (`#6d28d9`), hỗ trợ thêm việc khi bấm nút hoặc nhấn phím `Enter` và tự động xóa trắng ô nhập.
- **Danh sách công việc (`<ul>`):** Mỗi mục `<li>` có viền dưới `1px dashed #ede9fe`, gồm:
  - Ô đánh dấu vuông bo góc (`.o-kiem`) bên trái + tên công việc (`.ten-viec`) ở giữa: bấm vào dòng hoặc ô vuông để bật/tắt trạng thái hoàn thành (`.done`: `.o-kiem` tô nền `#6d28d9`, `.ten-viec` có `text-decoration: line-through` và màu `#9ca3af`).
  - Nút **“Xoá”** (`<button class="nut-xoa">`, nền `#fde2e2`, chữ `#b91c1c`, `border-radius: 6px`, `padding: 5px 12px`) bên phải để xóa công việc khỏi danh sách.
- **Chân danh sách (`.chan-trang`):** Tự động cập nhật dòng thống kê *“Còn X việc chưa hoàn thành”* sau mỗi thao tác thêm, xóa hoặc đánh dấu.

## Cấu trúc thư mục

```text
ex16/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục dự án:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070
   ```
2. Mở tệp `ex16/index.html` trực tiếp bằng trình duyệt web hoặc khởi chạy nhanh với **Live Server** trong VS Code:
   ```bash
   # Hoặc mở nhanh trên Windows
   start ex16/index.html
   ```

## Demo giao diện

![Demo Bài 16](../assets/ex16-demo.png)
