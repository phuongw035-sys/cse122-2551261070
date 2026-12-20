# Bài 25: Trang du lịch với Navbar & Grid

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex25/`

## Yêu cầu đề bài

Sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JS nạp dạng `type="module"`) để thiết kế trang chủ giới thiệu các điểm đến du lịch của **CSE.TLU Travel**:

- **Thanh điều hướng (`.navbar`):** Dùng `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` chứa `.container`, thương hiệu `.navbar-brand.fw-bold` (`CSE.TLU Travel`), nút thu gọn `button.btn-icon.navbar-toggler` (`data-bs-toggle="drawer"`, `data-bs-target="#menu"`) và `<dialog class="drawer drawer-end" id="menu">` chứa `ul.nav.navbar-nav.ms-auto` gồm 3 mục: `Trang chủ`, `Điểm đến`, `Liên hệ`.
- **Khối tiêu đề mở đầu (Hero Banner):** Đặt trong `.container.py-7`, khối `.p-7.mb-7.bg-white.rounded-5.shadow-sm` gồm tiêu đề `h1.fs-3xl.fw-bold` *“Khám phá Việt Nam”* và mô tả `p.fg-3.mb-0` *“Giao diện sử dụng Bootstrap Navbar và Grid 12 cột”*.
- **Lưới 3 địa danh (`.row.g-7` + `.md:col-4`):** Ba thẻ `.card.h-100.shadow-sm` đồng chiều cao hiển thị ảnh `.card-img-top` (`height: 180px; object-fit: cover;`), tiêu đề `h5.card-title`, mô tả `p.card-text.fg-3` và nút `a.btn.btn-outline.theme-primary.btn-sm.align-self-start` *“Xem thêm”*:
  - **Vịnh Hạ Long** (`images/1-vinh-ha-long.jpg`)
  - **Thác Bản Giốc** (`images/3-thac-ban-gioc.jpg`)
  - **Đỉnh Fansipan** (`images/4-fansipan.jpg`)
- **Chân trang (`<footer>`):** Nền tối `.bg-black.fg-white.text-center.py-5.mt-7` hiển thị `© 2026 CSE.TLU - Bootstrap 6`.

## Cấu trúc thư mục

```text
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Cách chạy

Mở trực tiếp tệp `index.html` trong thư mục `ex25/` bằng trình duyệt web hoặc sử dụng extension **Live Server** trong VS Code.

> Dự án HTML/CSS tĩnh sử dụng Bootstrap 6 qua CDN, không dùng `npm` hay `package.json`.

## Demo giao diện

![Demo Bài 25](../assets/ex25-demo.png)
