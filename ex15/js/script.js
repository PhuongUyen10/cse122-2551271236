'use strict';

/* ==========================================================================
   PHẦN 1: BỘ PHÂN TÍCH & TÍNH BIỂU THỨC TOÁN HỌC AN TOÀN (KHÔNG DÙNG eval)
   Sử dụng: Bộ tách token (Tokenizer) + Thuật toán Shunting-Yard + Stack RPN
   ========================================================================== */

const DO_UU_TIEN = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  '%': 2,
  'u+': 3,
  'u-': 3,
  '%post': 4,
};

const KET_HOP_PHAI = new Set(['u+', 'u-']);

/**
 * Chuẩn hóa các ký hiệu hiển thị về ký hiệu toán học chuẩn.
 * @param {string} bieuThuc
 * @returns {string}
 */
function chuanHoaBieuThuc(bieuThuc) {
  return String(bieuThuc)
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, '');
}

/**
 * Kiểm tra ký tự có phải chữ số thập phân hay không.
 * @param {string} ch
 * @returns {boolean}
 */
function laChuSo(ch) {
  return ch >= '0' && ch <= '9';
}

/**
 * Tách biểu thức thành danh sách token an toàn.
 * Hỗ trợ số thập phân, dấu ngoặc, dấu âm/dương một ngôi, nhân ngầm định (vd: 2(3+4)),
 * phần trăm hậu tố (vd: 50%, 200*10%) và phép chia lấy dư hai ngôi (vd: 10%3).
 * @param {string} chuoiChuanHoa
 * @returns {Array<{type: string, value: number|string}>}
 */
function tachToken(chuoiChuanHoa) {
  if (!chuoiChuanHoa) {
    throw new Error('Biểu thức trống');
  }

  const tokens = [];
  let i = 0;

  while (i < chuoiChuanHoa.length) {
    const ch = chuoiChuanHoa[i];

    // 1. Đọc số (hỗ trợ số nguyên và số thập phân)
    if (laChuSo(ch) || ch === '.') {
      let soStr = '';
      let daCoCham = false;

      while (i < chuoiChuanHoa.length && (laChuSo(chuoiChuanHoa[i]) || chuoiChuanHoa[i] === '.')) {
        if (chuoiChuanHoa[i] === '.') {
          if (daCoCham) {
            throw new Error('Lỗi cú pháp');
          }
          daCoCham = true;
        }
        soStr += chuoiChuanHoa[i];
        i++;
      }

      if (soStr === '.') {
        throw new Error('Lỗi cú pháp');
      }

      // Hỗ trợ số dạng khoa học (ví dụ: 1e+13, 2.5e-9) khi tính tiếp từ kết quả lớn/nhỏ
      if (chuoiChuanHoa[i] === 'e' || chuoiChuanHoa[i] === 'E') {
        let j = i + 1;
        if (chuoiChuanHoa[j] === '+' || chuoiChuanHoa[j] === '-') {
          j++;
        }
        const batDauSoMu = j;
        while (j < chuoiChuanHoa.length && laChuSo(chuoiChuanHoa[j])) {
          j++;
        }
        if (j > batDauSoMu) {
          soStr += chuoiChuanHoa.slice(i, j);
          i = j;
        }
      }

      const giaTri = Number(soStr);
      if (!Number.isFinite(giaTri)) {
        throw new Error('Số không hợp lệ');
      }

      // Hỗ trợ nhân ngầm định sau dấu ')' (ví dụ: (2+3)4 -> (2+3)*4)
      const prev = tokens[tokens.length - 1];
      if (prev && prev.type === 'paren' && prev.value === ')') {
        tokens.push({ type: 'operator', value: '*' });
      }

      tokens.push({ type: 'number', value: giaTri });
      continue;
    }

    // 2. Dấu ngoặc mở '('
    if (ch === '(') {
      const prev = tokens[tokens.length - 1];
      // Hỗ trợ nhân ngầm định: 2(3+4) hoặc (2+3)(4+1)
      if (
        prev &&
        (prev.type === 'number' ||
          (prev.type === 'paren' && prev.value === ')') ||
          (prev.type === 'operator' && prev.value === '%post'))
      ) {
        tokens.push({ type: 'operator', value: '*' });
      }
      tokens.push({ type: 'paren', value: '(' });
      i++;
      continue;
    }

    // 3. Dấu ngoặc đóng ')'
    if (ch === ')') {
      const prev = tokens[tokens.length - 1];
      if (!prev || (prev.type === 'paren' && prev.value === '(')) {
        throw new Error('Lỗi cú pháp');
      }
      tokens.push({ type: 'paren', value: ')' });
      i++;
      continue;
    }

    // 4. Toán tử +, -, *, /, %
    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '%') {
      const prev = tokens[tokens.length - 1];
      const laMotNgoi =
        !prev ||
        (prev.type === 'paren' && prev.value === '(') ||
        (prev.type === 'operator' && prev.value !== '%post');

      if (ch === '+' || ch === '-') {
        tokens.push({
          type: 'operator',
          value: laMotNgoi ? (ch === '-' ? 'u-' : 'u+') : ch,
        });
      } else if (ch === '%') {
        if (laMotNgoi) {
          throw new Error('Lỗi cú pháp');
        }
        const kyTuTiepTheo = chuoiChuanHoa[i + 1];
        // Nếu sau '%' là chữ số, dấu '.' hoặc '(' thì coi là phép chia lấy dư (vd: 10 % 3).
        // Ngược lại (cuối biểu thức, trước toán tử khác hoặc ')') coi là phần trăm (vd: 50% = 0.5).
        const laChiaLayDu =
          kyTuTiepTheo !== undefined &&
          (laChuSo(kyTuTiepTheo) || kyTuTiepTheo === '.' || kyTuTiepTheo === '(');

        tokens.push({
          type: 'operator',
          value: laChiaLayDu ? '%' : '%post',
        });
      } else {
        if (laMotNgoi) {
          throw new Error('Lỗi cú pháp');
        }
        tokens.push({ type: 'operator', value: ch });
      }

      i++;
      continue;
    }

    throw new Error('Ký tự không hợp lệ');
  }

  return tokens;
}

