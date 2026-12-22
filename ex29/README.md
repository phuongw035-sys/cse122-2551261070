# Bài 29: Bảng dữ liệu sinh viên & Phân trang

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex29/`

## Yêu cầu đề bài

Thiết kế giao diện _“Bảng kết quả học tập”_ kết hợp **Tables**, **Badges** và **Pagination** của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JavaScript nạp dạng `type="module"`):

- **Bố cục tổng thể:** Nền trang `body.bg-1`, nội dung đặt trong `.container > .card.shadow-sm > .card-body.p-7`.
- **Thanh tiêu đề & huy hiệu học kỳ (`.d-flex.justify-content-between.align-items-center.mb-5`):** Bên trái là tiêu đề `h4.fw-bold.mb-0` _“Bảng kết quả học tập”_, bên phải là huy hiệu `span.badge.badge-lg.theme-primary` hiển thị _“Học kỳ 2 - 2026”_.
- **Bảng dữ liệu đáp ứng (`.table-responsive > table.table.table-striped.table-hover.align-middle`):** Đầu bảng `<thead data-bs-theme="dark">` gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) và thân bảng `tbody` hiển thị 5 sinh viên kèm huy hiệu trạng thái `.badge.theme-success` (_“Đạt”_) và `.badge.theme-warning` (_“Thi lại”_).
- **Thanh phân trang (`nav[aria-label] > ul.pagination.justify-content-center.mb-0`):** Gồm nút _Trước_ (`.page-item.disabled`), trang `1` (`.page-item.active`, `aria-current="page"`), trang `2`, trang `3` và nút _Sau_, kèm `<script type="module">` chuyển trạng thái `.active` khi bấm chọn trang.

## Cấu trúc thư mục

```text
ex29/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex29
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 29](../assets/ex29-demo.png)
