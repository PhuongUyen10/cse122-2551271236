'use strict';

/* ==========================================================================
   PHẦN 1: CÁC HÀM KIỂM TRA DỮ LIỆU ĐẦU VÀO (CLIENT-SIDE VALIDATION)
   ========================================================================== */

/** Biểu thức chính quy kiểm tra định dạng Email chuẩn (vd: an.nv@tlu.edu.vn). */
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/** 1. Họ và tên: Không được để trống (tối thiểu 2 ký tự). */
function kiemTraHoTen(giaTri) {
  const ten = String(giaTri).trim();
  if (!ten) return { hopLe: false, thongBao: '✗ Họ và tên không được để trống' };
  if (ten.length < 2) return { hopLe: false, thongBao: '✗ Họ và tên phải có ít nhất 2 ký tự' };
  return { hopLe: true, thongBao: '✓ Hợp lệ' };
}

/** 2. Email: Phải đúng định dạng (có @ và tên miền phía sau). */
function kiemTraEmail(giaTri) {
  const email = String(giaTri).trim();
  if (!email) return { hopLe: false, thongBao: '✗ Email không được để trống' };
  if (!email.includes('@')) return { hopLe: false, thongBao: '✗ Email không hợp lệ (thiếu ký tự @)' };

  const viTriAt = email.indexOf('@');
  const phanTen = email.slice(0, viTriAt);
  const phanMien = email.slice(viTriAt + 1);

  if (!phanTen) return { hopLe: false, thongBao: '✗ Email không hợp lệ (thiếu tên tài khoản trước @)' };
  if (!phanMien || !phanMien.includes('.') || phanMien.endsWith('.')) {
    return { hopLe: false, thongBao: '✗ Email không hợp lệ (thiếu tên miền)' };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { hopLe: false, thongBao: '✗ Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)' };
  }
  return { hopLe: true, thongBao: '✓ Hợp lệ' };
}

/** 3. Mật khẩu: Phải có ít nhất 6 ký tự. */
function kiemTraMatKhau(giaTri) {
  const matKhau = String(giaTri);
  if (!matKhau) return { hopLe: false, thongBao: '✗ Mật khẩu không được để trống' };
  if (matKhau.length < 6) return { hopLe: false, thongBao: '✗ Mật khẩu phải có ít nhất 6 ký tự' };
  return { hopLe: true, thongBao: '✓ Hợp lệ' };
}

/** 4. Xác nhận mật khẩu: Không rỗng và khớp chính xác với ô Mật khẩu. */
function kiemTraXacNhanMatKhau(giaTriXacNhan, giaTriMatKhau) {
  const xacNhan = String(giaTriXacNhan);
  if (!xacNhan) return { hopLe: false, thongBao: '✗ Xác nhận mật khẩu không được để trống' };
  if (xacNhan !== String(giaTriMatKhau)) return { hopLe: false, thongBao: '✗ Mật khẩu xác nhận không khớp' };
  return { hopLe: true, thongBao: '✓ Hợp lệ' };
}

/* ==========================================================================
   PHẦN 2: CẬP NHẬT PHẢN HỒI TRỰC QUAN & XỬ LÝ SỰ KIỆN BIỂU MẪU
   ========================================================================== */

/** Gán class .ok / .loi cho ô input và dòng thông báo. */
function capNhatTrangThaiTruong(oInput, elThongBao, ketQua) {
  oInput.classList.remove('loi', 'ok');
  elThongBao.classList.remove('loi', 'ok');

  const lop = ketQua.hopLe ? 'ok' : 'loi';
  oInput.classList.add(lop);
  elThongBao.classList.add(lop);
  oInput.setAttribute('aria-invalid', String(!ketQua.hopLe));

  elThongBao.textContent = ketQua.thongBao;
  return ketQua.hopLe;
}

function khoiTaoBieuMauDangKy() {
  const form = document.getElementById('form-dang-ky');
  const oHoTen = document.getElementById('ho-ten');
  const oEmail = document.getElementById('email');
  const oMatKhau = document.getElementById('mat-khau');
  const oXacNhan = document.getElementById('xac-nhan');

  const tbHoTen = document.getElementById('tb-ho-ten');
  const tbEmail = document.getElementById('tb-email');
  const tbMatKhau = document.getElementById('tb-mat-khau');
  const tbXacNhan = document.getElementById('tb-xac-nhan');
  const elThongBaoChung = document.getElementById('thong-bao-chung');

  if (!form || !oHoTen || !oEmail || !oMatKhau || !oXacNhan) return;

  let daChamXacNhan = false;

  function anThongBaoChung() {
    if (elThongBaoChung && !elThongBaoChung.hidden) {
      elThongBaoChung.hidden = true;
      elThongBaoChung.textContent = '';
    }
  }

  const xacThucHoTen = () => capNhatTrangThaiTruong(oHoTen, tbHoTen, kiemTraHoTen(oHoTen.value));
  const xacThucEmail = () => capNhatTrangThaiTruong(oEmail, tbEmail, kiemTraEmail(oEmail.value));
  const xacThucMatKhau = () => capNhatTrangThaiTruong(oMatKhau, tbMatKhau, kiemTraMatKhau(oMatKhau.value));
  const xacThucXacNhan = () =>
    capNhatTrangThaiTruong(oXacNhan, tbXacNhan, kiemTraXacNhanMatKhau(oXacNhan.value, oMatKhau.value));

  // Kiểm tra trực tiếp khi người dùng gõ sửa (input event)
  oHoTen.addEventListener('input', () => { anThongBaoChung(); xacThucHoTen(); });
  oEmail.addEventListener('input', () => { anThongBaoChung(); xacThucEmail(); });

  oMatKhau.addEventListener('input', () => {
    anThongBaoChung();
    xacThucMatKhau();
    // Đối chiếu lại ô Xác nhận nếu đã nhập
    if (daChamXacNhan || oXacNhan.value.length > 0) xacThucXacNhan();
  });

  oXacNhan.addEventListener('input', () => {
    daChamXacNhan = true;
    anThongBaoChung();
    xacThucXacNhan();
  });

  // Kiểm tra toàn bộ khi bấm nút Đăng ký (submit event)
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    daChamXacNhan = true;

    const okHoTen = xacThucHoTen();
    const okEmail = xacThucEmail();
    const okMatKhau = xacThucMatKhau();
    const okXacNhan = xacThucXacNhan();

    if (okHoTen && okEmail && okMatKhau && okXacNhan) {
      elThongBaoChung.textContent =
        `✓ Đăng ký tài khoản thành công cho ${oHoTen.value.trim()} (${oEmail.value.trim()})!`;
      elThongBaoChung.hidden = false;
    } else {
      anThongBaoChung();
      // Đưa con trỏ tới ô lỗi đầu tiên
      const oLoiDauTien = [oHoTen, oEmail, oMatKhau, oXacNhan].find((i) => i.classList.contains('loi'));
      if (oLoiDauTien) oLoiDauTien.focus();
    }
  });
}

document.addEventListener('DOMContentLoaded', khoiTaoBieuMauDangKy);