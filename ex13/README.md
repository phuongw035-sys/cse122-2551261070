# Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`)

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex13/`

## Yêu cầu đề bài

Xây dựng trang `index.html` hiển thị đồng hồ điện tử thời gian thực theo định dạng `hh:mm:ss` kèm lời chào theo giờ hệ thống:

- **Khung đồng hồ nền đen (`#000000`):** Hiển thị 6 chữ số (2 chữ số Giờ, 2 chữ số Phút, 2 chữ số Giây) bằng các tệp ảnh `images/00.gif` đến `images/09.gif`, ngăn cách bởi 2 ảnh dấu hai chấm nhấp nháy `images/haicham.gif`.
- **Xử lý JavaScript (`js/script.js`):** Tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`) để ánh xạ sang ảnh tương ứng, kết hợp `setInterval(capNhat, 1000)` để đồng hồ tự động cập nhật mỗi giây.
- **Khung lời chào:** Hiển thị lời chào theo giờ hệ thống (`Chào buổi sáng`, `Chào buổi trưa`, `Chào buổi chiều`, `Chào buổi tối`) trong thẻ nền trắng bo góc trên nền xám.

## Cấu trúc thư mục

```text
ex13/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục `ex13/` bằng trình duyệt web hoặc sử dụng extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 13](../assets/ex13-demo.png)
