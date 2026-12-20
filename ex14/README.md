# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex14/`

## Yêu cầu đề bài

Xây dựng trang `index.html` giới thiệu **6 kỳ quan thiên nhiên Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha):

- **Dải tiêu đề (`<header>`):** Nền xanh lá cây đậm (`#2E7D32`), tiêu đề chữ vàng tươi (`#FFEB3B`), căn giữa (`text-align: center; padding: 18px;`).
- **Đoạn dẫn nhập (`<p class="dan-nhap">`):** Chữ xanh đậm (`#1b5e20`), in nghiêng (`font-style: italic`), `padding: 14px 24px;`, có đường kẻ ngăn cách bên dưới (`#e0e6df`).
- **Lưới 6 kỳ quan (`<div class="luoi-ky-quan">`):** Bố cục CSS Grid 3 cột × 2 hàng (`repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px;`), tự động co giãn responsive trên màn hình nhỏ.
- **Mỗi thẻ kỳ quan (`<article class="the">`):** Viền `1px solid #e0e6df`, bo góc `8px`; ảnh cao `150px` (`object-fit: cover`) kèm viền đáy `3px solid #2E7D32`, tiêu đề đánh số `1.` đến `6.` và đoạn mô tả.
- **Xử lý JavaScript (`js/script.js`):** Kết xuất động 6 thẻ kỳ quan vào DOM từ mảng dữ liệu đối tượng `WONDERS`.

## Cấu trúc thư mục

```text
ex14/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục `ex14/` bằng trình duyệt web hoặc sử dụng extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 14](../assets/ex14-demo.png)
