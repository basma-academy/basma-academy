/* ============================================================
   خانة الطالب — القراءة من طبقة البيانات (بيانات وهمية الحين)
   ============================================================ */

let STUDENT = null;

function el(id) { return document.getElementById(id); }

/* نعرض قيمة حقيقية أو حالة واضحة، وما نعرض شرطة ولا نقطة */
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

/* سطر واضح بدل القائمة الفاضية */
function rowThumb(src) {
  return src ? `<img src="${src}" alt="" class="row-thumb">` : '';
}

function emptyRow(title, note) {
  return `<div class="row-item"><div class="row-main"><h3>${title}</h3><p>${note}</p></div></div>`;
}

function renderHeader(student) {
  el('userName').textContent = student.name;
  el('userYear').textContent = 'طالب · ' + student.year;
  el('userAvatar').textContent = student.name.trim().charAt(0);
  el('chatYear').textContent = student.year;
  const first = (student.name || '').trim().split(' ')[0] || 'فيك';
  if (el('heroName')) el('heroName').textContent = first;
  if (el('heroYear')) el('heroYear').textContent = student.year || 'مرحلتك';
}

function renderSubjects(student) {
  el('subjectsList').innerHTML = student.subjects.map((s) => `
    <div class="row-item">
      <span class="tag navy">${s}</span>
      <div class="row-main">
        <h3>${s}</h3>
        <p>مواد ${student.year} · الحصص والكتب والاختبارات الخاصة بالمادة</p>
      </div>
    </div>`).join('') || emptyRow('ما فيه مواد مسجّلة للحين', 'تواصل مع الإدارة عشان يضيفون موادك');
  setStat('statSubjects', student.subjects.length ? basmaFmt(student.subjects.length) : 0, 'ما فيه مواد');
}

