
// =========================================
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navigationLinks = document.querySelectorAll(".nav-links a");

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navigationLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});


// =========================================
// ACTIVE NAVIGATION SECTION
// =========================================

const sections = document.querySelectorAll("section[id]");

function updateActiveSection() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= 150) {
            currentSection = section.id;
        }

    });

    const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (atBottom) {
        currentSection = "contact";
    }

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}


// =========================================
// SCROLL REVEAL ANIMATIONS
// =========================================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const revealElements = document.querySelectorAll(`
    .section-label,
    .section-title,
    .section-description,
    .about-text,
    .focus-card,
    .project-card,
    .skill-card,
    .education-card,
    .academic-card,
    .contact-card
`);

if (!reducedMotion && "IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


// =========================================
// ANIMATED STATISTICS
// =========================================

const stats = document.querySelectorAll(".stat strong");

function animateCounter(element) {

    const originalValue = element.textContent.trim();

    const match = originalValue.match(
        /^(\d+(?:\.\d+)?)(.*)$/
    );

    if (!match) return;

    const target = Number(match[1]);
    const suffix = match[2];

    const duration = 1200;
    const startTime = performance.now();

    function update(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const easedProgress =
            1 - Math.pow(1 - progress, 3);

        const currentValue = Math.round(
            target * easedProgress
        );

        element.textContent =
            currentValue + suffix;

        if (progress < 1) {

            requestAnimationFrame(update);

        } else {

            element.textContent = originalValue;

        }

    }

    requestAnimationFrame(update);

}

if (!reducedMotion && "IntersectionObserver" in window) {

    const statsObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(entry.target);

                    statsObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.5
        }
    );

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });

}


// =========================================
// BACK TO TOP BUTTON
// =========================================

const backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.textContent = "↑";

backToTop.setAttribute(
    "aria-label",
    "Back to top"
);

backToTop.setAttribute(
    "title",
    "Back to top"
);

document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});


// =========================================
// HEADER SCROLL EFFECT
// =========================================

const header = document.querySelector(".header");

function handleScroll() {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

    backToTop.classList.toggle(
        "show",
        window.scrollY > 500
    );

    updateActiveSection();

}

window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true }
);

handleScroll();


// =========================================
// AUTOMATIC COPYRIGHT YEAR
// =========================================

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Aldiyar Nassyrov. Data Analytics Portfolio.`;

}
