# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex12/`

## Yêu cầu đề bài

Xây dựng trang `index.html` mô phỏng một **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu:

- **Khung tờ lịch ở trên (`.to-lich#ket-qua`):** Hiển thị 4 dòng căn giữa:
  - Năm (`.nam`, màu `#C62828`, cỡ `14px`)
  - Tháng (`.thang`, màu `#1565C0`, cỡ `18px`)
  - Số ngày (`.ngay`, màu `#C62828`, cỡ `52px`, in đậm)
  - Thứ trong tuần (`.thu`, màu `#1565C0`, cỡ `18px`, tính tự động bằng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`)
- **Dòng lời chào ở giữa (`.chao#loi-chao`):** Chữ nghiêng màu `#C62828`, cỡ `17px`, tự động hiển thị lời chào theo giờ thực tế (`new Date().getHours()`): *“Chào buổi sáng!”* (< 12h), *“Chào buổi chiều!”* (12h–17h), hoặc *“Chào buổi tối!”* (≥ 18h).
- **Biểu mẫu tra cứu ở dưới (`#form-lich`):** Viền `2px solid #1565C0`, bo góc `8px`, gồm 3 ô nhập số (`Ngày`, `Tháng`, `Năm`) và nút `"In lịch"`; xử lý sự kiện `submit` với `event.preventDefault()` để cập nhật tờ lịch ngay lập tức mà không tải lại trang.

## Cấu trúc thư mục

```text
ex12/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── Nen.gif
```

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục `ex12/` bằng trình duyệt web hoặc sử dụng extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 12](../assets/ex12-demo.png)
