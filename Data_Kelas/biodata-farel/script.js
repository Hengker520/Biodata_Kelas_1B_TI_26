// Matrix Rain Background
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = '0123456789ABCDEF@#$%&*FARELLTI26';
const fontSize = 14;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = 'rgba(6, 9, 14, 0.08)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#00ff88';
  ctx.font = fontSize + 'px Fira Code';

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 45);

// Copy NIM Function
function copyNIM() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText('2603015008').catch(() => {});
  }
  const toast = document.getElementById('toast');
  if (toast) {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }
}

// Interactive Terminal Logic
const termOutput = document.getElementById('term-output');
const termInput = document.getElementById('term-input');

const commands = {
  help: `Daftar perintah tersedia:<br>
    - <span class="term-warn">whoami</span> : Info lengkap Farel Fadillah<br>
    - <span class="term-warn">basecamp</span> : Status markas anak TI 26<br>
    - <span class="term-warn">role</span> : Spesialisasi di Land of Dawn<br>
    - <span class="term-warn">hobi</span> : Kegiatan utama di luar ngoding<br>
    - <span class="term-warn">citacita</span> : Target masa depan<br>
    - <span class="term-warn">ig</span> : Cek Instagram gua<br>
    - <span class="term-warn">clear</span> : Bersihin layar terminal`,
  whoami: `Nama: <b>Farel Fadillah</b> | NIM: <b>2603015008</b><br>Asli Bekasi (22 Sept 2007). Mahasiswa kelas <b>1B Teknik Informatika</b> yang siap ngeramein angkatan 26.`,
  basecamp: `[ACCESS GRANTED] <b>Basecamp TI 26</b> adalah pusat koordinasi, tempat ngopi, mabar, dan nugas bareng anak-anak TI 26. Owner: Farel Fadillah.`,
  role: `Role: <b>ROAMER</b>.<br>Prinsip main: <i>"Gua yang buka map, gua yang pasang badan, lu semua tinggal fokus farming &amp; push turret!"</i>`,
  hobi: `Hobi: <b>Ibadah</b>.<br>Ngoding boleh error, tapi hubungan sama Yang Di Atas wajib 200 OK terus.`,
  citacita: `Cita-cita: <b>BRIMOB</b>.<br>Siap mengabdi buat negara—taktis di lapangan, tangguh di dunia siber!`,
  ig: `Instagram: <a href="https://instagram.com/farelfdh_" target="_blank" style="color:#00ff88;">@farelfdh_</a> — Gas follow, ntar di-follback!`,
};

function appendLine(html) {
  const div = document.createElement('div');
  div.className = 'term-line';
  div.innerHTML = html;
  termOutput.appendChild(div);
  termOutput.scrollTop = termOutput.scrollHeight;
}

function runCommand(cmd) {
  const cleanCmd = cmd.trim().toLowerCase();
  if (!cleanCmd) return;

  appendLine(`<span class="term-prompt">farel@1b-ti:~$</span> <span class="term-cmd">${cleanCmd}</span>`);

  if (cleanCmd === 'clear') {
    termOutput.innerHTML = '';
    return;
  }

  if (commands[cleanCmd]) {
    appendLine(commands[cleanCmd]);
  } else {
    appendLine(`<span style="color:#ff2a5f;">Command '${cleanCmd}' kagak dikenal, bre. Ketik 'help' buat liat daftar perintah.</span>`);
  }
}

function handleForm(e) {
  e.preventDefault();
  runCommand(termInput.value);
  termInput.value = '';
}
