
/* ======================================
GEAR - GENERAL WEBSITE FUNCTIONS
====================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const isLoggedIn = localStorage.getItem("gearLoggedIn") === "true";

if (navLinks) {
    navLinks.classList.toggle("logged-in", isLoggedIn);
}

document.querySelectorAll(".header-account").forEach(function(accountLink) {
    if (isLoggedIn) {
        accountLink.href = "profile.html";
        accountLink.innerHTML = '<i class="fas fa-user"></i><span>My Profile</span>';
    }
});

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

}


/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all fields.");
            return;
        }

        const formMessage = document.getElementById("formMessage");

        formMessage.textContent =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();

    });

}


/* INITIALIZE GENERAL FUNCTIONS */

console.log("GEAR Website Successfully Loaded!");
