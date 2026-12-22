# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex19/`

## Yêu cầu đề bài

Xây dựng trang `index.html` giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** với các đặc tả giao diện:

- **Bố cục 2 cột** ảnh trái – chữ phải (`300px 1fr`) bằng CSS Grid, tự động chuyển 1 cột trên màn hình nhỏ.
- **Cột trái (`300px`):** Hiển thị ảnh `images/muine.jpg`, bo góc `8px` và có bóng đổ (`box-shadow`).
- **Cột phải:**
  - Tiêu đề `Mũi Né – Huyền bí và quyến rũ` màu vàng đồng (`#C9A227`), cỡ `28px`, có hiệu ứng bóng đổ nổi khối (`text-shadow`).
  - Khung nội dung viền nét đứt màu cam (`2px dashed #E07B00`), bo góc `8px`, chứa 2 đoạn văn giới thiệu Phan Thiết và bờ biển Hòn Rơm, làm nổi bật từ khóa địa danh (`Phan Thiết`, `Hòn Rơm`).

## Cấu trúc thư mục

```text
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex19
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Kỹ thuật CSS nổi bật

```css
/* Bố cục 2 cột ảnh trái - chữ phải */
.container {
  max-width: 920px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 28px;
  align-items: start;
}

/* Tiêu đề vàng đồng có bóng đổ kép */
.right-col h1 {
  color: var(--color-title);
  font-size: 28px;
  text-shadow:
    1px 1px 0 var(--color-title-shadow),
    2px 3px 5px rgba(0, 0, 0, 0.25);
}

/* Khung nội dung viền nét đứt */
.content-box {
  border: 2px dashed var(--color-accent);
  border-radius: 8px;
  padding: 16px 20px;
}
```

## Demo giao diện

![Demo Bài 19](../assets/ex19-demo.png)
