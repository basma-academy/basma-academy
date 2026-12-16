/* ============================================================
   خانة المدرس — تسجيل دخول ومتابعة الطلاب
   المدرس يشوف طلاب مراحله ودرجاتهم في مادته، ويكتب ملاحظة لكل طالب
   ============================================================ */

let ACC = null;
let STUDENTS = [];
let EXAMS = [];
let GRADES = {};
let NOTES = [];

function el(id) { return document.getElementById(id); }

function setStat(id, value, emptyText) {
  const node = el(id);
  if (!node) return;
  const isEmpty = value === null || value === undefined || value === '' || value === 0 || value === '٠';
  if (isEmpty) { node.textContent = emptyText; node.classList.add('is-empty'); node.classList.remove('is-long'); }
  else {
    node.textContent = value;
    node.classList.remove('is-empty');
    node.classList.toggle('is-long', String(value).length > 6);
  }
}

function emptyRow(title, note) {
  return `<div class="row-item"><div class="row-main"><h3>${title}</h3><p>${note}</p></div></div>`;
}

function when(ts) {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleString('ar-SA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch (e) { return ''; }
}

/* متوسط درجات الطالب في اختبارات مادة المدرس */
function subjectScore(student) {
  const exams = EXAMS.filter((e) => e.year === student.year);
  if (!exams.length) return null;
  const scores = GRADES[student.id] || {};
  let got = 0, total = 0, count = 0;
  exams.forEach((e) => {
    const marks = Number(e.marks) || 0;
    if (!marks) return;
    total += marks;
    const sc = Number(scores[e.id]);
    if (!Number.isNaN(sc) && scores[e.id] !== undefined) { got += sc; count += 1; }
  });
  if (!total || !count) return { exams: exams.length, count: 0, pct: null };
  return { exams: exams.length, count, pct: Math.round((got / total) * 100) };
}

function renderHeader() {
  el('userName').textContent = ACC.name || 'مدرس';
  el('userRole').textContent = 'مدرس · ' + (ACC.subject || '');
  el('userAvatar').textContent = (ACC.name || 'م').trim().charAt(0);
  const first = (ACC.name || '').trim().split(' ').slice(-1)[0] || 'فيك';
  if (el('heroName')) el('heroName').textContent = first;
  if (el('heroSubject')) el('heroSubject').textContent = ACC.subject ? ('مادة ' + ACC.subject) : 'مادتك';
  const stages = (ACC.years || []).join(' · ');
  if (el('heroStages')) el('heroStages').textContent = stages || 'ما فيه مراحل محددة';
  if (el('stagesLabel')) el('stagesLabel').textContent = stages || 'مراحلك';
}

function renderStats() {
  setStat('statStudents', STUDENTS.length ? basmaFmt(STUDENTS.length) : 0, 'ما فيه طلاب');
  setStat('statExams', EXAMS.length ? basmaFmt(EXAMS.length) : 0, 'ما فيه اختبارات');
  const scored = STUDENTS.map(subjectScore).filter((x) => x && x.pct !== null);
  const avg = scored.length ? Math.round(scored.reduce((a, x) => a + x.pct, 0) / scored.length) : null;
  setStat('statAvg', avg === null ? '' : basmaFmt(avg) + '٪', 'ما فيه درجات');
  setStat('statNotes', NOTES.length ? basmaFmt(NOTES.length) : 0, 'ما كتبت شي');
}

function renderStudents() {
  const box = el('studentsList');
  if (!STUDENTS.length) {
    box.innerHTML = emptyRow('ما فيه طلاب في مراحلك للحين',
      'أول ما تضيف الإدارة طلاب في مراحلك يظهرون هنا مع درجاتهم.');
    return;
  }
  box.innerHTML = STUDENTS.map((s) => {
    const sc = subjectScore(s);
    let line = 'ما فيه اختبارات لمادتك في ' + (s.year || 'مرحلته');
    if (sc && sc.count) line = basmaFmt(sc.count) + ' اختبار · متوسط ' + basmaFmt(sc.pct) + '٪';
    else if (sc && sc.exams) line = basmaFmt(sc.exams) + ' اختبار · ما فيه درجة مسجلة';
    const subs = Array.isArray(s.subjects) ? s.subjects.join('، ') : (s.subjects || '');
    return `
      <div class="row-item student-row">
        <div class="row-main">
          <h3>${s.name || 'طالب'} <span class="tag">${s.year || ''}</span></h3>
          <p>${subs || 'ما فيه مواد مسجلة'}</p>
          <p class="note-line">مادتك: ${line}</p>
          <div class="note-actions">
            <button class="btn btn-ghost" type="button" data-note="${s.id}">اكتب ملاحظة</button>
          </div>
          <div class="note-form" id="nf_${s.id}" hidden>
            <textarea id="nt_${s.id}" placeholder="مثال: مستواه تحسّن في المعادلات، باقي يشتغل على المسائل الكلامية."></textarea>
            <div class="form-actions">
              <button class="btn btn-primary" type="button" data-save="${s.id}">احفظ الملاحظة</button>
              <button class="btn btn-ghost" type="button" data-cancel="${s.id}">إلغاء</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');

  box.querySelectorAll('[data-note]').forEach((b) => {
    b.addEventListener('click', () => {
      const f = el('nf_' + b.dataset.note);
      if (!f) return;
      f.hidden = !f.hidden;
      if (!f.hidden) { const t = el('nt_' + b.dataset.note); if (t) t.focus(); }
    });
  });
  box.querySelectorAll('[data-cancel]').forEach((b) => {
    b.addEventListener('click', () => { const f = el('nf_' + b.dataset.cancel); if (f) f.hidden = true; });
  });
  box.querySelectorAll('[data-save]').forEach((b) => {
    b.addEventListener('click', async () => {
      const uid = b.dataset.save;
      const student = STUDENTS.find((s) => s.id === uid);
      const area = el('nt_' + uid);
      const text = (area && area.value || '').trim();
      if (text.length < 3) { basmaToast('اكتب الملاحظة أول', 'error'); return; }
      b.disabled = true;
      const res = await BasmaData.addNote({
        studentUid: uid, studentName: student ? student.name : '',
        teacherName: ACC.name || '', subject: ACC.subject || '', text,
      });
      b.disabled = false;
      if (!res.ok) { basmaToast('ما قدرنا نحفظ الملاحظة، جرّب مرة ثانية', 'error'); return; }
      basmaToast('انحفظت الملاحظة ووصلت للطالب');
      if (area) area.value = '';
      const f = el('nf_' + uid); if (f) f.hidden = true;
      await loadNotes();
      renderStats();
    });
  });
}

function renderNotes() {
  const box = el('notesList');
  if (!NOTES.length) {
    box.innerHTML = emptyRow('ما كتبت ملاحظات للحين', 'اختَر طالب من «طلابي» واكتب أول ملاحظة عليه.');
    return;
  }
  box.innerHTML = NOTES.map((n) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${n.studentName || 'طالب'} <span class="tag">${n.subject || ''}</span></h3>
        <p>${n.text}</p>
        <p class="note-line">${when(n.createdAt)}</p>
      </div>
      <button class="btn btn-ghost" type="button" data-del="${n.id}">حذف</button>
    </div>`).join('');
  box.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      b.disabled = true;
      const res = await BasmaData.deleteNote(b.dataset.del);
      b.disabled = false;
      if (!res.ok) { basmaToast('ما قدرنا نحذف الملاحظة', 'error'); return; }
      basmaToast('انحذفت الملاحظة');
      await loadNotes();
      renderStats();
    });
  });
}

