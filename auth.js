/* ============================================================
   تسجيل الدخول — طالب / ولي أمر / مدير
   بيستخدم Firebase Auth لما يكون مفعّل في app-data.js
   ============================================================ */

const ROLE_TEXT = {
  student: { label: 'البريد الإلكتروني للطالب', hint: 'ادخل بإيميلك اللي الإدارة ضافته.' },
  parent: { label: 'البريد الإلكتروني لولي الأمر', hint: 'لو حسابك مربوط بابنك، هتشوف بياناته على طول.' },
};

const HOME = { student: 'student.html', parent: 'parent.html', admin: 'admin.html' };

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
  if (hash === 'parent' || hash === 'student') setRole(hash);

  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('email').value || '').trim();
    const password = document.getElementById('password').value || '';
    const wanted = document.getElementById('roleInput').value;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { showMsg('اكتب إيميل صحيح من فضلك.', 'error'); return; }
    if (password.length < 6) { showMsg('كلمة السر لازم تكون ٦ حروف أو أكتر.', 'error'); return; }

    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'جاري الدخول...'; }

    const res = await BasmaData.signIn(email, password);

    if (btn) { btn.disabled = false; btn.textContent = 'دخول'; }

    if (!res.ok) {
      if (res.reason === 'backend-not-ready') {
        showMsg('الدخول لسه مش متفعّل. الإدارة بتربط حسابات الأكاديمية دلوقتي — كلّمهم وهيتم تفعيل حسابك.', 'info');
      } else {
        showMsg('الإيميل أو كلمة السر غلط، أو الحساب لسه مضافش من الإدارة.', 'error');
      }
      return;
    }

    const role = await BasmaData.roleOf(res.uid);
    if (!role) {
      showMsg('الإيميل ده مش مضاف في الأكاديمية. كلّم الإدارة عشان تضيف حسابك.', 'error');
      await BasmaData.signOut();
      return;
    }
    location.href = HOME[role] || 'index.html';
  });
});
