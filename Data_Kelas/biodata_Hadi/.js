const btnTema = document.getElementById("btn-tema");
const btnSapa = document.getElementById("btn-sapa");
const namaTampil = document.getElementById("nama-tampil");

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  btnTema.textContent = isDark ? "Mode Terang" : "Mode Gelap";
});

btnSapa.addEventListener("click", () => {
  const nama = namaTampil.textContent.trim();
  alert(`Halo! Terima kasih sudah mengunjungi halaman biodata ${nama}.`);
});