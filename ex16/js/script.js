'use strict';

/* ==========================================================================
   QUẢN LÝ MẢNG TRẠNG THÁI CÔNG VIỆC & CẬP NHẬT DOM (TO-DO LIST)
   ========================================================================== */

/**
 * Dữ liệu mẫu khởi tạo khớp với giao diện mục tiêu Bài 16.
 */
const DANH_SACH_MAU = [
  { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
  { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
  { id: 3, ten: 'Quay video OBS nộp bài', done: false },
];

/**
 * Đếm số lượng công việc chưa hoàn thành trong danh sách.
 * @param {Array<{id: number, ten: string, done: boolean}>} danhSach
 * @returns {number}
 */
function demViecChuaHoanThanh(danhSach) {
  return danhSach.filter((viec) => !viec.done).length;
}

/**
 * Tạo chuỗi thông báo thống kê chân trang.
 * @param {Array<{id: number, ten: string, done: boolean}>} danhSach
 * @returns {string}
 */
function taoChuoiThongKe(danhSach) {
  const soChuaXong = demViecChuaHoanThanh(danhSach);
  return `Còn ${soChuaXong} việc chưa hoàn thành`;
}

function khoiTaoUngDungTodo() {
  const formThem = document.getElementById('form-them-viec');
  const oNhap = document.getElementById('o-nhap-viec');
  const ulDanhSach = document.getElementById('danh-sach-viec');
  const elChanTrang = document.getElementById('chan-trang');

  if (!formThem || !oNhap || !ulDanhSach || !elChanTrang) return;

  // Mảng trạng thái công việc
  let danhSachViec = DANH_SACH_MAU.map((muc) => ({ ...muc }));
  let idTiepTheo = danhSachViec.length + 1;

  /**
   * Dựng một phần tử <li> cho một công việc (dùng textContent chống XSS).
   * @param {{id: number, ten: string, done: boolean}} viec
   * @returns {HTMLLIElement}
   */
  function taoPhanTuCongViec(viec) {
    const li = document.createElement('li');
    li.dataset.id = String(viec.id);
    if (viec.done) {
      li.classList.add('done');
    }

    // Ô đánh dấu vuông bo góc (.o-kiem)
    const oKiem = document.createElement('span');
    oKiem.className = 'o-kiem';
    oKiem.setAttribute('role', 'checkbox');
    oKiem.setAttribute('aria-checked', String(viec.done));
    oKiem.setAttribute('tabindex', '0');
    oKiem.setAttribute('aria-label', `Đánh dấu hoàn thành: ${viec.ten}`);

    // Tên công việc (.ten-viec)
    const tenViec = document.createElement('span');
    tenViec.className = 'ten-viec';
    tenViec.textContent = viec.ten;

    // Nút Xoá (.nut-xoa)
    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';
    nutXoa.setAttribute('aria-label', `Xoá công việc: ${viec.ten}`);

    li.append(oKiem, tenViec, nutXoa);
    return li;
  }

  /**
   * Vẽ lại toàn bộ danh sách công việc và cập nhật bộ đếm chân trang.
   */
  function renderDanhSach() {
    ulDanhSach.replaceChildren();

    if (danhSachViec.length === 0) {
      const liTrong = document.createElement('li');
      liTrong.className = 'danh-sach-trong';
      liTrong.textContent = 'Chưa có công việc nào trong danh sách.';
      ulDanhSach.appendChild(liTrong);
    } else {
      const fragment = document.createDocumentFragment();
      for (const viec of danhSachViec) {
        fragment.appendChild(taoPhanTuCongViec(viec));
      }
      ulDanhSach.appendChild(fragment);
    }

    elChanTrang.textContent = taoChuoiThongKe(danhSachViec);
  }

  /**
   * Thêm công việc mới vào mảng trạng thái và xóa trắng ô nhập.
   * @param {string} tenTho
   */
  function themCongViec(tenTho) {
    const ten = tenTho.trim();
    if (!ten) {
      oNhap.classList.add('canh-bao');
      oNhap.focus();
      return;
    }

    oNhap.classList.remove('canh-bao');
    danhSachViec.push({
      id: idTiepTheo++,
      ten,
      done: false,
    });

    oNhap.value = '';
    oNhap.focus();
    renderDanhSach();
  }

  /**
   * Bật/tắt trạng thái hoàn thành (done) theo id công việc.
   * @param {number} id
   */
  function doiTrangThaiHoanThanh(id) {
    const viec = danhSachViec.find((muc) => muc.id === id);
    if (!viec) return;

    viec.done = !viec.done;
    renderDanhSach();
  }

  /**
   * Xóa một công việc khỏi mảng trạng thái theo id.
   * @param {number} id
   */
  function xoaCongViec(id) {
    danhSachViec = danhSachViec.filter((muc) => muc.id !== id);
    renderDanhSach();
  }

  // Xử lý sự kiện submit form (bấm nút Thêm hoặc nhấn Enter)
  formThem.addEventListener('submit', (event) => {
    event.preventDefault();
    themCongViec(oNhap.value);
  });

  oNhap.addEventListener('input', () => {
    if (oNhap.classList.contains('canh-bao') && oNhap.value.trim()) {
      oNhap.classList.remove('canh-bao');
    }
  });

  // Ủy quyền sự kiện (Event Delegation) trên <ul> cho thao tác Xoá và Đánh dấu
  ulDanhSach.addEventListener('click', (event) => {
    const li = event.target.closest('li[data-id]');
    if (!li) return;

    const id = Number(li.dataset.id);

    // Nếu bấm vào nút Xoá thì xóa công việc, không đổi trạng thái hoàn thành
    if (event.target.closest('.nut-xoa')) {
      xoaCongViec(id);
      return;
    }

    // Bấm vào ô vuông (.o-kiem) hoặc dòng công việc để bật/tắt trạng thái done
    doiTrangThaiHoanThanh(id);
  });

  // Hỗ trợ nhấn phím Space / Enter khi focus vào ô đánh dấu (.o-kiem)
  ulDanhSach.addEventListener('keydown', (event) => {
    if ((event.key === ' ' || event.key === 'Enter') && event.target.classList.contains('o-kiem')) {
      event.preventDefault();
      const li = event.target.closest('li[data-id]');
      if (li) {
        doiTrangThaiHoanThanh(Number(li.dataset.id));
      }
    }
  });

  renderDanhSach();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', khoiTaoUngDungTodo);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DANH_SACH_MAU,
    demViecChuaHoanThanh,
    taoChuoiThongKe,
  };
}