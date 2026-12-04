// ClubJoin - Common JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Update dashboard registration count
    const registrationCount = document.getElementById("registrationCount");

    if (registrationCount) {
        const registrations =
            JSON.parse(localStorage.getItem("clubRegistrations")) || [];

        registrationCount.textContent = registrations.length;
    }

    // Mobile menu toggle (if available)
    const menuButton = document.getElementById("menuButton");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }

});