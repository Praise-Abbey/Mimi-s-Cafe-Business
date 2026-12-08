// ============================================
// MIMI'S CAFE — SCRIPT.JS
// ============================================

// Handle Registration
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    // SECURITY NOTE: This is a demo only. Do not store real passwords
    // in localStorage in production — use a backend with hashed
    // passwords and HTTP-only session cookies instead.
    const user = { name: name, email: email, password: password };
    localStorage.setItem("mimisUser", JSON.stringify(user));

    alert("Account created! You can now log in.");
    window.location.href = "login.html";
  });
}

// Handle Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("authMessage");

    const savedUser = JSON.parse(localStorage.getItem("mimisUser"));

    if (savedUser && savedUser.email === email && savedUser.password === password) {
      localStorage.setItem("isLoggedIn", "true");
      alert("Welcome back, " + savedUser.name + "!");
      window.location.href = "index.html";
    } else {
      message.textContent = "Invalid email or password. Please try again.";
    }
  });
}

// Light / Dark Mode Switch
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "☀️";
}

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      themeToggle.textContent = "🌙";
    }
  });
}