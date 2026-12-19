/* ============================================================
   أكاديمية بصمة — طبقة البيانات
   بتشتغل بطريقتين:
   - USE_FIREBASE = false → بيانات وهمية (للمعاينة)
   - USE_FIREBASE = true  → Firestore الحقيقي (collections بتبدأ بـ basma_)
   ============================================================ */

const USE_FIREBASE = true;

/* ---------- تهيئة Firebase ---------- */
let FB_APP = null, FB_AUTH = null, FB_DB = null;

function basmaInitFirebase() {
  if (!USE_FIREBASE) return false;
  if (!window.BASMA_FIREBASE || typeof firebase === 'undefined') return false;
  if (!FB_APP) {
    FB_APP = firebase.initializeApp(window.BASMA_FIREBASE);
    FB_AUTH = firebase.auth();
    FB_DB = firebase.firestore();
  }
  return true;
}

/* ---------- بيانات وهمية للتجربة ---------- */
const MOCK = {
  student: {
    uid: 'mock-student-1', name: 'عبدالله محمد', email: 'student@basma.test',
    year: 'ثاني متوسط', subjects: ['رياضيات', 'علوم', 'لغتي', 'إنجليزي'], parentName: 'محمد عبدالله',
  },
  schedule: [
    { subject: 'رياضيات', teacher: 'أ. خالد العتيبي', day: 'الأحد', time: '٥:٠٠ م', room: 'مجموعة أ' },
    { subject: 'علوم', teacher: 'أ. سارة القحطاني', day: 'الاثنين', time: '٦:٣٠ م', room: 'مجموعة أ' },
    { subject: 'لغتي', teacher: 'أ. نورة الشمري', day: 'الثلاثاء', time: '٥:٠٠ م', room: 'مجموعة ب' },
    { subject: 'إنجليزي', teacher: 'أ. فهد الدوسري', day: 'الأربعاء', time: '٧:٠٠ م', room: 'أونلاين' },
  ],
  books: [
    { subject: 'رياضيات', title: 'ملزمة الرياضيات — الفصل الأول', type: 'PDF', size: '٤.٢ ميجا' },
    { subject: 'علوم', title: 'كتاب العلوم المدرسي', type: 'PDF', size: '٩.١ ميجا' },
    { subject: 'لغتي', title: 'ملخص لغتي — الوحدة الثانية', type: 'PDF', size: '١.٨ ميجا' },
  ],
  exams: [
    { id: 'e1', subject: 'رياضيات', title: 'اختبار أسبوعي — المعادلات', type: 'أسبوعي', date: '١٢ ربيع الأول', marks: 10, score: 9 },
    { id: 'e2', subject: 'علوم', title: 'اختبار شهري — الخلية والأنسجة', type: 'شهري', date: '٥ ربيع الأول', marks: 20, score: 17 },
    { id: 'e3', subject: 'لغتي', title: 'اختبار أسبوعي — النحو', type: 'أسبوعي', date: '٢٨ صفر', marks: 10, score: 7 },
  ],
  examQuestions: [
    { q: 'ما هو حل المعادلة ٢س + ٤ = ١٠؟', options: ['س = ٢', 'س = ٣', 'س = ٤', 'س = ٥'], answer: 1 },
    { q: 'أي مما يلي يعتبر وحدة قياس للطول؟', options: ['الكيلوجرام', 'المتر', 'الثانية', 'اللتر'], answer: 1 },
    { q: 'الجملة الصحيحة نحويًا هي:', options: ['ذهب الطلاب إلى المدرسة', 'ذهب الطالب إلى المدرسة', 'ذهبت الطلاب', 'ذهبوا الطالب'], answer: 0 },
  ],
  review: [
    { subject: 'رياضيات', title: 'تسجيل حصة المعادلات', type: 'تسجيل', duration: '٤٨ دقيقة' },
    { subject: 'رياضيات', title: 'ملخص المعادلات في صفحتين', type: 'ملخص', duration: 'PDF' },
    { subject: 'علوم', title: 'ملخص الخلية والأنسجة', type: 'ملخص', duration: 'PDF' },
  ],
  classmates: [{ name: 'سعود الحربي' }, { name: 'ريم العسيري' }, { name: 'تركي المطيري' }, { name: 'لمى الزهراني' }],
  messages: [
    { from: 'أ. خالد العتيبي', role: 'teacher', text: 'تذكير: واجب المعادلات لازم يتسلم قبل الحصة الجاية.', time: '١٠:٢٠ ص' },
    { from: 'سعود الحربي', role: 'student', text: 'يا شباب فيه ملخص للمعادلات؟', time: '١٠:٣٥ ص' },
    { from: 'ريم العسيري', role: 'student', text: 'إيه، رفعته في قسم مراجعة الحصة.', time: '١٠:٣٨ ص' },
  ],
  questions: [
    { student: 'عبدالله محمد', subject: 'رياضيات', text: 'ما فهمت خطوة التبسيط في مسألة ٤', time: 'أمس ٨:١٥ م', status: 'جديد' },
    { student: 'ريم العسيري', subject: 'علوم', text: 'ممكن إعادة شرح الفرق بين الخلية النباتية والحيوانية؟', time: 'أمس ٦:٤٠ م', status: 'تم الرد' },
  ],
  students: [
    { name: 'عبدالله محمد', email: 'student@basma.test', year: 'ثاني متوسط', subjects: 'رياضيات، علوم، لغتي، إنجليزي', parent: 'محمد عبدالله' },
    { name: 'ريم العسيري', email: 'reem@basma.test', year: 'ثالث متوسط', subjects: 'رياضيات، علوم، لغتي', parent: 'أحمد العسيري' },
    { name: 'سعود الحربي', email: 'saud@basma.test', year: 'أول ثانوي', subjects: 'فيزياء، كيمياء، رياضيات', parent: '—' },
  ],
  parents: [
    { name: 'محمد عبدالله', email: 'parent@basma.test', students: 'عبدالله محمد' },
    { name: 'أحمد العسيري', email: 'ahmad@basma.test', students: 'ريم العسيري' },
  ],
  teachers: [
    { name: 'أ. خالد العتيبي', subject: 'رياضيات', bio: 'يشرح الرياضيات للمراحل المتوسطة والثانوية.', years: '٨ سنوات خبرة' },
    { name: 'أ. سارة القحطاني', subject: 'علوم', bio: 'علوم وأحياء بشرح مبسط وتجارب عملية.', years: '٦ سنوات خبرة' },
    { name: 'أ. نورة الشمري', subject: 'لغتي', bio: 'نحو وبلاغة وتدريب على أسئلة الاختبارات.', years: '٥ سنوات خبرة' },
  ],
  tips: [
    { text: 'خصّص ٢٥ دقيقة كل يوم تراجع اللي خذيته، مو بس قبل الاختبار بيوم.' },
    { text: 'اكتب الأسئلة اللي وقفت عندها واسأل المدرس عنها أول حصة.' },
  ],
  settings: { heroTitle: 'نسيب بصمة في كل خطوة تعليمية' },
};

