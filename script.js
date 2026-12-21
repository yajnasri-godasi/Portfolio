// =========================================
// GODASI YAJNASRI — PORTFOLIO JAVASCRIPT
// =========================================


// ---------- DOM Elements ----------

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");


// ---------- Theme Management ----------

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
        document.querySelector('meta[name="theme-color"]')
            .setAttribute("content", "#121815");
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
        document.querySelector('meta[name="theme-color"]')
            .setAttribute("content", "#FFF1E7");
    }
}


// Initial theme

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {
    setTheme(savedTheme);
} else {
    setTheme("light");
}


// Toggle theme

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);

    localStorage.setItem("portfolio-theme", newTheme);

});


// ---------- Mobile Navigation ----------

function closeMenu() {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


// Close mobile menu when clicking outside

document.addEventListener("click", event => {

    const clickedInsideNavigation =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInsideNavigation) {
        closeMenu();
    }

});


// Close mobile menu when resizing to desktop

window.addEventListener("resize", () => {

    if (window.innerWidth > 800) {
        closeMenu();
    }

});


// ---------- Smooth Scroll ----------

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (!targetElement) {
            return;
        }

        event.preventDefault();

        targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// ---------- Scroll Reveal Animation ----------

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-grid, " +
    ".education-item, " +
    ".skill-group, " +
    ".project-item, " +
    ".experience-item, " +
    ".language-item, " +
    ".contact-layout, " +
    ".contact-form-wrapper"
);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


// ---------- Contact Form ----------

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Validate name

    if (name.length < 2) {

        formStatus.textContent =
            "Please enter a valid name.";

        return;

    }


    // Validate email

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Validate message

    if (message.length < 10) {

        formStatus.textContent =
            "Please write a message with at least 10 characters.";

        return;

    }


    // Prepare email content

    const recipient = "yajnasrigodasi@gmail.com";

    const subject = encodeURIComponent(
        "Portfolio Contact - " + name
    );

    const body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message:\n" + message
    );


    // Open user's default email application

    const mailtoLink =
        "mailto:" + recipient +
        "?subject=" + subject +
        "&body=" + body;


    formStatus.textContent =
        "Opening your email application...";


    window.location.href = mailtoLink;

});


// ---------- Current Year ----------

const currentYearElement =
    document.getElementById("current-year");

if (currentYearElement) {

    currentYearElement.textContent =
        new Date().getFullYear();

}


// ---------- Active Navigation ----------

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentSection = entry.target.id;

                    navItems.forEach(link => {

                        const isActive =
                            link.getAttribute("href") ===
                            "#" + currentSection;

                        link.classList.toggle("active-link", isActive);

                    });

                }

            });

        },
        {
            rootMargin: "-25% 0px -65% 0px"
        }
    );


    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}


// ---------- End of Script ----------