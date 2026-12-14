/* ============================================================
   أكاديمية بصمة للتعليم — سكربت الصفحة التعريفية
   البيانات هنا مبدئية، وتتغيّر من لوحة إدارة الأكاديمية.
   ============================================================ */

/* ---------- النصائح اليومية ---------- */
const TIPS = [
  'خصّص ٢٥ دقيقة كل يوم تراجع اللي خذيته، مو بس قبل الاختبار بيوم.',
  'اكتب الأسئلة اللي وقفت عندها في ورقة، واسأل المدرس عنها أول حصة تجي.',
  'ذاكر في نفس الوقت كل يوم، جسمك يتعوّد ويصير أسهل عليك.',
  'قبل لا تحل المسألة، اقرأ المطلوب منها وحدد المعطيات.',
  'اشرح الدرس لأحد أو اقرأه بصوت عالي، المعلومة تثبت أسرع.',
  'بعد كل حصة، اكتب بثلاث أسطر أهم شي فهمته.',
  'نم ٧ ساعات على الأقل قبل الاختبار، السهر يضيّع تعب أسبوع.',
  'قسّم المنهج على دروس صغيرة، وراجع الدرس أول ما تخلصه.',
  'إذا غلطت في سؤال، اكتب سبب الغلط جنب السؤال مو بس الإجابة.',
  'الاختبار القصير كل أسبوع يوفّر عليك ليلة كاملة قبل اختبار الشهر.',
  'خذ بريك ١٠ دقايق كل ساعة، وخلّ الموبايل بعيد.',
  'اقرأ السؤال لآخره قبل لا تبدأ تحل.',
];

/* ---------- المراحل الدراسية ---------- */
const STAGES = [
  { num: '١', name: 'أول متوسط', subjects: 'رياضيات · علوم · لغتي · إنجليزي · اجتماعيات · دراسات إسلامية' },
  { num: '٢', name: 'ثاني متوسط', subjects: 'رياضيات · علوم · لغتي · إنجليزي · اجتماعيات · دراسات إسلامية' },
  { num: '٣', name: 'ثالث متوسط', subjects: 'رياضيات · علوم · لغتي · إنجليزي · اجتماعيات · دراسات إسلامية' },
  { num: '٤', name: 'أول ثانوي', subjects: 'رياضيات · فيزياء · كيمياء · أحياء · لغة عربية · إنجليزي · دراسات إسلامية' },
  { num: '٥', name: 'ثاني ثانوي', subjects: 'رياضيات · فيزياء · كيمياء · أحياء · لغة عربية · إنجليزي · دراسات إسلامية' },
  { num: '٦', name: 'ثالث ثانوي', subjects: 'رياضيات · فيزياء · كيمياء · أحياء · لغة عربية · إنجليزي · دراسات إسلامية' },
];

/* ---------- المواد ---------- */
const SUBJECTS = [
  'الرياضيات', 'العلوم', 'لغتي', 'اللغة الإنجليزية', 'الاجتماعيات', 'الدراسات الإسلامية',
  'الفيزياء', 'الكيمياء', 'الأحياء', 'الحاسب',
];

/* ---------- المدرسين (بيانات مبدئية — تتعدل من لوحة الإدارة) ---------- */
const TEACHERS = [
  { name: 'اسم المدرس الأول', subject: 'رياضيات', bio: 'يشرح الرياضيات للمراحل المتوسطة والثانوية، مع حل مسائل وتدريبات بعد كل درس.' },
  { name: 'اسم المدرس الثاني', subject: 'لغة عربية', bio: 'نحو وبلاغة وقراءة، مع مراجعة كل أسبوع وتدريب على أسئلة الاختبار.' },
  { name: 'اسم المدرس الثالث', subject: 'فيزياء وكيمياء', bio: 'يشرح المواد العلمية بالرسم والتجارب، ويربط الدرس بأسئلة الاختبارات السابقة.' },
];

/* ---------- بيانات حية من لوحة الإدارة ---------- */
let LIVE_TIPS = null;
let LIVE_TIP_ITEMS = null;
let LIVE_TEACHERS = null;
let LIVE_SETTINGS = null;
let LIVE_HERO = null;

async function loadLive() {
  if (typeof BasmaData === 'undefined' || typeof BasmaData.init !== 'function') return;
  try {
    if (!BasmaData.init()) return;
    const tips = await BasmaData.getTips();
    const items = (tips || []).filter((t) => t && t.text);
    if (items.length) { LIVE_TIP_ITEMS = items; LIVE_TIPS = items.map((t) => t.text); }
    const teachers = await BasmaData.getTeachers();
    if (teachers && teachers.length) LIVE_TEACHERS = teachers;
    const settings = await BasmaData.getSettings();
    if (settings && settings.length) LIVE_SETTINGS = settings;
    if (typeof BasmaData.getHero === 'function') LIVE_HERO = await BasmaData.getHero();
  } catch (e) {}
}

function applySettings() {
  if (!LIVE_SETTINGS) return;
  const map = {};
  LIVE_SETTINGS.forEach((s) => { if (s.key) map[s.key] = s.value; });
  document.querySelectorAll('[data-content]').forEach((node) => {
    const v = map[node.getAttribute('data-content')];
    if (v) node.textContent = v;
  });
  const phone = map['رقم التواصل'];
  const email = map['إيميل التواصل'];
  const host = document.querySelector('#contact .cta-copy');
  if (host && (phone || email)) {
    let line = document.getElementById('contactLine');
    if (!line) { line = document.createElement('p'); line.id = 'contactLine'; host.appendChild(line); }
    line.textContent = 'للتواصل: ' + [phone, email].filter(Boolean).join(' · ');
  }
}

