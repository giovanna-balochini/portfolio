(() => {
    "use strict";

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isTouchDevice = window.matchMedia?.("(pointer: coarse)")?.matches;

    /* =========================================================
       1. TYPEWRITER
       ========================================================= */
    const typingTarget = document.querySelector("#typing-text");
    const phrases = [
        "Fullstack em formação",
        "Dados/BI • Power BI",
        "React • Flutter • Spring Boot",
        "Mobile • IA • aprendizado contínuo"
    ];

    if (typingTarget) {
        if (prefersReducedMotion) {
            typingTarget.textContent = phrases.join(" • ");
        } else {
            let phraseIndex = 0;
            let charIndex = 0;
            let isDeleting = false;

            function tickTypewriter() {
                const currentPhrase = phrases[phraseIndex] ?? "";
                typingTarget.textContent = currentPhrase.slice(0, charIndex);

                if (!isDeleting) {
                    charIndex += 1;
                    if (charIndex > currentPhrase.length) {
                        isDeleting = true;
                        setTimeout(tickTypewriter, 950);
                        return;
                    }
                    setTimeout(tickTypewriter, 42);
                    return;
                }

                charIndex -= 1;
                if (charIndex <= 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    setTimeout(tickTypewriter, 380);
                    return;
                }
                setTimeout(tickTypewriter, 22);
            }
            tickTypewriter();
        }
    }

    /* =========================================================
       2. CUSTOM CURSOR (apenas em dispositivos com pointer fine)
       ========================================================= */
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");

    if (cursorDot && cursorRing && !isTouchDevice && !prefersReducedMotion) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;

        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        });

        function animateRing() {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;
            cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
            requestAnimationFrame(animateRing);
        }
        animateRing();

        const hoverables = document.querySelectorAll("[data-cursor='hover'], a, button, .filter-btn, .nav-link");
        hoverables.forEach((el) => {
            el.addEventListener("mouseenter", () => cursorRing.classList.add("is-hover"));
            el.addEventListener("mouseleave", () => cursorRing.classList.remove("is-hover"));
        });

        document.addEventListener("mouseleave", () => {
            cursorDot.style.opacity = "0";
            cursorRing.style.opacity = "0";
        });
        document.addEventListener("mouseenter", () => {
            cursorDot.style.opacity = "1";
            cursorRing.style.opacity = "1";
        });
    }

    /* =========================================================
       3. PARTICLES CANVAS (efeito sutil)
       ========================================================= */
    const canvas = document.querySelector("#particles-canvas");
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        let width = 0;
        let height = 0;
        const PARTICLE_COUNT = 55;
        const CONNECT_DISTANCE = 130;

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.style.width = width + "px";
            canvas.style.height = height + "px";
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    r: Math.random() * 1.8 + 0.8,
                    hue: Math.random() > 0.5 ? 260 : 190,
                    alpha: Math.random() * 0.45 + 0.25
                });
            }
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < -10) p.x = width + 10;
                if (p.x > width + 10) p.x = -10;
                if (p.y < -10) p.y = height + 10;
                if (p.y > height + 10) p.y = -10;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 95%, 72%, ${p.alpha})`;
                ctx.fill();
            }

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i];
                    const b = particles[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < CONNECT_DISTANCE * CONNECT_DISTANCE) {
                        const dist = Math.sqrt(d2);
                        const alpha = (1 - dist / CONNECT_DISTANCE) * 0.18;
                        const gradient = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
                        gradient.addColorStop(0, `hsla(${a.hue}, 95%, 70%, ${alpha})`);
                        gradient.addColorStop(1, `hsla(${b.hue}, 95%, 70%, ${alpha})`);
                        ctx.strokeStyle = gradient;
                        ctx.lineWidth = 0.7;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(draw);
        }

        resize();
        createParticles();
        draw();

        let resizeTimeout;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                resize();
                createParticles();
            }, 180);
        });
    }

    /* =========================================================
       4. SCROLL PROGRESS BAR
       ========================================================= */
    const scrollBar = document.querySelector(".scroll-progress-bar");
    function updateScrollProgress() {
        if (!scrollBar) return;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollBar.style.width = pct + "%";
    }
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();

    /* =========================================================
       5. TO TOP BUTTON
       ========================================================= */
    const toTopButton = document.querySelector(".to-top");
    window.addEventListener("scroll", () => {
        if (!toTopButton) return;
        toTopButton.classList.toggle("visible", window.scrollY > 420);
    }, { passive: true });

    toTopButton?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    /* =========================================================
       6. REVEAL ON SCROLL (com fallbacks múltiplos)
       ========================================================= */
    const revealItems = document.querySelectorAll(".reveal");

    function activateAllReveals() {
        revealItems.forEach((item, idx) => {
            const delay = (item.dataset.delay ?? idx * 80);
            setTimeout(() => item.classList.add("active"), prefersReducedMotion ? 0 : delay);
        });
    }

    if (prefersReducedMotion) {
        revealItems.forEach((item) => item.classList.add("active"));
    } else if ("IntersectionObserver" in window) {
        let revealsActivated = 0;
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        revealObserver.unobserve(entry.target);
                        revealsActivated += 1;
                    }
                });
            },
            {
                threshold: [0, 0.02, 0.08, 0.15],
                rootMargin: "0px 0px -8% 0px"
            }
        );
        revealItems.forEach((item) => revealObserver.observe(item));

        setTimeout(() => {
            if (revealsActivated < revealItems.length) {
                revealItems.forEach((item) => {
                    if (!item.classList.contains("active")) {
                        const rect = item.getBoundingClientRect();
                        const inViewport =
                            rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
                            rect.bottom > 0;
                        if (inViewport) {
                            item.classList.add("active");
                            revealObserver.unobserve(item);
                        }
                    }
                });
            }
        }, 300);

        setTimeout(activateAllReveals, 1600);
    } else {
        activateAllReveals();
    }

    /* =========================================================
       7. FILTRO DE PROJETOS
       ========================================================= */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-grid .card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            projectCards.forEach((card, idx) => {
                const category = card.dataset.category;
                const shouldShow = selectedFilter === "all" || category === selectedFilter;
                if (prefersReducedMotion) {
                    card.classList.toggle("card-hidden", !shouldShow);
                    return;
                }
                if (shouldShow) {
                    card.classList.remove("card-hidden");
                    card.style.opacity = "0";
                    card.style.transform = "translateY(16px)";
                    setTimeout(() => {
                        card.style.transition = "opacity 0.4s ease, transform 0.4s var(--ease-out)";
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, idx * 45);
                } else {
                    card.style.transition = "opacity 0.2s ease, transform 0.2s ease";
                    card.style.opacity = "0";
                    card.style.transform = "translateY(-6px) scale(0.98)";
                    setTimeout(() => card.classList.add("card-hidden"), 200);
                }
            });
        });
    });

    /* =========================================================
       8. CONTADORES ANIMADOS (hero stats) — NÃO espera observer
       ========================================================= */
    const counters = document.querySelectorAll(".stat-number[data-count]");
    function animateCounter(el) {
        const target = parseInt(el.dataset.count, 10) || 0;
        if (prefersReducedMotion) {
            el.textContent = target;
            return;
        }
        const duration = 1500;
        const start = performance.now();
        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(eased * target);
            el.textContent = value;
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    counters.forEach((c, idx) => {
        setTimeout(() => animateCounter(c), 200 + idx * 120);
        if ("IntersectionObserver" in window) {
            const counterObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting && parseInt(c.textContent, 10) === 0) {
                            animateCounter(entry.target);
                            counterObserver.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1 }
            );
            counterObserver.observe(c);
        }
    });
    setTimeout(() => {
        counters.forEach((c) => {
            if (parseInt(c.textContent, 10) === 0) animateCounter(c);
        });
    }, 2000);

    /* =========================================================
       9. SKILL PROGRESS BARS — NÃO espera observer
       ========================================================= */
    const skillFills = document.querySelectorAll(".skill-progress-fill[data-pct]");
    const skillPcts = document.querySelectorAll(".skill-progress-pct[data-pct]");

    function animateSkills() {
        skillFills.forEach((fill) => {
            const pct = fill.dataset.pct || "0";
            requestAnimationFrame(() => {
                fill.style.width = pct + "%";
            });
        });
        if (prefersReducedMotion) {
            skillPcts.forEach((el) => {
                el.textContent = (el.dataset.pct || "0") + "%";
            });
            return;
        }
        skillPcts.forEach((el) => {
            const target = parseInt(el.dataset.pct, 10) || 0;
            const duration = 1400;
            const start = performance.now();
            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const value = Math.round(eased * target);
                el.textContent = value + "%";
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        });
    }

    const skillsSection = document.querySelector(".skills");
    if (skillsSection) {
        setTimeout(animateSkills, 400);
        if ("IntersectionObserver" in window) {
            const skillObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const anyZero = Array.from(skillPcts).some((el) => /0%/.test(el.textContent));
                            if (anyZero) setTimeout(animateSkills, 150);
                            skillObserver.disconnect();
                        }
                    });
                },
                { threshold: 0.05 }
            );
            skillObserver.observe(skillsSection);
        }
        setTimeout(animateSkills, 1500);
        setTimeout(animateSkills, 3000);
    }

    /* =========================================================
       10. SPOTLIGHT + TILT 3D EM CARDS
       ========================================================= */
    const tiltTargets = document.querySelectorAll(".card, .highlight-card, .learning-card, .hero-panel, .skills");

    if (!isTouchDevice && !prefersReducedMotion) {
        tiltTargets.forEach((el) => {
            el.addEventListener("mousemove", (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const lx = (x / rect.width) * 100;
                const ly = (y / rect.height) * 100;

                el.style.setProperty("--lx", lx + "%");
                el.style.setProperty("--ly", ly + "%");

                if (el !== document.querySelector(".skills") && el !== document.querySelector(".hero-panel")) {
                    const rotateX = (ly - 50) * -0.06;
                    const rotateY = (lx - 50) * 0.08;
                    el.style.transform = `translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                }
            });

            el.addEventListener("mouseleave", () => {
                el.style.setProperty("--lx", "50%");
                el.style.setProperty("--ly", "50%");
                if (el !== document.querySelector(".skills") && el !== document.querySelector(".hero-panel")) {
                    el.style.transform = "";
                }
            });
        });
    }

    /* =========================================================
       11. NAV LINK ACTIVE NO SCROLL
       ========================================================= */
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = Array.from(navLinks)
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = "#" + entry.target.id;
                        navLinks.forEach((l) => {
                            l.classList.toggle("active", l.getAttribute("href") === id);
                        });
                    }
                });
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
        );
        sections.forEach((s) => navObserver.observe(s));
    }

    /* =========================================================
       12. SMOOTH SCROLL EXTRA PARA NAV LINKS (fallback aprimorado)
       ========================================================= */
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const id = link.getAttribute("href");
            if (!id || !id.startsWith("#")) return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
        });
    });
})();
