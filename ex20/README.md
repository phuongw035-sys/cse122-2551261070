# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex20/`

## Yêu cầu đề bài

Xây dựng trang `index.html` nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter & Transform** hiện đại:

- **Khung trưng bày ảnh ở giữa (`.khung-anh`):** Nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghệ thuật *“Special For You”* in nghiêng có màu vàng ánh kim chuyển sắc (`linear-gradient` kết hợp `background-clip: text`).
- **Thanh điều khiển 13 nút hiệu ứng (`.thanh-nut`):** `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave` (dùng `<svg><filter id="song">`), `Mask`, `Alpha`.
- **Tương tác:** Mặc định nút `Gray` được chọn (`grayscale(1)`). Khi bấm vào bất kỳ nút nào, nút đó sáng màu xanh (`#0d6efd`) và bức ảnh lập tức chuyển sang hiệu ứng tương ứng với chuyển động mượt (`transition`).

## Cấu trúc thư mục

```text
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── hoahong.gif
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex20
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 20](../assets/ex20-demo.png)
