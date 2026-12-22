const I18N = {
  id: {
    nav_home: 'Beranda', nav_toc: 'Daftar Isi', nav_cmp: 'AR vs VR',
    nav_ref: 'Pustaka', nav_author: 'Identitas Penulis', nav_feedback: 'Kritik & Saran',
    back_home: '← Kembali ke Beranda',
    hero_cta: 'Learn • Explore • Innovate →',
    hero_by: '✍️ Rahmah Aulia Ramadhani • Sistem Informasi, UIN Sumatera Utara • Desember 2026',
    typed: 'Mengenal inovasi teknologi digital dari IoT, SaaS, Blockchain, VR, hingga AR.',
    toc_title: '🚀 Jelajahi Materi Teknologi',
    toc_sub1: 'Pelajari lima teknologi yang berperan dalam perkembangan dunia digital.',
    toc_sub2: 'Kelima teknologi ini saling melengkapi: IoT menghasilkan data, SaaS dan cloud mengolah serta menyediakannya, blockchain mengamankannya, sedangkan VR dan AR menampilkannya dalam pengalaman yang lebih nyata.',
    c1_sum: 'Kenali cara benda sehari-hari terhubung melalui sensor dan internet untuk bertukar data serta bekerja secara otomatis.',
    c2_sum: 'Pelajari layanan perangkat lunak berbasis cloud yang bisa dipakai lewat internet tanpa instalasi dan tanpa server sendiri.',
    c3_sum: 'Pahami buku besar digital terdesentralisasi yang mencatat transaksi secara transparan dan sulit dipalsukan.',
    c4_sum: 'Jelajahi teknologi yang memindahkan pengguna ke dunia virtual tiga dimensi lewat headset dan perangkat imersif.',
    c5_sum: 'Kenali teknologi yang menambahkan objek digital ke dunia nyata melalui kamera dan layar perangkat.',
    c6_title: '6. Perbandingan Kekuatan AR dan VR',
    c6_sum: 'Bandingkan kekuatan AR terhadap VR dari sisi persepsi, kenyamanan, interaksi, pembelajaran, dan aksesibilitas.',
    date_pub: '📅 Terbit: 21 Desember 2026',
    read_more: 'Baca selengkapnya →',
    ref_title: '📚 Daftar Pustaka', ref_j: 'A. Jurnal', ref_b: 'B. Buku', ref_w: 'C. Sumber Pendukung dari Web',
    fb_title: 'Kritik & Saran', fb_sub: 'Ada masukan untuk blog ini? Kirim lewat form di bawah, ya, kawan!',
    ph_name: 'Nama', ph_msg: 'Tulis pesanmu di sini...', opt_saran: 'Saran', opt_kritik: 'Kritik', fb_btn: 'Kirim Pesan ✉️',
    au_title: 'Identitas Penulis', au_name: 'Nama', au_univ: 'Perguruan Tinggi',
    au_fac: 'Fakultas', au_fac_v: 'Sains dan Teknologi',
    au_prodi: 'Program Studi', au_prodi_v: 'Sistem Informasi',
    au_mk: 'Mata Kuliah', au_mk_v: 'Pengantar Teknologi Informasi'
  },
  en: {
    nav_home: 'Home', nav_toc: 'Contents', nav_cmp: 'AR vs VR',
    nav_ref: 'References', nav_author: 'Author', nav_feedback: 'Feedback',
    back_home: '← Back to Home',
    hero_cta: 'Learn • Explore • Innovate →',
    hero_by: '✍️ Rahmah Aulia Ramadhani • Information Systems, UIN Sumatera Utara • December 2026',
    typed: 'Exploring digital technology innovations from IoT, SaaS, Blockchain, VR, to AR.',
    toc_title: '🚀 Explore Technology Topics',
    toc_sub1: 'Learn five core technologies shaping today’s digital world.',
    toc_sub2: 'These five technologies complement each other: IoT generates data, SaaS and cloud process and deliver it, blockchain secures it, while VR and AR present it through immersive experiences.',
    c1_sum: 'Learn how everyday objects connect through sensors and the internet to exchange data and operate automatically.',
    c2_sum: 'Explore cloud-based software accessible over the internet without local installation or self-managed servers.',
    c3_sum: 'Understand decentralized digital ledgers that record transactions transparently and resist tampering.',
    c4_sum: 'Discover technology that places users inside three-dimensional virtual worlds using headsets and immersive devices.',
    c5_sum: 'Learn how technology overlays digital objects onto the real world through cameras and screens.',
    c6_title: '6. Comparing AR and VR Strengths',
    c6_sum: 'Compare AR and VR in terms of real-world perception, visual comfort, interaction, learning, and accessibility.',
    date_pub: '📅 Published: December 21, 2026',
    read_more: 'Read more →',
    ref_title: '📚 References', ref_j: 'A. Journals', ref_b: 'B. Books', ref_w: 'C. Web Sources',
    fb_title: 'Feedback & Suggestions', fb_sub: 'Have thoughts about this blog? Send a message using the form below!',
    ph_name: 'Name', ph_msg: 'Write your message here...', opt_saran: 'Suggestion', opt_kritik: 'Critique', fb_btn: 'Send Message ✉️',
    au_title: 'Author Profile', au_name: 'Name', au_univ: 'University',
    au_fac: 'Faculty', au_fac_v: 'Science and Technology',
    au_prodi: 'Study Program', au_prodi_v: 'Information Systems',
    au_mk: 'Course', au_mk_v: 'Introduction to Information Technology'
  }
};

