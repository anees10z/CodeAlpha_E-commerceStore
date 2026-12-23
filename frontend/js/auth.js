
// ==========================================
// AUTHENTICATION - SHARED NAVIGATION
// ==========================================

async function getLoggedInUser() {
  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    const data = await apiRequest("/auth/me");
    localStorage.setItem("user", JSON.stringify(data.user));
    return data.user;
  } catch (error) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return null;
  }
}

// ==========================================
// UPDATE NAVIGATION BASED ON LOGIN STATUS
// ==========================================

async function updateNavigation() {
  const nav = document.querySelector(".navbar nav");

  if (!nav) return;

  const loginLink = nav.querySelector('a[href="login.html"]');
  const registerLink = nav.querySelector('a[href="register.html"]');

  const user = await getLoggedInUser();

  // Remove old dynamic navigation elements
  nav.querySelector("#welcomeNav")?.remove();
  nav.querySelector("#logoutNav")?.remove();

  if (user) {
    if (loginLink) loginLink.style.display = "none";
    if (registerLink) registerLink.style.display = "none";

    const welcome = document.createElement("span");
    welcome.id = "welcomeNav";
    welcome.className = "nav-welcome";
    welcome.textContent = `Hi, ${user.name}`;

    const logoutLink = document.createElement("a");
    logoutLink.id = "logoutNav";
    logoutLink.href = "#";
    logoutLink.textContent = "Logout";

    logoutLink.addEventListener("click", (event) => {
      event.preventDefault();
      logout();
    });

    nav.appendChild(welcome);
    nav.appendChild(logoutLink);
  } else {
    if (loginLink) loginLink.style.display = "";
    if (registerLink) registerLink.style.display = "";
  }
}

// ==========================================
// LOGOUT
// ==========================================

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "login.html";
}

// Make functions available globally
window.logout = logout;
window.getLoggedInUser = getLoggedInUser;

// ==========================================
// REGISTER
// ==========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("authMessage");

    try {
      message.textContent = "Creating account...";

      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      message.textContent = "Registration successful!";

      window.location.href = "index.html";
    } catch (error) {
      message.textContent = error.message;
    }
  });
}

// ==========================================
// LOGIN
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("authMessage");

    try {
      message.textContent = "Logging in...";

      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      message.textContent = "Login successful!";

      window.location.href = "index.html";
    } catch (error) {
      message.textContent = error.message;
    }
  });
}

// ==========================================
// INITIALIZE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  updateNavigation();
});
