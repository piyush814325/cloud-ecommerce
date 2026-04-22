// ===== AUTH SYSTEM (localStorage-based) =====

const AUTH_KEY = 'shopcloud_user';
const USERS_KEY = 'shopcloud_users';

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  const data = localStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
}

function saveCurrentUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(AUTH_KEY);
  showToast('Logged out successfully', 'success');
  setTimeout(() => {
    // Go to root from anywhere
    const depth = window.location.pathname.split('/').filter(Boolean).length;
    const prefix = depth > 1 ? '../'.repeat(depth - 1) : '';
    window.location.href = prefix + 'index.html';
  }, 800);
}

function checkAuth() {
  const user = getCurrentUser();
  const guestEl = document.getElementById('guestActions');
  const userEl = document.getElementById('userActions');
  const welcomeEl = document.getElementById('welcomeMsg');

  if (user) {
    if (guestEl) guestEl.style.display = 'none';
    if (userEl) userEl.style.display = 'flex';
    if (welcomeEl) welcomeEl.textContent = `Hi, ${user.firstName}! 👋`;
  } else {
    if (guestEl) guestEl.style.display = 'flex';
    if (userEl) userEl.style.display = 'none';
  }
}

function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    showToast('Please login to continue', 'error');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1000);
    return false;
  }
  return true;
}

// ===== SIGNUP =====
function handleSignup(e) {
  e.preventDefault();
  clearErrors();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const confirmPw = document.getElementById('confirmPassword').value;
  const terms = document.getElementById('terms').checked;

  let valid = true;

  if (!firstName) { showError('firstNameError', 'First name is required'); valid = false; }
  if (!lastName)  { showError('lastNameError', 'Last name is required'); valid = false; }
  if (!validateEmail(email)) { showError('emailError', 'Enter a valid email address'); valid = false; }
  if (password.length < 6) { showError('passwordError', 'Password must be at least 6 characters'); valid = false; }
  if (password !== confirmPw) { showError('confirmPasswordError', 'Passwords do not match'); valid = false; }
  if (!terms) { showError('termsError', 'You must accept the terms'); valid = false; }

  if (!valid) return;

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    showError('emailError', 'Account already exists with this email');
    return;
  }

  const user = { firstName, lastName, email, password: simpleHash(password), createdAt: Date.now() };
  users.push(user);
  saveUsers(users);
  saveCurrentUser({ firstName, lastName, email });

  document.getElementById('successMsg').classList.add('show');
  showToast('Account created! Redirecting...', 'success');
  setTimeout(() => {
    window.location.href = '../index.html';
  }, 1500);
}

// ===== LOGIN =====
function handleLogin(e) {
  e.preventDefault();
  clearErrors();

  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  let valid = true;
  if (!validateEmail(email)) { showError('emailError', 'Enter a valid email address'); valid = false; }
  if (!password)             { showError('passwordError', 'Password is required'); valid = false; }
  if (!valid) return;

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === simpleHash(password));

  if (!user) {
    document.getElementById('loginError').classList.add('show');
    return;
  }

  saveCurrentUser({ firstName: user.firstName, lastName: user.lastName, email: user.email });
  showToast('Login successful! Welcome back, ' + user.firstName, 'success');
  setTimeout(() => {
    window.location.href = '../index.html';
  }, 1200);
}

// ===== HELPERS =====
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function simpleHash(str) {
  // Basic hash — NOT for production, for demo/academic only
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(36);
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.add('show'); }
}

function clearErrors() {
  document.querySelectorAll('.error-msg').forEach(el => el.classList.remove('show'));
  const le = document.getElementById('loginError');
  if (le) le.classList.remove('show');
}

// ===== TOAST =====
function showToast(msg, type = 'default') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// ===== PASSWORD STRENGTH =====
function checkPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  const fill = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if (!fill || !label) return;

  const levels = [
    { pct: '20%', color: '#ef4444', text: 'Very Weak' },
    { pct: '40%', color: '#f97316', text: 'Weak' },
    { pct: '60%', color: '#eab308', text: 'Fair' },
    { pct: '80%', color: '#22c55e', text: 'Strong' },
    { pct: '100%', color: '#16a34a', text: 'Very Strong' },
  ];
  const lvl = levels[Math.min(score - 1, 4)] || { pct: '0%', color: '#e5e7eb', text: '' };
  fill.style.width = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent = pw ? lvl.text : '';
}
