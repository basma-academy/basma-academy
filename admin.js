/* ============================================================
   لوحة المدير — كل شي بدون كود
   ============================================================ */

const YEARS = ['أول متوسط', 'ثاني متوسط', 'ثالث متوسط', 'أول ثانوي', 'ثاني ثانوي', 'ثالث ثانوي'];
const SUBJECT_OPTS = ['رياضيات', 'علوم', 'لغتي', 'إنجليزي', 'اجتماعيات', 'دراسات إسلامية', 'فيزياء', 'كيمياء', 'أحياء', 'حاسب'];

const SECTIONS = [
  {
    id: 'students', label: 'الطلاب',
    fields: [
      { k: 'name', label: 'اسم الطالب', type: 'text', required: true },
      { k: 'email', label: 'إيميل الطالب', type: 'email', required: true },
      { k: 'password', label: 'كلمة السر المبدئية', type: 'password', required: true },
      { k: 'year', label: 'السنة الدراسية', type: 'select', options: YEARS, required: true },
      { k: 'subjects', label: 'المواد (مفصولة بفاصلة)', type: 'text', required: true },
      { k: 'parent', label: 'إيميل ولي الأمر (اختياري)', type: 'text' },
    ],
    columns: ['name', 'email', 'year', 'subjects', 'parent'],
    source: () => BasmaData.getStudents(),
  },
  {
    id: 'marketers', label: 'المسوّقون', custom: 'marketers',
    fields: [], columns: [],
    source: () => BasmaData.getMarketers(),
  },
  {
    id: 'applications', label: 'طلبات التسجيل', custom: 'applications',
    fields: [], columns: [],
    source: () => BasmaData.getApplications(),
  },
  {
    id: 'parents', label: 'أولياء الأمور',
    fields: [
      { k: 'name', label: 'اسم ولي الأمر', type: 'text', required: true },
      { k: 'email', label: 'إيميل ولي الأمر', type: 'email', required: true },
      { k: 'password', label: 'كلمة السر المبدئية', type: 'password', required: true },
      { k: 'students', label: 'إيميلات الطلاب المرتبطين (افصل بينها بفاصلة)', type: 'text', required: true },
    ],
    columns: ['name', 'email', 'students'],
    source: () => BasmaData.getParents(),
  },
  {
    id: 'teachers', label: 'المدرسين',
    fields: [
      { k: 'name', label: 'اسم المدرس', type: 'text', required: true },
      { k: 'subject', label: 'المادة', type: 'select', options: SUBJECT_OPTS, required: true },
      { k: 'years', label: 'سنوات الخبرة', type: 'text' },
      { k: 'bio', label: 'نبذة عنه', type: 'textarea', required: true },
      { k: 'image', label: 'صورة المدرس', type: 'image' },
      { k: 'photo', label: 'أو رابط صورة (اختياري)', type: 'text' },
    ],
    columns: ['name', 'subject', 'years', 'bio'],
    source: () => BasmaData.getTeachers(),
  },
  {
    id: 'teacherAccounts', label: 'حسابات المدرسين',
    fields: [
      { k: 'name', label: 'اسم المدرس', type: 'text', required: true },
      { k: 'email', label: 'إيميل المدرس', type: 'email', required: true },
      { k: 'password', label: 'كلمة السر المبدئية', type: 'password', required: true },
      { k: 'subject', label: 'المادة', type: 'select', options: SUBJECT_OPTS, required: true },
      { k: 'stages', label: 'المراحل اللي يدرّسها (افصل بينها بفاصلة)', type: 'text', required: true, placeholder: 'أول متوسط، ثاني متوسط' },
    ],
    columns: ['name', 'email', 'subject', 'stages'],
    source: () => BasmaData.getTeacherAccounts(),
  },
  {
    id: 'schedule', label: 'المواعيد',
    fields: [
      { k: 'year', label: 'السنة', type: 'select', options: YEARS, required: true },
      { k: 'subject', label: 'المادة', type: 'select', options: SUBJECT_OPTS, required: true },
      { k: 'teacher', label: 'المدرس', type: 'text', required: true },
      { k: 'day', label: 'اليوم', type: 'select', options: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], required: true },
      { k: 'time', label: 'الوقت', type: 'text', required: true, placeholder: '٥:٠٠ م' },
      { k: 'room', label: 'المجموعة / المكان', type: 'text' },
      { k: 'image', label: 'صورة (اختياري)', type: 'image' },
    ],
    columns: ['year', 'subject', 'teacher', 'day', 'time', 'room'],
    source: () => BasmaData.getSchedule('all'),
  },
  {
    id: 'books', label: 'الكتب',
    fields: [
      { k: 'year', label: 'السنة', type: 'select', options: YEARS, required: true },
      { k: 'subject', label: 'المادة', type: 'select', options: SUBJECT_OPTS, required: true },
      { k: 'title', label: 'عنوان الكتاب/الملف', type: 'text', required: true },
      { k: 'type', label: 'النوع', type: 'select', options: ['PDF', 'ملف', 'رابط'] },
      { k: 'size', label: 'الحجم أو الرابط', type: 'text' },
      { k: 'image', label: 'غلاف الكتاب', type: 'image' },
    ],
    columns: ['year', 'subject', 'title', 'type', 'size'],
    source: () => BasmaData.getBooks('all'),
  },
  {
    id: 'exams', label: 'الاختبارات والدرجات',
    fields: [
      { k: 'year', label: 'السنة', type: 'select', options: YEARS, required: true },
      { k: 'subject', label: 'المادة', type: 'select', options: SUBJECT_OPTS, required: true },
      { k: 'title', label: 'عنوان الاختبار', type: 'text', required: true },
      { k: 'type', label: 'النوع', type: 'select', options: ['أسبوعي', 'شهري', 'نهائي'] },
      { k: 'date', label: 'التاريخ', type: 'text' },
      { k: 'marks', label: 'الدرجة الكاملة', type: 'number' },
      { k: 'studentEmail', label: 'إيميل الطالب (لما تدخل درجة)', type: 'text' },
      { k: 'score', label: 'درجة الطالب', type: 'number' },
      { k: 'image', label: 'صورة (اختياري)', type: 'image' },
    ],
    columns: ['year', 'subject', 'title', 'type', 'date', 'marks'],
    source: () => BasmaData.getExams('all'),
  },
  {
    id: 'review', label: 'مراجعة الحصة',
    fields: [
      { k: 'year', label: 'السنة', type: 'select', options: YEARS, required: true },
      { k: 'subject', label: 'المادة', type: 'select', options: SUBJECT_OPTS, required: true },
      { k: 'title', label: 'العنوان', type: 'text', required: true },
      { k: 'type', label: 'النوع', type: 'select', options: ['ملخص', 'تسجيل', 'ملف'] },
      { k: 'duration', label: 'المدة أو الحجم', type: 'text' },
      { k: 'image', label: 'صورة (اختياري)', type: 'image' },
    ],
    columns: ['year', 'subject', 'title', 'type', 'duration'],
    source: () => BasmaData.getReview('all'),
  },
  {
    id: 'tips', label: 'النصائح اليومية',
    fields: [
      { k: 'text', label: 'النصيحة', type: 'textarea', required: true },
      { k: 'image', label: 'صورة مع النصيحة (اختياري)', type: 'image' },
    ],
    columns: ['text'],
    source: () => BasmaData.getTips(),
  },
  {
    id: 'content', label: 'نصوص وصور الصفحة',
    fields: [
      { k: 'key', label: 'العنصر', type: 'select', options: ['عنوان الهيرو', 'نص الهيرو', 'عن الأكاديمية', 'رقم التواصل', 'إيميل التواصل'] },
      { k: 'value', label: 'النص', type: 'textarea', required: true },
    ],
    columns: ['key', 'value'],
    source: () => BasmaData.getSettings(),
  },
  {
    id: 'hero', label: 'فيديو الصفحة الرئيسية',
    fields: [
      { k: 'videoUrl', label: 'رابط الفيديو (يوتيوب أو رابط mp4)', type: 'text', placeholder: 'https://www.youtube.com/watch?v=...' },
      { k: 'poster', label: 'صورة الغلاف (تظهر قبل ما يضغط تشغيل)', type: 'image' },
    ],
    columns: ['videoUrl'],
    source: () => BasmaData.getHero().then((h) => (h ? [h] : [])),
  },
  {
    id: 'questions', label: 'طلبات «اسأل المدرس»',
    fields: [
      { k: 'reply', label: 'ردك على الطالب', type: 'textarea' },
    ],
    columns: ['student', 'subject', 'text', 'time', 'status'],
    source: () => BasmaData.getQuestions(),
  },
  {
    id: 'chat', label: 'إدارة الشات',
    fields: [
      { k: 'year', label: 'الجروب', type: 'select', options: YEARS, required: true },
      { k: 'text', label: 'رسالة من الإدارة', type: 'textarea', required: true },
    ],
    columns: ['from', 'role', 'text', 'time'],
    source: () => BasmaData.getMessages('all'),
  },
];

