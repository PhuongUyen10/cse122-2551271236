# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

Bài tập thực hành **Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6** – môn **CSE122 (Lập trình Web)**, Trường Đại học Thủy lợi (TLU).

## Thông tin sinh viên

- **Họ và tên:** Đỗ Phạm Phương Uyên
- **Mã sinh viên:** `2551271236`
- **Môn học:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)
- **GitHub:** [@PhuongUyen10](https://github.com/PhuongUyen10)
- **Demo trực tuyến (GitHub Pages):** [https://phuonguyen10.github.io/cse122-2551271236/ex29/](https://phuonguyen10.github.io/cse122-2551271236/ex29/)

---

## Ảnh chụp giao diện demo

![Giao diện demo Bài 29 - Bảng kết quả học tập & Phân trang với Bootstrap 6](./assets/demo.png)

---

## Cấu trúc thư mục

```text
ex29/
├── .gitignore
├── index.html
├── README.md
├── assets/
│   └── demo.png
└── css/
    └── style.css
```

---

## Nội dung & đặc tả kỹ thuật (Bootstrap 6)

Giao diện **"Bảng kết quả học tập"** chuẩn quản trị kèm huy hiệu trạng thái và thanh phân trang tương tác, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (JS nạp dạng `type="module"`).

### Bảng thông số thiết kế Bootstrap 6

| Lớp / thuộc tính Bootstrap 6 | Ý nghĩa hiển thị |
| :--- | :--- |
| `body.bg-1` + `.container > .card.shadow-sm > .card-body.p-7` | Nền trang xám nhạt, thẻ nội dung nổi nhẹ với đệm `1.5rem` (`p-7`). |
| `.d-flex.justify-content-between.align-items-center.mb-5` | Thanh tiêu đề gồm `h4.fw-bold.mb-0` (*Bảng kết quả học tập*) bên trái và `span.badge.badge-lg.theme-primary` (*Học kỳ 2 - 2026*) bên phải. |
| `table-responsive` | Tạo thanh cuộn ngang trên màn hình điện thoại (`375px`), tránh vỡ khung trang; đồng thời là vùng chứa (container query) cho bảng. |
| `table-striped table-hover` | Tô màu xen kẽ các dòng (`striped`) và làm nổi dòng khi di chuột qua (`hover`). |
| `align-middle` | Căn giữa theo chiều dọc mọi ô dữ liệu và huy hiệu. |
| `thead data-bs-theme="dark"` | Thay cho `.table-dark` (đã bỏ ở v6): đặt riêng phần đầu bảng vào chế độ màu tối nên nền ô chuyển tối, chữ sáng. |
| `badge theme-success / theme-warning / theme-primary` | Thay cho `text-bg-*` / `bg-*` ở v5: lớp `theme-*` cấp màu nền và tự chọn màu chữ tương phản (*Đạt* xanh lá, *Thi lại* vàng chữ tối, *Học kỳ 2 - 2026* phóng to với `badge-lg`). |
| `nav[aria-label] > ul.pagination.justify-content-center.mb-0` | Thanh phân trang gồm nút *Trước*, trang `1`, `2`, `3` và nút *Sau*; đi kèm `<script type="module">` tách hàm (`resolveTargetPage`, `setDisabledState`, `updatePaginationUI`, `initPagination`) để chuyển lớp `.active` và tự động bật/tắt `.disabled`. |
| `css/style.css` | Khai báo biến `:root`, `flex-wrap`, độ rộng tối thiểu của bảng cho cuộn ngang mượt ở `375px`, `@media (max-width: 575.98px)` và hỗ trợ chế độ tối `@media (prefers-color-scheme: dark)`. |

---

## Hướng dẫn chạy

1. Xem trực tiếp bản trực tuyến trên GitHub Pages: [https://phuonguyen10.github.io/cse122-2551271236/ex29/](https://phuonguyen10.github.io/cse122-2551271236/ex29/)
2. Hoặc mở tệp [`index.html`](./index.html) bằng trình duyệt / Live Server:
   - Nhấn các nút trang `1`, `2`, `3` hoặc `Trước` / `Sau` để kiểm tra trạng thái `.active` và `.disabled` cập nhật tự động.
   - Thu hẹp cửa sổ xuống `375px` để kiểm tra thanh cuộn ngang của `.table-responsive`.