async function renderSchedule(year) {
  const rows = await BasmaData.getSchedule(year);
  el('scheduleList').innerHTML = rows.map((r) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${r.subject} <span class="tag orange">${r.day}</span></h3>
        <p>${r.teacher} · ${r.time} · ${r.room}</p>
      </div>
    </div>`).join('') || emptyRow('ما فيه حصص مجدولة للحين', 'أول ما تنزل مواعيد سنتك تظهر هنا');
  const next = rows.length ? (rows[0].day + (rows[0].time ? ' · ' + rows[0].time : '')) : '';
  setStat('statNext', next, 'ما فيه حصص');
  if (el('heroNext')) el('heroNext').textContent = next ? ('الحصة الجاية: ' + next) : 'ما فيه حصة قريبة';
}

async function renderBooks(year) {
  const rows = await BasmaData.getBooks(year);
  el('booksList').innerHTML = rows.map((b) => `
    <div class="row-item">
      ${rowThumb(b.image)}
      <span class="tag">${b.type}</span>
      <div class="row-main">
        <h3>${b.title}</h3>
        <p>${b.subject} · ${b.size}</p>
      </div>
      <button class="btn btn-ghost" type="button" onclick="basmaToast('التحميل يتفعّل أول ما تترفع الملفات من لوحة الإدارة')">تحميل</button>
    </div>`).join('') || emptyRow('ما فيه كتب مرفوعة للحين', 'أول ما ترفع الإدارة كتب سنتك تلقاها هنا');
}

async function renderExams(year) {
  const rows = await BasmaData.getExams(year);
  const total = rows.reduce((a, r) => a + r.marks, 0);
  const got = rows.reduce((a, r) => a + (r.score || 0), 0);
  setStat('statExams', rows.length ? basmaFmt(rows.length) : 0, 'ما فيه اختبارات');
  setStat('statAvg', total ? basmaFmt(Math.round((got / total) * 100)) + '٪' : '', 'ما فيه درجات');

  el('examsList').innerHTML = (rows.length ? rows.map((r) => `
    <div class="row-item">
      ${rowThumb(r.image)}
      <div class="row-main">
        <h3>${r.title}</h3>
        <p>${r.subject} · ${r.type} · ${r.date}</p>
      </div>
      <div style="text-align:center">
        <div class="tag ${r.score >= r.marks * 0.5 ? 'green' : 'orange'}">${basmaFmt(r.score)} / ${basmaFmt(r.marks)}</div>
      </div>
    </div>`).join('') : emptyRow('ما فيه اختبارات لك للحين', 'أول ما تنزل اختبارات سنتك تظهر هنا مع درجاتك')) + `
    <div class="row-item" style="background:#FFFBF8">
      <div class="row-main">
        <h3>اختبار تجريبي — رياضيات</h3>
        <p>٣ أسئلة اختيار من متعدد · بدون درجة نهائية</p>
      </div>
      <button class="btn btn-primary" type="button" onclick="startQuiz()">ابدأ</button>
    </div>`;
}

async function renderReview(year) {
  const rows = await BasmaData.getReview(year);
  el('reviewList').innerHTML = rows.map((r) => `
    <div class="row-item">
      ${rowThumb(r.image)}
      <span class="tag ${r.type === 'تسجيل' ? 'orange' : ''}">${r.type}</span>
      <div class="row-main">
        <h3>${r.title}</h3>
        <p>${r.subject} · ${r.duration}</p>
      </div>
      <button class="btn btn-ghost" type="button" onclick="basmaToast('المحتوى يفتح أول ما يترفع من لوحة الإدارة')">فتح</button>
    </div>`).join('') || emptyRow('ما فيه مراجعات للحين', 'مراجعات حصصك تنزل هنا أول ما ترفعها الإدارة');
}

async function renderChat(year) {
  const rows = await BasmaData.getMessages(year);
  el('chatBox').innerHTML = rows.map((m) => `
    <div class="msg ${m.role === 'teacher' ? 'teacher' : (m.role === 'me' ? 'me' : 'student')}">
      <span class="msg-meta">${m.from || ''} · ${m.time || ''}</span>
      ${m.text ? `<div>${m.text}</div>` : ''}
      ${m.imageUrl ? `<img src="${m.imageUrl}" alt="صورة في الشات" style="max-width:100%;border-radius:10px;margin-top:6px">` : ''}
      ${m.audioUrl ? `<audio controls preload="metadata" style="margin-top:6px;max-width:100%"><source src="${m.audioUrl}" type="${m.audioType || 'audio/webm'}">تسجيل صوتي</audio>` : ''}
    </div>`).join('');
  el('chatBox').scrollTop = el('chatBox').scrollHeight;

  try {
    const mates = await BasmaData.getClassmates(year);
    el('classmatesList').innerHTML = mates.length ? mates.map((m) => `
      <div class="row-item"><div class="row-main"><h3>${m.name}</h3><p>${year}</p></div></div>`).join('')
      : '<div class="row-item"><div class="row-main"><p>ما فيه زملاء مسجلين في سنتك للحين.</p></div></div>';
  } catch (e) {
    el('classmatesList').innerHTML = '<div class="row-item"><div class="row-main"><p>قائمة الزملاء تظهر بعد ما تضيف الإدارة طلاب سنتك.</p></div></div>';
  }
}

async function startQuiz() {
  const qs = await BasmaData.getExamQuestions('demo');
  el('quizPanel').hidden = false;
  el('quizTitle').textContent = 'اختبار تجريبي — رياضيات';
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
    const res = await BasmaData.sendMessage({ text, year: STUDENT.year, from: STUDENT.name, role: 'me' });
    if (res && res.ok === false) { basmaToast('ما قدرنا نرسل الرسالة، جرّب مرة ثانية', 'error'); return; }
    input.value = '';
    renderChat(STUDENT.year);
  };
  el('btnSend').addEventListener('click', send);
  el('chatInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });

  el('btnImage').addEventListener('click', () => el('imageInput').click());
  el('imageInput').addEventListener('change', async () => {
    const f = el('imageInput').files[0];
    if (!f) return;
    try {
      basmaToast('جاري إرسال الصورة...');
      const dataUrl = await BasmaData.compressImage(f, 900, 0.7);
      const res = await BasmaData.sendMessage({ text: '', imageUrl: dataUrl, year: STUDENT.year, from: STUDENT.name, role: 'me' });
      if (res && res.ok === false) { basmaToast('الصورة كبيرة، جرّب صورة أصغر', 'error'); return; }
      basmaToast('انرسلت الصورة');
      renderChat(STUDENT.year);
    } catch (err) {
      basmaToast('ما قدرنا نرسل الصورة، جرّب صورة ثانية', 'error');
    }
    el('imageInput').value = '';
  });
  el('btnVoice').addEventListener('click', async () => {
    // وقف التسجيل لو شغّال
    if (el('btnVoice').dataset.rec === '1') {
      el('btnVoice').dataset.rec = '0';
      if (window._rec && window._rec.state !== 'inactive') window._rec.stop();
      return;
    }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      basmaToast('جهازك ما يدعم تسجيل الصوت', 'error');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // نختار صيغة كل جهاز يفهمها: الآيفون يسجّل mp4، وباقي الأجهزة webm
      const types = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'];
      const picked = types.find((t) => {
        try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; }
      });
      const rec = picked ? new MediaRecorder(stream, { mimeType: picked, audioBitsPerSecond: 32000 })
                         : new MediaRecorder(stream);
      const chunks = [];
      rec.ondataavailable = (ev) => { if (ev.data && ev.data.size) chunks.push(ev.data); };

      const autoStop = setTimeout(() => {
        if (rec.state !== 'inactive') {
          basmaToast('وقفنا التسجيل عند الدقيقة');
          rec.stop();
        }
      }, 60000);

      rec.onstop = async () => {
        clearTimeout(autoStop);
        stream.getTracks().forEach((t) => t.stop());
        el('btnVoice').dataset.rec = '0';
        el('btnVoice').style.color = '';
        const mime = (rec.mimeType || (chunks[0] && chunks[0].type) || picked || 'audio/webm').split(';')[0];
        const blob = new Blob(chunks, { type: mime });
        if (!blob.size) { basmaToast('التسجيل طلع فاضي، جرّب مرة ثانية', 'error'); return; }
        if (blob.size > 600 * 1024) { basmaToast('التسجيل طويل شوي، خلّه أقصر من دقيقة', 'error'); return; }
        basmaToast('جاري إرسال التسجيل...');
        const reader = new FileReader();
        reader.onerror = () => basmaToast('ما قدرنا نقرأ التسجيل، جرّب مرة ثانية', 'error');
        reader.onloadend = async () => {
          try {
            const res = await BasmaData.sendMessage({
              text: '', audioUrl: reader.result, audioType: mime,
              year: STUDENT.year, from: STUDENT.name, role: 'me',
            });
            if (res && res.ok === false) {
              basmaToast('ما قدرنا نرسل التسجيل، جرّب تسجيل أقصر', 'error');
            } else {
              basmaToast('انرسل التسجيل');
            }
          } catch (e) {
            basmaToast('ما قدرنا نرسل التسجيل، جرّب مرة ثانية', 'error');
          }
          renderChat(STUDENT.year);
        };
        reader.readAsDataURL(blob);
      };

      window._rec = rec;
      rec.start();
      el('btnVoice').dataset.rec = '1';
      el('btnVoice').style.color = '#D2603F';
      basmaToast('جاري التسجيل... اضغط الزر مرة ثانية عشان توقف');
    } catch (err) {
      basmaToast('ما قدرنا نوصّل للمايك، تأكد من إذن المايك', 'error');
    }
  });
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
    await BasmaData.askTeacher({ subject: el('askSubject').value, text, year: STUDENT.year, student: STUDENT.name });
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
    if (answers.includes(-1)) { basmaToast('جاوب على كل الأسئلة أول', 'error'); return; }
    const res = await BasmaData.submitExam('demo', answers);
    el('quizQuestions').innerHTML = `
      <div class="row-item" style="background:#F4FBF7">
        <div class="row-main">
          <h3>نتيجتك: ${basmaFmt(res.score)} من ${basmaFmt(res.total)}</h3>
          <p>الإجابات الصحيحة انحفظت في حسابك، وولي أمرك يقدر يشوفها.</p>
        </div>
      </div>`;
    el('quizForm').querySelector('button[type="submit"]').hidden = true;
  });
}

async function renderNotes(student) {
  const box = el('notesList');
  if (!box) return;
  let rows = [];
  try { rows = await BasmaData.getStudentNotes(student.uid || student.id); } catch (e) { rows = []; }
  if (!rows.length) {
    box.innerHTML = emptyRow('ما فيه ملاحظات من المدرس للحين', 'أول ما يكتب مدرسك ملاحظة على مستواك تظهر هنا.');
    return;
  }
  box.innerHTML = rows.map((n) => `
    <div class="row-item">
      <div class="row-main">
        <h3>${n.teacherName || 'المدرس'} <span class="tag orange">${n.subject || ''}</span></h3>
        <p>${n.text}</p>
      </div>
    </div>`).join('');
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
  const safe = async (fn) => { try { await fn(); } catch (e) { console.warn('render', e && e.message); } };
  renderHeader(STUDENT);
  await safe(() => renderSubjects(STUDENT));
  await safe(() => renderSchedule(STUDENT.year));
  await safe(() => renderBooks(STUDENT.year));
  await safe(() => renderExams(STUDENT.year));
  await safe(() => renderReview(STUDENT.year));
  await safe(() => renderChat(STUDENT.year));
  await safe(() => renderNotes(STUDENT));
  setupNav();
  setupChat();
  setupAsk();
  setupQuiz();
});
