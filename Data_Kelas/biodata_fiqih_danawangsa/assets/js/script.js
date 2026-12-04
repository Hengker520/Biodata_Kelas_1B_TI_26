let isEditMode = false;

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => {
        toast.classList.remove('show');
      }, 2400);
    }

    function toggleEditMode() {
      isEditMode = !isEditMode;
      const btn = document.getElementById('toggleEditBtn');
      const editables = document.querySelectorAll('.editable');

      if (isEditMode) {
        document.body.classList.add('edit-mode');
        btn.textContent = '✅ Mode Edit: ON';
        btn.classList.remove('btn-outline');
        btn.classList.add('btn-success');
        editables.forEach(el => el.setAttribute('contenteditable', 'true'));
        showToast('Mode Edit aktif! Klik teks mana saja untuk mengubah isi.');
      } else {
        document.body.classList.remove('edit-mode');
        btn.textContent = '✏️ Mode Edit: OFF';
        btn.classList.remove('btn-success');
        btn.classList.add('btn-outline');
        editables.forEach(el => el.removeAttribute('contenteditable'));
        showToast('Perubahan disimpan di halaman.');
      }
    }

    function copyText(text, label) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(label + ' berhasil disalin: ' + text);
      });
    }

    function copyAllBiodata() {
      const rows = document.querySelectorAll('.data-table tr');
      let lines = ['BIODATA MAHASISWA', '===================='];
      rows.forEach(row => {
        const label = row.querySelector('.col-label')?.innerText.trim();
        const val = row.querySelector('.editable')?.innerText.trim();
        if (label && val) {
          lines.push(`${label}: ${val}`);
        }
      });
      navigator.clipboard.writeText(lines.join('\n')).then(() => {
        showToast('Seluruh biodata berhasil disalin ke clipboard!');
      });
    }

    function openPhotoModal() {
      document.getElementById('photoModal').classList.add('open');
    }

    function closePhotoModal(e) {
      if (e.target.id === 'photoModal') {
        document.getElementById('photoModal').classList.remove('open');
      }
    }

    function changePhoto(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        document.getElementById('profilePhoto').src = e.target.result;
        document.getElementById('modalPhotoImg').src = e.target.result;
        showToast('Foto profil berhasil diperbarui!');
      };
      reader.readAsDataURL(file);
    }
