
/* =========================================
   ATHEIST HOSTING — ANIMATIONS
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* LOADER */

    const loader = document.getElementById("ah-loader");

    function hideLoader() {
        if (!loader) return;

        loader.classList.add("ah-loader-hidden");

        setTimeout(function () {
            loader.style.display = "none";
        }, 750);
    }

    if (document.readyState === "complete") {
        hideLoader();
    } else {
        window.addEventListener("load", hideLoader, { once: true });
    }

    /* SCROLL REVEAL */

    const revealElements = document.querySelectorAll(".ah-reveal");

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(function (element) {
            element.classList.add("ah-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("ah-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

});
