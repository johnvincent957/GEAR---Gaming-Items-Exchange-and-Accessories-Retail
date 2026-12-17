const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginStatus = document.getElementById("loginStatus");
const togglePassword = document.getElementById("togglePassword");

if (localStorage.getItem("gearLoggedIn") === "true") {
    window.location.href = "index.html";
}

if (togglePassword) {
    togglePassword.addEventListener("click", function() {
        const isPassword = loginPassword.type === "password";
        loginPassword.type = isPassword ? "text" : "password";
        togglePassword.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
        togglePassword.innerHTML = isPassword
            ? '<i class="fas fa-eye-slash"></i>'
            : '<i class="fas fa-eye"></i>';
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = loginEmail.value.trim().toLowerCase();
        const password = loginPassword.value;

        if (!email || !password) {
            loginStatus.textContent = "Please enter your email and password.";
            return;
        }

        const account = JSON.parse(
            localStorage.getItem("gearAccount")
        );

        if (!account) {
            loginStatus.textContent = "No account found. Please create an account first.";
            return;
        }

        if (account.email.toLowerCase() !== email || account.password !== password) {
            loginStatus.textContent = "Email or password is incorrect.";
            return;
        }

        localStorage.setItem("gearLoggedIn", "true");
        localStorage.setItem("gearLoginEmail", email);

        const profile = JSON.parse(
            localStorage.getItem("gearUserProfile")
        ) || {};
        profile.email = profile.email || email;
        localStorage.setItem("gearUserProfile", JSON.stringify(profile));
        loginStatus.textContent = "Login successful. Taking you home...";

        window.setTimeout(function() {
            window.location.href = "index.html";
        }, 500);
    });
}
