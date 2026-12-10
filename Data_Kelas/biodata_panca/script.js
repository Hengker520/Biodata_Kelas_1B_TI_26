/* =========================================================
   1. KUTIPAN — tambah atau ubah sesuka hati.
   Tiap kutipan diapit tanda kutip dan diakhiri koma.
   ========================================================= */
const daftarKutipan = [
  "Program yang baik berawal dari logika yang runtut, bukan dari baris yang banyak.",
  "Masalah besar hanyalah kumpulan masalah kecil yang belum dipecah.",
  "Setiap aplikasi dimulai dari satu baris kode pertama.",
  "Debugging adalah seni bertanya pada program sampai ia mau menjawab.",
  "Berpikir terstruktur: pahami masalahnya, rancang langkahnya, baru tulis kodenya."
];

const elKutipan = document.getElementById("kutipan");
const elTeks    = document.getElementById("teks-kutipan");
const elTombol  = document.getElementById("tombol-kutipan");
let indeks = 0;

function tampilkanKutipan(i) {
  elTeks.textContent = "\u201C" + daftarKutipan[i] + "\u201D";
}

// Ganti kutipan dengan transisi pudar yang halus
elTombol.addEventListener("click", function () {
  elKutipan.classList.add("is-hidden");
  setTimeout(function () {
    indeks = (indeks + 1) % daftarKutipan.length;
    tampilkanKutipan(indeks);
    elKutipan.classList.remove("is-hidden");
  }, 400);
});

tampilkanKutipan(indeks);

/* =========================================================
   2. USIA OTOMATIS dari tanggal lahir
   ========================================================= */
const lahir = { tahun: 2008, bulan: 2, tanggal: 10 };   // bulan 1-12
const hariIni = new Date();
let umur = hariIni.getFullYear() - lahir.tahun;
const sudahUlangTahun =
  (hariIni.getMonth() + 1 > lahir.bulan) ||
  (hariIni.getMonth() + 1 === lahir.bulan && hariIni.getDate() >= lahir.tanggal);
if (!sudahUlangTahun) umur--;
document.getElementById("umur").textContent = umur + " tahun";

/* =========================================================
   3. FOTO PROFIL — jika file foto/profil.jpg tidak ada,
   tampilkan monogram "PRS" sebagai gantinya.
   ========================================================= */
const elFoto   = document.getElementById("foto-profil");
const elAvatar = document.getElementById("avatar");

function tandaiTanpaFoto() { elAvatar.classList.add("no-photo"); }

elFoto.addEventListener("error", tandaiTanpaFoto);
// Jaga-jaga jika gagal dimuat sebelum script berjalan
if (elFoto.complete && elFoto.naturalWidth === 0) tandaiTanpaFoto();

/* =========================================================
   4. TAHUN DI FOOTER
   ========================================================= */
document.getElementById("tahun").textContent = hariIni.getFullYear();