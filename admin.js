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
      { k: 'photo', label: 'رابط الصورة (اختياري)', type: 'text' },
    ],
    columns: ['name', 'subject', 'years', 'bio'],
    source: () => BasmaData.getTeachers(),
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
    ],
    columns: ['year', 'subject', 'title', 'type', 'duration'],
    source: () => BasmaData.getReview('all'),
  },
  {
    id: 'tips', label: 'النصائح اليومية',
    fields: [
      { k: 'text', label: 'النصيحة', type: 'textarea', required: true },
    ],
    columns: ['text'],
    source: () => Promise.resolve([{ text: 'خصّص ٢٥ دقيقة كل يوم لمراجعة اللي أخدته.' }, { text: 'اكتب الأسئلة اللي وقفت عندها واسأل المدرس عليها.' }]),
  },
  {
    id: 'content', label: 'نصوص وصور الصفحة',
    fields: [
      { k: 'key', label: 'العنصر', type: 'select', options: ['عنوان الهيرو', 'نص الهيرو', 'عن الأكاديمية', 'رقم التواصل', 'إيميل التواصل'] },
      { k: 'value', label: 'النص', type: 'textarea', required: true },
    ],
    columns: ['key', 'value'],
    source: () => Promise.resolve([
      { key: 'عنوان الهيرو', value: 'نسيب بصمة في كل خطوة تعليمية' },
      { key: 'رقم التواصل', value: '—' },
    ]),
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
  schedule: 'basma_schedule', books: 'basma_books', exams: 'basma_exams',
  review: 'basma_review', tips: 'basma_tips', content: 'basma_settings',
  chat: 'basma_messages', questions: 'basma_questions',
};

let active = SECTIONS[0];

function el(id) { return document.getElementById(id); }

function renderNav() {
  el('adminNav').innerHTML = SECTIONS.map((s) => `
    <button type="button" data-id="${s.id}" aria-current="${s.id === active.id}">${s.label}</button>`).join('');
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
  el('tableBody').innerHTML = rows.length ? rows.map((r, i) => `
    <tr>${active.columns.map((c) => `<td>${(r[c] === undefined || r[c] === '') ? '—' : r[c]}</td>`).join('')}
    <td><button class="btn btn-ghost" type="button" data-del="${i}" style="padding:5px 10px;font-size:12px">حذف</button></td></tr>`).join('')
    : `<tr><td colspan="${active.columns.length + 1}">ما فيه بيانات للحين.</td></tr>`;

  el('tableBody').querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => {
      if (rows[i] && rows[i].id) {
        BasmaData.removeDoc(COLLECTIONS[active.id], rows[i].id).then((r) => {
          basmaToast(r.ok ? 'انحذف' : 'ما قدرنا نحذف', r.ok ? '' : 'error');
          renderTable();
        });
      } else {
        basmaToast('ما نقدر نحذف هذا السجل', 'error');
      }
    });
  });
}

function renderSection() {
  el('sectionTitle').textContent = active.label;
  el('tableTitle').textContent = 'البيانات الحالية — ' + active.label;
  renderForm();
  renderTable();
}

function setupForm() {
  el('sectionForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {};
    active.fields.forEach((f) => { data[f.k] = (el('f_' + f.k).value || '').trim(); });

    const requiredMissing = active.fields.some((f) => f.required && !data[f.k]);
    if (requiredMissing) { basmaToast('كمّل الحقول المطلوبة', 'error'); return; }

    if (active.id === 'chat') {
      const ok = await BasmaData.sendMessage({ text: data.text, from: 'الإدارة', role: 'teacher', year: data.year });
      basmaToast(ok ? 'انرسلت الرسالة للجروب' : 'ما قدرنا نرسل، جرّب مرة ثانية', ok ? '' : 'error');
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
      return;
    }

    if (active.id === 'questions') {
      basmaToast('اختر الطلب من الجدول واكتب الرد');
      return;
    }

    const payload = Object.assign({}, data, { createdAt: Date.now() });
    if (payload.marks) payload.marks = Number(payload.marks);
    const saved = await BasmaData.saveDoc(COLLECTIONS[active.id], payload);
    basmaToast(saved.ok ? 'انحفظ وظهر على طول' : 'ما قدرنا نحفظ: ' + (saved.error || ''), saved.ok ? '' : 'error');
    el('sectionForm').reset();
    renderTable();
  });

  el('resetBtn').addEventListener('click', () => el('sectionForm').reset());
}

document.addEventListener('DOMContentLoaded', async () => {
  if (!BasmaData.isMock) {
    const user = await BasmaData.currentUser();
    if (!user) { location.href = 'login.html'; return; }
    const role = await BasmaData.roleOf(user.uid);
    if (role !== 'admin') { location.href = 'login.html'; return; }
  }
  renderNav();
  renderSection();
  setupForm();
});
