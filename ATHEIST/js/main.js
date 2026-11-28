
/* =========================================
   ATHEIST HOSTING — MAIN
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("ah-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
