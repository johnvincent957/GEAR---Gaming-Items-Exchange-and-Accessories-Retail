
if (localStorage.getItem("gearLoggedIn") !== "true") {
    window.location.href = "login.html";
}

const profileForm = document.getElementById("profileForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const address = document.getElementById("address");

const displayName = document.getElementById("displayName");
const displayEmail = document.getElementById("displayEmail");
const avatar = document.querySelector(".profile-avatar");
const avatarInitials = document.getElementById("avatarInitials");
const profileStatus = document.getElementById("profileStatus");
const logoutButton = document.getElementById("logoutButton");

function updateAvatar(name) {
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join("");

    if (initials) {
        avatarInitials.textContent = initials;
        avatar.classList.add("has-initials");
    } else {
        avatarInitials.textContent = "";
        avatar.classList.remove("has-initials");
    }
}

// Load saved profile
function loadProfile() {
    const profile = JSON.parse(
        localStorage.getItem("gearUserProfile")
    ) || {};

    fullName.value = profile.fullName || "";
    email.value = profile.email || "";
    phone.value = profile.phone || "";
    address.value = profile.address || "";

    const name = profile.fullName || "Your Name";
    const emailAddress = profile.email
        || localStorage.getItem("gearLoginEmail")
        || "your@email.com";

    displayName.textContent = name;
    displayEmail.textContent = emailAddress;
    updateAvatar(profile.fullName || "");
}

// Save profile
profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const profile = {
        fullName: fullName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        address: address.value.trim()
    };

    localStorage.setItem(
        "gearUserProfile",
        JSON.stringify(profile)
    );

    loadProfile();

    profileStatus.textContent = "Profile saved successfully.";

    window.setTimeout(function() {
        window.location.href = "index.html";
    }, 700);
});

loadProfile();

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        localStorage.removeItem("gearLoggedIn");
        localStorage.removeItem("gearLoginEmail");
        window.location.href = "login.html";
    });
}