/**
 * Chuyển đổi danh sách token trung tố (Infix) sang hậu tố (RPN) bằng thuật toán Shunting-Yard.
 * @param {Array<{type: string, value: number|string}>} tokens
 * @returns {Array<{type: string, value: number|string}>}
 */
function chuyenSangHauTo(tokens) {
  const dauRa = [];
  const nganXep = [];

  for (const token of tokens) {
    if (token.type === 'number') {
      dauRa.push(token);
      continue;
    }

    if (token.type === 'operator') {
      if (token.value === '%post') {
        // Toán tử hậu tố % có độ ưu tiên cao nhất, đẩy thẳng ra hậu tố
        dauRa.push(token);
        continue;
      }

      const uuTienHienTai = DO_UU_TIEN[token.value];
      const laKetHopPhai = KET_HOP_PHAI.has(token.value);

      while (nganXep.length > 0) {
        const dinh = nganXep[nganXep.length - 1];
        if (dinh.type !== 'operator') break;

        const uuTienDinh = DO_UU_TIEN[dinh.value];
        if ((!laKetHopPhai && uuTienDinh >= uuTienHienTai) || (laKetHopPhai && uuTienDinh > uuTienHienTai)) {
          dauRa.push(nganXep.pop());
        } else {
          break;
        }
      }

      nganXep.push(token);
      continue;
    }

    if (token.type === 'paren' && token.value === '(') {
      nganXep.push(token);
      continue;
    }

    if (token.type === 'paren' && token.value === ')') {
      let timThayNgoacMo = false;

      while (nganXep.length > 0) {
        const dinh = nganXep.pop();
        if (dinh.type === 'paren' && dinh.value === '(') {
          timThayNgoacMo = true;
          break;
        }
        dauRa.push(dinh);
      }

      if (!timThayNgoacMo) {
        throw new Error('Lỗi dấu ngoặc');
      }
    }
  }

  while (nganXep.length > 0) {
    const dinh = nganXep.pop();
    if (dinh.type === 'paren') {
      throw new Error('Lỗi dấu ngoặc');
    }
    dauRa.push(dinh);
  }

  return dauRa;
}

/**
 * Tính giá trị danh sách token hậu tố (RPN) bằng ngăn xếp.
 * @param {Array<{type: string, value: number|string}>} rpn
 * @returns {number}
 */
