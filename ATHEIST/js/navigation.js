
/* =========================================
   ATHEIST HOSTING — NAVIGATION
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const nav = document.querySelector(".ah-nav");
    const menuToggle = document.querySelector(".ah-menu-toggle");
    const navLinks = document.querySelector(".ah-nav-links");

    if (!nav || !menuToggle || !navLinks) return;

    function openMenu() {
        nav.classList.add("ah-nav-open");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close menu");
    }

    function closeMenu() {
        nav.classList.remove("ah-nav-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    }

    function toggleMenu() {
        if (nav.classList.contains("ah-nav-open")) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");

    menuToggle.addEventListener("click", toggleMenu);

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
        if (!nav.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 850) {
            closeMenu();
        }
    });

});
