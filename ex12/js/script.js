const oNgay = document.getElementById('o-ngay');
const oThang = document.getElementById('o-thang');
const oNam = document.getElementById('o-nam');
const loiChao = document.getElementById('loi-chao');

const manHinh = {
  nam: document.getElementById('nam'),
  thang: document.getElementById('thang'),
  ngay: document.getElementById('ngay'),
  thu: document.getElementById('thu')
};

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });
const dinhDangThang = new Intl.DateTimeFormat('vi-VN', { month: 'long' });

function vietHoaDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function inLich(ngay, thang, nam) {
  // Date nhận tháng bắt đầu từ 0 nên phải trừ 1
  const mocThoiGian = new Date(nam, thang - 1, ngay);

  manHinh.nam.textContent = mocThoiGian.getFullYear();
  manHinh.thang.textContent = vietHoaDau(dinhDangThang.format(mocThoiGian));
  manHinh.ngay.textContent = mocThoiGian.getDate();
  manHinh.thu.textContent = dinhDangThu.format(mocThoiGian);
}

function chaoTheoBuoi() {
  const gio = new Date().getHours();
  let noiDung = 'Chào buổi tối!';

  if (gio < 12) {
    noiDung = 'Chào buổi sáng!';
  } else if (gio < 18) {
    noiDung = 'Chào buổi chiều!';
  }

  loiChao.textContent = noiDung;
}

document.getElementById('form-lich').addEventListener('submit', function (suKien) {
  suKien.preventDefault();

  inLich(Number(oNgay.value), Number(oThang.value), Number(oNam.value));
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();

inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
chaoTheoBuoi();
