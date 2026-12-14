/* ============================================================
   تسجيل الدخول — طالب / ولي أمر
   لسه مش مربوط بقاعدة بيانات: أول ما يتم ربط Firebase (Auth)
   الدالة signIn هي اللي هتتنادى، والباقي جاهز.
   ============================================================ */

const ROLE_TEXT = {
  student: { label: 'البريد الإلكتروني للطالب', hint: 'ادخل بإيميلك اللي الإدارة ضافته.' },
  parent: { label: 'البريد الإلكتروني لولي الأمر', hint: 'لو حسابك مربوط بابنك، هتشوف بياناته على طول.' },
};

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

function signIn(email, password, role) {
  // مكان الربط بقاعدة البيانات لاحقًا.
  return Promise.resolve({ ok: false, reason: 'backend-not-ready' });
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
    const role = document.getElementById('roleInput').value;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      showMsg('اكتب إيميل صحيح من فضلك.', 'error');
      return;
    }
    if (password.length < 6) {
      showMsg('كلمة السر لازم تكون ٦ حروف أو أكتر.', 'error');
      return;
    }

    const result = await signIn(email, password, role);
    if (result.ok) {
      location.href = role === 'parent' ? 'parent.html' : 'student.html';
      return;
    }
    if (result.reason === 'backend-not-ready') {
      showMsg('الدخول لسه مش متفعّل. الإدارة بتربط حسابات الأكاديمية دلوقتي — كلّمهم وهيتم تفعيل حسابك.', 'info');
      return;
    }
    showMsg('الإيميل أو كلمة السر غلط، أو الحساب لسه مضافش من الإدارة.', 'error');
  });
});
