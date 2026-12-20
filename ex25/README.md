# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

Bài tập thực hành **Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6** – môn **CSE122 (Lập trình Web)**, Trường Đại học Thủy lợi (TLU).

## Thông tin sinh viên

- **Họ và tên:** Đỗ Phạm Phương Uyên
- **Mã sinh viên:** `2551271236`
- **Môn học:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)
- **GitHub:** [@PhuongUyen10](https://github.com/PhuongUyen10)

---

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

---

## Nội dung & kỹ thuật áp dụng

Trang chủ giới thiệu các điểm đến du lịch Việt Nam của **CSE.TLU Travel**, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (`bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`).

### Bảng thông số thiết kế Bootstrap 6

| Thành phần | Lớp Bootstrap 6 | Tác dụng hiển thị & đáp ứng |
| :--- | :--- | :--- |
| **Thanh điều hướng** | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"` | Nền xanh dương, chữ trắng; dưới `1024px` menu thu vào nút hamburger và trượt ra dạng `<dialog class="drawer drawer-end">` từ phải. |
| **Căn phải menu** | `nav navbar-nav ms-auto` | Đẩy cụm menu (`Trang chủ`, `Điểm đến`, `Liên hệ`) sát lề phải. |
| **Khối Hero Banner** | `p-7 mb-7 bg-white rounded-5 shadow-sm` | Đệm `1.5rem`, cách dưới `1.5rem`, nền trắng, bo góc `0.5rem`, bóng nhẹ. |
| **Tiêu đề Hero** | `fs-3xl fw-bold` | Cỡ chữ lớn co giãn (`2rem` → `2.5rem`), in đậm. |
| **Lưới 3 cột** | `row g-7` + `md:col-4` | Khoảng cách hàng/cột `1.5rem`; chia 3 cột đều nhau từ `md` (`≥ 768px`), xếp chồng 1 cột trên màn hình nhỏ. |
| **Thẻ đồng chiều cao** | `card h-100 shadow-sm` | 3 thẻ (`Vịnh Hạ Long`, `Thác Bản Giốc`, `Đỉnh Fansipan`) luôn cao bằng nhau; ảnh `.card-img-top` cố định `height: 180px; object-fit: cover;` và nút `btn-outline theme-primary btn-sm align-self-start`. |
| **Chân trang** | `bg-black fg-white text-center py-5 mt-7` | Nền đen, chữ trắng căn giữa, hiển thị `© 2026 CSE.TLU - Bootstrap 6`. |

---

## Hướng dẫn chạy

Mở trực tiếp tệp [`index.html`](./index.html) bằng trình duyệt (hoặc chạy với Live Server), sau đó thử co giãn cửa sổ xuống dưới `1024px` để kiểm tra nút hamburger mở Drawer menu từ cạnh phải.
