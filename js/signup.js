const signupForm = document.getElementById("signupForm");
const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupStatus = document.getElementById("signupStatus");
const toggleSignupPassword = document.getElementById("toggleSignupPassword");

if (localStorage.getItem("gearLoggedIn") === "true") {
    window.location.href = "index.html";
}

if (toggleSignupPassword) {
    toggleSignupPassword.addEventListener("click", function() {
        const isPassword = signupPassword.type === "password";
        signupPassword.type = isPassword ? "text" : "password";
        toggleSignupPassword.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
        toggleSignupPassword.innerHTML = isPassword
            ? '<i class="fas fa-eye-slash"></i>'
            : '<i class="fas fa-eye"></i>';
    });
}

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = signupName.value.trim();
        const email = signupEmail.value.trim().toLowerCase();
        const password = signupPassword.value;

        if (!name || !email || password.length < 6) {
            signupStatus.textContent = "Complete all fields and use at least 6 characters.";
            return;
        }

        const existingAccount = JSON.parse(
            localStorage.getItem("gearAccount")
        );

        if (existingAccount && existingAccount.email.toLowerCase() === email) {
            signupStatus.textContent = "An account with this email already exists.";
            return;
        }

        const account = { name: name, email: email, password: password };
        localStorage.setItem("gearAccount", JSON.stringify(account));
        localStorage.setItem("gearUserProfile", JSON.stringify({
            fullName: name,
            email: email,
            phone: "",
            address: ""
        }));
        localStorage.setItem("gearLoggedIn", "true");
        localStorage.setItem("gearLoginEmail", email);

        signupStatus.textContent = "Account created. Welcome to GEAR!";

        window.setTimeout(function() {
            window.location.href = "index.html";
        }, 700);
    });
}