const COLLECTIONS = {
  students: 'basma_students', parents: 'basma_parents', teachers: 'basma_teachers',
  teacherAccounts: 'basma_teacher_accounts',
  schedule: 'basma_schedule', books: 'basma_books', exams: 'basma_exams',
  review: 'basma_review', tips: 'basma_tips', content: 'basma_settings',
  chat: 'basma_messages', questions: 'basma_questions', hero: 'basma_settings',
};

let active = SECTIONS[0];
let selectedQuestionId = null;
let selectedExamId = null;

/* نسخة بيانات الابن تتكتب في مستند ولي الأمر بعد أي تعديل */
async function syncParentMirrors() {
  if (BasmaData.isMock) return;
  try {
    const parents = await BasmaData.getParents();
    if (!parents.length) return;
    const students = await BasmaData.getStudents();
    for (const p of parents) {
      const uids = p.studentUids || [];
      const child = students.find((s) => uids.includes(s.id))
        || students.find((s) => (s.email || '').toLowerCase() === (p.email || '').toLowerCase());
      if (!child) continue;
      const mirror = await BasmaData.buildMirror(child);
      if (!mirror) continue;
      await BasmaData.saveDoc('basma_parents', {
        name: p.name || '', email: p.email || '', role: 'parent',
        studentUids: [child.id], students: child.name || '', mirror,
      }, p.id);
    }
  } catch (e) {}
}