function tinhHauTo(rpn) {
  const stack = [];

  for (const token of rpn) {
    if (token.type === 'number') {
      stack.push(token.value);
      continue;
    }

    if (token.type === 'operator') {
      if (token.value === 'u-' || token.value === 'u+' || token.value === '%post') {
        if (stack.length < 1) {
          throw new Error('Lỗi cú pháp');
        }
        const a = stack.pop();
        if (token.value === 'u-') stack.push(-a);
        else if (token.value === 'u+') stack.push(+a);
        else stack.push(a / 100);
        continue;
      }

      if (stack.length < 2) {
        throw new Error('Lỗi cú pháp');
      }
      const b = stack.pop();
      const a = stack.pop();

      switch (token.value) {
        case '+':
          stack.push(a + b);
          break;
        case '-':
          stack.push(a - b);
          break;
        case '*':
          stack.push(a * b);
          break;
        case '/':
          if (b === 0) {
            throw new Error('Không thể chia cho 0');
          }
          stack.push(a / b);
          break;
        case '%':
          if (b === 0) {
            throw new Error('Không thể chia cho 0');
          }
          stack.push(a % b);
          break;
        default:
          throw new Error('Toán tử không hỗ trợ');
      }
    }
  }

  if (stack.length !== 1) {
    throw new Error('Lỗi cú pháp');
  }

  const ketQua = stack[0];
  if (!Number.isFinite(ketQua)) {
    throw new Error('Kết quả vượt giới hạn');
  }

  return Object.is(ketQua, -0) ? 0 : ketQua;
}

/**
 * Tính giá trị biểu thức toán học an toàn.
 * @param {string} bieuThuc
 * @returns {number}
 */
function tinhBieuThucAnToan(bieuThuc) {
  const chuanHoa = chuanHoaBieuThuc(bieuThuc);
  const tokens = tachToken(chuanHoa);
  const rpn = chuyenSangHauTo(tokens);
  return tinhHauTo(rpn);
}

/**
 * Định dạng kết quả số, loại bỏ sai số dấu phẩy động (vd: 0.1 + 0.2 = 0.3).
 * @param {number} giaTri
 * @returns {string}
 */
function dinhDangKetQua(giaTri) {
  if (!Number.isFinite(giaTri)) {
    return 'Lỗi';
  }

  const soChuan = Math.abs(giaTri) < 1e-15 ? 0 : giaTri;

  if (soChuan !== 0 && (Math.abs(soChuan) >= 1e12 || Math.abs(soChuan) < 1e-8)) {
    return Number(soChuan.toPrecision(8))
      .toExponential()
      .replace(/\.?0+e/, 'e');
  }

  return String(Number(soChuan.toPrecision(12)));
}

/**
 * Tạo chuỗi hiển thị đẹp trên dòng biểu thức (.phep-tinh),
 * thêm khoảng trắng quanh toán tử hai ngôi (vd: "12 + 8 × 3").
 * @param {string} bieuThucTho
 * @returns {string}
 */
function dinhDangHienThiBieuThuc(bieuThucTho) {
  let ketQua = '';

  for (let i = 0; i < bieuThucTho.length; i++) {
    const ch = bieuThucTho[i];
    const prev = i > 0 ? bieuThucTho[i - 1] : '';
    const next = i < bieuThucTho.length - 1 ? bieuThucTho[i + 1] : '';

    if (ch === '+' || ch === '×' || ch === '÷') {
      if (ch === '+' && (prev === 'e' || prev === 'E')) {
        ketQua += ch;
      } else {
        ketQua += ` ${ch} `;
      }
    } else if (ch === '−') {
      const laDauAm =
        i === 0 || prev === '(' || prev === '+' || prev === '−' || prev === '×' || prev === '÷' || prev === '%';
      ketQua += laDauAm ? '−' : ' − ';
    } else if (ch === '%') {
      const laChiaLayDu = next !== '' && (laChuSo(next) || next === '.' || next === '(');
      ketQua += laChiaLayDu ? ' % ' : '%';
    } else {
      ketQua += ch;
    }
  }

  return ketQua.replace(/\s{2,}/g, ' ').trim();
}

/* ==========================================================================
   PHẦN 2: QUẢN LÝ TRẠNG THÁI & TƯƠNG TÁC GIAO DIỆN MÁY TÍNH
   ========================================================================== */

const TOAN_TU_HAI_NGOI = new Set(['+', '−', '×', '÷', '%']);

