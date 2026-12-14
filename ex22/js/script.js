document.addEventListener("DOMContentLoaded", () => {
  const nutGat = document.getElementById("nut-gat");
  const trangThai = document.getElementById("trang-thai");

  if (!nutGat) return;

  nutGat.addEventListener("click", () => {
    const dangToi = document.body.classList.toggle("toi");
    nutGat.setAttribute("aria-checked", String(dangToi));
    if (trangThai) {
      trangThai.textContent = dangToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (mặc định).";
    }
  });
});