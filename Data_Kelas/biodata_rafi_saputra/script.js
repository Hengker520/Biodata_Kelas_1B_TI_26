document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  // 1. Tab / Section Filter Navigation
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.content-section');

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      navButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.getAttribute('data-target');
      sections.forEach((sec) => {
        if (target === 'all' || sec.getAttribute('data-section') === target) {
          sec.classList.remove('hidden');
        } else {
          sec.classList.add('hidden');
        }
      });
    });
  });

  // 2. Photo Upload / Replacement
  const photoFrame = document.getElementById('photoFrame');
  const photoInput = document.getElementById('photoInput');
  const profileImg = document.getElementById('profileImg');

  photoFrame.addEventListener('click', () => {
    photoInput.click();
  });

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      profileImg.src = event.target.result;
      photoFrame.classList.add('has-image');
      showToast('Foto profil berhasil diperbarui!');
    };
    reader.readAsDataURL(file);
  });

  // 3. Copy NIM & Biodata Rows
  const copyNimBtn = document.getElementById('copyNimBtn');
  copyNimBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('2603015030');
    showToast('NIM 2603015030 disalin!');
  });

  document.querySelectorAll('.copy-row').forEach((row) => {
    row.addEventListener('click', () => {
      const value = row.getAttribute('data-copy');
      navigator.clipboard.writeText(value);
      showToast(`Tersalin: ${value}`);
    });
  });

  // 4. Expandable Character Cards
  document.querySelectorAll('.trait-card').forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('expanded');
    });
  });

  // 5. Interactive Message Wall
  const connectForm = document.getElementById('connectForm');
  const messageWall = document.getElementById('messageWall');

  connectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const sender = document.getElementById('senderName').value.trim();
    const topic = document.getElementById('topicSelect').value;
    const msg = document.getElementById('messageInput').value.trim();

    if (!sender || !msg) return;

    const item = document.createElement('div');
    item.className = 'wall-item';
    item.innerHTML = `
      <div class="wall-meta">${sender} // ${topic}</div>
      <div>${msg}</div>
    `;
    messageWall.prepend(item);
    connectForm.reset();
    showToast('Sapaan terkirim ke dinding kelas 1B!');
  });
});
