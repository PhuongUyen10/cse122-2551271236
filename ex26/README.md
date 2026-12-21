# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

Bài tập thực hành **Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6** – môn **CSE122 (Lập trình Web)**, Trường Đại học Thủy lợi (TLU).

## Thông tin sinh viên

- **Họ và tên:** Đỗ Phạm Phương Uyên
- **Mã sinh viên:** `2551271236`
- **Môn học:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)
- **GitHub:** [@PhuongUyen10](https://github.com/PhuongUyen10)
- **Demo trực tuyến (GitHub Pages):** [https://phuonguyen10.github.io/cse122-2551271236/ex26/](https://phuonguyen10.github.io/cse122-2551271236/ex26/)

---

## Ảnh chụp giao diện demo

![Giao diện demo Bài 26 - Form đăng ký CLB Lập trình Web với Bootstrap 6](./demo.png)

---

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── README.md
├── demo.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

---

## Nội dung & đặc tả kỹ thuật (Bootstrap 6)

Biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (`bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`), kết hợp CSS tùy biến (`css/style.css`) và xử lý tương tác JavaScript (`js/script.js`).

### Bảng thông số thiết kế Bootstrap 6

| Thành phần | Lớp Bootstrap 6 | Vai trò & đặc tả kỹ thuật |
| :--- | :--- | :--- |
| **Thẻ biểu mẫu** | `card club-card shadow-sm mx-auto` | Căn giữa trang, giới hạn `max-width: 720px` qua biến CSS `--club-card-max-width`. |
| **Tiêu đề biểu mẫu** | `card-header bg-success fg-contrast-success fw-bold fs-lg` | Nền xanh lá, chữ tương phản in đậm *"Đăng ký Câu lạc bộ Lập trình Web"*. |
| **Khung trường** | `form-field` + `form-label fw-semibold` | Lưới CSS xếp nhãn trên điều khiển, khoảng cách `0.5rem`; nhãn in đậm vừa. |
| **Ô nhập & Danh sách chọn** | `form-control` trên `<input>`, `<select>`, `<textarea>` | Rộng 100%, bo góc, vòng sáng focus; Bootstrap 6 bỏ `.form-select` và dùng chung `.form-control`. |
| **Radio / Checkbox** | `radio`, `check` đặt thẳng trên `<input>` | Trong `.form-field`, ô chọn ở cột 1 và nhãn ở cột 2 (không cần lớp bọc `.form-check`). |
| **Radio nằm ngang** | `d-flex flex-wrap gap-7` | Ba lựa chọn (`HTML5 / CSS3`, `JavaScript`, `Bootstrap 6`) nằm ngang, cách nhau `1.5rem`. |
| **Lưới biểu mẫu** | `row g-5` + `md:col-6` / `col-12` | Khoảng cách `1rem`; chia 2 cột từ `md` (`≥ 768px`), xếp chồng 1 cột trên màn hình nhỏ. |
| **Kiểm tra hợp lệ** | `data-bs-validate` trên `<form>` | Chỉ tô viền đỏ ô bắt buộc sau khi người dùng tương tác (`:user-invalid`). |
| **Nút bấm** | `btn-solid theme-secondary`, `btn-solid theme-success` | Nút nền đặc xám nhạt (*Nhập lại*) và xanh lá (*Đăng ký ngay*); v6 không cần lớp `.btn`. |
| **Hộp thông báo** | `alert theme-success mt-5 mb-0 d-none` | Hộp nền xanh lá nhạt ẩn sẵn; hiện kết quả khi đăng ký hợp lệ và ẩn lại khi bấm *Nhập lại*. |

### Tương tác JavaScript (`js/script.js`)

- **Gửi biểu mẫu (`submit`):** Chặn tải lại trang (`e.preventDefault()`), kiểm tra các trường bắt buộc bằng `checkValidity()`; nếu hợp lệ sẽ hiển thị trong `#ketQua` dòng:
  ```text
  Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ...
  ```
  và gỡ lớp `d-none`.
- **Nhập lại (`reset`):** Xóa nội dung và thêm lại lớp `d-none` để ẩn hộp thông báo `#ketQua`.

---

## Hướng dẫn chạy

1. Mở trực tiếp bản trực tuyến trên GitHub Pages: [https://phuonguyen10.github.io/cse122-2551271236/ex26/](https://phuonguyen10.github.io/cse122-2551271236/ex26/)
2. Hoặc mở tệp [`index.html`](./index.html) trực tiếp trên trình duyệt / Live Server, điền đầy đủ thông tin và nhấn **Đăng ký ngay** để xem hộp thông báo kết quả, nhấn **Nhập lại** để đặt lại biểu mẫu.
