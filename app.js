/* ============================================================
   أكاديمية بصمة للتعليم — سكربت الصفحة التعريفية
   البيانات هنا مبدئية، وبتتغيّر من لوحة إدارة الأكاديمية.
   ============================================================ */

/* ---------- النصائح اليومية ---------- */
const TIPS = [
  'خصّص ٢٥ دقيقة كل يوم لمراجعة اللي أخدته، مش قبل الامتحان بيوم.',
  'اكتب الأسئلة اللي وقفت عندها في ورقة، واسأل المدرس عليها في أول الحصة الجاية.',
  'المذاكرة في نفس الميعاد كل يوم بتخلي المخ يستعد لوحده.',
  'قبل ما تحل مسألة، اقرأ المطلوب منها الأول وحدد المعطيات.',
  'المذاكرة بصوت عالي أو بشرح لحد تاني بتثبّت المعلومة أضعاف القراءة.',
  'بعد كل حصة، اكتب في ٣ سطور أهم حاجة فهمتها.',
  'نام ٧ ساعات على الأقل قبل الامتحان، السهر بيضيع مجهود أسبوع.',
  'قسّم المنهج لدرسين صغيرين، والمراجعة على الدرس بعد ما تخلصه.',
  'لو غلطت في سؤال، اكتب سبب الغلطة جانب السؤال مش الإجابة بس.',
  'الامتحان القصير الأسبوعي بيوفر عليك ليلة كاملة قبل امتحان الشهر.',
  'خد راحة ١٠ دقايق كل ساعة مذاكرة، من غير موبايل.',
  'اقرأ سؤال الامتحان لآخره قبل ما تبدأ تحل.',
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
  { name: 'اسم المدرس الأول', subject: 'رياضيات', bio: 'شرح الرياضيات للمرحلتين المتوسطة والثانوية، مع حل مسائل وتدريبات بعد كل درس.' },
  { name: 'اسم المدرس الثاني', subject: 'لغة عربية', bio: 'نحو وبلاغة وقراءة، مع مراجعة أسبوعية وتدريب على أسئلة الامتحان.' },
  { name: 'اسم المدرس الثالث', subject: 'فيزياء وكيمياء', bio: 'شرح المواد العلمية بالرسم والتجارب، وربط الدرس بأسئلة الامتحانات السابقة.' },
];

/* ---------- نصيحة اليوم ---------- */
function tipOfToday() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const day = Math.floor((now - start) / 86400000);
  return TIPS[day % TIPS.length];
}

function renderTips() {
  const tip = tipOfToday();
  document.querySelectorAll('[data-tip]').forEach((el) => { el.textContent = tip; });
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

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((p) => p[0]).join('');
}

function renderTeachers() {
  const grid = document.getElementById('teachersGrid');
  if (!grid) return;
  grid.innerHTML = TEACHERS.map((t) => `
    <article class="teacher">
      <div class="teacher-photo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg></div>
      <div class="teacher-body">
        <h3>${t.name}</h3>
        <div class="teacher-subject">${t.subject}</div>
        <p>${t.bio}</p>
      </div>
    </article>`).join('');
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

/* ---------- قائمة الموبايل ---------- */
function setupNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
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
      msg.textContent = 'اكتب إيميل صحيح من فضلك.';
      input.focus();
      return;
    }
    msg.textContent = 'تم التسجيل، وهنرجعلك بأول ميعاد للمجموعات الجديدة.';
    form.reset();
  });
}

/* ---------- تشغيل ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  renderTips();
  renderStages();
  renderSubjects();
  renderTeachers();
  setupNav();
  setupWelcome();
  setupNewsletter();
});
