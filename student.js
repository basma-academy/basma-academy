/* ============================================================
   خانة الطالب — القراءة من طبقة البيانات (بيانات وهمية دلوقتي)
   ============================================================ */

let STUDENT = null;

function el(id) { return document.getElementById(id); }

function renderHeader(student) {
  el('userName').textContent = student.name;
  el('userYear').textContent = 'طالب · ' + student.year;
  el('userAvatar').textContent = student.name.trim().charAt(0);
  el('chatYear').textContent = student.year;
}

function renderSubjects(student) {
  el('subjectsList').innerHTML = student.subjects.map((s) => `
    <div class="row-item">
      <span class="tag navy">${s}</span>
      <div class="row-main">
        <h3>${s}</h3>
        <p>مواد ${student.year} · الحصص والكتب والامتحانات الخاصة بالمادة</p>
      </div>
    </div>`).join('');
  el('statSubjects').textContent = basmaFmt(student.subjects.length);
}

async function renderSchedule(year) {
  const rows = await BasmaData.getSchedule(year);
  el('scheduleList').innerHTML = rows.map((r) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${r.subject} <span class="tag orange">${r.day}</span></h3>
        <p>${r.teacher} · ${r.time} · ${r.room}</p>
      </div>
    </div>`).join('');
  el('statNext').textContent = rows.length ? rows[0].day : '—';
}

async function renderBooks(year) {
  const rows = await BasmaData.getBooks(year);
  el('booksList').innerHTML = rows.map((b) => `
    <div class="row-item">
      <span class="tag">${b.type}</span>
      <div class="row-main">
        <h3>${b.title}</h3>
        <p>${b.subject} · ${b.size}</p>
      </div>
      <button class="btn btn-ghost" type="button" onclick="basmaToast('التحميل هيتفعّل أول ما الملفات تترفع من لوحة الإدارة')">تحميل</button>
    </div>`).join('');
}

async function renderExams(year) {
  const rows = await BasmaData.getExams(year);
  const total = rows.reduce((a, r) => a + r.marks, 0);
  const got = rows.reduce((a, r) => a + (r.score || 0), 0);
  el('statExams').textContent = basmaFmt(rows.length);
  el('statAvg').textContent = total ? basmaFmt(Math.round((got / total) * 100)) + '٪' : '—';

  el('examsList').innerHTML = rows.map((r) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${r.title}</h3>
        <p>${r.subject} · ${r.type} · ${r.date}</p>
      </div>
      <div style="text-align:center">
        <div class="tag ${r.score >= r.marks * 0.5 ? 'green' : 'orange'}">${basmaFmt(r.score)} / ${basmaFmt(r.marks)}</div>
      </div>
    </div>`).join('') + `
    <div class="row-item" style="background:#FFFBF8">
      <div class="row-main">
        <h3>امتحان تجريبي — رياضيات</h3>
        <p>٣ أسئلة اختيار من متعدد · بدون درجة نهائية</p>
      </div>
      <button class="btn btn-primary" type="button" onclick="startQuiz()">ابدأ</button>
    </div>`;
}

async function renderReview(year) {
  const rows = await BasmaData.getReview(year);
  el('reviewList').innerHTML = rows.map((r) => `
    <div class="row-item">
      <span class="tag ${r.type === 'تسجيل' ? 'orange' : ''}">${r.type}</span>
      <div class="row-main">
        <h3>${r.title}</h3>
        <p>${r.subject} · ${r.duration}</p>
      </div>
      <button class="btn btn-ghost" type="button" onclick="basmaToast('المحتوى هيتاح أول ما يترفع من لوحة الإدارة')">فتح</button>
    </div>`).join('');
}

async function renderChat(year) {
  const rows = await BasmaData.getMessages(year);
  el('chatBox').innerHTML = rows.map((m) => `
    <div class="msg ${m.role === 'teacher' ? 'teacher' : (m.role === 'me' ? 'me' : 'student')}">
      <span class="msg-meta">${m.from} · ${m.time}</span>
      ${m.text}
    </div>`).join('');
  el('chatBox').scrollTop = el('chatBox').scrollHeight;

  const mates = await BasmaData.getClassmates(year);
  el('classmatesList').innerHTML = mates.map((m) => `
    <div class="row-item"><div class="row-main"><h3>${m.name}</h3><p>${year}</p></div></div>`).join('');
}