function el(id) { return document.getElementById(id); }

/* ---------- رفع الصور: ضغط في المتصفح وتخزين داخل مستند Firestore ----------
   السبب: Firebase Storage محتاج خطة مدفوعة على هذا المشروع، فالصور تتخزن
   كـ data URL مضغوط (أقل من ~200 كيلو) جوه نفس مستند المحتوى. */
function pickImage(key) {
  const file = document.getElementById('file_' + key);
  if (!file) return;
  file.value = '';
  file.onchange = async () => {
    const f = file.files && file.files[0];
    if (!f) return;
    if (!/^image\//.test(f.type)) { basmaToast('اختر صورة بس', 'error'); return; }
    try {
      const dataUrl = await compressImage(f);
      const hidden = document.getElementById('f_' + key);
      if (hidden) hidden.value = dataUrl;
      showPreview(key, dataUrl);
      basmaToast('الصورة جاهزة — اضغط حفظ');
    } catch (e) {
      basmaToast('ما قدرنا نجهز الصورة، جرّب صورة ثانية', 'error');
    }
  };
  file.click();
}

function clearImage(key) {
  const hidden = document.getElementById('f_' + key);
  if (hidden) hidden.value = '';
  showPreview(key, '');
}

function showPreview(key, dataUrl) {
  const box = document.getElementById('prev_' + key);
  if (!box) return;
  box.innerHTML = dataUrl
    ? `<img src="${dataUrl}" alt="معاينة"><span class="img-size">${Math.round(dataUrl.length / 1024)} ك.ب</span>`
    : '';
}

/* يضغط الصورة على الجوال: أقصى عرض ١٢٨٠ وأقل من ~٢٠٠ كيلو */
function compressImage(file, maxW = 1280, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let w = img.naturalWidth, h = img.naturalHeight;
      if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      let q = quality;
      let out = canvas.toDataURL('image/jpeg', q);
      while (out.length > 260000 && q > 0.4) { q -= 0.08; out = canvas.toDataURL('image/jpeg', q); }
      resolve(out);
    };
    img.onerror = reject;
    img.src = url;
  });
}

function renderNav() {
  el('adminNav').innerHTML = SECTIONS.map((s) => `
    <button type="button" data-id="${s.id}" aria-current="${s.id === active.id}">${s.label}${s.custom ? '<span class="nav-badge" id="navBadge" hidden></span>' : ''}</button>`).join('');
  refreshAppsBadge();
  el('adminNav').querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => {
      active = SECTIONS.find((s) => s.id === b.dataset.id);
      renderNav();
      renderSection();
    });
  });
}

function renderForm() {
  el('sectionForm').innerHTML = active.fields.map((f) => {
    const id = 'f_' + f.k;
    let input;
    if (f.type === 'select') {
      input = `<select id="${id}" name="${f.k}">${f.options.map((o) => `<option>${o}</option>`).join('')}</select>`;
    } else if (f.type === 'image') {
      input = `<div class="img-field">
        <input type="hidden" id="${id}" name="${f.k}">
        <input type="file" accept="image/*" id="file_${f.k}" hidden>
        <button class="btn btn-ghost" type="button" onclick="pickImage('${f.k}')">📷 اختر صورة من جوالك</button>
        <button class="btn btn-ghost" type="button" onclick="clearImage('${f.k}')">مسح</button>
        <div class="img-prev" id="prev_${f.k}"></div>
      </div>`;
    } else if (f.type === 'textarea') {
      input = `<textarea id="${id}" name="${f.k}" ${f.required ? 'required' : ''}></textarea>`;
    } else {
      input = `<input id="${id}" name="${f.k}" type="${f.type}" ${f.required ? 'required' : ''} placeholder="${f.placeholder || ''}">`;
    }
    return `<div><label for="${id}">${f.label}${f.required ? ' *' : ''}</label>${input}</div>`;
  }).join('');
}