/* ---------- أدوات ---------- */
const col = (name) => FB_DB.collection(name);

/* يحوّل createdAt (Timestamp أو رقم) إلى مللي ثانية */
function tsMs(v) {
  if (!v) return 0;
  if (typeof v === 'number') return v;
  if (typeof v.toMillis === 'function') return v.toMillis();
  if (typeof v.seconds === 'number') return v.seconds * 1000;
  return 0;
}

/* بعض القراءات تفشل أول ثانية بعد تسجيل الدخول (التوكن لسا ما وصل)، فنعيد المحاولة */
async function withRetry(fn, tries) {
  let last;
  const n = tries || 3;
  for (let i = 0; i < n; i++) {
    try { return await fn(); }
    catch (e) { last = e; await new Promise((r) => setTimeout(r, 450 * (i + 1))); }
  }
  throw last;
}

async function byYear(name, year) {
  let q = col(name);
  if (year && year !== 'all') q = q.where('year', '==', year);
  const snap = await q.get();
  return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
}

/* ---------- واجهة البيانات ---------- */
const BasmaData = {
  isMock: !USE_FIREBASE,
  auth: null,
  db: null,

  init() {
    if (basmaInitFirebase()) {
      this.isMock = false;
      this.auth = FB_AUTH;
      this.db = FB_DB;
      return true;
    }
    return false;
  },

  /* -------- الجلسة -------- */
  onAuth(cb) {
    if (!this.init()) return;
    this.auth.onAuthStateChanged(cb);
  },
  async signIn(email, password) {
    if (!this.init()) return { ok: false, reason: 'backend-not-ready' };
    try {
      const cred = await this.auth.signInWithEmailAndPassword(email, password);
      return { ok: true, uid: cred.user.uid, email: cred.user.email };
    } catch (e) {
      return { ok: false, reason: 'bad-credentials', code: e.code };
    }
  },
  async signOut() {
    if (this.init()) await this.auth.signOut();
  },
  async currentUser() {
    if (!this.init()) return null;
    return new Promise((resolve) => {
      const un = this.auth.onAuthStateChanged((u) => { un(); resolve(u); });
    });
  },

  /* -------- دور المستخدم -------- */
  async roleOf(uid) {
    if (!this.init()) return null;
    if ((await col('basma_admins').doc(uid).get()).exists) return 'admin';
    if ((await col('basma_teacher_accounts').doc(uid).get()).exists) return 'teacher';
    if ((await col('basma_students').doc(uid).get()).exists) return 'student';
    if ((await col('basma_parents').doc(uid).get()).exists) return 'parent';
    return null;
  },

  /* -------- حساب المدرس -------- */
  async getTeacherAccount(uid) {
    if (!this.init()) return null;
    const d = await col('basma_teacher_accounts').doc(uid).get();
    return d.exists ? Object.assign({ uid: d.id }, d.data()) : null;
  },
  async getTeacherAccounts() {
    if (!this.init()) return [];
    const snap = await col('basma_teacher_accounts').get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
  },
  /* المدرس يقرأ مراحله هو بس — استعلام لكل مرحلة على حدة عشان القواعد تقدر تتحقق منه */
  async getTeacherStudents(years) {
    if (!this.init()) return [];
    const list = (years || []).slice(0, 6);
    if (!list.length) return [];
    const seen = {};
    for (const stage of list) {
      const snap = await withRetry(() => col('basma_students').where('year', '==', stage).get());
      snap.docs.forEach((d) => { seen[d.id] = Object.assign({ id: d.id }, d.data()); });
    }
    return Object.keys(seen).map((k) => seen[k])
      .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'ar'));
  },
  async getStudentGrades(studentUid, year) {
    if (!this.init()) return [];
    const run = () => {
      let q = col('basma_grades').where('studentUid', '==', studentUid);
      if (year) q = q.where('year', '==', year);
      return q.get();
    };
    const snap = await withRetry(run);
    return snap.docs.map((d) => d.data());
  },

  /* -------- ملاحظات المدرس على الطالب -------- */
  async addNote(note) {
    if (!this.init()) return { ok: false, reason: 'mock' };
    const u = await this.currentUser();
    if (!u) return { ok: false, reason: 'no-user' };
    try {
      await col('basma_notes').add({
        studentUid: note.studentUid, studentName: note.studentName || '',
        teacherUid: u.uid, teacherName: note.teacherName || '', subject: note.subject || '',
        text: note.text || '', createdAt: Date.now(),
      });
      return { ok: true };
    } catch (e) { return { ok: false, error: e.message }; }
  },
  async getMyNotes() {
    if (!this.init()) return [];
    const u = await this.currentUser();
    if (!u) return [];
    const snap = await withRetry(() => col('basma_notes').where('teacherUid', '==', u.uid).get());
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  },
  async getStudentNotes(studentUid) {
    if (!this.init()) return [];
    try {
      const snap = await withRetry(() => col('basma_notes').where('studentUid', '==', studentUid).get());
      return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()))
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } catch (e) { return []; }
  },
  async deleteNote(id) {
    if (!this.init()) return { ok: false };
    try { await col('basma_notes').doc(id).delete(); return { ok: true }; }
    catch (e) { return { ok: false, error: e.message }; }
  },

  /* -------- بيانات الطالب -------- */
  async getStudent(uid) {
    if (!this.init()) return MOCK.student;
    const doc = await col('basma_students').doc(uid).get();
    return doc.exists ? Object.assign({ uid: doc.id }, doc.data()) : null;
  },
  async getSchedule(year) { return this.init() ? byYear('basma_schedule', year) : MOCK.schedule; },
  async getBooks(year) { return this.init() ? byYear('basma_books', year) : MOCK.books; },
  async getReview(year) { return this.init() ? byYear('basma_review', year) : MOCK.review; },
  async getExams(year) {
    if (!this.init()) return MOCK.exams;
    const exams = await byYear('basma_exams', year);
    const uid = (await this.currentUser() || {}).uid;
    if (!uid) return exams;
    let byExam = {};
    try {
      const grades = await col('basma_grades').where('studentUid', '==', uid).get();
      grades.docs.forEach((d) => { byExam[d.data().examId] = d.data().score; });
    } catch (e) {}
    // الدرجات من basma_grades بس — مستند الاختبار المشترك ما بقى فيه درجات
    return exams.map((e) => Object.assign({}, e, { score: byExam[e.id] || 0 }));
  },
  async getExamQuestions(examId) {
    if (!this.init()) return MOCK.examQuestions;
    const doc = await col('basma_exams').doc(examId).get();
    return doc.exists ? (doc.data().questions || []) : [];
  },
  async getClassmates(year) {
    if (!this.init()) return MOCK.classmates;
    const snap = await col('basma_students').where('year', '==', year).get();
    return snap.docs.map((d) => ({ name: d.data().name }));
  },
  async getMessages(year) {
    if (!this.init()) return MOCK.messages;
    let q = col('basma_messages');
    if (year && year !== 'all') q = q.where('year', '==', year);
    const snap = await q.limit(100).get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()))
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  },
  async getQuestions() {
    if (!this.init()) return MOCK.questions;
    const snap = await col('basma_questions').limit(100).get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  },
  async getApplications() {
    if (!this.init()) return [];
    const snap = await col('applications').limit(200).get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()))
      .sort((a, b) => tsMs(b.createdAt) - tsMs(a.createdAt));
  },
  /* يفعّل حساب طالب اتسجل من الاستمارة: الحساب موجود أصلاً في Firebase Auth،
     وهنا نطلّع له ملف طالب عشان يبدأ يشوف بياناته. */
  async activateApplicant(app) {
    if (!this.init()) return { ok: false };
    if (!app || !app.applicantUid) return { ok: false, error: 'no-account' };
    try {
      await col('basma_students').doc(app.applicantUid).set({
        name: app.nameAr || '', email: String(app.email || '').toLowerCase(),
        year: app.year || '', subjects: app.track ? [app.track] : [],
        parentEmail: '', role: 'student', createdAt: Date.now(), activatedAt: Date.now(),
      }, { merge: true });
      return { ok: true };
    } catch (e) { return { ok: false, error: e.message }; }
  },
  async getMarketers() {
    if (!this.init()) return [];
    const snap = await col('marketers').get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()))
      .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'ar'));
  },
  async saveMarketer(code, data) {
    if (!this.init()) return { ok: false };
    try {
      await col('marketers').doc(code).set(Object.assign({}, data, { updatedAt: Date.now() }), { merge: true });
      return { ok: true };
    } catch (e) { return { ok: false, error: e.message }; }
  },
  async setApplicationStatus(id, status) {
    if (!this.init()) return { ok: false };
    try {
      await col('applications').doc(id).set({ status, updatedAt: Date.now() }, { merge: true });
      return { ok: true };
    } catch (e) { return { ok: false, error: e.message }; }
  },
  async getStudents() {
    if (!this.init()) return MOCK.students;
    const snap = await col('basma_students').get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
  },
  async getParents() {
    if (!this.init()) return MOCK.parents;
    const snap = await col('basma_parents').get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
  },
  async getTeachers() {
    if (!this.init()) return MOCK.teachers;
    const snap = await col('basma_teachers').get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
  },
  async getSettings() {
    if (!this.init()) return [];
    const snap = await col('basma_settings').get();
    return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
  },
  async getHero() {
    if (!this.init()) return null;
    try {
      const d = await col('basma_settings').doc('hero').get();
      return d.exists ? Object.assign({ id: d.id }, d.data()) : null;
    } catch (e) { return null; }
  },
  async getTips() {
    if (!this.init()) return MOCK.tips;
    const snap = await col('basma_tips').get();
    return snap.docs.map((d) => d.data());
  },

  /* -------- كتابة -------- */
  async sendMessage(msg) {
    if (!this.init()) { MOCK.messages.push({ from: 'أنا', role: 'me', text: msg.text, time: 'الآن' }); return { ok: true }; }
    const u = await this.currentUser();
    const payload = {
      year: msg.year || null, senderUid: u ? u.uid : null, from: msg.from || (u ? u.email : ''),
      role: msg.role || 'student', text: msg.text || '',
      imageUrl: msg.imageUrl || null, audioUrl: msg.audioUrl || null,
      audioType: msg.audioType || null,
      createdAt: Date.now(),
      time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    };
    // حد Firestore للمستند ~١ ميجا، فنمنع الإرسال اللي بيفشل
    const approx = JSON.stringify(payload).length;
    if (approx > 950000) return { ok: false, reason: 'too-large' };
    try {
      await col('basma_messages').add(payload);
      return { ok: true };
    } catch (e) {
      return { ok: false, reason: e && e.message };
    }
  },
  async askTeacher(q) {
    if (!this.init()) { MOCK.questions.unshift({ student: MOCK.student.name, subject: q.subject, text: q.text, time: 'الآن', status: 'جديد' }); return true; }
    const u = await this.currentUser();
    await col('basma_questions').add({
      studentUid: u ? u.uid : null, student: q.student || '', subject: q.subject, text: q.text,
      year: q.year || null, status: 'جديد', createdAt: Date.now(),
      time: new Date().toLocaleString('ar-SA'),
    });
    return true;
  },
  async submitExam(examId, answers, questions) {
    if (!this.init()) {
      const score = answers.reduce((acc, a, i) => acc + (a === MOCK.examQuestions[i].answer ? 1 : 0), 0);
      return { score, total: MOCK.examQuestions.length };
    }
    const score = answers.reduce((acc, a, i) => acc + (a === questions[i].answer ? 1 : 0), 0);
    const u = await this.currentUser();
    // نتيجة الاختبار التجريبي للطالب نفسه في مجموعة منفصلة، والدرجات الرسمية يكتبها المدير بس
    await col('basma_quiz_results').doc((u ? u.uid : 'anon') + '_' + examId)
      .set({ studentUid: u ? u.uid : null, examId, score, total: questions.length, submittedAt: Date.now() });
    return { score, total: questions.length };
  },
};


