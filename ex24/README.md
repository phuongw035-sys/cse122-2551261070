# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex24/`

## Yêu cầu đề bài

Xây dựng trang `index.html` hiển thị **Bảng giá khoá học** gồm 3 gói dịch vụ bằng CSS thuần:

- **Lưới 3 cột:** `grid-template-columns: repeat(3, 1fr)` giúp 3 thẻ có chiều cao bằng nhau; dùng Flexbox dọc trong thẻ và `flex: 1` cho danh sách quyền lợi để 3 nút CTA nằm thẳng hàng ở đáy.
- **Gói 1 — Starter (`CƠ BẢN`):** Giá `0 đ`, gồm *12 bài HTML/CSS*, *Video hướng dẫn*, *Hỗ trợ qua email*, nút “Bắt đầu”.
- **Gói 2 — Pro (`PHỔ BIẾN NHẤT` — `.plan.hot`):** Giá `499 k/tháng`, gồm *30 bài HTML/CSS/JS*, *Bootstrap 6*, *Chấm bài + phản hồi*, *Hỗ trợ 1-1*, nút “Đăng ký ngay” nền `#4f46e5` chữ trắng; nổi bật với viền `2px solid #4f46e5`, `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.
- **Gói 3 — Team (`NÂNG CAO`):** Giá `1.2 tr/tháng`, gồm *Mọi quyền lợi gói Pro*, *Dự án nhóm*, *Mentor riêng*, nút “Liên hệ”.
- **Responsive & Dark Mode:** Trên màn hình `<= 768px` chuyển lưới thành 1 cột và bỏ `translateY` của gói Pro; tự động thích ứng giao diện tối (`prefers-color-scheme: dark`).

## Cấu trúc thư mục

```text
ex24/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục `ex24/` bằng trình duyệt web hoặc sử dụng extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 24](../assets/ex24-demo.png)
