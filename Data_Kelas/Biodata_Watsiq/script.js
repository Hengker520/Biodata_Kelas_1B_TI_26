document.addEventListener("DOMContentLoaded", function () {
  const photoInput = document.getElementById("photoInput");
  const profilePhoto = document.getElementById("profilePhoto");

  if (!photoInput || !profilePhoto) {
    console.error("Elemen foto tidak ditemukan. Periksa ID di index.html.");
    return;
  }

  photoInput.addEventListener("change", function () {
    const selectedFile = photoInput.files[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Silakan pilih file gambar.");
      photoInput.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    profilePhoto.src = imageUrl;
  });
});