/**
 * Đếm số ngoặc mở chưa đóng trong biểu thức.
 * @param {string} bieuThuc
 * @returns {number}
 */
function demNgoacMoChuaDong(bieuThuc) {
  let dem = 0;
  for (const ch of bieuThuc) {
    if (ch === '(') dem++;
    else if (ch === ')') dem--;
  }
  return dem;
}

/**
 * Lấy phân đoạn số cuối cùng trong biểu thức để kiểm tra dấu chấm thập phân và số 0 đầu.
 * @param {string} bieuThuc
 * @returns {string}
 */
function laySoCuoi(bieuThuc) {
  const match = bieuThuc.match(/[0-9.]+$/);
  return match ? match[0] : '';
}

function khoiTaoMayTinh() {
  const elManHinh = document.querySelector('.man-hinh');
  const elPhepTinh = document.getElementById('phep-tinh');
  const elKetQua = document.getElementById('ket-qua');
  const elBanPhim = document.querySelector('.ban-phim');

  if (!elManHinh || !elPhepTinh || !elKetQua || !elBanPhim) return;

  let bieuThuc = '';
  let giaTriKetQua = '0';
  let daTinh = false;
  let coLoi = false;

  function apDungKichThuocChuKetQua(noiDung, laLoi) {
    elKetQua.classList.remove('chu-vua', 'chu-nho', 'loi');
    if (laLoi) {
      elKetQua.classList.add('loi');
      return;
    }
    if (noiDung.length > 14) {
      elKetQua.classList.add('chu-nho');
    } else if (noiDung.length > 10) {
      elKetQua.classList.add('chu-vua');
    }
  }

  function tinhTamHienTai() {
    if (!bieuThuc) return '0';
    try {
      const kq = tinhBieuThucAnToan(bieuThuc);
      return dinhDangKetQua(kq);
    } catch {
      return null;
    }
  }

  function capNhatManHinh() {
    elPhepTinh.textContent = dinhDangHienThiBieuThuc(bieuThuc);
    elKetQua.textContent = giaTriKetQua;

    elKetQua.classList.toggle('tam-tinh', !daTinh && !coLoi && bieuThuc.length > 0);
    apDungKichThuocChuKetQua(giaTriKetQua, coLoi);

    // Tự cuộn về cuối nếu biểu thức dài
    elPhepTinh.scrollLeft = elPhepTinh.scrollWidth;
    elKetQua.scrollLeft = elKetQua.scrollWidth;
  }

  function kichHoatRungLoi() {
    elManHinh.classList.remove('rung');
    void elManHinh.offsetWidth;
    elManHinh.classList.add('rung');
  }

  function capNhatXemTruoc() {
    const tam = tinhTamHienTai();
    if (tam !== null) {
      giaTriKetQua = tam;
    } else if (!bieuThuc) {
      giaTriKetQua = '0';
    }
  }

  function xoaTatCa() {
    bieuThuc = '';
    giaTriKetQua = '0';
    daTinh = false;
    coLoi = false;
    capNhatManHinh();
  }

  function nhapChuSo(so) {
    if (coLoi || daTinh) {
      bieuThuc = '';
      coLoi = false;
      daTinh = false;
    }

    const cuoi = bieuThuc.slice(-1);
    if (cuoi === ')') {
      bieuThuc += '×' + so;
    } else {
      const soCuoi = laySoCuoi(bieuThuc);
      if (soCuoi === '0') {
        bieuThuc = bieuThuc.slice(0, -1) + so;
      } else {
        bieuThuc += so;
      }
    }

    capNhatXemTruoc();
    capNhatManHinh();
  }

  function nhapDauCham() {
    if (coLoi || daTinh) {
      bieuThuc = '0.';
      coLoi = false;
      daTinh = false;
      capNhatXemTruoc();
      capNhatManHinh();
      return;
    }

    const soCuoi = laySoCuoi(bieuThuc);
    if (soCuoi.includes('.')) return;

    const cuoi = bieuThuc.slice(-1);
    if (!bieuThuc || cuoi === '(' || TOAN_TU_HAI_NGOI.has(cuoi)) {
      bieuThuc += '0.';
    } else if (cuoi === ')') {
      bieuThuc += '×0.';
    } else {
      bieuThuc += '.';
    }

    capNhatXemTruoc();
    capNhatManHinh();
  }

  function nhapPhepTinh(toanTu) {
    if (coLoi) {
      bieuThuc = '';
      coLoi = false;
      giaTriKetQua = '0';
    }

    if (daTinh) {
      bieuThuc = giaTriKetQua.replace(/^-/, '−');
      daTinh = false;
    }

    if (!bieuThuc) {
      if (toanTu === '−') {
        bieuThuc = '−';
      } else {
        bieuThuc = '0' + toanTu;
      }
      capNhatManHinh();
      return;
    }

    const cuoi = bieuThuc.slice(-1);
    const ganCuoi = bieuThuc.slice(-2, -1);

    // Sau dấu ngoặc mở '(' chỉ cho phép dấu âm '−'
    if (cuoi === '(') {
      if (toanTu === '−') {
        bieuThuc += '−';
        capNhatManHinh();
      }
      return;
    }

    // Cho phép dấu '%' hậu tố theo sau bởi toán tử khác (vd: 50% + 10)
    if (cuoi === '%' && toanTu !== '%') {
      bieuThuc += toanTu;
      capNhatXemTruoc();
      capNhatManHinh();
      return;
    }

    // Xử lý khi đã có toán tử ở cuối
    if (TOAN_TU_HAI_NGOI.has(cuoi)) {
      // Cho phép nhập số âm sau × hoặc ÷ (vd: 12 × −5)
      if (toanTu === '−' && (cuoi === '×' || cuoi === '÷')) {
        bieuThuc += '−';
      } else if (cuoi === '−' && (ganCuoi === '×' || ganCuoi === '÷')) {
        // Thay cả cặp "×−" bằng toán tử mới
        bieuThuc = bieuThuc.slice(0, -2) + toanTu;
      } else if ((bieuThuc === '−' || (cuoi === '−' && ganCuoi === '(')) && toanTu !== '−') {
        return;
      } else {
        // Thay thế toán tử cuối cùng
        bieuThuc = bieuThuc.slice(0, -1) + toanTu;
      }
      capNhatXemTruoc();
      capNhatManHinh();
      return;
    }

    // Loại bỏ dấu chấm thừa ở cuối trước khi thêm toán tử (vd: "5." + "+" -> "5+")
    if (cuoi === '.') {
      bieuThuc = bieuThuc.slice(0, -1);
    }

    bieuThuc += toanTu;
    capNhatXemTruoc();
    capNhatManHinh();
  }

  function nhapNgoacThongMinh() {
    if (coLoi || daTinh) {
      bieuThuc = '(';
      giaTriKetQua = '0';
      coLoi = false;
      daTinh = false;
      capNhatManHinh();
      return;
    }

    const ngoacDangMo = demNgoacMoChuaDong(bieuThuc);
    const cuoi = bieuThuc.slice(-1);

    if (!bieuThuc || cuoi === '(' || (TOAN_TU_HAI_NGOI.has(cuoi) && cuoi !== '%')) {
      bieuThuc += '(';
    } else if (ngoacDangMo > 0 && (laChuSo(cuoi) || cuoi === ')' || cuoi === '%')) {
      bieuThuc += ')';
    } else {
      if (cuoi === '.') {
        bieuThuc = bieuThuc.slice(0, -1);
      }
      bieuThuc += '×(';
    }

    capNhatXemTruoc();
    capNhatManHinh();
  }

  function nhapNgoacCuThe(loaiNgoac) {
    if (coLoi || daTinh) {
      if (loaiNgoac === '(') {
        bieuThuc = '(';
        giaTriKetQua = '0';
        coLoi = false;
        daTinh = false;
        capNhatManHinh();
      }
      return;
    }

    const cuoi = bieuThuc.slice(-1);
    if (loaiNgoac === '(') {
      if (laChuSo(cuoi) || cuoi === ')') {
        bieuThuc += '×(';
      } else if (cuoi === '.') {
        bieuThuc = bieuThuc.slice(0, -1) + '×(';
      } else {
        bieuThuc += '(';
      }
    } else if (loaiNgoac === ')') {
      if (demNgoacMoChuaDong(bieuThuc) > 0 && (laChuSo(cuoi) || cuoi === ')' || cuoi === '%')) {
        bieuThuc += ')';
      } else {
        return;
      }
    }

    capNhatXemTruoc();
    capNhatManHinh();
  }

  function xoaKyTuCuoi() {
    if (coLoi) {
      xoaTatCa();
      return;
    }

    if (daTinh) {
      daTinh = false;
    }

    bieuThuc = bieuThuc.slice(0, -1);
    capNhatXemTruoc();
    capNhatManHinh();
  }

  function tinhKetQua() {
    if (!bieuThuc) return;

    try {
      const ketQua = tinhBieuThucAnToan(bieuThuc);
      giaTriKetQua = dinhDangKetQua(ketQua);
      daTinh = true;
      coLoi = false;
      capNhatManHinh();
    } catch (err) {
      giaTriKetQua = err instanceof Error ? err.message : 'Lỗi cú pháp';
      daTinh = false;
      coLoi = true;
      capNhatManHinh();
      kichHoatRungLoi();
    }
  }

  function taoHieuUngBamNut(nut) {
    if (!nut) return;
    nut.classList.add('dang-nhan');
    window.setTimeout(() => {
      nut.classList.remove('dang-nhan');
    }, 120);
  }

  // Lắng nghe sự kiện click trên bàn phím bằng Event Delegation
  elBanPhim.addEventListener('click', (event) => {
    const nut = event.target.closest('button.nut');
    if (!nut) return;

    const action = nut.dataset.action;
    const value = nut.dataset.value;

    switch (action) {
      case 'digit':
        nhapChuSo(value);
        break;
      case 'decimal':
        nhapDauCham();
        break;
      case 'operator':
        nhapPhepTinh(value);
        break;
      case 'paren':
        nhapNgoacThongMinh();
        break;
      case 'clear':
        xoaTatCa();
        break;
      case 'equals':
        tinhKetQua();
        break;
    }
  });

  // Lắng nghe sự kiện bàn phím vật lý
  const BAN_DO_PHIM_ID = {
    '0': 'btn-0',
    '1': 'btn-1',
    '2': 'btn-2',
    '3': 'btn-3',
    '4': 'btn-4',
    '5': 'btn-5',
    '6': 'btn-6',
    '7': 'btn-7',
    '8': 'btn-8',
    '9': 'btn-9',
    '.': 'btn-decimal',
    ',': 'btn-decimal',
    '+': 'btn-add',
    '-': 'btn-subtract',
    '*': 'btn-multiply',
    x: 'btn-multiply',
    X: 'btn-multiply',
    '/': 'btn-divide',
    '%': 'btn-percent',
    '(': 'btn-paren',
    ')': 'btn-paren',
    Enter: 'btn-equals',
    '=': 'btn-equals',
    Escape: 'btn-clear',
    Delete: 'btn-clear',
    c: 'btn-clear',
    C: 'btn-clear',
  };

  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const key = event.key;
    const nutId = BAN_DO_PHIM_ID[key];

    if (key >= '0' && key <= '9') {
      event.preventDefault();
      nhapChuSo(key);
    } else if (key === '.' || key === ',') {
      event.preventDefault();
      nhapDauCham();
    } else if (key === '+') {
      event.preventDefault();
      nhapPhepTinh('+');
    } else if (key === '-') {
      event.preventDefault();
      nhapPhepTinh('−');
    } else if (key === '*' || key === 'x' || key === 'X') {
      event.preventDefault();
      nhapPhepTinh('×');
    } else if (key === '/') {
      event.preventDefault();
      nhapPhepTinh('÷');
    } else if (key === '%') {
      event.preventDefault();
      nhapPhepTinh('%');
    } else if (key === '(' || key === ')') {
      event.preventDefault();
      nhapNgoacCuThe(key);
    } else if (key === 'Enter' || key === '=') {
      event.preventDefault();
      tinhKetQua();
    } else if (key === 'Backspace') {
      event.preventDefault();
      xoaKyTuCuoi();
    } else if (key === 'Escape' || key === 'Delete' || key === 'c' || key === 'C') {
      event.preventDefault();
      xoaTatCa();
    } else {
      return;
    }

    if (nutId) {
      taoHieuUngBamNut(document.getElementById(nutId));
    }
  });

  capNhatManHinh();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', khoiTaoMayTinh);
}

// Xuất hàm kiểm thử khi chạy trong môi trường Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    chuanHoaBieuThuc,
    tachToken,
    chuyenSangHauTo,
    tinhHauTo,
    tinhBieuThucAnToan,
    dinhDangKetQua,
    dinhDangHienThiBieuThuc,
  };
}