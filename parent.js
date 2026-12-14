/* ============================================================
   خانة ولي الأمر — بيشوف كل حاجة عن ابنه
   ============================================================ */

function el(id) { return document.getElementById(id); }

async function render() {
  let student;
  if (BasmaData.isMock) {
    student = await BasmaData.getStudent('child');
  } else {
    const user = await BasmaData.currentUser();
    if (!user) { location.href = 'login.html'; return; }
    const me = await BasmaData.db.collection('basma_parents').doc(user.uid).get();
    const childUid = me.exists ? (me.data().studentUids || [])[0] : null;
    student = childUid ? await BasmaData.getStudent(childUid) : null;
    if (!student) { document.body.innerHTML = '<div class="container" style="padding:60px 20px;text-align:center">مفيش طالب مربوط بحسابك. كلّم إدارة الأكاديمية.</div>'; return; }
  }
  const exams = await BasmaData.getExams(student.year);
  const schedule = await BasmaData.getSchedule(student.year);
  const teachers = await BasmaData.getTeachers();

  el('parentName').textContent = 'ولي أمر ' + student.name;
  el('childLine').textContent = student.name + ' · ' + student.year;
  el('pStatYear').textContent = student.year;
  el('pStatSubjects').textContent = basmaFmt(student.subjects.length);

  const total = exams.reduce((a, e) => a + e.marks, 0);
  const got = exams.reduce((a, e) => a + (e.score || 0), 0);
  const pct = total ? Math.round((got / total) * 100) : 0;
  el('pStatAvg').textContent = basmaFmt(pct) + '٪';
  el('pStatLevel').textContent = pct >= 85 ? 'ممتاز' : pct >= 70 ? 'جيد جدًا' : pct >= 50 ? 'جيد' : 'محتاج متابعة';

  el('gradesTable').innerHTML = exams.map((e) => `
    <tr>
      <td>${e.title}</td>
      <td>${e.subject}</td>
      <td>${e.type}</td>
      <td>${e.date}</td>
      <td><span class="tag ${e.score >= e.marks * 0.5 ? 'green' : 'orange'}">${basmaFmt(e.score)} / ${basmaFmt(e.marks)}</span></td>
    </tr>`).join('');

  const bySubject = {};
  exams.forEach((e) => {
    bySubject[e.subject] = bySubject[e.subject] || { got: 0, total: 0 };
    bySubject[e.subject].got += e.score || 0;
    bySubject[e.subject].total += e.marks;
  });

  el('levelList').innerHTML = Object.entries(bySubject).map(([subject, v]) => {
    const p = Math.round((v.got / v.total) * 100);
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
  }).join('');

  el('pSubjectsList').innerHTML = schedule.map((s) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${s.subject} <span class="tag orange">${s.day}</span></h3>
        <p>${s.teacher} · ${s.time} · ${s.room}</p>
      </div>
    </div>`).join('');

  el('pTeachersList').innerHTML = teachers.map((t) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${t.name}</h3>
        <p>${t.subject} · ${t.years}</p>
        <p style="margin-top:4px">${t.bio}</p>
      </div>
    </div>`).join('');

  el('answersList').innerHTML = `
    <div class="row-item">
      <div class="row-main">
        <h3>امتحان تجريبي — رياضيات</h3>
        <p>٣ أسئلة · آخر محاولة: أمس · النتيجة ٢ من ٣</p>
      </div>
      <span class="tag green">اتسلّم</span>
    </div>
    <div class="row-item">
      <div class="row-main">
        <h3>أسئلة الواجب — علوم</h3>
        <p>١٠ أسئلة · آخر محاولة: قبل ٣ أيام · النتيجة ٨ من ١٠</p>
      </div>
      <span class="tag green">اتسلّم</span>
    </div>`;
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
  await render();
  setupNav();
});
