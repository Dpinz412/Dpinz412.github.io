(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navToggle = document.querySelector("[data-nav-toggle]");
    const navPanel = document.querySelector("[data-nav-panel]");

    const setMenu = (open) => {
        if (!navToggle || !navPanel) return;
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        navPanel.dataset.open = String(open);
        document.body.classList.toggle("menu-open", open);
    };

    navToggle?.addEventListener("click", () => {
        setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });

    navPanel?.addEventListener("click", (event) => {
        if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenu(false);
            navToggle?.focus();
        }
    });

    window.matchMedia("(min-width: 801px)").addEventListener("change", (event) => {
        if (event.matches) setMenu(false);
    });

    const currentPage = document.body.dataset.page;
    document.querySelectorAll("[data-nav-link]").forEach((link) => {
        const isCurrent = link.dataset.navLink === currentPage;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "page");
    });

    document.querySelectorAll("[data-year]").forEach((node) => {
        node.textContent = String(new Date().getFullYear());
    });

    const revealItems = [...document.querySelectorAll("[data-reveal]")];
    if (!reduceMotion.matches && "IntersectionObserver" in window) {
        revealItems.forEach((item) => item.classList.add("reveal-ready"));
        const observer = new IntersectionObserver((entries, activeObserver) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                activeObserver.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    const kineticText = document.querySelector("[data-kinetic-text]");
    if (kineticText) {
        const words = kineticText.textContent.trim().split(/\s+/);
        const accessibleText = words.join(" ");
        kineticText.setAttribute("aria-label", accessibleText);
        kineticText.textContent = "";

        words.forEach((word, wordIndex) => {
            const wordNode = document.createElement("span");
            wordNode.className = "kinetic-word";
            wordNode.setAttribute("aria-hidden", "true");

            [...word].forEach((letter, letterIndex) => {
                const letterNode = document.createElement("span");
                letterNode.className = "kinetic-letter";
                letterNode.textContent = letter;
                letterNode.style.setProperty("--letter-index", String(wordIndex * 7 + letterIndex));
                wordNode.append(letterNode);
            });

            kineticText.append(wordNode);
        });

        const letters = kineticText.querySelectorAll(".kinetic-letter");
        if (!reduceMotion.matches && window.gsap && window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);
            window.gsap.fromTo(letters, {
                yPercent: (index) => (index % 2 === 0 ? 55 : -45),
                rotate: (index) => (index % 3 - 1) * 4,
                opacity: 0.25
            }, {
                yPercent: 0,
                rotate: 0,
                opacity: 1,
                stagger: 0.012,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".kinetic-stage",
                    start: "top 68%",
                    end: "bottom 64%",
                    scrub: 0.65
                }
            });
        }
    }

    const figurineStage = document.querySelector("[data-figurine-stage]");
    const figurine = figurineStage?.querySelector(".figurine");
    if (figurine && !reduceMotion.matches && window.gsap) {
        window.gsap.fromTo(figurine, {
            y: -24,
            rotate: -2,
            autoAlpha: 0,
            transformOrigin: "50% 100%"
        }, {
            y: 0,
            rotate: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay: 0.12,
            ease: "back.out(1.4)"
        });
    }

    const contactForm = document.querySelector("[data-contact-form]");
    contactForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const message = String(formData.get("message") || "").trim();
        const subject = `Portfolio conversation — ${name}`;
        const body = `Hi Daniel,\n\n${message}\n\n— ${name}\n${email}`;
        window.location.href = `mailto:d.pinzon412@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    document.querySelectorAll("video").forEach((video) => {
        video.addEventListener("error", () => {
            const fallback = video.parentElement?.querySelector("[data-media-fallback]");
            if (fallback) fallback.hidden = false;
        }, { once: true });
    });
})();
