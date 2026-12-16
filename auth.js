/* ============================================================
   تسجيل الدخول — طالب / ولي أمر / مدير
   يستخدم Firebase Auth إذا كان مفعّل في app-data.js
   ============================================================ */

const ROLE_TEXT = {
  student: { label: 'البريد الإلكتروني للطالب' },
  parent: { label: 'البريد الإلكتروني لولي الأمر' },
  admin: { label: 'البريد الإلكتروني للمدير' },
  teacher: { label: 'البريد الإلكتروني للمدرس' },
};

const HOME = { student: 'student.html', parent: 'parent.html', admin: 'admin.html', teacher: 'teacher.html' };

/* وضع المدير: الصفحة تتفتح على دخول المدير بدل تبويبات الطالب/ولي الأمر */
function setAdminMode(on) {
  const tabs = document.getElementById('roleTabs');
  if (tabs) tabs.hidden = !!on;
  const title = document.getElementById('authTitle');
  if (title) title.textContent = on ? 'دخول المدير' : 'تسجيل دخول';
  const sub = document.getElementById('authSub');
  if (sub) sub.textContent = on
    ? 'ادخل بحساب المدير عشان تفتح لوحة الإدارة.'
    : 'ادخل بحسابك اللي سوّته لك الأكاديمية.';
  const note = document.getElementById('authNote');
  if (note) note.hidden = !!on;
}

function setRole(role) {
  document.querySelectorAll('.role-tab').forEach((tab) => {
    tab.setAttribute('aria-selected', tab.dataset.role === role ? 'true' : 'false');
  });
  const input = document.getElementById('roleInput');
  if (input) input.value = role;
  const label = document.getElementById('emailLabel');
  if (label) label.textContent = ROLE_TEXT[role].label;
}

function showMsg(text, kind) {
  const box = document.getElementById('authMsg');
  if (!box) return;
  box.textContent = text;
  box.className = 'auth-msg show ' + (kind || 'info');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.role-tab').forEach((tab) => {
    tab.addEventListener('click', () => setRole(tab.dataset.role));
  });

  const hash = (location.hash || '').replace('#', '');
  const params = new URLSearchParams(location.search);
  const wantAdmin = params.get('role') === 'admin' || hash === 'admin';
  if (wantAdmin) { setAdminMode(true); setRole('admin'); }
  else if (hash === 'parent' || hash === 'student') setRole(hash);

  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('email').value || '').trim();
    const password = document.getElementById('password').value || '';
    const wanted = document.getElementById('roleInput').value;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { showMsg('اكتب إيميل صحيح الله يعافيك.', 'error'); return; }
    if (password.length < 6) { showMsg('كلمة السر لازم ٦ أحرف على الأقل.', 'error'); return; }

    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'يتم الدخول...'; }

    const res = await BasmaData.signIn(email, password);

    if (btn) { btn.disabled = false; btn.textContent = 'دخول'; }

    if (!res.ok) {
      if (res.reason === 'backend-not-ready') {
        showMsg('الدخول ما تفعّل للحين. الإدارة تربط حسابات الأكاديمية الحين — كلّمهم ويتفعّل حسابك.', 'info');
      } else {
        showMsg('الإيميل أو كلمة السر غلط، أو الحساب ما أضافته الإدارة للحين.', 'error');
      }
      return;
    }

    const role = await BasmaData.roleOf(res.uid);
    if (!role) {
      showMsg('الإيميل ذا ما هو مضاف في الأكاديمية. كلّم الإدارة عشان تضيف حسابك.', 'error');
      await BasmaData.signOut();
      return;
    }
    location.href = HOME[role] || 'index.html';
  });
});