async function loadNotes() {
  NOTES = await BasmaData.getMyNotes();
  renderNotes();
}

function setupNav() {
  const nav = el('teacherNav');
  if (!nav) return;
  nav.querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => {
      nav.querySelectorAll('button').forEach((x) => x.setAttribute('aria-current', String(x === b)));
      document.querySelectorAll('.section-view').forEach((v) => v.classList.remove('active'));
      const view = el('view-' + b.dataset.view);
      if (view) view.classList.add('active');
    });
  });
}

async function boot(retried) {
  try {
    const u = await BasmaData.currentUser();
    if (!u) { location.href = 'login.html?role=teacher&v=2'; return; }
    const role = await BasmaData.roleOf(u.uid);
    if (role !== 'teacher') {
      location.href = role === 'admin' ? 'admin.html' : 'login.html?role=teacher&v=2';
      return;
    }
    ACC = await BasmaData.getTeacherAccount(u.uid);
    if (!ACC) { location.href = 'login.html?role=teacher&v=2'; return; }
    ACC.years = ACC.years || [];
    renderHeader();
    setupNav();

    STUDENTS = await BasmaData.getTeacherStudents(ACC.years);
    const all = await BasmaData.getExams('all');
    EXAMS = (all || []).filter((e) => !ACC.subject || e.subject === ACC.subject);

    const pairs = await Promise.all(STUDENTS.map(async (s) => {
      try {
        const gs = await BasmaData.getStudentGrades(s.id, s.year);
        const map = {};
        (gs || []).forEach((g) => { map[g.examId] = g.score; });
        return [s.id, map];
      } catch (e) { return [s.id, {}]; }
    }));
    GRADES = {};
    pairs.forEach(([id, map]) => { GRADES[id] = map; });

    renderStudents();
    await loadNotes();
    renderStats();
  } catch (e) {
    if (!retried) { setTimeout(() => boot(true), 1600); return; }
    const box = el('studentsList');
    if (box && !box.innerHTML) {
      box.innerHTML = emptyRow('ما قدرنا نحمّل بياناتك الحين', 'حدّث الصفحة وجرّب مرة ثانية، وإذا تكرر كلّم الإدارة.');
    }
    basmaToast('صار خطأ بسيط في التحميل، جرّب تحديث الصفحة', 'error');
  }
}

document.addEventListener('DOMContentLoaded', () => boot(false));
