
"use strict";

/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const loadingElement = document.getElementById("loading");
const errorElement = document.getElementById("error-message");

const heroContent = document.getElementById("hero-content");
const heroImage = document.getElementById("hero-image");

const aboutContent = document.getElementById("about-content");
const skillsContainer = document.getElementById("skills-container");
const projectsContainer = document.getElementById("projects-container");
const educationContainer = document.getElementById("education-container");
const contactContent = document.getElementById("contact-content");

const footerContent = document.getElementById("footer-content");
const footerSocials = document.getElementById("footer-socials");

/* =========================================
   2. FETCH JSON DATA
========================================= */

async function loadPortfolio() {

    try {

        loadingElement.hidden = false;
        errorElement.hidden = true;

        const response = await fetch("data/portfolio.json");

        // Check if the request was successful
        if (!response.ok) {
            throw new Error("Unable to retrieve portfolio data.");
        }

        // Convert JSON response into JavaScript data
        const portfolio = await response.json();

        // Render all portfolio sections
        renderPortfolio(portfolio);

        // Hide loading message after rendering
        loadingElement.hidden = true;

        // Activate website interactions
        initializeInteractions();

    } catch (error) {

        console.error("Portfolio loading error:", error);

        loadingElement.hidden = true;
        errorElement.hidden = false;
    }
}

/* =========================================
   3. HELPER FUNCTION FOR SAFE HTML
========================================= */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function (character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

/* =========================================
   4. RENDER ALL PORTFOLIO SECTIONS
========================================= */

function renderPortfolio(data) {

    renderHero(data.personalInfo);
    renderAbout(data.about);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(data.contact, data.socialLinks);
    renderFooter(data.footer, data.personalInfo, data.socialLinks);

}

/* =========================================
   5. RENDER HOME / HERO SECTION
========================================= */

function renderHero(personalInfo) {

    if (!personalInfo) return;

    heroContent.innerHTML = `
        <p class="greeting">HELLO, I'M</p>

        <h1>
            ${escapeHTML(personalInfo.fullName)}
        </h1>

        <p class="role">
            ${escapeHTML(personalInfo.title)}
        </p>

        <p class="tagline">
            ${escapeHTML(personalInfo.tagline)}
        </p>

        <a href="#projects" class="btn">
            View My Projects
        </a>

        <a href="#contact" class="btn btn-outline">
            Contact Me
        </a>
    `;

    heroImage.innerHTML = `
        <img
            src="${escapeHTML(personalInfo.profileImage)}"
            alt="Profile picture of ${escapeHTML(personalInfo.fullName)}"
        >
    `;
}

/* =========================================
   6. RENDER ABOUT SECTION
========================================= */

function renderAbout(about) {

    if (!about) return;

    const interests = (about.interests || [])
        .map(interest => `
            <li>${escapeHTML(interest)}</li>
        `)
        .join("");

    aboutContent.innerHTML = `
        <p>${escapeHTML(about.introduction)}</p>

        <p>${escapeHTML(about.background)}</p>

        <h3>My Interests</h3>

        <ul class="interest-list">
            ${interests}
        </ul>

        <h3>My Goals</h3>

        <p>${escapeHTML(about.goals)}</p>
    `;
}

/* =========================================
   7. RENDER SKILLS SECTION
========================================= */

function renderSkills(skills) {

    if (!Array.isArray(skills)) return;

    skillsContainer.innerHTML = skills.map(skill => {

        const items = (skill.items || [])
            .map(item => `
                <li>${escapeHTML(item)}</li>
            `)
            .join("");

        return `
            <article class="skill-card">

                <h3>${escapeHTML(skill.category)}</h3>

                <ul>
                    ${items}
                </ul>

            </article>
        `;

    }).join("");
}

/* =========================================
   8. RENDER PROJECTS SECTION
========================================= */

function renderProjects(projects) {

    if (!Array.isArray(projects)) return;

    // Get unique project categories
    const categories = [
        ...new Set(
            projects.map(project => project.category || "Other")
        )
    ];

    const filter = document.getElementById("project-filter");

    // Generate filter options automatically
    filter.innerHTML = `
        <option value="all">All Projects</option>

        ${categories.map(category => `
            <option value="${escapeHTML(category)}">
                ${escapeHTML(category)}
            </option>
        `).join("")}
    `;

    // Generate project cards
    projectsContainer.innerHTML = projects.map(project => {

        const technologies = (project.technologies || [])
            .map(technology => `
                <li>${escapeHTML(technology)}</li>
            `)
            .join("");

        return `
            <article class="project-card"
                data-category="${escapeHTML(project.category || "Other")}">

                <img
                    src="${escapeHTML(project.image)}"
                    alt="${escapeHTML(project.title)} project preview"
                    loading="lazy"
                >

                <div class="project-info">

                    <span class="project-category">
                        ${escapeHTML(project.category || "Other")}
                    </span>

                    <h3>${escapeHTML(project.title)}</h3>

                    <p>${escapeHTML(project.description)}</p>

                    <ul class="technology-list">
                        ${technologies}
                    </ul>

                    <a
                        href="${escapeHTML(project.link)}"
                        class="project-link"
                        target="_blank"
                        rel="noopener noreferrer">
                        View Project →
                    </a>

                </div>

            </article>
        `;

    }).join("");
}

/* =========================================
   9. RENDER EDUCATION SECTION
========================================= */

function renderEducation(education) {

    if (!Array.isArray(education)) return;

    educationContainer.innerHTML = education.map(record => {

        return `
            <article class="education-card">

                <h3>${escapeHTML(record.institution)}</h3>

                <p class="program">
                    ${escapeHTML(record.program)}
                </p>

                <p>
                    ${escapeHTML(record.year)}
                </p>

                <p>
                    ${escapeHTML(record.description)}
                </p>

            </article>
        `;

    }).join("");
}

/* =========================================
   10. RENDER CONTACT SECTION
========================================= */

function renderContact(contact, socialLinks) {

    if (!contact) return;

    const socials = (socialLinks || []).map(social => {

        return `
            <a
                href="${escapeHTML(social.url)}"
                target="_blank"
                rel="noopener noreferrer">

                ${escapeHTML(social.name)}

            </a>
        `;

    }).join("");

    contactContent.innerHTML = `

        <p>${escapeHTML(contact.message)}</p>

        <a
            href="mailto:${escapeHTML(contact.email)}"
            class="contact-email">

            ${escapeHTML(contact.email)}

        </a>

        <div class="social-links">
            ${socials}
        </div>

    `;
}

/* =========================================
   11. RENDER FOOTER
========================================= */

function renderFooter(footer, personalInfo, socialLinks) {

    footerContent.innerHTML = `
        <p>
            ${escapeHTML(footer?.copyright || personalInfo?.fullName || "")}
        </p>
    `;

    footerSocials.innerHTML = (socialLinks || []).map(social => {

        return `
            <a
                href="${escapeHTML(social.url)}"
                target="_blank"
                rel="noopener noreferrer">

                ${escapeHTML(social.name)}

            </a>
        `;

    }).join("");
}

/* =========================================
   12. MOBILE NAVIGATION
========================================= */

function initializeMobileMenu() {

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after clicking a navigation link
    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });
}

