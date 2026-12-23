# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

Bài tập thực hành tổng hợp (bài 30/30) **Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6** – môn **CSE122 (Lập trình Web)**, Trường Đại học Thủy lợi (TLU).

## Thông tin sinh viên

- **Họ và tên:** Đỗ Phạm Phương Uyên
- **Mã sinh viên:** `2551271236`
- **Môn học:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)
- **GitHub:** [@PhuongUyen10](https://github.com/PhuongUyen10)
- **Demo trực tuyến (GitHub Pages):** [https://phuonguyen10.github.io/cse122-2551271236/ex30/](https://phuonguyen10.github.io/cse122-2551271236/ex30/)

---

## Ảnh chụp giao diện demo

![Giao diện demo Bài 30 - Bảng điều khiển quản trị Admin Dashboard với Bootstrap 6](./assets/demo.png)

---

## Cấu trúc thư mục

```text
ex30/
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

Giao diện **"Bảng điều khiển quản trị – CSE.TLU Admin"** toàn màn hình gồm Sidebar điều hướng, 4 thẻ chỉ số thống kê (KPI Cards) kèm thanh tiến độ và danh sách tiến độ theo chương, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (JS dạng `type="module"`).

### Bảng thông số thiết kế Bootstrap 6

| Khu vực | Cấu trúc lớp Bootstrap 6 | Giải thích kỹ thuật |
| :--- | :--- | :--- |
| **Khung toàn màn hình** | `container-fluid px-0 > row g-0 min-vh-100` | Trải rộng 100% chiều ngang, cao tối thiểu `100vh`; dùng `g-0` để sidebar dính sát vùng nội dung chính. |
| **Sidebar cố định 230px** | `aside.sidebar bg-inverse fg-white p-5` + `main.col p-7` | `bg-inverse` thay `bg-dark`, `fg-white` thay `text-white`; đặt `.sidebar { width: 230px; }` trong `css/style.css`, cột `main.col` tự co giãn chiếm phần còn lại. |
| **Menu dọc** | `nav flex-column gap-1` + `nav-link w-100 justify-content-start` | Mục đang chọn (*Tổng quan*) dùng `.active.bg-primary.fg-white.rounded` và `aria-current="page"`; các mục còn lại (*Sinh viên*, *Bài tập*, *Báo cáo*) dùng `.fg-white.fg-opacity-50`. |
| **Thanh tiêu đề chính** | `d-flex justify-content-between align-items-center mb-7` | Bên trái `h3.fw-bold.mb-0` (*Bảng điều khiển học phần Web*), bên phải `button.btn-solid.theme-primary.btn-sm` (*+ Thêm bài tập*). |
| **4 thẻ KPI** | `row g-5 mb-7` + `4 × md:col-3` | Chia 4 cột đều nhau từ breakpoint `md` (`768px`), xếp chồng 1 cột trên màn hình nhỏ; hiển thị *Sinh viên* (`128`, `80%`), *Đã nộp* (`96`, `75%`), *Chưa nộp* (`32`, `25%`), *Điểm TB* (`7.8`, `78%`) với thanh tiến độ `.progress { --bs-progress-height: 6px; }`. |
| **Tiến độ theo chương** | `card shadow-sm border-0` + `list-group list-group-flush` | Bỏ viền ngoài và bo góc của `list-group` để khớp khít trong `.card`; 4 chương gắn huy hiệu `badge theme-success / theme-primary / theme-info / theme-warning`. |
| **CSS tùy biến** | `css/style.css` | Khai báo biến `:root`, `flex-wrap`, `@media (max-width: 767.98px)` cho mobile và hỗ trợ chế độ tối `@media (prefers-color-scheme: dark)`. |

---

## Hướng dẫn chạy

1. Xem trực tiếp bản trực tuyến trên GitHub Pages: [https://phuonguyen10.github.io/cse122-2551271236/ex30/](https://phuonguyen10.github.io/cse122-2551271236/ex30/)
2. Hoặc mở tệp [`index.html`](./index.html) bằng trình duyệt / Live Server và thử co giãn kích thước cửa sổ (`≥ 768px` và `< 768px`) để xem bố cục đáp ứng giữa màn hình desktop và di động.