async function renderTable() {
  const rows = await active.source();
  el('tableHead').innerHTML = `<tr>${active.columns.map((c) => {
    const f = active.fields.find((x) => x.k === c);
    return `<th>${f ? f.label : c}</th>`;
  }).join('')}<th>إجراءات</th></tr>`;
  let extra = '';
  if (active.id === 'questions') extra = '<button class="btn btn-ghost" type="button" data-reply="__I__" style="padding:5px 10px;font-size:12px">رد</button> ';
  if (active.id === 'exams') extra = '<button class="btn btn-ghost" type="button" data-grade="__I__" style="padding:5px 10px;font-size:12px">درجة</button> ';
  el('tableBody').innerHTML = rows.length ? rows.map((r, i) => `
    <tr>${active.columns.map((c) => {
      let v = r[c];
      if (c === 'text' && (!v || v === '') && r.imageUrl) v = '[صورة]';
      if (c === 'text' && (!v || v === '') && r.audioUrl) v = '[مقطع صوتي]';
      const isImg = active.fields.find((x) => x.k === c && x.type === 'image');
      if (isImg) return `<td>${v ? `<img src="${v}" alt="" style="height:34px;width:44px;object-fit:cover;border-radius:8px">` : '—'}</td>`;
      return `<td>${(v === undefined || v === '') ? '—' : v}</td>`;
    }).join('')}
    <td>${extra.replace('__I__', i)}<button class="btn btn-ghost" type="button" data-del="${i}" style="padding:5px 10px;font-size:12px">حذف</button></td></tr>`).join('')
    : `<tr><td colspan="${active.columns.length + 1}">ما فيه بيانات للحين.</td></tr>`;

  el('tableBody').querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => {
      const row = rows[Number(b.dataset.del)];
      if (row && row.id) {
        BasmaData.removeDoc(COLLECTIONS[active.id], row.id).then((r) => {
          basmaToast(r.ok ? 'انحذف' : 'ما قدرنا نحذف', r.ok ? '' : 'error');
          renderTable();
          syncParentMirrors();
        });
      } else {
        basmaToast('ما نقدر نحذف هذا السجل', 'error');
      }
    });
  });

  el('tableBody').querySelectorAll('[data-grade]').forEach((b) => {
    b.addEventListener('click', () => {
      const row = rows[Number(b.dataset.grade)];
      if (!row) return;
      selectedExamId = row.id;
      ['year', 'subject', 'title', 'type', 'date', 'marks'].forEach((k) => {
        const f = el('f_' + k);
        if (f && row[k] !== undefined) f.value = row[k];
      });
      basmaToast('اخترت «' + (row.title || '') + '» — اكتب إيميل الطالب ودرجته واحفظ');
      el('sectionForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
      const f = el('f_studentEmail'); if (f) f.focus();
    });
  });

  el('tableBody').querySelectorAll('[data-reply]').forEach((b) => {
    b.addEventListener('click', () => {
      const row = rows[Number(b.dataset.reply)];
      if (!row) return;
      selectedQuestionId = row.id;
      basmaToast('اخترت سؤال ' + (row.student || '') + ' — اكتب الرد تحت واحفظ');
      el('sectionForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
      const f = el('f_reply'); if (f) f.focus();
    });
  });
}

function renderSection() {
  el('sectionTitle').textContent = active.label;
  const isApps = active.custom === 'applications';
  const isMk = active.custom === 'marketers';
  const custom = isApps || isMk;
  const fp = el('formPanel'), tp = el('tablePanel'), ap = el('appsPanel'), mp = el('mkPanel');
  if (fp) fp.hidden = custom;
  if (tp) tp.hidden = custom;
  if (ap) ap.hidden = !isApps;
  if (mp) mp.hidden = !isMk;
  if (isApps) { renderApplications(); return; }
  if (isMk) { renderMarketers(); return; }
  el('tableTitle').textContent = 'البيانات الحالية — ' + active.label;
  renderForm();
  renderTable();
}

/* ---------- المسوّقون ---------- */
function mkLink(code) { return 'https://basma-academy.github.io/basma-form/?ref=' + encodeURIComponent(code); }

async function renderMarketers() {
  const list = el('mkList');
  if (!list) return;
  list.innerHTML = '<p class="row-meta">جاري التحميل…</p>';
  let rows = [];
  try { rows = await BasmaData.getMarketers(); }
  catch (e) { list.innerHTML = '<p class="row-meta">ما قدرنا نحمّل المسوّقين.</p>'; return; }
  if (!rows.length) {
    list.innerHTML = '<div class="apps-empty">ما فيه مسوّقين للحين. أضف أول واحد من فوق.</div>';
    return;
  }
  list.innerHTML = rows.map((m) => `
    <article class="app-card">
      <div class="app-top">
        <div><h3>${esc(m.name || m.id)}</h3><div class="app-en" dir="ltr">${esc(m.id)}</div></div>
        <span class="app-status ${m.active === false ? 's-rejected' : 's-accepted'}">${m.active === false ? 'موقوف' : 'فعّال'}</span>
      </div>
      <div class="mk-link"><input type="text" readonly value="${esc(mkLink(m.id))}" dir="ltr"><button class="btn btn-ghost" type="button" data-copy="${esc(mkLink(m.id))}">انسخ اللينك</button></div>
      <div class="app-actions">
        <a class="btn btn-ghost" href="https://wa.me/?text=${encodeURIComponent('سجّل في أكاديمية بصمة من هذا اللينك: ' + mkLink(m.id))}" target="_blank" rel="noopener">أرسله واتساب</a>
        <button class="btn ${m.active === false ? 'btn-primary' : 'btn-ghost'}" type="button" data-toggle="${esc(m.id)}" data-active="${m.active === false ? '1' : '0'}">${m.active === false ? 'شغّله' : 'أوقفه'}</button>
        <button class="btn btn-ghost" type="button" data-del-mk="${esc(m.id)}">حذف</button>
      </div>
    </article>`).join('');

  list.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
    navigator.clipboard.writeText(b.dataset.copy).then(() => basmaToast('انسخ اللينك تم'), () => basmaToast('انسخه يدوي من الحقل', 'error'));
  }));
  list.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', async () => {
    b.disabled = true;
    await BasmaData.saveMarketer(b.dataset.toggle, { active: b.dataset.active === '1' });
    basmaToast('تحدّث حالة المسوّق');
    renderMarketers();
  }));
  list.querySelectorAll('[data-del-mk]').forEach((b) => b.addEventListener('click', async () => {
    b.disabled = true;
    await BasmaData.removeDoc('marketers', b.dataset.delMk);
    basmaToast('انحذف المسوّق');
    renderMarketers();
  }));
}

