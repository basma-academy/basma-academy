/* ============================================================
   خانة ولي الأمر — يشوف كل شي عن ابنه
   البيانات تجي من نسخة محفوظة في مستند ولي الأمر نفسه (mirror)،
   عشان القواعد ما تحتاج تسمح له يقرأ مستند الابن.
   ============================================================ */

function el(id) { return document.getElementById(id); }

async function loadView() {
  if (BasmaData.isMock) {
    const student = await BasmaData.getStudent('child');
    if (!student) return null;
    const exams = await BasmaData.getExams(student.year);
    return {
      child: { name: student.name, year: student.year, subjects: student.subjects },
      exams, schedule: await BasmaData.getSchedule(student.year),
      teachers: await BasmaData.getTeachers(), answers: [],
    };
  }
  const user = await BasmaData.currentUser();
  if (!user) { location.href = 'login.html'; return null; }
  const me = await BasmaData.db.collection('basma_parents').doc(user.uid).get();
  if (!me.exists) return null;
  const d = me.data();
  if (!(d.mirror && d.mirror.child)) return { child: null };
  const view = d.mirror;
  // الدرجات تتقرأ لايف من basma_grades عشان الرقم ما يبقى قديم على ولي الأمر
  const childUid = (d.studentUids || [])[0];
  if (childUid) {
    try {
      const g = await BasmaData.db.collection('basma_grades').where('studentUid', '==', childUid).get();
      const byExam = {};
      g.docs.forEach((doc) => { byExam[doc.data().examId] = doc.data().score; });
      if (Object.keys(byExam).length && Array.isArray(view.exams)) {
        view.exams = view.exams.map((e) => Object.assign({}, e, {
          score: byExam[e.id] !== undefined ? byExam[e.id] : e.score,
        }));
      }
    } catch (e) { /* لو فشلت القراءة نعرض النسخة المحفوظة */ }
  }
  return view;
}

function emptyRow(text) {
  return `<div class="row-item"><div class="row-main"><p>${text}</p></div></div>`;
}

async function render() {
  const view = await loadView();
  if (!view) {
    document.body.innerHTML = '<div class="container" style="padding:60px 20px;text-align:center">ما فيه طالب مربوط بحسابك. كلّم إدارة الأكاديمية.</div>';
    return;
  }
  if (!view.child) {
    document.body.innerHTML = '<div class="container" style="padding:60px 20px;text-align:center">حسابك جاهز، بس بيانات ابنك ما وصلت للحين. كلّم إدارة الأكاديمية تحدّثها لك.</div>';
    return;
  }

  const child = view.child;
  const exams = view.exams || [];
  const schedule = view.schedule || [];
  const teachers = view.teachers || [];
  const answers = view.answers || [];
  const subjects = child.subjects || [];

  el('parentName').textContent = 'ولي أمر ' + (child.name || '');
  el('childLine').textContent = (child.name || '') + ' · ' + (child.year || '');
  el('pStatYear').textContent = child.year || '—';
  el('pStatSubjects').textContent = basmaFmt(subjects.length);

  const total = exams.reduce((a, e) => a + (Number(e.marks) || 0), 0);
  const got = exams.reduce((a, e) => a + (Number(e.score) || 0), 0);
  const pct = total ? Math.round((got / total) * 100) : 0;
  el('pStatAvg').textContent = total ? basmaFmt(pct) + '٪' : '—';
  el('pStatLevel').textContent = !total ? 'ما فيه درجات بعد'
    : pct >= 85 ? 'ممتاز' : pct >= 70 ? 'جيد جدًا' : pct >= 50 ? 'جيد' : 'محتاج متابعة';

  el('gradesTable').innerHTML = exams.length ? exams.map((e) => `
    <tr>
      <td>${e.title || '—'}</td>
      <td>${e.subject || '—'}</td>
      <td>${e.type || '—'}</td>
      <td>${e.date || '—'}</td>
      <td><span class="tag ${Number(e.score) >= Number(e.marks) * 0.5 ? 'green' : 'orange'}">${basmaFmt(e.score)} / ${basmaFmt(e.marks)}</span></td>
    </tr>`).join('') : `<tr><td colspan="5">ما فيه اختبارات أو درجات للحين.</td></tr>`;

  const bySubject = {};
  exams.forEach((e) => {
    const k = e.subject || 'غير محدد';
    bySubject[k] = bySubject[k] || { got: 0, total: 0 };
    bySubject[k].got += Number(e.score) || 0;
    bySubject[k].total += Number(e.marks) || 0;
  });

  el('levelList').innerHTML = Object.keys(bySubject).length ? Object.entries(bySubject).map(([subject, v]) => {
    const p = v.total ? Math.round((v.got / v.total) * 100) : 0;
    return `
      <div class="row-item">
        <div class="row-main">
          <h3>${subject} — ${basmaFmt(p)}٪</h3>
          <p>${basmaFmt(v.got)} من ${basmaFmt(v.total)} درجة</p>
          <div style="height:8px;background:#EEF0F7;border-radius:99px;margin-top:8px;overflow:hidden">
            <div style="height:100%;width:${p}%;background:${p >= 70 ? '#2E9E6B' : p >= 50 ? '#D2603F' : '#B94E30'}"></div>
          </div>
        </div>
      </div>`;
  }).join('') : emptyRow('ما فيه درجات بعد، تظهر هنا أول ما تنزل درجات ابنك.');

  el('pSubjectsList').innerHTML = schedule.length ? schedule.map((s) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${s.subject || '—'} <span class="tag orange">${s.day || ''}</span></h3>
        <p>${[s.teacher, s.time, s.room].filter(Boolean).join(' · ')}</p>
      </div>
    </div>`).join('') : emptyRow('الجدول ما نزل بعد، بيرفع على طول.');

  el('pTeachersList').innerHTML = teachers.length ? teachers.map((t) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${t.name || '—'}</h3>
        <p>${[t.subject, t.years].filter(Boolean).join(' · ')}</p>
        ${t.bio ? `<p style="margin-top:4px">${t.bio}</p>` : ''}
      </div>
    </div>`).join('') : emptyRow('بيانات المدرسين بتنزل قريب.');

  el('answersList').innerHTML = answers.length ? answers.map((a) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${a.subject || 'سؤال'} <span class="tag green">اتجاوب</span></h3>
        <p>سؤال ابنك: ${a.question || ''}</p>
        <p style="margin-top:4px"><b>رد المدرس:</b> ${a.reply || ''}</p>
      </div>
    </div>`).join('') : emptyRow('ما فيه أسئلة متجاوبة للحين.');
}

function setupNav() {
  document.querySelectorAll('#parentNav button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#parentNav button').forEach((b) => b.setAttribute('aria-current', 'false'));
      btn.setAttribute('aria-current', 'true');
      document.querySelectorAll('.section-view').forEach((v) => v.classList.remove('active'));
      el('view-' + btn.dataset.view).classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await render();
    setupNav();
  } catch (e) {
    document.body.innerHTML = '<div class="container" style="padding:60px 20px;text-align:center">صار خطأ بسيط، حدّث الصفحة.</div>';
  }
});