async function startQuiz() {
  const qs = await BasmaData.getExamQuestions('demo');
  el('quizPanel').hidden = false;
  el('quizTitle').textContent = 'امتحان تجريبي — رياضيات';
  el('quizQuestions').innerHTML = qs.map((q, i) => `
    <div class="quiz-q">
      <h3>${basmaFmt(i + 1)}. ${q.q}</h3>
      ${q.options.map((o, oi) => `
        <label class="quiz-opt"><input type="radio" name="q${i}" value="${oi}"> ${o}</label>`).join('')}
    </div>`).join('');
  el('quizPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setupNav() {
  document.querySelectorAll('#studentNav button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#studentNav button').forEach((b) => b.setAttribute('aria-current', 'false'));
      btn.setAttribute('aria-current', 'true');
      document.querySelectorAll('.section-view').forEach((v) => v.classList.remove('active'));
      el('view-' + btn.dataset.view).classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function setupChat() {
  const send = async () => {
    const input = el('chatInput');
    const text = (input.value || '').trim();
    if (!text) return;
    await BasmaData.sendMessage({ text });
    input.value = '';
    renderChat(STUDENT.year);
  };
  el('btnSend').addEventListener('click', send);
  el('chatInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });

  el('btnImage').addEventListener('click', () => el('imageInput').click());
  el('imageInput').addEventListener('change', () => {
    const f = el('imageInput').files[0];
    if (!f) return;
    if (f.size > 700 * 1024) { basmaToast('الصورة كبيرة، خليها أقل من ٧٠٠ كيلو', 'error'); return; }
    basmaToast('الصورة اتجهزت للإرسال (هتترفع بعد ربط قاعدة البيانات)');
    el('imageInput').value = '';
  });
  el('btnVoice').addEventListener('click', () => basmaToast('تسجيل الفويس هيتفعّل بعد ربط قاعدة البيانات'));
}

function setupAsk() {
  const modal = el('askModal');
  const open = () => { modal.hidden = false; document.body.style.overflow = 'hidden'; };
  const close = () => { modal.hidden = true; document.body.style.overflow = ''; };

  el('btnAsk').addEventListener('click', open);
  modal.querySelectorAll('[data-close-ask]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

  el('askSubject').innerHTML = (STUDENT.subjects || []).map((s) => `<option>${s}</option>`).join('');

  el('askForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = (el('askText').value || '').trim();
    if (text.length < 5) { basmaToast('اكتب سؤالك بالتفصيل', 'error'); return; }
    await BasmaData.askTeacher({ subject: el('askSubject').value, text });
    el('askText').value = '';
    close();
    basmaToast('تم إرسال سؤالك للمدرس والإدارة');
  });
}

function setupQuiz() {
  el('quizForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const qs = await BasmaData.getExamQuestions('demo');
    const answers = qs.map((_, i) => {
      const picked = document.querySelector(`input[name="q${i}"]:checked`);
      return picked ? Number(picked.value) : -1;
    });
    if (answers.includes(-1)) { basmaToast('جاوب على كل الأسئلة الأول', 'error'); return; }
    const res = await BasmaData.submitExam('demo', answers);
    el('quizQuestions').innerHTML = `
      <div class="row-item" style="background:#F4FBF7">
        <div class="row-main">
          <h3>نتيجتك: ${basmaFmt(res.score)} من ${basmaFmt(res.total)}</h3>
          <p>الإجابات الصح اتسجلت في حسابك، وولي أمرك يقدر يشوفها.</p>
        </div>
      </div>`;
    el('quizForm').querySelector('button[type="submit"]').hidden = true;
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  const user = await BasmaData.currentUser();
  if (BasmaData.isMock) {
    STUDENT = await BasmaData.getStudent('me');
  } else {
    if (!user) { location.href = 'login.html'; return; }
    STUDENT = await BasmaData.getStudent(user.uid);
    if (!STUDENT) { location.href = 'login.html'; return; }
    STUDENT.year = STUDENT.year || '';
    STUDENT.subjects = STUDENT.subjects || [];
  }
  renderHeader(STUDENT);
  renderSubjects(STUDENT);
  await renderSchedule(STUDENT.year);
  await renderBooks(STUDENT.year);
  await renderExams(STUDENT.year);
  await renderReview(STUDENT.year);
  await renderChat(STUDENT.year);
  setupNav();
  setupChat();
  setupAsk();
  setupQuiz();
});