// Pelacak progres lintas halaman
const PROG_KEY = 'rahmah_tech_progress_v1';
const ALL_TOPICS = ['iot', 'saas', 'blockchain', 'vr', 'ar', 'perbandingan'];
const TOTAL_TERMS = 18;
const TOTAL_CHALLENGES = 6;

const Prog = (() => {
  const data = { read: [], terms: [], challenges: [], bestScore: 0 };
  try {
    const raw = JSON.parse(localStorage.getItem(PROG_KEY) || 'null');
    if (raw) {
      if (Array.isArray(raw.read)) data.read = raw.read;
      if (Array.isArray(raw.terms)) data.terms = raw.terms;
      if (Array.isArray(raw.challenges)) data.challenges = raw.challenges;
      if (typeof raw.bestScore === 'number') data.bestScore = raw.bestScore;
    }
  } catch (e) {}

  function save() {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(data)); } catch (e) {}
  }

  let btn, panel;

  function calcPct() {
    const rPart = 50 * (data.read.length / ALL_TOPICS.length);
    const cPart = 40 * (data.challenges.length / TOTAL_CHALLENGES);
    const tPart = 10 * (Math.min(data.terms.length, TOTAL_TERMS) / TOTAL_TERMS);
    return Math.min(100, Math.round(rPart + cPart + tPart));
  }

  function renderUI() {
    if (!btn || !panel) return;
    const pct = calcPct();
    const isEn = curLang === 'en';
    btn.textContent = (isEn ? '📈 Progress ' : '📈 Progres ') + pct + '%';

    const items = ALL_TOPICS.map(id => {
      const done = data.read.includes(id);
      const label = id === 'perbandingan' ? 'AR vs VR' : id.toUpperCase();
      return `<li>${done ? '✅' : '⬜'} ${label}</li>`;
    }).join('');

    panel.innerHTML = `
      <b>${isEn ? '📈 Learning Progress' : '📈 Progres Belajar'}: ${pct}%</b>
      <div style="height:9px;border-radius:6px;background:rgba(255,255,255,.15);overflow:hidden;margin:8px 0">
        <i style="display:block;height:100%;width:${pct}%;background:linear-gradient(90deg,#3fc8ff,#b794f6)"></i>
      </div>
      <ul style="list-style:none;padding:0;margin:8px 0">${items}</ul>
      <div style="font-size:12.5px;opacity:.9">
        🎯 Challenge: <b>${data.challenges.length}/${TOTAL_CHALLENGES}</b> (${isEn ? 'best' : 'terbaik'}: ${data.bestScore})<br>
        🗂️ ${isEn ? 'Glossary terms' : 'Istilah glosarium'}: <b>${Math.min(data.terms.length, TOTAL_TERMS)}/${TOTAL_TERMS}</b>
      </div>
      <button type="button" id="resetProgBtn" style="margin-top:10px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;border-radius:8px;padding:4px 10px;font-size:12px;cursor:pointer">${isEn ? 'Reset Progress' : 'Reset Progres'}</button>
    `;

    const rb = document.getElementById('resetProgBtn');
    if (rb) {
      rb.onclick = () => {
        data.read = [];
        data.terms = [];
        data.challenges = [];
        data.bestScore = 0;
        save();
        renderUI();
      };
    }
  }

  function mount() {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:90;border:0;border-radius:24px;padding:10px 16px;font:600 13.5px/1 Poppins,sans-serif;color:#fff;background:linear-gradient(90deg,#1f6feb,#7c3aed);box-shadow:0 4px 16px rgba(0,0,0,.35);cursor:pointer';

    panel = document.createElement('div');
    panel.style.cssText = 'position:fixed;left:14px;bottom:58px;z-index:90;width:min(290px,calc(100vw - 28px));display:none;padding:14px 16px;border-radius:14px;background:#0d2350;color:#e6efff;border:1px solid rgba(120,190,255,.35);box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:13.5px;line-height:1.55';

    btn.onclick = () => {
      panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
    };

    document.body.appendChild(panel);
    document.body.appendChild(btn);
    renderUI();
  }

  return {
    mount,
    refresh: renderUI,
    markRead(topicId) {
      if (ALL_TOPICS.includes(topicId) && !data.read.includes(topicId)) {
        data.read.push(topicId);
        save();
        renderUI();
      }
    },
    markTerm(termKey) {
      if (!data.terms.includes(termKey)) {
        data.terms.push(termKey);
        save();
        renderUI();
      }
    },
    markChallenge(caseId, score) {
      if (!data.challenges.includes(caseId)) {
        data.challenges.push(caseId);
      }
      if (typeof score === 'number' && score > data.bestScore) {
        data.bestScore = score;
      }
      save();
      renderUI();
    }
  };
})();

