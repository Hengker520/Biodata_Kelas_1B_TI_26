document.addEventListener('DOMContentLoaded', () => {
    // 1. Efek Pembuka "WANTED" saat website dibuka
    const wantedSplash = document.getElementById('wantedSplash');
    const newspaperWrapper = document.querySelector('.newspaper-wrapper');

    if (newspaperWrapper) {
        requestAnimationFrame(() => {
            newspaperWrapper.classList.add('loaded');
        });
    }

    if (wantedSplash) {
        setTimeout(() => {
            wantedSplash.classList.add('hide');
        }, 1450);
    }

    // 2. Navigasi Antar Halaman
    const navButtons = document.querySelectorAll('.nav-btn[data-target]');
    const sections = document.querySelectorAll('.page-section');
    const openNewspaperBtn = document.getElementById('openNewspaperBtn');

    function navigateTo(targetId) {
        sections.forEach((sec) => {
            sec.classList.remove('active');
        });

        navButtons.forEach((btn) => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-target') === targetId) {
                btn.classList.add('active');
            }
        });

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    navButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-target');
            if (target) {
                navigateTo(target);
            }
        });
    });

    // 3. Efek Mengetik (Typing Effect)
    const textsToType = [
        'Nadia Salsabilla Arsa Putri',
        'Alias: ARSA',
        'Teknik Informatika - UHAMKA'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing-text');

    function typeEffect() {
        if (!typingElement) return;
        const currentFullText = textsToType[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentFullText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentFullText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typingSpeed = isDeleting ? 45 : 95;

        if (!isDeleting && charIndex === currentFullText.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textsToType.length;
            typingSpeed = 400;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    setTimeout(typeEffect, 1400);

    // ── Musik Latar (MP3 Lokal) ──
    const musicBtn = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic') || new Audio('assets/audio/assets/audio/Merry Christmas.mp3');
    bgMusic.loop = true;
    bgMusic.volume = 0.6;
    let isPlaying = false;

    function updateMusicButton(playing) {
        isPlaying = playing;
        if (!musicBtn) return;
        musicBtn.textContent = playing ? '🎵 Musik: ON' : '🎵 Musik: OFF';
        musicBtn.classList.toggle('playing', playing);
    }

    async function startMusic() {
        try {
            await bgMusic.play();
            updateMusicButton(true);
        } catch (err) {
            updateMusicButton(false);
            console.error('Gagal memutar audio:', err);
        }
    }

    function stopMusic() {
        bgMusic.pause();
        updateMusicButton(false);
    }

    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                stopMusic();
            } else {
                startMusic();
            }
        });
    }

    // Tombol OPEN MY NEWSPAPER langsung membuka halaman biodata & menyalakan musik
    if (openNewspaperBtn) {
        openNewspaperBtn.addEventListener('click', () => {
            navigateTo('page-bio');
            if (!isPlaying) {
                startMusic();
            }
        });
    }
});