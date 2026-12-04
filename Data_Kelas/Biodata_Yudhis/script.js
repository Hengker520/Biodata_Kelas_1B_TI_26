// Menampilkan sapaan sesuai waktu saat halaman dibuka
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour >= 4 && hour < 11) {
    greeting.textContent = "Selamat pagi! Terima kasih sudah mengunjungi profil saya.";
} else if (hour >= 11 && hour < 15) {
    greeting.textContent = "Selamat siang! Terima kasih sudah mengunjungi profil saya.";
} else if (hour >= 15 && hour < 18) {
    greeting.textContent = "Selamat sore! Terima kasih sudah mengunjungi profil saya.";
} else {
    greeting.textContent = "Selamat malam! Terima kasih sudah mengunjungi profil saya.";
}

// Tombol untuk mengganti tema terang dan gelap
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Mode terang";
    } else {
        themeButton.textContent = "🌙 Mode gelap";
    }
});

// Tombol untuk menyalin NIM
const copyButton = document.getElementById("copyButton");
const nimValue = document.getElementById("nimValue");

copyButton.addEventListener("click", async function () {
    const nim = nimValue.textContent.trim();

    try {
        await navigator.clipboard.writeText(nim);
        copyButton.textContent = "NIM berhasil disalin!";
    } catch (error) {
        copyButton.textContent = "NIM: " + nim;
    }

    setTimeout(function () {
        copyButton.textContent = "Salin NIM";
    }, 2000);
});