function setupMarketerForm() {
  const f = el('mkForm');
  if (!f) return;
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (el('mkName').value || '').trim();
    const code = (el('mkCode').value || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    if (name.length < 2) { basmaToast('اكتب اسم المسوّق', 'error'); return; }
    if (code.length < 2) { basmaToast('الكود لازم حرفين على الأقل (إنجليزي وأرقام)', 'error'); return; }
    const res = await BasmaData.saveMarketer(code, { name: name, active: true, createdAt: Date.now() });
    basmaToast(res.ok ? 'انضاف المسوّق' : 'ما قدرنا نضيف', res.ok ? '' : 'error');
    if (res.ok) { el('mkName').value = ''; el('mkCode').value = ''; renderMarketers(); }
  });
}

/* ---------- طلبات التسجيل (الاستمارة المستقلة) ---------- */
const APP_STATUS = { new: 'جديد', contacted: 'تم التواصل', accepted: 'مقبول', rejected: 'مرفوض' };

function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function fmtDate(v) {
  const ms = tsMs(v);
  if (!ms) return '—';
  const d = new Date(ms);
  const p = (n) => String(n).padStart(2, '0');
  return basmaFmt(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} · ${p(d.getHours())}:${p(d.getMinutes())}`);
}

async function refreshAppsBadge() {
  const badge = el('navBadge');
  if (!badge) return;
  try {
    const rows = await BasmaData.getApplications();
    const n = rows.filter((r) => (r.status || 'new') === 'new').length;
    badge.textContent = n ? basmaFmt(n) : '';
    badge.hidden = !n;
  } catch (e) { badge.hidden = true; }
}

var MK_CACHE = [];
async function renderApplications() {
  const list = el('appsList');
  const summary = el('appsSummary');
  if (!list) return;
  try { MK_CACHE = await BasmaData.getMarketers(); } catch (e) { MK_CACHE = MK_CACHE || []; }
  list.innerHTML = '<p class="row-meta">جاري التحميل…</p>';
  let rows = [];
  try { rows = await BasmaData.getApplications(); }
  catch (e) { list.innerHTML = '<p class="row-meta">ما قدرنا نحمّل الطلبات. حدّث الصفحة وجرّب.</p>'; return; }

  const nNew = rows.filter((r) => (r.status || 'new') === 'new').length;
  if (summary && !rows.length) summary.textContent = 'ما فيه طلبات للحين';
  refreshAppsBadge();

  if (!rows.length) {
    list.innerHTML = '<div class="apps-empty">ما وصل أي طلب للحين. أول ما يرسل طالب الاستمارة بيظهر هنا على طول.</div>';
    return;
  }

  /* فلترة + عدّاد المسوّقين */
  const counts = {};
  rows.forEach((r) => { const k = r.marketerCode || 'none'; counts[k] = (counts[k] || 0) + 1; });
  const fsel = el('appsFilter');
  if (fsel) {
    const cur = fsel.value || 'all';
    fsel.innerHTML = '<option value="all">كل الطلبات</option>' +
      MK_CACHE.map((m) => `<option value="${esc(m.id)}">${esc(m.name || m.id)} (${basmaFmt(counts[m.id] || 0)})</option>`).join('') +
      `<option value="none">بدون مسوّق (${basmaFmt(counts.none || 0)})</option>`;
    fsel.value = Array.prototype.some.call(fsel.options, (o) => o.value === cur) ? cur : 'all';
  }
  const filterVal = fsel ? fsel.value : 'all';
  const shown = filterVal === 'all' ? rows : rows.filter((r) => (r.marketerCode || 'none') === filterVal);

  const total = rows.length, withMk = rows.filter((r) => r.marketerCode).length;
  if (summary) summary.textContent = `${basmaFmt(total)} طلب · ${basmaFmt(nNew)} جديد · ${basmaFmt(withMk)} عن طريق مسوّق`;

  list.innerHTML = shown.map((r) => {
    const st = r.status || 'new';
    const wa = String(r.whatsapp || '').replace(/[^0-9]/g, '');
    const msg = encodeURIComponent('السلام عليكم ' + (r.nameAr || '') + '، معك أكاديمية بصمة للتعليم بخصوص طلب التسجيل.');
    return `<article class="app-card ${st === 'new' ? 'is-new' : ''}">
      <div class="app-top">
        <div>
          <h3>${esc(r.nameAr || 'بدون اسم')}</h3>
          <div class="app-en" dir="ltr">${esc(r.nameEn || '')}</div>
        </div>
        <div class="app-flags">
          ${r.applicantUid ? '<span class="app-acc">حساب جاهز</span>' : '<span class="app-noacc">بدون حساب</span>'}
          <span class="app-status s-${esc(st)}">${APP_STATUS[st] || esc(st)}</span>
        </div>
      </div>
      <ul class="app-meta">
        <li><b>السنة</b> ${esc(r.year || '—')}</li>
        <li><b>يدرس الحين</b> ${esc(r.studyWhat || '—')}</li>
        <li><b>التخصص المطلوب</b> ${esc(r.track || '—')}</li>
        <li><b>الإيميل</b> <a href="mailto:${esc(r.email || '')}">${esc(r.email || '—')}</a></li>
        <li><b>الواتساب</b> ${wa ? `<a href="https://wa.me/${wa}" target="_blank" rel="noopener" dir="ltr">${esc(r.whatsapp)}</a>` : '—'}</li>
        <li><b>وصل</b> ${fmtDate(r.createdAt)}</li>
      </ul>
      <p class="app-src">${r.marketerCode
        ? `<span class="mk-chip">مسوّق: ${esc(r.marketerName || r.marketerCode)} <b dir="ltr">${esc(r.marketerCode)}</b></span>`
        : (r.referredBy ? `<span class="mk-free">نصحه: ${esc(r.referredBy)}</span>` : `<span class="mk-none">بدون مسوّق</span>`)}</p>
      ${r.note ? `<p class="app-note">${esc(r.note)}</p>` : ''}
      <div class="app-actions">
        ${wa ? `<a class="btn btn-ghost" href="https://wa.me/${wa}?text=${msg}" target="_blank" rel="noopener">واتساب الطالب</a>` : ''}
        <button class="btn btn-ghost" type="button" data-app="${esc(r.id)}" data-status="contacted">تم التواصل</button>
        ${r.applicantUid ? `<button class="btn btn-primary" type="button" data-activate="${esc(r.id)}">قبول وتفعيل الحساب</button>` : `<button class="btn btn-primary" type="button" data-app="${esc(r.id)}" data-status="accepted">قبول</button>`}
        <button class="btn btn-ghost" type="button" data-app="${esc(r.id)}" data-status="new">رجّعها جديد</button>
      </div>
    </article>`;
  }).join('');

  list.querySelectorAll('[data-activate]').forEach((b) => {
    b.addEventListener('click', async () => {
      const row = rows.find((x) => x.id === b.dataset.activate);
      if (!row) return;
      b.disabled = true;
      b.textContent = 'جاري التفعيل…';
      const res = await BasmaData.activateApplicant(row);
      if (!res.ok) {
        basmaToast(res.error === 'no-account' ? 'الطلب بدون حساب — أنشئه من قسم الطلاب' : 'ما قدرنا نفعّل الحساب', 'error');
        b.disabled = false; b.textContent = 'قبول وتفعيل الحساب';
        return;
      }
      await BasmaData.setApplicationStatus(row.id, 'accepted');
      basmaToast('اتفعّل حساب ' + (row.nameAr || 'الطالب') + ' — يقدر يدخل من صفحة الدخول');
      renderApplications();
    });
  });

  list.querySelectorAll('[data-app]').forEach((b) => {
    b.addEventListener('click', async () => {
      b.disabled = true;
      const res = await BasmaData.setApplicationStatus(b.dataset.app, b.dataset.status);
      basmaToast(res.ok ? 'تحدّثت حالة الطلب' : 'ما قدرنا نحدّث الطلب', res.ok ? '' : 'error');
      renderApplications();
    });
  });
}

function setupForm() {
  el('sectionForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {};
    active.fields.forEach((f) => { data[f.k] = (el('f_' + f.k).value || '').trim(); });

    if (active.id === 'exams' && selectedExamId) {
      if (!data.studentEmail || data.score === '') { basmaToast('اكتب إيميل الطالب ودرجته', 'error'); return; }
      const students = await BasmaData.getStudents();
      const st = students.find((x) => (x.email || '').toLowerCase() === data.studentEmail.toLowerCase());
      if (!st) { basmaToast('ما لقينا طالب بهذا الإيميل', 'error'); return; }
      // الدرجة تتحفظ في مجموعة مستقلة محمية، مش جوه مستند الاختبار المشترك
      const saved = await BasmaData.saveDoc('basma_grades', {
        studentUid: st.id, examId: selectedExamId, score: Number(data.score),
        year: data.year || st.year || '', subject: data.subject || '',
        total: Number((el('f_marks') || {}).value || 0) || null, enteredAt: Date.now()
      }, selectedExamId + '_' + st.id);
      basmaToast(saved.ok ? 'انحفظت درجة ' + (st.name || '') : 'ما قدرنا نحفظ الدرجة', saved.ok ? '' : 'error');
      selectedExamId = null;
      el('sectionForm').reset();
      renderTable();
      await syncParentMirrors();
      return;
    }

    const requiredMissing = active.fields.some((f) => f.required && !data[f.k]);
    if (requiredMissing) { basmaToast('كمّل الحقول المطلوبة', 'error'); return; }

    if (active.id === 'chat') {
      const res = await BasmaData.sendMessage({ text: data.text, from: 'الإدارة', role: 'teacher', year: data.year });
      const ok = !!(res && res.ok);
      basmaToast(ok ? 'انرسلت الرسالة للجروب' : 'ما قدرنا نرسل، جرّب مرة ثانية', ok ? '' : 'error');
      el('sectionForm').reset();
      renderTable();
      return;
    }

    if (active.id === 'teacherAccounts') {
      if (!data.password || data.password.length < 6) { basmaToast('كلمة السر لازم ٦ أحرف على الأقل', 'error'); return; }
      const stages = String(data.stages || '').split(/[،,]/).map((x) => x.trim()).filter(Boolean);
      if (!stages.length) { basmaToast('اكتب مرحلة واحدة على الأقل', 'error'); return; }
      const bad = stages.filter((x) => YEARS.indexOf(x) < 0);
      if (bad.length) { basmaToast('المرحلة «' + bad[0] + '» مو من المراحل. اكتبها زي ما هي: ' + YEARS[0], 'error'); return; }
      const acc = await BasmaData.createAccount(data.email, data.password);
      if (!acc.ok) {
        const msg = acc.error === 'auth/email-already-in-use' ? 'الإيميل ذا مسجّل قبل كذا' : 'ما قدرنا ننشئ الحساب: ' + (acc.error || '');
        basmaToast(msg, 'error');
        return;
      }
      const saved = await BasmaData.saveDoc('basma_teacher_accounts', {
        name: data.name, email: data.email, subject: data.subject, years: stages,
        stages: stages.join('، '), role: 'teacher', createdAt: Date.now(),
      }, acc.uid);
      basmaToast(saved.ok ? 'تم إنشاء حساب المدرس — يقدر يدخل من صفحة الدخول' : 'انشئ الحساب بس الحفظ فشل', saved.ok ? '' : 'error');
      el('sectionForm').reset();
      renderTable();
      return;
    }

    if (active.id === 'students' || active.id === 'parents') {
      if (!data.password || data.password.length < 6) { basmaToast('كلمة السر لازم ٦ أحرف على الأقل', 'error'); return; }
      const acc = await BasmaData.createAccount(data.email, data.password);
      if (!acc.ok) {
        const msg = acc.error === 'auth/email-already-in-use' ? 'الإيميل ذا مسجّل قبل كذا' : 'ما قدرنا ننشئ الحساب: ' + (acc.error || '');
        basmaToast(msg, 'error');
        return;
      }
      let payload;
      if (active.id === 'students') {
        payload = {
          name: data.name, email: data.email, year: data.year,
          subjects: (data.subjects || '').split('،').join(',').split(',').map((x) => x.trim()).filter(Boolean),
          parentEmail: data.parent || '', role: 'student', createdAt: Date.now(),
        };
      } else {
        const tokens = String(data.students || '').split(/[،,]/).map((x) => x.trim()).filter(Boolean);
        let all = [];
        try { all = await BasmaData.getStudents(); } catch (e) { all = []; }
        const uids = [];
        const names = [];
        tokens.forEach((t) => {
          const hit = all.find((s2) => String(s2.email || '').toLowerCase() === t.toLowerCase() || String(s2.name || '') === t);
          if (hit) { uids.push(hit.id); names.push(hit.name || hit.email); }
        });
        payload = {
          name: data.name, email: data.email, studentUids: uids,
          students: names.join('، '), role: 'parent', createdAt: Date.now(),
        };
        if (!uids.length) {
          basmaToast('انشئ الحساب بس ما لقينا الطلاب: تأكد من إيميل الطالب', 'error');
          await BasmaData.saveDoc(COLLECTIONS[active.id], payload, acc.uid);
          el('sectionForm').reset();
          renderTable();
          return;
        }
      }
      const saved = await BasmaData.saveDoc(COLLECTIONS[active.id], payload, acc.uid);
      basmaToast(saved.ok ? 'تم إنشاء الحساب وحفظ البيانات' : 'انشئ الحساب بس الحفظ فشل', saved.ok ? '' : 'error');
      el('sectionForm').reset();
      renderTable();
      await syncParentMirrors();
      return;
    }

    if (active.id === 'questions') {
      if (!selectedQuestionId) { basmaToast('اختر الطلب من الجدول أول، بعدين اكتب الرد', 'error'); return; }
      const saved = await BasmaData.saveDoc(COLLECTIONS.questions, {
        reply: data.reply, status: 'تم الرد', repliedAt: Date.now(), repliedBy: 'الإدارة',
      }, selectedQuestionId);
      basmaToast(saved.ok ? 'انحفظ الرد وظهر لولي الأمر' : 'ما قدرنا نحفظ الرد', saved.ok ? '' : 'error');
      selectedQuestionId = null;
      el('sectionForm').reset();
      renderTable();
      syncParentMirrors();
      return;
    }

    const payload = Object.assign({}, data, { createdAt: Date.now() });
    if (payload.marks) payload.marks = Number(payload.marks);
    if (active.id === 'exams') { delete payload.studentEmail; delete payload.score; }
    const docId = active.id === 'content' ? encodeURIComponent(payload.key || '')
      : (active.id === 'hero' ? 'hero' : null);
    const saved = await BasmaData.saveDoc(COLLECTIONS[active.id], payload, docId);
    basmaToast(saved.ok ? 'انحفظ وظهر على طول' : 'ما قدرنا نحفظ: ' + (saved.error || ''), saved.ok ? '' : 'error');
    el('sectionForm').reset();
    renderTable();
    await syncParentMirrors();
  });

  el('resetBtn').addEventListener('click', () => el('sectionForm').reset());
}


/* ---------- تغيير كلمة مرور المدير ---------- */
function setupPasswordChange() {
  const modal = el('pwModal');
  if (!modal) return;
  const open = () => { modal.hidden = false; el('pwOld').focus(); };
  const close = () => { modal.hidden = true; el('pwForm').reset(); };
  el('pwBtn').addEventListener('click', open);
  el('pwCancel').addEventListener('click', close);
  modal.querySelectorAll('[data-pw-close]').forEach((n) => n.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

  el('pwForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const oldPw = el('pwOld').value;
    const nw = el('pwNew').value;
    const nw2 = el('pwNew2').value;
    if (nw.length < 6) { basmaToast('كلمة السر الجديدة لازم ٦ أحرف على الأقل', 'error'); return; }
    if (nw !== nw2) { basmaToast('كلمتين السر الجديدة ما تتطابق', 'error'); return; }
    const user = firebase.auth().currentUser;
    if (!user) { basmaToast('سجّل دخول من جديد وجرّب', 'error'); return; }
    try {
      const cred = firebase.auth.EmailAuthProvider.credential(user.email, oldPw);
      await user.reauthenticateWithCredential(cred);
      await user.updatePassword(nw);
      basmaToast('انغيّرت كلمة السر، استخدم الجديدة من الحين');
      close();
    } catch (err) {
      const code = (err && err.code) || '';
      const msg = (code.indexOf('wrong-password') >= 0 || code.indexOf('invalid-credential') >= 0)
        ? 'كلمة السر الحالية غير صحيحة'
        : code.indexOf('weak-password') >= 0 ? 'كلمة السر الجديدة ضعيفة، جرّب واحدة أقوى'
        : code.indexOf('requires-recent-login') >= 0 ? 'سجّل خروج ودخول بعدين جرّب مرة ثانية'
        : 'ما قدرنا نغيّر كلمة السر: ' + ((err && err.message) || '');
      basmaToast(msg, 'error');
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  if (!BasmaData.isMock) {
    const user = await BasmaData.currentUser();
    if (!user) { location.href = 'login.html?role=admin&v=2'; return; }
    const role = await BasmaData.roleOf(user.uid);
    if (role !== 'admin') { location.href = 'login.html?role=admin&v=2'; return; }
  }
  renderNav();
  renderSection();
  setupForm();
  setupMarketerForm();
  const af = el('appsFilter');
  if (af) af.addEventListener('change', () => renderApplications());
  setupPasswordChange();
});
