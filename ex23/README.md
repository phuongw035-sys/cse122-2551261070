# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex23/`

## Yêu cầu đề bài

Xây dựng trang `index.html` hiển thị **Thư viện ảnh — Hiệu ứng Hover** gồm 6 bức ảnh danh thắng Việt Nam xếp trên lưới 3 cột (`grid-template-columns: repeat(3, 1fr)`):

- **Ô ảnh (`.o-anh`):** Bo góc `12px`, đổ bóng mềm, cắt tràn khung bằng `overflow: hidden`, bên trong có thẻ `<img>` cao `180px` (`object-fit: cover`).
- **Hiệu ứng Hover Zoom:** Phóng to ảnh mượt mà khi rê chuột (`.o-anh:hover img { transform: scale(1.12); }`).
- **Lớp phủ tên địa danh (`.lop-phu`):** Đặt ở đáy mỗi ô ảnh bằng `position: absolute`, nền chuyển sắc `linear-gradient` từ trong suốt sang tối và chữ trắng hiển thị tên 6 địa danh (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*).
- **Responsive & Dark Mode:** Hỗ trợ chuyển lưới về 2 cột / 1 cột trên màn hình nhỏ và tự động thích ứng giao diện tối (`prefers-color-scheme: dark`).

## Cấu trúc thư mục

```text
ex23/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex23
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 23](../assets/ex23-demo.png)
