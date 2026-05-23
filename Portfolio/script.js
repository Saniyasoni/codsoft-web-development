/* 
=========================================
Saniya Soni - Premium Developer Portfolio
Dynamic Client-Side Application Engine
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {
    // -----------------------------------------------------------------
    // 1. Mobile Menu Drawer Toggle
    // -----------------------------------------------------------------
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", !isExpanded);
            menuToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
            document.body.classList.toggle("overflow-hidden");
        });

        // Close menu drawer when links are selected
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.classList.remove("active");
                navMenu.classList.remove("active");
                document.body.classList.remove("overflow-hidden");
            });
        });
    }

    // -----------------------------------------------------------------
    // 2. Custom Glowing Trail Cursor (Desktop Only)
    // -----------------------------------------------------------------
    const cursor = document.getElementById("custom-cursor");
    const cursorDot = document.getElementById("custom-cursor-dot");

    if (cursor && cursorDot) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Easing interpolation for smooth trail effect
        const tick = () => {
            const cursorSpeed = 0.12;
            const dotSpeed = 0.25;

            cursorX += (mouseX - cursorX) * cursorSpeed;
            cursorY += (mouseY - cursorY) * cursorSpeed;

            dotX += (mouseX - dotX) * dotSpeed;
            dotY += (mouseY - dotY) * dotSpeed;

            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
            cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;

            requestAnimationFrame(tick);
        };
        tick();

        // Detect hover targets to update cursor aesthetics
        const hoverables = document.querySelectorAll("a, button, .skill-card, .project-card, .form-input");
        hoverables.forEach(item => {
            item.addEventListener("mouseenter", () => {
                document.body.classList.add("cursor-hover");
            });
            item.addEventListener("mouseleave", () => {
                document.body.classList.remove("cursor-hover");
            });
        });
    }

    // -----------------------------------------------------------------
    // 3. Dark & Light Theme Controller
    // -----------------------------------------------------------------
    const themeToggleBtn = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

    // Set initial theme
    document.documentElement.setAttribute("data-theme", savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";

            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("portfolio-theme", newTheme);
        });
    }

    // -----------------------------------------------------------------
    // 4. Hero Section Typing Tagline Effect
    // -----------------------------------------------------------------
    const typingTarget = document.getElementById("typing-target");
    const phrases = ["Full Stack Developer", "UI/UX Creative Designer", "Problem Solver", "Innovative Thinker"];
    
    if (typingTarget) {
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const typeEffect = () => {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingTarget.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40; // delete faster
            } else {
                typingTarget.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 120; // type normal
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 2000; // wait when phrase is completed
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500; // brief pause before next word
            }

            setTimeout(typeEffect, typeSpeed);
        };
        
        setTimeout(typeEffect, 1000);
    }

    // -----------------------------------------------------------------
    // 5. Header State on Scroll & Scroll Progress Indicator
    // -----------------------------------------------------------------
    const mainHeader = document.getElementById("main-header");
    const progressBar = document.getElementById("progress-bar");
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        // Progress bar width
        if (progressBar) {
            progressBar.style.width = `${scrollPercent}%`;
        }

        // Scrolled header background blur
        if (mainHeader) {
            if (scrollTop > 50) {
                mainHeader.classList.add("scrolled");
            } else {
                mainHeader.classList.remove("scrolled");
            }
        }

        // Back to top button visibility
        if (backToTopBtn) {
            if (scrollTop > 500) {
                backToTopBtn.classList.add("active");
            } else {
                backToTopBtn.classList.remove("active");
            }
        }

        // Proactive active link mapping based on scroll viewport
        const sections = document.querySelectorAll("section");
        let activeSectionId = "hero";

        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            const secHeight = sec.clientHeight;
            if (scrollTop >= secTop && scrollTop < secTop + secHeight) {
                activeSectionId = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${activeSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // -----------------------------------------------------------------
    // 6. Dynamic Skills Registry & Filters
    // -----------------------------------------------------------------
    const skills = [
        {
            name: "HTML5",
            category: "frontend",
            icon: `<svg viewBox="0 0 24 24"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059-.003.23-2.622L5.412 4.41l.698 8.01h9.119l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.236l.344 4.371L11.99 19.3l5.352-1.459.715-8.091H8.531z"/></svg>`
        },
        {
            name: "CSS3",
            category: "frontend",
            icon: `<svg viewBox="0 0 24 24"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059-.003.23-2.622L5.412 4.41l.698 8.01H15.65l-.43 4.542-3.23.896-3.28-.902-.208-2.338H5.82l.386 4.872L11.99 19.3l5.85-1.616.81-9.084H8.531z"/></svg>`
        },
        {
            name: "JavaScript",
            category: "frontend",
            icon: `<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0V0zm22.034 18.268c-.175-1.017-.834-1.854-2.151-2.358-.876-.328-1.834-.492-2.85-.492-1.017 0-1.854.153-2.451.459-.613.306-.985.83-1.116 1.573-.088.46-.044.896.131 1.268.175.372.48.678.919.919.438.241.985.438 1.639.591.657.153 1.379.285 2.167.394 1.139.153 2.056.415 2.756.787.7.372 1.182.919 1.444 1.639.263.722.328 1.639.219 2.756-.11 1.094-.526 2.013-1.247 2.756-.722.744-1.66 1.247-2.812 1.509-1.16.263-2.428.328-3.805.219-1.269-.11-2.36-.438-3.279-.984-.919-.547-1.575-1.357-1.968-2.429-.394-1.072-.438-2.362-.132-3.871l2.757-.175c-.175 1.05.022 1.838.591 2.362.569.525 1.487.787 2.756.787 1.05 0 1.815-.153 2.296-.459.482-.306.766-.744.854-1.312.088-.438.022-.81-.2-1.116-.219-.306-.591-.569-1.115-.787-.525-.219-1.182-.416-1.969-.591-.787-.175-1.639-.372-2.558-.591-.919-.219-1.728-.525-2.429-.919-.7-.394-1.225-.941-1.574-1.64-.35-.7-.459-1.597-.328-2.69.131-1.094.591-1.99 1.378-2.69.788-.7 1.772-1.182 2.953-1.444 1.181-.263 2.472-.328 3.871-.219 1.182.088 2.21.35 3.084.787.876.438 1.509 1.094 1.903 1.969.394.875.459 1.925.219 3.15l-2.756.175zM4.178 19.406c.11.919.46 1.575 1.05 1.969.591.394 1.378.591 2.362.591.985 0 1.684-.219 2.099-.656.416-.438.569-1.094.459-1.969V4.28h2.953v15.22c.11 1.969-.306 3.522-1.247 4.659-.941 1.138-2.362 1.706-4.265 1.706-1.838 0-3.237-.547-4.199-1.64-.963-1.094-1.356-2.625-1.181-4.594l2.769-.226z"/></svg>`
        },
        {
            name: "React.js",
            category: "frontend",
            icon: `<svg viewBox="0 0 24 24"><path d="M12 8.7a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6zm0-5.7c-5.11 0-9.84 1.96-11.36 5.1a1.28 1.28 0 0 0 0 1.2c1.52 3.14 6.25 5.1 11.36 5.1s9.84-1.96 11.36-5.1a1.28 1.28 0 0 0 0-1.2c-1.52-3.14-6.25-5.1-11.36-5.1zm0 18.6c-5.11 0-9.84-1.96-11.36-5.1a1.28 1.28 0 0 1 0-1.2c1.52-3.14 6.25-5.1 11.36-5.1s9.84 1.96 11.36 5.1a1.28 1.28 0 0 1 0 1.2c-1.52 3.14-6.25 5.1-11.36 5.1z"/></svg>`
        },
        {
            name: "Node.js",
            category: "backend",
            icon: `<svg viewBox="0 0 24 24"><path d="M12 24c-1.229 0-2.457-.31-3.559-.93L2.559 19.6c-2.203-1.24-3.56-3.55-3.56-6.04V6.44c0-2.49 1.357-4.8 3.56-6.04L8.441.93c2.202-1.24 4.916-1.24 7.118 0l5.882 3.47c2.203 1.24 3.559 3.55 3.559 6.04v7.12c0 2.49-1.356 4.8-3.559 6.04l-5.882 3.47c-1.102.62-2.33.93-3.559.93zM12 4.19l-4.529 2.6c-.66.38-1.07.1-1.07-.66V2.6c0-.76.41-1.04 1.07-.66L12 4.19zm0 15.62l4.529-2.6c.66-.38 1.071-.1 1.071.66v3.53c0 .76-.411 1.04-1.071.66L12 19.81z"/></svg>`
        },
        {
            name: "Express.js",
            category: "backend",
            icon: `<svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 15.548c-.297.828-.79 1.488-1.482 1.98-.692.492-1.554.738-2.586.738-1.42 0-2.525-.457-3.314-1.37-.79-.914-1.184-2.197-1.184-3.847v-1.144c0-1.637.394-2.91 1.184-3.818.79-.908 1.895-1.362 3.314-1.362 1.02 0 1.874.243 2.56.728.688.486 1.176 1.137 1.464 1.954l-1.92.748c-.378-1.096-1.072-1.644-2.083-1.644-.73 0-1.282.268-1.658.804-.376.536-.564 1.344-.564 2.424v1.542c0 1.086.188 1.898.564 2.436.376.538.928.807 1.658.807.982 0 1.666-.528 2.052-1.584l1.916.794z"/></svg>`
        },
        {
            name: "MongoDB",
            category: "backend",
            icon: `<svg viewBox="0 0 24 24"><path d="M12.72 23.63c-.15.17-.34.37-.72.37-.36 0-.58-.2-.72-.37C8.42 20.35 6.03 14.8 6.03 10.74c0-4.66 2.68-7.75 5.25-10.45.19-.2.37-.29.72-.29s.53.09.72.29c2.57 2.7 5.25 5.79 5.25 10.45 0 4.06-2.39 9.61-5.25 12.89zM12 3.3c-2.48 2.5-4.41 5.3-4.41 7.44 0 3.3 1.93 7.8 4.41 10.5 2.48-2.7 4.41-7.2 4.41-10.5 0-2.14-1.93-4.94-4.41-7.44zm-.75 5.7h1.5v6.52h-1.5z"/></svg>`
        },
        {
            name: "Git / GitHub",
            category: "tools",
            icon: `<svg viewBox="0 0 24 24"><path d="M23.643 10.285L13.714.357a1.928 1.928 0 0 0-2.73 0L8.232 3.111l3.526 3.526a1.914 1.914 0 0 1 2.379.167 1.918 1.918 0 0 1 .167 2.379l3.526 3.526a1.914 1.914 0 0 1 2.379.167 1.924 1.924 0 0 1-.36 3.123 1.93 1.93 0 0 1-2.023-.393l-3.526-3.526v-5.053L8.232 3.111.357 10.986a1.928 1.928 0 0 0 0 2.73l9.929 9.929a1.928 1.928 0 0 0 2.73 0l9.627-9.627a1.928 1.928 0 0 0 0-2.733z"/></svg>`
        }
    ];

    const skillsGrid = document.getElementById("skills-grid");
    const skillFilterBtns = document.querySelectorAll(".skills-filter-btn");

    const renderSkills = (filter = "all") => {
        if (!skillsGrid) return;
        skillsGrid.innerHTML = "";

        const filteredSkills = filter === "all" ? skills : skills.filter(s => s.category === filter);

        filteredSkills.forEach((skill, index) => {
            const card = document.createElement("div");
            card.className = "skill-card";
            card.setAttribute("role", "listitem");
            card.style.animationDelay = `${index * 0.05}s`;

            card.innerHTML = `
                <div class="skill-icon-wrapper" aria-hidden="true">
                    ${skill.icon}
                </div>
                <h4 class="skill-name">${skill.name}</h4>
            `;

            skillsGrid.appendChild(card);
        });

        // Re-attach custom cursor hover states to newly rendered dynamic elements
        if (cursor && cursorDot) {
            const dynamicCards = skillsGrid.querySelectorAll(".skill-card");
            dynamicCards.forEach(card => {
                card.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
                card.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
            });
        }
    };

    renderSkills();

    // Skills tab filters toggle
    skillFilterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            skillFilterBtns.forEach(b => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            const filterValue = btn.getAttribute("data-filter");
            renderSkills(filterValue);
        });
    });

    // -----------------------------------------------------------------
    // 7. Dynamic Projects Data & Modal Details Injection
    // -----------------------------------------------------------------
    const projects = [
        {
            id: "aethertask",
            title: "AetherTask",
            tagline: "AI-Powered Project Dashboard",
            description: "An advanced luxury project management canvas utilizing reactive task nodes, HSL progress monitors, state persistence, and beautiful glassmorphism.",
            detailedDescription: "AetherTask represents a leap in visual productivity tools. Developed as a full-featured dashboard web app, it empowers developers and designers to lay out tasks in a nodes-based infinite grid. It features active task clustering, predictive timeline forecasts powered by browser storage modeling, custom glowing status rings, and fluid zoom controls.",
            image: "assets/project1.png",
            category: "AI & Productivity",
            tech: ["React.js", "CSS Grid", "LocalForage", "Canvas API"],
            features: ["Reactive Drag & Drop Canvas", "Animated Node Connectors", "Intelligent Progress Calculation", "State Persistence"],
            liveLink: "https://aethertask.saniyasoni.dev",
            codeLink: "https://github.com/saniyasoni/aethertask"
        },
        {
            id: "chronospay",
            title: "ChronosPay",
            tagline: "Decentralized Finance Simulator",
            description: "A premium mobile-responsive cryptocurrency bill dashboard featuring animated charts, dynamic transactions, and currency converters.",
            detailedDescription: "ChronosPay represents a premium financial interface. It acts as an immersive sandbox that simulates live wallet actions, displaying cryptocurrency histories, conversion ratios, and visual transaction timelines with custom bezier easing curves.",
            image: "assets/project2.png",
            category: "Web3 & Fintech",
            tech: ["JavaScript (ES6)", "Vanilla CSS", "Chart.js Mock", "REST APIs"],
            features: ["Dynamic Cryptocurrency Tracker", "Animated Flow Charting", "Real-Time Exchange Simulators", "Modular Settings Configuration"],
            liveLink: "https://chronospay.saniyasoni.dev",
            codeLink: "https://github.com/saniyasoni/chronospay"
        },
        {
            id: "luminaos",
            title: "LuminaOS",
            tagline: "In-Browser Operating System",
            description: "A modular, window-based operating desktop environment supporting movable panels, customization themes, and pre-built widget utilities.",
            detailedDescription: "LuminaOS simulates a state-of-the-art virtual computer inside your browser window. Engineered in pure modular JavaScript, it offers users movable, resizable, layered glassmorphic task panels. It includes functional widgets like a markdown text pad, a custom math solver, active theme customizers, and an integrated system command terminal simulation.",
            image: "assets/project3.png",
            category: "System Simulator",
            tech: ["HTML5 Canvas", "ES6 Classes", "CSS Custom Properties", "Local Storage"],
            features: ["Layered Window Manager (Z-Index)", "Aesthetic Theme Switches", "Fully Functional Markdown Textpad", "Integrated Command Terminal Simulator"],
            liveLink: "https://luminaos.saniyasoni.dev",
            codeLink: "https://github.com/saniyasoni/luminaos"
        }
    ];

    const projectsGrid = document.getElementById("projects-grid");
    const projectModal = document.getElementById("project-modal");
    const modalContent = document.getElementById("modal-content");

    const renderProjects = () => {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = "";

        projects.forEach((proj, index) => {
            const card = document.createElement("div");
            card.className = "project-card";
            card.setAttribute("data-id", proj.id);
            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");
            card.setAttribute("aria-label", `View details of project ${proj.title}`);

            card.innerHTML = `
                <div class="project-image-wrapper">
                    <img src="${proj.image}" alt="${proj.title} Showcase Graphic">
                    <span class="project-tag-badge">${proj.category}</span>
                </div>
                <div class="project-info">
                    <h3 class="project-title">${proj.title}</h3>
                    <p class="project-desc">${proj.description}</p>
                    <div class="project-tags">
                        ${proj.tech.slice(0, 3).map(t => `<span>${t}</span>`).join("")}
                    </div>
                    <span class="project-action-btn">
                        View Case Study
                        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </span>
                </div>
            `;

            card.addEventListener("click", () => openProjectModal(proj.id));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProjectModal(proj.id);
                }
            });

            projectsGrid.appendChild(card);
        });

        // Re-attach cursor hover
        if (cursor && cursorDot) {
            const dynamicCards = projectsGrid.querySelectorAll(".project-card");
            dynamicCards.forEach(c => {
                c.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
                c.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
            });
        }
    };

    renderProjects();

    // Modal Control Logic
    const openProjectModal = (projId) => {
        const proj = projects.find(p => p.id === projId);
        if (!proj || !projectModal || !modalContent) return;

        modalContent.innerHTML = `
            <button class="modal-close-btn" id="modal-close-btn" aria-label="Close case study details">
                <svg viewBox="0 0 24 24">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="modal-image">
                <img src="${proj.image}" alt="${proj.title} Large Case Study Image">
            </div>
            <div class="modal-body">
                <div class="modal-header-block">
                    <div>
                        <h3 class="modal-title" id="modal-title">${proj.title}</h3>
                        <p class="modal-subtitle">${proj.tagline}</p>
                    </div>
                    <div class="modal-links">
                        <a href="${proj.liveLink}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">
                            <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                            Live Demo
                        </a>
                        <a href="${proj.codeLink}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">
                            <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                            GitHub Source
                        </a>
                    </div>
                </div>
                <p class="modal-desc">${proj.detailedDescription}</p>
                
                <div class="modal-details-grid">
                    <div class="modal-detail-block">
                        <h4>Technologies Used</h4>
                        <div class="modal-tech-list">
                            ${proj.tech.map(t => `<span>${t}</span>`).join("")}
                        </div>
                    </div>
                    
                    <div class="modal-detail-block">
                        <h4>Key Deliverables</h4>
                        <ul class="modal-features-list">
                            ${proj.features.map(f => `<li>${f}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            </div>
        `;

        projectModal.classList.add("active");
        document.body.classList.add("overflow-hidden");

        // Focus Trap and accessibility
        const closeBtn = document.getElementById("modal-close-btn");
        if (closeBtn) {
            closeBtn.focus();
            closeBtn.addEventListener("click", closeProjectModal);
        }

        // Close on escape key
        document.addEventListener("keydown", onModalKeyDown);

        // Re-attach custom cursor hover to new buttons
        if (cursor && cursorDot) {
            const modalBtns = modalContent.querySelectorAll("a, button");
            modalBtns.forEach(btn => {
                btn.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
                btn.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
            });
        }
    };

    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove("active");
        document.body.classList.remove("overflow-hidden");
        document.removeEventListener("keydown", onModalKeyDown);
    };

    const onModalKeyDown = (e) => {
        if (e.key === "Escape") {
            closeProjectModal();
        }
    };

    const modalOverlay = document.getElementById("modal-overlay");
    if (modalOverlay) {
        modalOverlay.addEventListener("click", closeProjectModal);
    }

    // -----------------------------------------------------------------
    // 8. Intersection Observer (Scroll Reveals & Stats Anim Trigger)
    // -----------------------------------------------------------------
    const reveals = document.querySelectorAll(".reveal");
    let statsAnimated = false;

    const animateStats = () => {
        const statNumbers = document.querySelectorAll(".stat-number");
        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute("data-target"), 10);
            let current = 0;
            const duration = 1500; // ms
            const increment = target / (duration / 16); // ~60fps

            const updateCount = () => {
                current += increment;
                if (current < target) {
                    num.textContent = Math.floor(current) + (target > 400 ? "+" : "+");
                    requestAnimationFrame(updateCount);
                } else {
                    num.textContent = target + "+";
                }
            };
            updateCount();
        });
    };

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // Specific action for about section statistics reveal
                if (entry.target.id === "about" && !statsAnimated) {
                    animateStats();
                    statsAnimated = true;
                }
                
                // Once active, we don't need to observe it anymore (reveal keeps persistent active state)
                if (entry.target.classList.contains("reveal")) {
                    observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    reveals.forEach(r => observer.observe(r));
    
    // Explicitly observe about section element for stats counters
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
        observer.observe(aboutSection);
    }

    // -----------------------------------------------------------------
    // 9. Premium Glassmorphic Form Validation
    // -----------------------------------------------------------------
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");

    if (contactForm && formStatus && submitBtn) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Client-side validations
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            formStatus.className = "form-message";
            formStatus.style.display = "none";

            if (!name || !email || !subject || !message) {
                formStatus.classList.add("error");
                formStatus.textContent = "Please fill in all the fields before submitting.";
                return;
            }

            // Email format checking regex
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                formStatus.classList.add("error");
                formStatus.textContent = "Please provide a valid email address.";
                return;
            }

            // Loading state visual indicator
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending Message...";
            submitBtn.style.opacity = "0.7";

            // Simulating SMTP post request processing
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
                submitBtn.style.opacity = "1";

                formStatus.classList.add("success");
                formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully. Saniya Soni will contact you shortly.`;
                
                contactForm.reset();
            }, 1500);
        });
    }
});
