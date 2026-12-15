function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  // Tách chữ số hàng chục (Math.floor(n / 10)) và hàng đơn vị (n % 10)
  const gioChuc = Math.floor(gio / 10);
  const gioDonVi = gio % 10;

  const phutChuc = Math.floor(phut / 10);
  const phutDonVi = phut % 10;

  const giayChuc = Math.floor(giay / 10);
  const giayDonVi = giay % 10;

  // Ánh xạ sang ảnh images/00.gif -> images/09.gif
  document.getElementById("gio1").src = `images/0${gioChuc}.gif`;
  document.getElementById("gio2").src = `images/0${gioDonVi}.gif`;

  document.getElementById("phut1").src = `images/0${phutChuc}.gif`;
  document.getElementById("phut2").src = `images/0${phutDonVi}.gif`;

  document.getElementById("giay1").src = `images/0${giayChuc}.gif`;
  document.getElementById("giay2").src = `images/0${giayDonVi}.gif`;

  // Cập nhật lời chào theo giờ hệ thống
  const loiChaoEl = document.getElementById("loiChao");
  if (gio < 12) {
    loiChaoEl.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChaoEl.textContent = "Chào buổi chiều";
  } else {
    loiChaoEl.textContent = "Chào buổi tối";
  }
}

// Chạy ngay khi tải trang và lặp lại mỗi giây
capNhat();
setInterval(capNhat, 1000);