/* ---------- نسخة بيانات الابن لولي الأمر ----------
   القواعد ما تسمح لولي الأمر يقرأ مستند ابنه، فالمدير يكتب نسخة
   مختصرة من بيانات الابن جوه مستند ولي الأمر نفسه. */
BasmaData.buildMirror = async function (student) {
  if (!this.init() || !student) return null;
  let exams = [];
  try { exams = await byYear('basma_exams', student.year); } catch (e) { exams = []; }
  let grades = [];
  try {
    const g = await col('basma_grades').where('studentUid', '==', student.id).get();
    grades = g.docs.map((d) => d.data());
  } catch (e) { grades = []; }
  const byExam = {};
  grades.forEach((g) => { byExam[g.examId] = g.score; });
  const scored = exams.map((e) => Object.assign({}, e, { score: byExam[e.id] || 0 }));
  let schedule = []; try { schedule = await byYear('basma_schedule', student.year); } catch (e) {}
  let books = []; try { books = await byYear('basma_books', student.year); } catch (e) {}
  let teachers = []; try { teachers = await this.getTeachers(); } catch (e) {}
  let answers = [];
  try {
    const qs = await this.getQuestions();
    answers = qs.filter((q) => q.studentUid === student.id && q.reply)
      .map((q) => ({ subject: q.subject, question: q.text, reply: q.reply, time: q.time || '' }));
  } catch (e) {}
  return {
    child: { name: student.name || '', year: student.year || '', subjects: student.subjects || [] },
    exams: scored, schedule, books, teachers, answers, updatedAt: Date.now(),
  };
};

