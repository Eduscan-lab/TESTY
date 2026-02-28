// Save user to localStorage
function saveUser(username, password) {
  let users = JSON.parse(localStorage.getItem("users")) || {};
  users[username] = password;
  localStorage.setItem("users", JSON.stringify(users));
}

// Registration
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const confirm = document.getElementById("regConfirm").value.trim();
  const msg = document.getElementById("registerMessage");

  if (password !== confirm) {
    msg.style.color = "red";
    msg.textContent = "Passwords do not match.";
    return;
  }

  saveUser(username, password);
  msg.style.color = "green";
  msg.textContent = "Registration successful!";
});

// Login
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const msg = document.getElementById("loginMessage");

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[username] && users[username] === password) {
    msg.style.color = "green";
    msg.textContent = "Login successful! Welcome " + username;
  } else {
    msg.style.color = "red";
    msg.textContent = "Invalid username or password.";
  }
});