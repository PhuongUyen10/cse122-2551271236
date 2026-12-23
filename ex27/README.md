# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

Bài tập thực hành **Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6** – môn **CSE122 (Lập trình Web)**, Trường Đại học Thủy lợi (TLU).

## Thông tin sinh viên

- **Họ và tên:** Đỗ Phạm Phương Uyên
- **Mã sinh viên:** `2551271236`
- **Môn học:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)
- **GitHub:** [@PhuongUyen10](https://github.com/PhuongUyen10)
- **Demo trực tuyến (GitHub Pages):** [https://phuonguyen10.github.io/cse122-2551271236/ex27/](https://phuonguyen10.github.io/cse122-2551271236/ex27/)

---

## Ảnh chụp giao diện demo

![Giao diện demo Bài 27 - Danh lam thắng cảnh với Card, Dialog & Accordion](./assets/demo.png)

---

## Cấu trúc thư mục

```text
ex27/
├── .gitignore
├── index.html
├── README.md
├── assets/
│   └── demo.png
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

---

## Nội dung & đặc tả kỹ thuật (Bootstrap 6)

Trang **"Danh lam thắng cảnh"** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (JS nạp dạng `type="module"`): **Card**, **Dialog** (`<dialog>`) và **Accordion** (`<details>`).

### Bảng thông số thiết kế Bootstrap 6

| Thành phần | Lớp / Phần tử Bootstrap 6 | Vai trò & đặc tả kỹ thuật |
| :--- | :--- | :--- |
| **Tiêu đề trang** | `h2.text-center.fg-danger` | Tiêu đề *"Danh lam thắng cảnh"* căn giữa, chữ đỏ. |
| **Lưới 3 thẻ địa danh** | `row g-7` + `sm:col-6 lg:col-4` | Khoảng cách `1.5rem`; responsive 1 cột trên điện thoại, 2 cột từ `sm` (`576px`), 3 cột từ `lg` (`1024px`). |
| **Thẻ đồng chiều cao** | `card h-100 shadow-sm` + `img.card-img-top` | 3 địa danh (*Hang Sơn Đoòng*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*); ảnh cố định `height: 175px; object-fit: cover;` và có thuộc tính `width`/`height` chống layout shift; nút `btn-solid theme-danger mt-auto w-100` căn đáy. |
| **Câu hỏi thường gặp** | `div.accordion.theme-primary#ac` + `<details class="accordion-item" name="ac">` | Dựng trên phần tử `<details>`/`<summary>` kèm `svg.accordion-icon`; cùng thuộc tính `name="ac"` để mở mục này tự đóng mục kia mà không cần JS (*Kinh nghiệm du lịch* mặc định `open`, *Chi phí dự kiến* mặc định đóng). |
| **Hộp thoại chi tiết** | `<dialog class="dialog" id="md">` | Sử dụng `<dialog>` gốc của trình duyệt (tự lo nền mờ, phím `Esc` và giữ tiêu điểm) gồm `.dialog-header` (`#mdTitle` + `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` (nút `btn-solid theme-secondary` *"Đóng"*). |
| **Cập nhật động Dialog** | `<script type="module">` + sự kiện `show.bs.dialog` | Tách thành các hàm `extractDestinationData`, `renderDialogContent`, `initDestinationDialog` đọc `data-title` và `data-info` từ `event.relatedTarget` để cập nhật `#mdTitle` và `#mdBody`. |
| **CSS tùy biến** | `css/style.css` | Khai báo biến `:root`, `flex-wrap`, `@media (max-width: 575.98px)` và hỗ trợ chế độ tối `@media (prefers-color-scheme: dark)`. |

---

## Hướng dẫn chạy

1. Xem trực tiếp bản trực tuyến trên GitHub Pages: [https://phuonguyen10.github.io/cse122-2551271236/ex27/](https://phuonguyen10.github.io/cse122-2551271236/ex27/)
2. Hoặc mở tệp [`index.html`](./index.html) bằng trình duyệt / Live Server:
   - Nhấn nút **Chi tiết** trên từng thẻ để mở hộp thoại `<dialog>` hiển thị lịch trình và giá vé tương ứng.
   - Nhấn từng mục trong khối **Accordion** bên dưới để kiểm tra cơ chế tự đóng mở độc lập bằng thuộc tính `name="ac"`.