/* ---------- فيديو الهيرو (يتحمّل بس لما يضغط المستخدم) ---------- */
let HERO_WIRED = false;
function applyHeroVideo() {
  if (HERO_WIRED || !LIVE_HERO || !LIVE_HERO.videoUrl) return;
  const shot = document.getElementById('heroShot');
  const photo = document.getElementById('heroPhoto');
  const play = document.getElementById('heroPlay');
  if (!shot || !play) return;
  if (LIVE_HERO.poster && photo) photo.src = LIVE_HERO.poster;
  play.hidden = false;
  HERO_WIRED = true;
  play.addEventListener('click', () => {
    const url = String(LIVE_HERO.videoUrl).trim();
    const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    const box = document.createElement('div');
    box.className = 'hero-video';
    if (yt) {
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0" title="فيديو الأكاديمية" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    } else {
      box.innerHTML = `<video controls playsinline preload="metadata"${LIVE_HERO.poster ? ` poster="${LIVE_HERO.poster}"` : ''}><source src="${url}"></video>`;
    }
    const mark = shot.querySelector('.hero-mark');
    shot.innerHTML = '';
    shot.appendChild(box);
    if (mark) shot.appendChild(mark);
  }, { once: true });
}

/* ---------- نصيحة اليوم ---------- */
function tipOfToday() {
  const list = (LIVE_TIP_ITEMS && LIVE_TIP_ITEMS.length)
    ? LIVE_TIP_ITEMS
    : TIPS.map((t) => ({ text: t }));
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const day = Math.floor((now - start) / 86400000);
  return list[day % list.length] || { text: '' };
}

function renderTips() {
  const tip = tipOfToday();
  const text = typeof tip === 'string' ? tip : (tip.text || '');
  document.querySelectorAll('[data-tip]').forEach((el) => { el.textContent = text; });
  const media = document.getElementById('tipMedia');
  if (media) {
    const img = (typeof tip === 'object' && (tip.image || tip.photo)) || '';
    media.hidden = !img;
    media.innerHTML = img ? `<img src="${img}" alt="صورة النصيحة" loading="lazy">` : '';
  }
  const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  document.querySelectorAll('[data-tip-day]').forEach((el) => { el.textContent = 'نصيحة ' + dayNames[new Date().getDay()]; });
}

/* ---------- رسم المراحل والمواد والمدرسين ---------- */
function renderStages() {
  const grid = document.getElementById('stagesGrid');
  if (!grid) return;
  grid.innerHTML = STAGES.map((s) => `
    <article class="stage">
      <span class="stage-num" aria-hidden="true">${s.num}</span>
      <div>
        <h3>${s.name}</h3>
        <p>${s.subjects}</p>
      </div>
    </article>`).join('');
}

function renderSubjects() {
  const grid = document.getElementById('subjectsGrid');
  if (!grid) return;
  grid.innerHTML = SUBJECTS.map((s) => `<span class="chip">${s}</span>`).join('');
}

function renderTeachers() {
  const grid = document.getElementById('teachersGrid');
  if (!grid) return;
  const list = (LIVE_TEACHERS && LIVE_TEACHERS.length) ? LIVE_TEACHERS : TEACHERS;
  grid.innerHTML = list.map((t) => {
    const photo = t.image || t.photo || '';
    return `
    <article class="teacher">
      <div class="teacher-photo"${photo ? '' : ' aria-hidden="true"'}>${photo
        ? `<img src="${photo}" alt="صورة ${t.name}" loading="lazy">`
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>'}</div>
      <div class="teacher-body">
        <h3>${t.name}</h3>
        <div class="teacher-subject">${t.subject}</div>
        <p>${t.bio}</p>
      </div>
    </article>`;
  }).join('');
}

/* ---------- نافذة الترحيب ---------- */
function setupWelcome() {
  const modal = document.getElementById('welcomeModal');
  if (!modal) return;

  const seen = sessionStorage.getItem('basma_welcome');
  if (!seen) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    sessionStorage.setItem('basma_welcome', '1');
  };

  modal.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
  modal.querySelectorAll('.choice').forEach((a) => a.addEventListener('click', close));
}

/* ---------- قائمة الجوال ---------- */
function setupNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'سكّر القائمة' : 'افتح القائمة');
  });

  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

/* ---------- فورم الاشتراك ---------- */
function setupNewsletter() {
  const form = document.getElementById('newsForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsEmail');
    const msg = document.getElementById('newsMsg');
    const value = (input.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      msg.textContent = 'اكتب إيميل صحيح الله يعافيك.';
      input.focus();
      return;
    }
    msg.textContent = 'تم التسجيل، ونرجع لك بأول موعد للمجموعات الجديدة.';
    form.reset();
  });
}

/* ---------- تشغيل ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  await loadLive();
  applySettings();
  renderTips();
  applyHeroVideo();
  setTimeout(applyHeroVideo, 1500);
  renderStages();
  renderSubjects();
  renderTeachers();
  setupNav();
  setupWelcome();
  setupNewsletter();
});
