const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

if (form && ketQua) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      ketQua.classList.add("d-none");
      return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const kyNangInput = form.querySelector('input[name="kn"]:checked');
    const kyNang = kyNangInput ? kyNangInput.value : "";

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    ketQua.textContent = "";
    ketQua.classList.add("d-none");
  });
}