window.Prog = Prog; // agar bisa dipanggil dari halaman materi

let curLang = 'id';
try { curLang = localStorage.getItem('lang') || 'id'; } catch (e) {}

function applyLang(lang) {
  curLang = lang === 'en' ? 'en' : 'id';
  try { localStorage.setItem('lang', curLang); } catch (e) {}
  const dict = I18N[curLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll('[data-ph]').forEach(el => {
    const k = el.dataset.ph;
    if (dict[k]) el.placeholder = dict[k];
  });
  const lgId = document.getElementById('lgId');
  const lgEn = document.getElementById('lgEn');
  if (lgId) lgId.classList.toggle('on', curLang === 'id');
  if (lgEn) lgEn.classList.toggle('on', curLang === 'en');
  Prog.refresh();
}

// Terjemahan seluruh isi halaman dengan Google Terjemahan
function aturCookie(lang) {
  const isi = lang === 'en' ? 'googtrans=/id/en;path=/' : 'googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';
  document.cookie = isi;
  if (location.hostname) document.cookie = isi + ';domain=.' + location.hostname;
}

function gantiBahasa(lang) {
  applyLang(lang);
  aturCookie(lang);
  location.reload();
}

function aturTerjemahan(lang) {
  aturCookie(lang);
  if (lang !== 'en') return;
  // Daftar pustaka dan teks berjalan tidak ikut diterjemahkan mesin
  document.querySelectorAll('.ref li, #typedSubtitle').forEach(el => el.setAttribute('translate', 'no'));
  const gaya = document.createElement('style');
  gaya.textContent = '.skiptranslate{display:none!important}body{top:0!important}';
  document.head.appendChild(gaya);
  const wadah = document.createElement('div');
  wadah.id = 'gt';
  wadah.style.display = 'none';
  document.body.appendChild(wadah);
  window.googleTranslateElementInit = () => {
    new google.translate.TranslateElement({ pageLanguage: 'id', includedLanguages: 'en', autoDisplay: false }, 'gt');
  };
  const sc = document.createElement('script');
  sc.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  sc.onerror = gagalTerjemah;
  document.body.appendChild(sc);

  // Pilih bahasa Inggris langsung di widget, tanpa bergantung pada cookie
  let coba = 0;
  const tunggu = setInterval(() => {
    const pilih = document.querySelector('.goog-te-combo');
    if (pilih && pilih.querySelector('option[value="en"]')) {
      clearInterval(tunggu);
      pilih.value = 'en';
      pilih.dispatchEvent(new Event('change'));
    } else if (++coba > 40) {
      clearInterval(tunggu);
      gagalTerjemah();
    }
  }, 250);
}

function gagalTerjemah() {
  if (document.getElementById('gtGagal')) return;
  const p = document.createElement('p');
  p.id = 'gtGagal';
  p.textContent = 'Translation could not load. Check your internet connection or ad blocker.';
  p.style.cssText = 'text-align:center;padding:8px;background:#f59e0b;color:#1f2937';
  const nav = document.getElementById('mainNav');
  if (nav) nav.after(p);
}

document.addEventListener('DOMContentLoaded', () => {
  const lgId = document.getElementById('lgId');
  const lgEn = document.getElementById('lgEn');
  if (lgId) lgId.onclick = () => gantiBahasa('id');
  if (lgEn) lgEn.onclick = () => gantiBahasa('en');
  applyLang(curLang);
  aturTerjemahan(curLang);

  const dm = document.getElementById('dm');
  function setDM(on) {
    document.body.classList.toggle('dark', on);
    if (dm) dm.textContent = on ? '☀️ Mode' : '🌙 Mode';
    try { localStorage.setItem('dm', on ? '1' : '0'); } catch (e) {}
  }
  if (dm) dm.onclick = e => { e.preventDefault(); setDM(!document.body.classList.contains('dark')); };
  try { if (localStorage.getItem('dm') === '0') setDM(false); } catch (e) {}

  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('menuToggle');
  if (nav && toggle) {
    toggle.onclick = () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = open ? '✕ <span>Tutup</span>' : '☰ <span>Menu</span>';
    };
  }

  const typed = document.getElementById('typedSubtitle');
  if (typed) {
    let i = 0, del = false;
    function tick() {
      const full = I18N[curLang].typed;
      typed.textContent = full.slice(0, i);
      if (!del && i < full.length) { i++; setTimeout(tick, 45); }
      else if (!del) { del = true; setTimeout(tick, 2200); }
      else if (i > 0) { i--; setTimeout(tick, 22); }
      else { del = false; setTimeout(tick, 450); }
    }
    tick();
  }

  const bar = document.getElementById('bar');
  const topBtn = document.getElementById('top');
  addEventListener('scroll', () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar && max > 0) bar.style.width = (h.scrollTop / max * 100) + '%';
    if (topBtn) topBtn.style.display = h.scrollTop > 400 ? 'block' : 'none';
  }, { passive: true });

  const lb = document.getElementById('lb');
  if (lb) {
    document.querySelectorAll('figure img').forEach(img => {
      img.onclick = () => { lb.firstChild.src = img.src; lb.style.display = 'flex'; };
    });
    lb.onclick = () => { lb.style.display = 'none'; };
  }

  const gc = document.getElementById('gcTotal');
  if (gc) {
    fetch('https://rahmahsworld.goatcounter.com/counter/' + encodeURIComponent('/explore-technology') + '.json')
      .then(r => r.json())
      .then(d => { gc.textContent = d.count || '–'; })
      .catch(() => { gc.textContent = '–'; });
  }

  Prog.mount();
});