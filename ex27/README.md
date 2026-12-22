# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex27/`

## Yêu cầu đề bài

Thiết kế trang *“Danh lam thắng cảnh”* kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JavaScript nạp dạng `type="module"`):

- **Lưới 3 thẻ địa danh (`.row.g-7`):** Mỗi cột dùng `sm:col-6 lg:col-4`, thẻ `.card.h-100.shadow-sm` gồm ảnh `.card-img-top` cao `175px` (`object-fit: cover` trong `css/style.css`), tiêu đề `h5.card-title`, mô tả `p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` (*“Chi tiết”*) gắn `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title` và `data-info`.
- **Khối Câu hỏi thường gặp (`div.accordion.theme-primary#ac`):** Đặt bên dưới lưới thẻ (`.mt-7.shadow-sm`), gồm 2 mục `<details class="accordion-item" name="ac">` (*“Kinh nghiệm du lịch”* mặc định `open` và *“Chi phí dự kiến”* mặc định đóng).
- **Hộp thoại chi tiết (`<dialog class="dialog" id="md">`):** Gồm `.dialog-header` (`#mdTitle`, `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` (nút *“Đóng”* `data-bs-dismiss="dialog"`). Lắng nghe sự kiện `show.bs.dialog` trên `#md` để cập nhật nội dung từ `event.relatedTarget`.

## Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex27
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 27](../assets/ex27-demo.png)
