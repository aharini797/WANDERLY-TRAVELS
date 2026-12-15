document.addEventListener("DOMContentLoaded", function () {

    // HEADER SCROLL EFFECT

    const header = document.getElementById("header");

    function updateHeader() {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();


    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    menuToggle.addEventListener("click", function () {
        nav.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    document.querySelectorAll(".nav a").forEach(function (link) {
        link.addEventListener("click", function () {
            nav.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });


    // SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // SHOW CONTENT IF JAVASCRIPT IS SLOW

    setTimeout(function () {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }, 2500);


    // ENQUIRY FORM - DEMO ONLY

    const enquiryForm = document.getElementById("enquiryForm");
    const toast = document.getElementById("toast");

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!enquiryForm.checkValidity()) {
            enquiryForm.reportValidity();
            return;
        }

        toast.classList.add("show");

        enquiryForm.reset();

        setTimeout(function () {
            toast.classList.remove("show");
        }, 3500);

    });


    // SMOOTH ANCHOR NAVIGATION

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // SET MINIMUM TRAVEL DATE TO TODAY

    const dateInput = document.getElementById("date");

    if (dateInput) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }


    // IMAGE LOADING FALLBACK

    document.querySelectorAll("img").forEach(function (img) {

        img.addEventListener("error", function () {
            this.style.opacity = "0.3";
            this.alt = "Travel image unavailable";
        });

    });


    // FOOTER YEAR

    const footerYear = document.querySelector(".footer-bottom span");

    if (footerYear) {
        footerYear.textContent =
            "© " + new Date().getFullYear() + " WANDERLY TRAVELS. DEMO WEBSITE.";
    }

});