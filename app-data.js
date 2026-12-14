/* ============================================================
   أكاديمية بصمة — طبقة البيانات
   دلوقتي بتشتغل ببيانات وهمية (MOCK) لحد ما Firestore يتربط.
   أول ما تحط إعدادات Firebase في firebase-config.js، بدّل
   USE_FIREBASE لـ true وهتقرأ من الـ collections اللي بتبدأ بـ basma_.
   ============================================================ */

const USE_FIREBASE = false;

/* ---------- بيانات وهمية للتجربة ---------- */
const MOCK = {
  student: {
    uid: 'mock-student-1',
    name: 'عبدالله محمد',
    email: 'student@basma.test',
    year: 'ثاني متوسط',
    subjects: ['رياضيات', 'علوم', 'لغتي', 'إنجليزي'],
    parentName: 'محمد عبدالله',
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
    { id: 'e1', subject: 'رياضيات', title: 'امتحان أسبوعي — المعادلات', type: 'أسبوعي', date: '١٢ ربيع الأول', marks: 10, score: 9 },
    { id: 'e2', subject: 'علوم', title: 'امتحان شهري — الخلية والأنسجة', type: 'شهري', date: '٥ ربيع الأول', marks: 20, score: 17 },
    { id: 'e3', subject: 'لغتي', title: 'امتحان أسبوعي — النحو', type: 'أسبوعي', date: '٢٨ صفر', marks: 10, score: 7 },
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
  classmates: [
    { name: 'سعود الحربي' }, { name: 'ريم العسيري' }, { name: 'تركي المطيري' }, { name: 'لمى الزهراني' },
  ],
  messages: [
    { from: 'أ. خالد العتيبي', role: 'teacher', text: 'تذكير: واجب المعادلات لازم يتسلم قبل الحصة الجاية.', time: '١٠:٢٠ ص' },
    { from: 'سعود الحربي', role: 'student', text: 'يا شباب فيه ملخص للمعادلات؟', time: '١٠:٣٥ ص' },
    { from: 'ريم العسيري', role: 'student', text: 'أيوه رفعته في قسم مراجعة الحصة.', time: '١٠:٣٨ ص' },
  ],
  questions: [
    { student: 'عبدالله محمد', subject: 'رياضيات', text: 'مش فاهم خطوة التبسيط في مسألة ٤', time: 'أمس ٨:١٥ م', status: 'جديد' },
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
    { name: 'أ. خالد العتيبي', subject: 'رياضيات', bio: 'شرح الرياضيات للمرحلتين المتوسطة والثانوية.', years: '٨ سنوات خبرة' },
    { name: 'أ. سارة القحطاني', subject: 'علوم', bio: 'علوم وأحياء بشرح مبسط وتجارب عملية.', years: '٦ سنوات خبرة' },
    { name: 'أ. نورة الشمري', subject: 'لغتي', bio: 'نحو وبلاغة وتدريب على أسئلة الاختبارات.', years: '٥ سنوات خبرة' },
  ],
};

/* ---------- واجهة قراءة موحّدة ---------- */
const BasmaData = {
  isMock: true,

  async getStudent(uid) { return MOCK.student; },
  async getSchedule(year) { return MOCK.schedule; },
  async getBooks(year) { return MOCK.books; },
  async getExams(year) { return MOCK.exams; },
  async getExamQuestions(examId) { return MOCK.examQuestions; },
  async getReview(year) { return MOCK.review; },
  async getClassmates(year) { return MOCK.classmates; },
  async getMessages(year) { return MOCK.messages; },
  async getQuestions() { return MOCK.questions; },
  async getStudents() { return MOCK.students; },
  async getParents() { return MOCK.parents; },
  async getTeachers() { return MOCK.teachers; },

  async sendMessage(msg) { MOCK.messages.push({ from: 'أنا', role: 'me', text: msg.text, time: 'الآن' }); return true; },
  async askTeacher(q) { MOCK.questions.unshift({ student: MOCK.student.name, subject: q.subject, text: q.text, time: 'الآن', status: 'جديد' }); return true; },
  async submitExam(examId, answers) {
    const score = answers.reduce((acc, a, i) => acc + (a === MOCK.examQuestions[i].answer ? 1 : 0), 0);
    return { score, total: MOCK.examQuestions.length };
  },
};

/* ---------- أدوات مشتركة للصفحات ---------- */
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
