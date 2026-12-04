let tmr;
function notif(txt) {
    const el = document.getElementById('toast');
    el.textContent = txt;
    el.classList.add('show');
    clearTimeout(tmr);
    tmr = setTimeout(() => el.classList.remove('show'), 2200);
}

function salin(teks, pesan) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(teks).then(() => notif(pesan)).catch(() => notif(pesan));
    } else {
        notif(pesan);
    }
}

function copyBio() {
    salin(
        "Syahril Ardiansyah | NIM: 2603015090 | 1B Teknik Informatika | Jakarta, 12 Okt 2007 | Hobi: Musik, nongkrong | Favorit: Ayam gepuk & RRQ",
        "Seluruh biodata disalin!"
    );
}

function loadFoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = function(ev) {
        const f = document.getElementById('frame');
        let img = f.querySelector('img');
        if (!img) {
            img = document.createElement('img');
            f.appendChild(img);
        }
        img.src = ev.target.result;
        notif("Foto berhasil diganti!");
    };
    r.readAsDataURL(file);
}

function toggleBW(e) {
    e.stopPropagation();
    const f = document.getElementById('frame');
    f.classList.toggle('color');
    const isColor = f.classList.contains('color');
    document.getElementById('bwBtn').textContent = isColor ? 'WARNA ASLI' : 'B&W ON';
    notif(isColor ? "Filter warna asli aktif" : "Filter hitam-putih zine aktif");
}

let audioCtx = null;
let vibeOn = false;
let vibeInterval = null;

function playLoFiChord() {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        const notes = [261.63, 329.63, 392.00, 493.88];
        const now = audioCtx.currentTime;
        notes.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.08);
            gain.gain.setValueAtTime(0.001, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.025, now + idx * 0.08 + 0.15);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + idx * 0.08);
            osc.stop(now + 2.2);
        });
    } catch (err) {}
}

function toggleVibe() {
    vibeOn = !vibeOn;
    const p = document.getElementById('vibePill');
    p.textContent = vibeOn ? '❚❚ CHILL ON' : '▶ VIBE';
    p.classList.toggle('on', vibeOn);
    if (vibeOn) {
        playLoFiChord();
        vibeInterval = setInterval(playLoFiChord, 2600);
        notif("Mode nongkrong + musik aktif!");
    } else {
        clearInterval(vibeInterval);
        notif("Musik dijeda.");
    }
}

const listCabe = ["CABE: 10", "CABE: 25", "CABE: 50 🔥", "CABE: 5"];
let iCabe = 0;
function gantiCabe() {
    iCabe = (iCabe + 1) % listCabe.length;
    document.getElementById('cabePill').textContent = listCabe[iCabe];
    notif("Level pedas: " + listCabe[iCabe]);
}

let rrq = 0;
function klikRRQ() {
    rrq++;
    document.getElementById('rrqPill').textContent = "VIVA RRQ! (" + rrq + "x)";
    notif("VIVA RRQ! Kingdom 1B hadir!");
}

const listStat = [
    ["Mahasiswa Teknik Informatika 1B", "ONLINE"],
    ["Lagi ngoding sambil dengerin playlist", "CODING"],
    ["Lagi di tongkrongan / beli ayam gepuk", "AFK"]
];
let iStat = 0;
function gantiStatus() {
    iStat = (iStat + 1) % listStat.length;
    document.getElementById('statTxt').textContent = listStat[iStat][0];
    document.getElementById('statPill').textContent = listStat[iStat][1];
    notif("Status: " + listStat[iStat][1]);
}

const listQuote = [
    '"Error di terminal bisa di-debug pelan-pelan, tapi urusan nongkrong sama ayam gepuk nggak boleh di-skip."',
    '"Playlist jalan terus, kopi aman, tinggal nunggu kode compile tanpa warning."',
    '"Kelas 1B Informatika: siang pusingin algoritma, malam dukung RRQ sampai menang."'
];
let iQuote = 0;
function gantiQuote() {
    iQuote = (iQuote + 1) % listQuote.length;
    document.getElementById('qTxt').textContent = listQuote[iQuote];
    notif("Quote diganti!");
}
