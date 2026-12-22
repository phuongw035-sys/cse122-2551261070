# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Bài thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Trần Phương
- **Mã sinh viên:** `2551261070`
- **Thư mục bài làm:** `ex22/`

## Yêu cầu đề bài

Xây dựng trang `index.html` minh họa kỹ thuật chuyển đổi giao diện Sáng / Tối (Dark / Light Theme) hiện đại bằng CSS Custom Properties kết hợp JavaScript:

- **Hệ thống biến màu CSS (`:root` & `body.toi`):**
  - Chế độ Sáng (`:root`): `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
  - Chế độ Tối (`body.toi`): `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Thanh đầu trang (`.thanh-dau`):** Bên trái là tiêu đề *“Chế độ Tối / Sáng”*, bên phải là nút gạt hình viên thuốc (`.cong-gat`, `64px × 32px`) có chấm tròn trắng trượt mượt mà.
- **Nội dung minh họa:** 3 thẻ thông tin về *Biến CSS (CSS Variables)*, *Chuyển đổi bằng JavaScript*, *Chuyển màu mượt* với `transition` và dòng trạng thái hiển thị chế độ hiện tại.

## Cấu trúc thư mục

```text
ex22/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

1. Clone repository về máy và di chuyển vào thư mục bài tập:
   ```bash
   git clone https://github.com/phuongw035-sys/cse122-2551261070.git
   cd cse122-2551261070/ex22
   ```
2. Mở tệp `index.html` bằng trình duyệt web hoặc chạy qua extension **Live Server** trong VS Code.

## Demo giao diện

![Demo Bài 22](../assets/ex22-demo.png)
