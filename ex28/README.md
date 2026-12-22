# Bài 28: Trình chiếu ảnh Carousel & Tabs

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex28/`

## Yêu cầu đề bài

Thiết kế trang giới thiệu hành trình du lịch *“Khám phá điểm đến”* kết hợp **Carousel** và **Nav Pills / Tab Content** của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JavaScript nạp dạng `type="module"`):

- **Bố cục tổng thể:** Nền trang `.bg-1`, `.container` giới hạn `max-width: 900px` trong `css/style.css`, tiêu đề `h1` *“Khám phá điểm đến”* căn giữa (`.text-center.fg-primary.fw-bold`).
- **Bộ trình chiếu ảnh (`div#trinh.carousel.carousel-overlay.slide`):** Bo góc, cắt tràn, đổ bóng (`.rounded.overflow-hidden.shadow`) và tự chạy (`data-bs-autoplay="true"`). Khối `.carousel-inner` gồm 3 `.carousel-item.position-relative` (ảnh `img.d-block.w-100` cao `360px`, `object-fit: cover`) với hộp chú thích `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` và hàng điều khiển `.carousel-overlay-controls` (nút lùi, 3 chỉ mục `.carousel-indicators`, nút tiến).
- **Thanh chuyển đổi 3 Tab (`ul.nav.nav-pills` + `.tab-content`):** Bọc `ul.nav.nav-pills` trong `div.d-flex.justify-content-center.mt-9` với 3 nút `button.nav-link` (`data-bs-toggle="tab"`, `data-bs-target` trỏ tới `#t1`, `#t2`, `#t3`: *Giới thiệu*, *Lịch trình*, *Chi phí*). Khung nội dung `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `.tab-pane`.

## Cấu trúc thư mục

```text
ex28/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex28
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 28](../assets/ex28-demo.png)
