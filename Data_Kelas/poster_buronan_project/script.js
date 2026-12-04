// Interaktivitas Poster Buronan Kampus - Fahri Wijayana

document.addEventListener('DOMContentLoaded', () => {
  const btnStamp = document.getElementById('btnStamp');
  const capturedStamp = document.getElementById('capturedStamp');
  const liveStatusText = document.getElementById('liveStatusText');
  const statusFieldVal = document.getElementById('statusFieldVal');

  const btnUpload = document.getElementById('btnUpload');
  const mugshotFrame = document.getElementById('mugshotFrame');
  const photoInput = document.getElementById('photoInput');
  const mugshotImg = document.getElementById('mugshotImg');

  const btnTrace = document.getElementById('btnTrace');
  const btnCopyPhone = document.getElementById('btnCopyPhone');
  const btnPrint = document.getElementById('btnPrint');
  const copyCaseBtn = document.getElementById('copyCaseBtn');
  const rewardBox = document.getElementById('rewardBox');
  const warningFooter = document.getElementById('warningFooter');
  const wantedTitle = document.getElementById('wantedTitle');

  const infoModal = document.getElementById('infoModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalActionBtn = document.getElementById('modalActionBtn');
  const toast = document.getElementById('toast');

  let isCaptured = false;
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  function openModal(title, bodyHtml, showWaButton = false) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalActionBtn.style.display = showWaButton ? 'inline-flex' : 'none';
    infoModal.classList.add('open');
  }

  function closeModal() {
    infoModal.classList.remove('open');
  }

  modalCloseBtn.addEventListener('click', closeModal);
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) closeModal();
  });

  modalActionBtn.addEventListener('click', () => {
    window.open('https://wa.me/6285819677811?text=Halo%20Fahri%20(The%20Coder),%20lokasi%20kamu%20sudah%20terlacak!', '_blank');
  });

  // 1. Toggle Stempel Tertangkap
  btnStamp.addEventListener('click', () => {
    isCaptured = !isCaptured;
    if (isCaptured) {
      capturedStamp.classList.add('active');
      btnStamp.textContent = '🔓 LEPAS STEMPEL';
      liveStatusText.textContent = 'STATUS: SUDAH DIAMANKAN';
      statusFieldVal.textContent = 'TERTANGKAP DI LAB KOMPUTER';
      showToast('🚨 Subjek Fahri Wijayana berhasil diberi cap TERTANGKAP!');
    } else {
      capturedStamp.classList.remove('active');
      btnStamp.textContent = '🚨 CAP TERTANGKAP';
      liveStatusText.textContent = 'STATUS: BURON AKTIF';
      statusFieldVal.textContent = 'AKTIF BERKELIARAN (MAHASISWA)';
      showToast('⚠️ Status kembali menjadi BURON AKTIF.');
    }
  });

  // 2. Ganti Foto Mugshot
  function triggerPhotoUpload() {
    photoInput.click();
  }

  btnUpload.addEventListener('click', triggerPhotoUpload);
  mugshotFrame.addEventListener('click', triggerPhotoUpload);

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      mugshotImg.src = event.target.result;
      showToast('📷 Foto mugshot berhasil diperbarui!');
    };
    reader.readAsDataURL(file);
  });

  // 3. Lacak Sinyal GPS Simulasi
  btnTrace.addEventListener('click', () => {
    const locations = [
      'Lab Pemrograman Dasar — Sedang membuka VS Code & Java JDK',
      'Lapangan Futsal Kampus — Posisi pivot, siap mencetak gol',
      'Kantin Kampus — Sedang memikirkan logika if-else & algoritma',
      'Ruang Kelas 1B — Terpantau sedang membuat dosen kebingungan'
    ];
    const randomLoc = locations[Math.floor(Math.random() * locations.length)];
    openModal(
      '📡 HASIL PELACAKAN SATELIT',
      `<strong>Target:</strong> Fahri Wijayana ("The Coder")<br>
       <strong>NIM:</strong> 2601035016<br>
       <strong>Sinyal Terakhir:</strong> ${randomLoc}<br>
       <strong>Nomor Lacak:</strong> 0858-1967-7811`,
      true
    );
  });

  // 4. Salin Nomor Kontak
  function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`📋 ${label} disalin: ${text}`);
    }).catch(() => {
      showToast(`Info: ${text}`);
    });
  }

  btnCopyPhone.addEventListener('click', () => {
    copyText('0858-1967-7811', 'Nomor HP');
  });

  copyCaseBtn.addEventListener('click', () => {
    copyText('32601-035016', 'Nomor Berkas');
  });

  // 5. Klik Baris Tabel Biodata
  document.querySelectorAll('.clickable-row[data-copy]').forEach((row) => {
    row.addEventListener('click', () => {
      const val = row.getAttribute('data-copy');
      const lbl = row.getAttribute('data-label');
      copyText(val, lbl);
    });
  });

  // 6. Klik Keahlian Khusus (Skill Pills)
  const skillDetails = {
    'Algoritma': 'Menguasai percabangan kompleks, logika boolean, dan pemecahan masalah terstruktur tanpa bug.',
    'Java/C++': 'Mampu menulis kode Java (OOP) & C++ dengan kecepatan tinggi di VS Code hingga membuat compiler terkejut.',
    'Futsal': 'Kelincahan tinggi di lapangan futsal; sulit dijaga oleh bek lawan maupun deadline tugas.'
  };

  document.querySelectorAll('.tag-pill').forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      const skill = pill.getAttribute('data-skill');
      openModal(`⚡ ANALISIS KEAHLIAN: ${skill.toUpperCase()}`, skillDetails[skill] || 'Keahlian tingkat lanjut.');
    });
  });

  // 7. Klik Kotak Reward
  rewardBox.addEventListener('click', () => {
    openModal(
      '💰 KLAIM HADIAH Rp 100.000.000,-',
      'Untuk mengklaim hadiah penangkapan <strong>Fahri Wijayana (NIM 2601035016)</strong>, harap laporkan titik koordinat kampus atau hubungi langsung nomor pelacakan di bawah ini.',
      true
    );
  });

  // 8. Klik Peringatan Bawah & Judul WANTED
  warningFooter.addEventListener('click', () => {
    showToast('⚠️ Waspada! Jangan tantang subjek adu coding maupun tanding futsal!');
  });

  wantedTitle.addEventListener('click', () => {
    showToast('🔍 Berkas #32601-035016 — Bureau of Investigation & Cyber Crime');
  });

  // 9. Cetak Poster
  btnPrint.addEventListener('click', () => {
    window.print();
  });
});
