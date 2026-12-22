# Bài 30: Bảng điều khiển quản trị Admin Dashboard

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex30/`

## Yêu cầu đề bài

Sử dụng **Bootstrap 6.0.0-alpha.2** (nạp CSS và JS dạng module ES từ CDN kết hợp `css/style.css`) để thiết kế giao diện *“Bảng điều khiển quản trị – CSE.TLU Admin”* toàn màn hình:

- **Khung toàn màn hình (`body.bg-1`):** Dùng `.container-fluid.px-0 > .row.g-0.min-vh-100` để sidebar và khu vực nội dung dính sát nhau, cao tối thiểu `100vh`.
- **Thanh bên trái (`aside.sidebar.bg-inverse.fg-white.p-5`, rộng `230px`):** Tiêu đề `CSE.TLU Admin` (`h5.fw-bold.border-bottom.pb-3`) và menu dọc `ul.nav.flex-column.gap-1.mt-5` gồm `Tổng quan` (đang chọn với `.active.bg-primary.fg-white.rounded` và `aria-current="page"`), `Sinh viên`, `Bài tập`, `Báo cáo` (`.fg-white.fg-opacity-50`).
- **Khu vực nội dung chính (`main.col.p-7`):**
  - **Thanh tiêu đề đầu trang:** Tiêu đề `Bảng điều khiển học phần Web` bên trái và nút `+ Thêm bài tập` (`.btn-solid.theme-primary.btn-sm`) bên phải.
  - **Hàng 4 thẻ chỉ số thống kê (`.row.g-5.mb-7`, mỗi cột `.md:col-3`):** `Sinh viên` (`128`, `80%`), `Đã nộp` (`96`, `75%`), `Chưa nộp` (`32`, `25%`), `Điểm TB` (`7.8`, `78%`) với thanh tiến độ cao `6px` (`.progress > .progress-bar.theme-*`).
  - **Khối Tiến độ theo chương (`.card.shadow-sm.border-0`):** Danh sách `ul.list-group.list-group-flush` gồm 4 chương kèm huy hiệu `.badge.theme-*` (`Hoàn thành 100%`, `Đang học 85%`, `Đang học 70%`, `Mới mở 50%`).

## Cấu trúc thư mục

```text
ex30/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex30
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 30](../assets/ex30-demo.png)
