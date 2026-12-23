# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Bài tập thực hành **Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6** – môn **CSE122 (Lập trình Web)**, Trường Đại học Thủy lợi (TLU).

## Thông tin sinh viên

- **Họ và tên:** Đỗ Phạm Phương Uyên
- **Mã sinh viên:** `2551271236`
- **Môn học:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)
- **GitHub:** [@PhuongUyen10](https://github.com/PhuongUyen10)
- **Demo trực tuyến (GitHub Pages):** [https://phuonguyen10.github.io/cse122-2551271236/ex28/](https://phuonguyen10.github.io/cse122-2551271236/ex28/)

---

## Ảnh chụp giao diện demo

![Giao diện demo Bài 28 - Trình chiếu ảnh Carousel & Tabs với Bootstrap 6](./assets/demo.png)

---

## Cấu trúc thư mục

```text
ex28/
├── .gitignore
├── index.html
├── README.md
├── assets/
│   └── demo.png
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

---

## Nội dung & đặc tả kỹ thuật (Bootstrap 6)

Trang **"Khám phá điểm đến"** kết hợp **Carousel** (dựng trên CSS scroll-snap của Bootstrap 6) và **Nav Pills / Tab Content**, nạp **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JS dạng `type="module"`).

### Bảng thông số thiết kế Bootstrap 6

| Thành phần | Lớp / Phần tử Bootstrap 6 | Vai trò & đặc tả kỹ thuật |
| :--- | :--- | :--- |
| **Khung trang & Tiêu đề** | `body.bg-1` + `.container` (`max-width: 900px`) + `h1.text-center.fg-primary.fw-bold` | Căn giữa nội dung tối đa `900px` qua biến CSS `--container-max-width`; tiêu đề *"Khám phá điểm đến"* chữ xanh đậm căn giữa. |
| **Carousel trình chiếu** | `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` + `data-bs-autoplay="true"` | Tự động chạy khi mở trang (v6 thay cho `data-bs-ride`), bo góc, cắt tràn và đổ bóng; 3 ảnh (`Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`) cố định `height: 360px; object-fit: cover;` và có thuộc tính `width`/`height` chống layout shift. |
| **Hộp chú thích slide** | `.carousel-item.position-relative` + `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` | Tự dựng chú thích bằng tiện ích Bootstrap 6 (v6 bỏ `.carousel-caption`), gồm `h5` tiêu đề và `p.mb-0` mô tả. |
| **Điều khiển phủ trên ảnh** | `.carousel-overlay-controls` | Gồm nút lùi `button.btn-icon.btn-subtle.theme-secondary` (`data-bs-slide="prev"`), thanh chỉ mục `.carousel-indicators` (3 nút `data-bs-slide-to="0/1/2"`) và nút tiến (`data-bs-slide="next"`). |
| **Thanh chuyển Tab** | `div.d-flex.justify-content-center.mt-9` + `ul.nav.nav-pills` + `button.nav-link[data-bs-toggle="tab"]` | Căn giữa 3 tab (*Giới thiệu*, *Lịch trình*, *Chi phí*); Bootstrap 6 dùng chung `data-bs-toggle="tab"` cho cả tabs và pills. |
| **Khung nội dung Tab** | `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` + `div.tab-pane` | Chứa 3 khung `#t1` (`.show.active`), `#t2`, `#t3` tự động chuyển mượt không cần `.fade`. |
| **CSS tùy biến** | `css/style.css` | Khai báo biến `:root`, `flex-wrap` trên `.nav-pills`, `@media (max-width: 575.98px)` và hỗ trợ chế độ tối `@media (prefers-color-scheme: dark)`. |

---

## Hướng dẫn chạy

1. Xem trực tiếp bản trực tuyến trên GitHub Pages: [https://phuonguyen10.github.io/cse122-2551271236/ex28/](https://phuonguyen10.github.io/cse122-2551271236/ex28/)
2. Hoặc mở tệp [`index.html`](./index.html) bằng trình duyệt / Live Server:
   - Nhấn nút **Trước (`<`)**, **Tiếp (`>`)** hoặc 3 chấm chỉ mục để chuyển qua lại giữa 3 điểm đến.
   - Nhấn từng nút **Giới thiệu**, **Lịch trình**, **Chi phí** để chuyển nội dung chi tiết tương ứng.
