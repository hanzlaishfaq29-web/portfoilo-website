(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loader = document.getElementById("loader");
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section[id]");
    const menuToggle = document.getElementById("menuToggle");
    const navContainer = document.getElementById("navLinks");
    const revealNodes = document.querySelectorAll(".reveal");
    const skillFills = document.querySelectorAll(".skill-fill");
    const form = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");
    const heroImage = document.querySelector(".hero-image img");

    const hideLoader = () => {
        if (!loader) {
            return;
        }

        if (window.gsap && !reducedMotion) {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.55,
                ease: "power2.out",
                onComplete: () => loader.classList.add("hidden"),
            });
        } else {
            loader.classList.add("hidden");
        }
    };

    window.addEventListener("load", () => {
        window.setTimeout(hideLoader, 650);
    });

    menuToggle?.addEventListener("click", () => {
        const isOpen = navContainer?.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navContainer?.classList.remove("open");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });

    const updateActiveNav = () => {
        let current = "";
        sections.forEach((section) => {
            const top = section.offsetTop - 130;
            if (window.scrollY >= top) {
                current = section.id;
            }
        });

        navLinks.forEach((link) => {
            const match = link.getAttribute("href") === `#${current}`;
            link.classList.toggle("active", match);
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    const fillSkills = () => {
        skillFills.forEach((fill) => {
            const level = Number(fill.dataset.level || 0);
            fill.style.width = `${Math.max(0, Math.min(level, 100))}%`;
        });
    };

    if (window.gsap && window.ScrollTrigger && !reducedMotion) {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".hero-content .eyebrow", { y: 35, opacity: 0, duration: 0.7, delay: 0.15 });
        gsap.from(".hero-content h1", { y: 48, opacity: 0, duration: 0.9, delay: 0.25 });
        gsap.from(".hero-content h2", { y: 38, opacity: 0, duration: 0.8, delay: 0.35 });
        gsap.from(".hero-content p", { y: 30, opacity: 0, duration: 0.8, delay: 0.45 });
        gsap.from(".glow-btn", { scale: 0.9, opacity: 0, duration: 0.75, delay: 0.55, ease: "back.out(1.6)" });

        revealNodes.forEach((node) => {
            gsap.fromTo(
                node,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: node,
                        start: "top 86%",
                        once: true,
                    },
                }
            );
        });

        ScrollTrigger.create({
            trigger: "#skills",
            start: "top 72%",
            once: true,
            onEnter: fillSkills,
        });
    } else {
        revealNodes.forEach((node) => node.classList.add("visible"));
        fillSkills();
    }

    if (!reducedMotion && heroImage) {
        window.addEventListener(
            "mousemove",
            (event) => {
                const x = (event.clientX / window.innerWidth - 0.5) * 8;
                const y = (event.clientY / window.innerHeight - 0.5) * 8;
                heroImage.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.02)`;
            },
            { passive: true }
        );
    }

    if (!reducedMotion && window.matchMedia("(pointer:fine)").matches) {
        const dot = document.querySelector(".cursor-dot");
        const ring = document.querySelector(".cursor-ring");

        if (dot && ring) {
            let mouseX = window.innerWidth / 2;
            let mouseY = window.innerHeight / 2;
            let ringX = mouseX;
            let ringY = mouseY;

            window.addEventListener("mousemove", (event) => {
                mouseX = event.clientX;
                mouseY = event.clientY;
                dot.style.left = `${mouseX}px`;
                dot.style.top = `${mouseY}px`;
            });

            const animateCursor = () => {
                ringX += (mouseX - ringX) * 0.16;
                ringY += (mouseY - ringY) * 0.16;
                ring.style.left = `${ringX}px`;
                ring.style.top = `${ringY}px`;
                requestAnimationFrame(animateCursor);
            };

            animateCursor();
        }
    } else {
        document.querySelector(".cursor-dot")?.remove();
        document.querySelector(".cursor-ring")?.remove();
    }

    if (!reducedMotion) {
        const canvas = document.getElementById("particles");
        if (canvas) {
            const ctx = canvas.getContext("2d");
            if (ctx) {
                let width = 0;
                let height = 0;
                let particles = [];
                let frame;

                const particleCount = () => {
                    const base = Math.floor(window.innerWidth / 24);
                    return Math.max(22, Math.min(base, 70));
                };

                const resize = () => {
                    width = canvas.width = window.innerWidth;
                    height = canvas.height = window.innerHeight;
                    particles = Array.from({ length: particleCount() }, () => ({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.55,
                        vy: (Math.random() - 0.5) * 0.55,
                        r: Math.random() * 1.9 + 0.8,
                    }));
                };

                const draw = () => {
                    ctx.clearRect(0, 0, width, height);

                    for (let i = 0; i < particles.length; i += 1) {
                        const p = particles[i];
                        p.x += p.vx;
                        p.y += p.vy;

                        if (p.x <= 0 || p.x >= width) {
                            p.vx *= -1;
                        }
                        if (p.y <= 0 || p.y >= height) {
                            p.vy *= -1;
                        }

                        ctx.beginPath();
                        ctx.fillStyle = "rgba(120, 220, 255, 0.75)";
                        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                        ctx.fill();

                        for (let j = i + 1; j < particles.length; j += 1) {
                            const q = particles[j];
                            const dx = p.x - q.x;
                            const dy = p.y - q.y;
                            const dist = Math.hypot(dx, dy);
                            if (dist < 120) {
                                const alpha = (1 - dist / 120) * 0.25;
                                ctx.beginPath();
                                ctx.strokeStyle = `rgba(76, 201, 255, ${alpha})`;
                                ctx.lineWidth = 1;
                                ctx.moveTo(p.x, p.y);
                                ctx.lineTo(q.x, q.y);
                                ctx.stroke();
                            }
                        }
                    }

                    frame = requestAnimationFrame(draw);
                };

                resize();
                draw();
                window.addEventListener("resize", resize);

                window.addEventListener("beforeunload", () => {
                    cancelAnimationFrame(frame);
                });
            }
        }
    }

    document.querySelectorAll(".tilt-card").forEach((card) => {
        if (reducedMotion || !window.matchMedia("(pointer:fine)").matches) {
            return;
        }

        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const rotY = ((x / rect.width) - 0.5) * 12;
            const rotX = ((y / rect.height) - 0.5) * -12;
            card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
        });
    });

    form?.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = (document.getElementById("name")?.value || "Friend").trim();
        formFeedback.textContent = `Thanks, ${name}! Your message has been sent successfully.`;
        form.reset();
    });
})();
