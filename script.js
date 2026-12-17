
// Wait until the webpage is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // 1. Highlight the active navigation link
    const navLinks = document.querySelectorAll("nav a");

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    // 2. Automatically update the copyright year
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.innerHTML = footerText.innerHTML.replace(
            /©\s*\d{4}/,
            "© " + new Date().getFullYear()
        );
    }

    // 3. Add a welcome message in the browser console
    console.log("Welcome to my Personal Website!");

    // 4. Smooth appearance for content
    const container = document.querySelector(".container");

    if (container) {
        container.style.opacity = "0";

        setTimeout(function () {
            container.style.transition = "opacity 0.8s ease";
            container.style.opacity = "1";
        }, 100);
    }

});
