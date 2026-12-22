# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex21/`

## Yêu cầu đề bài

Xây dựng trang `index.html` chia giao diện thành 4 vùng rõ rệt bằng `grid-template-areas` thay thế cho thẻ `<frameset>` lỗi thời, kèm quy tắc `@media` gộp về 1 cột trên thiết bị di động:

- **Vùng Banner trên cùng (`grid-area: banner`):** Kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, bên trái là `images/LogoTT.gif`, bên cạnh là tiêu đề *“Hệ thống bài tập Lập trình Web”*.
- **Vùng Menu dọc bên trái (`grid-area: menu`, rộng `200px`):** Nền chuyển sắc đỏ `#C62828 → #8E0000`, gồm 4 mục liên kết: `Ngôn ngữ HTML`, `Ngôn ngữ JavaScript`, `Các đối tượng trong JavaScript`, `CSS và bố cục hiện đại`.
- **Vùng Nội dung chính ở giữa (`grid-area: main`):** Tiêu đề đỏ *“Bài tập HTML cơ bản”*, thanh chủ đề nền vàng nhạt (`Đảo chuỗi`, `Phân tích chuỗi`, `Tìm và thay thế`) và khung bài tập mẫu *“Trung Tâm Tin học – ĐH KHTN / Chào mừng các bạn đến với ngôn ngữ HTML”*.
- **Vùng Quảng cáo bên phải (`grid-area: qc`):** Hiển thị 2 ảnh `images/Qcao01.gif` và `images/Qcao02.gif`.

## Cấu trúc thư mục

```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex21
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 21](../assets/ex21-demo.png)