/* ---------- كتابة عامة (للوحة) ---------- */
BasmaData.saveDoc = async function (collectionName, data, id) {
  if (!this.init()) return { ok: false, reason: 'mock' };
  try {
    const ref = id ? col(collectionName).doc(id) : col(collectionName).doc();
    await ref.set(Object.assign({}, data, { updatedAt: Date.now() }), { merge: true });
    return { ok: true, id: ref.id };
  } catch (e) { return { ok: false, error: e.message }; }
};

BasmaData.removeDoc = async function (collectionName, id) {
  if (!this.init()) return { ok: false };
  try { await col(collectionName).doc(id).delete(); return { ok: true }; }
  catch (e) { return { ok: false, error: e.message }; }
};

/* ---------- إنشاء حساب طالب/ولي أمر ----------
   الحساب ينشأ من جلسة المدير عبر تطبيق Firebase ثانوي،
   عشان المدير ما يخرجش من حسابه. */
BasmaData.createAccount = async function (email, password) {
  if (!this.init()) return { ok: false, reason: 'mock' };
  try {
    const secondary = firebase.initializeApp(window.BASMA_FIREBASE, 'secondary-' + Date.now());
    const cred = await secondary.auth().createUserWithEmailAndPassword(email, password);
    const uid = cred.user.uid;
    await secondary.auth().signOut();
    await secondary.delete();
    return { ok: true, uid };
  } catch (e) {
    return { ok: false, error: e.code || e.message };
  }
};

/* ---------- رفع صورة مضغوطة (base64) ---------- */
BasmaData.compressImage = function (file, maxSide, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, (maxSide || 900) / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', quality || 0.72));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
    img.src = url;
  });
};

/* ---------- أدوات مشتركة ---------- */
function basmaToast(text, kind) {
  let el = document.getElementById('basmaToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'basmaToast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.className = 'toast show ' + (kind || '');
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.className = 'toast'; }, 3200);
}

function basmaFmt(n) {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
}