/* =========================================
   13. DARK / LIGHT MODE
========================================= */

function initializeThemeToggle() {

    const themeToggle = document.getElementById("theme-toggle");

    // Restore previously selected theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    updateThemeButton();

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const currentTheme = document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeButton();

    });

    function updateThemeButton() {

        const isLight = document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight ? "☾" : "☀";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

    }
}

/* =========================================
   14. PROJECT FILTERING
========================================= */

function initializeProjectFilter() {

    const projectFilter = document.getElementById("project-filter");

    projectFilter.addEventListener("change", function () {

        const selectedCategory = projectFilter.value;

        const projectCards = document.querySelectorAll(".project-card");

        projectCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.style.display = "";

            } else {

                card.style.display = "none";

            }

        });

    });
}

/* =========================================
   15. BACK TO TOP BUTTON
========================================= */

function initializeBackToTop() {

    const backToTop = document.getElementById("back-to-top");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

/* =========================================
   16. ACTIVE NAVIGATION
========================================= */

function initializeActiveNavigation() {

    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + currentId
                    );

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => observer.observe(section));
}

/* =========================================
   17. INITIALIZE ALL INTERACTIONS
========================================= */

function initializeInteractions() {

    initializeMobileMenu();

    initializeThemeToggle();

    initializeProjectFilter();

    initializeBackToTop();

    initializeActiveNavigation();

}

/* =========================================
   18. START THE WEBSITE
========================================= */

// Load portfolio data when the page is ready
document.addEventListener("DOMContentLoaded", loadPortfolio);
