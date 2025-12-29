/* =========================
   ELEMENTS
========================= */

const form = document.getElementById('signupForm');

const usernameInput = form.querySelector('input[placeholder="Pick a username"]');
const fullNameInput = form.querySelector('input[placeholder="Enter your name"]');
const emailInput = form.querySelector('input[type="email"]');
const passwordInput = document.getElementById('password');

const strengthText = document.getElementById('passwordStrength');

const ruleLength = document.getElementById('rule-length');
const ruleSequence = document.getElementById('rule-sequence');
const ruleNumberSymbol = document.getElementById('rule-number-symbol');

const successMessage = document.getElementById('successMessage');

/* =========================
   HELPERS
========================= */

function hasMinLength(pw) {
  return pw.length >= 8;
}

function hasNumber(pw) {
  return /[0-9]/.test(pw);
}

function hasSymbol(pw) {
  return /[^a-zA-Z0-9]/.test(pw);
}

function hasSequence(pw, text) {
  if (!text) return false;

  pw = pw.toLowerCase();
  text = text.toLowerCase();

  for (let i = 0; i <= text.length - 3; i++) {
    if (pw.includes(text.substring(i, i + 3))) {
      return true;
    }
  }
  return false;
}

/* =========================
   ERROR HANDLING
========================= */

function showError(input, message) {
  const errorEl = input.parentElement.querySelector('.error-message');
  if (!errorEl) return;

  errorEl.textContent = message;
  errorEl.classList.add('show');
  input.classList.add('error');
}

function clearError(input) {
  const errorEl = input.parentElement.querySelector('.error-message');
  if (!errorEl) return;

  errorEl.textContent = '';
  errorEl.classList.remove('show');
  input.classList.remove('error');
}

[usernameInput, fullNameInput, emailInput, passwordInput].forEach(input => {
  input.addEventListener('input', () => clearError(input));
});

/* =========================
   PASSWORD LIVE CHECK
========================= */

passwordInput.addEventListener('input', () => {
  const pw = passwordInput.value;
  const username = usernameInput.value;
  const emailPrefix = emailInput.value.split('@')[0] || '';

  const lengthOk = hasMinLength(pw);
  const numberOrSymbolOk = hasNumber(pw) || hasSymbol(pw);
  const sequenceOk =
    !hasSequence(pw, username) &&
    !hasSequence(pw, emailPrefix);

  ruleLength.classList.toggle('valid', lengthOk);
  ruleLength.classList.toggle('error', !lengthOk);

  ruleNumberSymbol.classList.toggle('valid', numberOrSymbolOk);
  ruleNumberSymbol.classList.toggle('error', !numberOrSymbolOk);

  ruleSequence.classList.toggle('valid', sequenceOk);
  ruleSequence.classList.toggle('error', !sequenceOk);

  if (lengthOk && numberOrSymbolOk && sequenceOk) {
    strengthText.textContent = 'Password strength: Strong';
    strengthText.className = 'password-strength strong';
    passwordInput.classList.remove('error');
  } else {
    strengthText.textContent = 'Password strength: Weak';
    strengthText.className = 'password-strength weak';
    passwordInput.classList.add('error');
  }
});

/* =========================
   SUBMIT VALIDATION
========================= */

form.addEventListener('submit', (e) => {
  e.preventDefault();

  successMessage.classList.remove('show');

  let hasError = false;

  const username = usernameInput.value.trim();
  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  [usernameInput, fullNameInput, emailInput, passwordInput].forEach(clearError);

  if (!username) {
    showError(usernameInput, 'Field cannot be empty');
    hasError = true;
  } else if (username.length < 3 || username.length > 15) {
    showError(usernameInput, 'Username must be between 3 and 15 characters');
    hasError = true;
  }

  if (!fullName) {
    showError(fullNameInput, 'Field cannot be empty');
    hasError = true;
  }

  if (!email) {
    showError(emailInput, 'Field cannot be empty');
    hasError = true;
  }

  if (!password) {
    showError(passwordInput, 'Field cannot be empty');
    hasError = true;
  }

  if (hasError) return;

  const strongPassword =
    hasMinLength(password) &&
    (hasNumber(password) || hasSymbol(password)) &&
    !hasSequence(password, username) &&
    !hasSequence(password, email.split('@')[0]);

  if (!strongPassword) {
    showError(passwordInput, 'Password does not meet security requirements');
    return;
  }

  successMessage.classList.add('show');
  logUserInput();
});

/* =========================
   LOG
========================= */

function logUserInput() {
  const userLog = {
    username: usernameInput.value,
    fullName: fullNameInput.value,
    email: emailInput.value,
    passwordLength: passwordInput.value.length
  };

  console.log('User Log:\n', userLog);
  localStorage.setItem('simpleflow_user_log', JSON.stringify(userLog));
}
