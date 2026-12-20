# CSE122 – Lập trình Web

Kho lưu trữ bài tập thực hành môn **Lập trình Web (CSE122)** – Khoa Công nghệ thông tin, Trường Đại học Thủy lợi (TLU).

## Thông tin sinh viên

- **Họ và tên:** Đỗ Phạm Phương Uyên
- **Mã sinh viên:** `2551271236`
- **Môn học:** CSE122 – Lập trình Web
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Đại học Thủy lợi (TLU)
- **GitHub:** [@PhuongUyen10](https://github.com/PhuongUyen10)

---

## Danh sách bài tập

| STT | Thư mục | Nội dung bài tập | Công nghệ sử dụng |
| :-: | :--- | :--- | :--- |
| 01 | [`ex01`](./ex01/) | Bốn mùa | HTML, CSS |
| 02 | [`ex02`](./ex02/) | Hành trình Trung Hoa | HTML, CSS |
| 03 | [`ex03`](./ex03/) | Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới | HTML, CSS |
| 04 | [`ex04`](./ex04/) | Đà Nẵng – Thành phố đáng sống | HTML, CSS |
| 05 | [`ex05`](./ex05/) | Công ty Hoa tươi Nhân Ái | HTML, CSS |
| 06 | [`ex06`](./ex06/) | Các món ngon Hà Nội | HTML, CSS |
| 07 | [`ex07`](./ex07/) | Công nghệ dầu gội dưỡng tóc mới | HTML, CSS |
| 08 | [`ex08`](./ex08/) | Ai? Cái gì? Ở đâu? | HTML, CSS |
| 09 | [`ex09`](./ex09/) | Trang giới thiệu cá nhân (Frontend Developer) | HTML, CSS |
| 10 | [`ex10`](./ex10/) | Biểu mẫu Liên hệ với chúng tôi | HTML, CSS |
| 11 | [`ex11`](./ex11/) | Thư viện ảnh danh thắng Việt Nam | HTML, CSS |
| 12 | [`ex12`](./ex12/) | Ứng dụng In lịch theo Ngày – Tháng – Năm | HTML, CSS, JavaScript |
| 13 | [`ex13`](./ex13/) | Đồng hồ số điện tử thời gian thực | HTML, CSS, JavaScript |
| 14 | [`ex14`](./ex14/) | 6 kỳ quan thiên nhiên Việt Nam | HTML, CSS, JavaScript |
| 15 | [`ex15`](./ex15/) | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | HTML, CSS, JavaScript |
| 16 | [`ex16`](./ex16/) | Ứng dụng Quản lý danh sách việc cần làm (To-do List) | HTML, CSS, JavaScript |
| 17 | [`ex17`](./ex17/) | Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) | HTML, CSS, JavaScript |
| 18 | [`ex18`](./ex18/) | Bông điên điển – Món ngon mùa nước nổi | HTML, CSS |
| 19 | [`ex19`](./ex19/) | Mũi Né – Huyền bí và quyến rũ | HTML, CSS |
| 20 | [`ex20`](./ex20/) | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | HTML, CSS3, SVG Filter |
| 21 | [`ex21`](./ex21/) | Hệ thống bài tập Lập trình Web | HTML, CSS |
| 22 | [`ex22`](./ex22/) | Chuyển đổi giao diện Sáng / Tối | HTML, CSS, JavaScript |
| 23 | [`ex23`](./ex23/) | Thư viện ảnh — Hiệu ứng Hover | HTML, CSS |
| 24 | [`ex24`](./ex24/) | Bảng giá khoá học | HTML, CSS |
| 25 | [`ex25`](./ex25/) | **Trang du lịch với Navbar & Grid (CSE.TLU Travel)** | HTML, CSS, **Bootstrap 6** |

---

## Chi tiết Bài 25: Trang du lịch với Navbar & Grid

- **Thư mục bài làm:** [`ex25/`](./ex25/)
  - `ex25/index.html` – Giao diện trang chủ **CSE.TLU Travel** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JS nạp dạng `type="module"`).
  - `ex25/css/style.css` – Chuẩn hóa chiều cao ảnh thẻ `.card-img-top` (`height: 180px; object-fit: cover;`).
  - `ex25/images/` – Tài nguyên hình ảnh: `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg`.
- **Trọng tâm kỹ thuật (Bootstrap 6):**
  - **Navbar co giãn bằng Drawer:** `navbar lg:navbar-expand bg-primary` kết hợp `data-bs-theme="dark"` và `<dialog class="drawer drawer-end" id="menu">`; tự động thu gọn thành nút hamburger và mở dạng drawer từ cạnh phải khi màn hình `< 1024px`.
  - **Khối Hero Banner:** `p-7 mb-7 bg-white rounded-5 shadow-sm`, tiêu đề `fs-3xl fw-bold` và mô tả `fg-3 mb-0`.
  - **Lưới 12 cột responsive:** `row g-7` kết hợp tiền tố breakpoint `md:col-4` (3 cột đều nhau từ `≥ 768px`, xếp chồng 1 cột trên màn hình nhỏ).
  - **Thẻ đồng chiều cao:** `card h-100 shadow-sm` cùng nút `btn-outline theme-primary btn-sm align-self-start`.
  - **Chân trang:** `bg-black fg-white text-center py-5 mt-7`.

---

## Hướng dẫn xem bài làm

1. Clone repository về máy:
   ```bash
   git clone https://github.com/PhuongUyen10/cse122-2551271236.git
   ```
2. Mở trực tiếp tệp `index.html` trong từng thư mục bài tập (ví dụ: `ex25/index.html`) bằng trình duyệt hoặc chạy với Live Server.
