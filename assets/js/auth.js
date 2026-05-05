const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const loginMessage = document.getElementById("login-message");
const signupMessage = document.getElementById("signup-message");
const authStatusBox = document.getElementById("auth-status-box");

function setMessage(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className = `mb-3 small text-${type}`;
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function redirectByRole(role) {
  window.location.href = role === "cab_owner" ? "owner-dashboard.html" : "trip-input.html";
}

function findUserByEmail(email) {
  return getUsers().find((user) => user.email === normalizeEmail(email));
}

function handleSignup(event) {
  event.preventDefault();

  const name = document.getElementById("signup-name").value.trim();
  const role = document.getElementById("signup-role").value;
  const email = normalizeEmail(document.getElementById("signup-email").value);
  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById("signup-confirm-password").value;

  if (!name || !email || !password || !confirmPassword) {
    setMessage(signupMessage, "All fields are required.", "danger");
    return;
  }

  if (password.length < 6) {
    setMessage(signupMessage, "Password must be at least 6 characters.", "danger");
    return;
  }

  if (password !== confirmPassword) {
    setMessage(signupMessage, "Passwords do not match.", "danger");
    return;
  }

  if (findUserByEmail(email)) {
    setMessage(signupMessage, "This email is already registered. Please login.", "danger");
    return;
  }

  const users = getUsers();
  const newUser = {
    id: crypto.randomUUID ? crypto.randomUUID() : `user_${Date.now()}`,
    name,
    role,
    email,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  setMessage(signupMessage, "Signup successful. You can now login.", "success");
  signupForm.reset();

  const loginTabTrigger = document.getElementById("login-tab");
  bootstrap.Tab.getOrCreateInstance(loginTabTrigger).show();
  document.getElementById("login-email").value = email;
}

function handleLogin(event) {
  event.preventDefault();

  const email = normalizeEmail(document.getElementById("login-email").value);
  const role = document.getElementById("login-role").value;
  const password = document.getElementById("login-password").value;

  if (!email || !password) {
    setMessage(loginMessage, "Please enter email and password.", "danger");
    return;
  }

  const user = findUserByEmail(email);
  if (!user || user.password !== password || user.role !== role) {
    setMessage(loginMessage, "Invalid email or password.", "danger");
    return;
  }

  const sessionUser = {
    id: user.id,
    name: user.name,
    role: user.role,
    email: user.email,
    loggedInAt: new Date().toISOString()
  };

  setSessionUser(sessionUser);
  setMessage(loginMessage, "Login successful. Redirecting to Trip Input...", "success");

  setTimeout(() => redirectByRole(user.role), 700);
}

function renderLoggedInState() {
  const sessionUser = getSessionUser();
  if (!sessionUser || !authStatusBox) return;

  authStatusBox.classList.remove("d-none");
  authStatusBox.innerHTML = `
    Logged in as <strong>${sessionUser.name}</strong> (${sessionUser.email}) - <strong>${sessionUser.role}</strong>.
    <a class="ms-2 fw-semibold text-decoration-none" href="${sessionUser.role === "cab_owner" ? "owner-dashboard.html" : "trip-input.html"}">Continue</a>
    <button id="logout-btn" class="btn btn-sm btn-outline-danger ms-2">Logout</button>
  `;

  const logoutBtn = document.getElementById("logout-btn");
  logoutBtn.addEventListener("click", () => {
    clearSessionUser();
    window.location.reload();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderLoggedInState();

  if (signupForm) {
    signupForm.addEventListener("submit", handleSignup);
  }

  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
  }
});
