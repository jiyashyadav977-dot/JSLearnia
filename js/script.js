
"use strict";

/* =========================================
   JSLearnia — SHARED JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("primary-nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close the mobile navigation after selecting a link.

    navigation.addEventListener("click", (event) => {

        const clickedLink = event.target.closest("a");

        if (
            clickedLink &&
            window.matchMedia("(max-width: 820px)").matches
        ) {

            navigation.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        }

    });


    // Close mobile navigation when returning to desktop.

    window.addEventListener("resize", () => {

        if (window.innerWidth > 820) {

            navigation.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =========================================
   2. SCROLL REVEAL ANIMATIONS
========================================= */

const revealItems = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion
) {

    const observer = new IntersectionObserver(

        (entries, currentObserver) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    currentObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealItems.forEach((item) => {

        observer.observe(item);

    });

} else {

    // Fallback for browsers without IntersectionObserver
    // and users who prefer reduced motion.

    revealItems.forEach((item) => {

        item.classList.add("is-visible");

    });

}


/* =========================================
   3. AUTOMATIC COPYRIGHT YEAR
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   4. ANIMATED PARTICLE NETWORK
========================================= */

const canvas = document.getElementById("particle-canvas");

if (canvas && !prefersReducedMotion) {

    const context = canvas.getContext("2d");

    if (context) {

        let width = 0;
        let height = 0;

        let particles = [];

        let animationFrame = null;

        const connectionDistance = 125;

        let particleCount = Math.min(
            55,
            Math.max(28, Math.floor(window.innerWidth / 25))
        );


        /* Create particles */

        function createParticles() {

            particles = [];

            for (let i = 0; i < particleCount; i++) {

                particles.push({

                    x: Math.random() * width,

                    y: Math.random() * height,

                    vx: (Math.random() - 0.5) * 0.22,

                    vy: (Math.random() - 0.5) * 0.22,

                    radius: Math.random() * 1.4 + 0.5

                });

            }

        }


        /* Resize canvas */

        function resizeCanvas() {

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                1.5
            );

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = Math.floor(width * pixelRatio);
            canvas.height = Math.floor(height * pixelRatio);

            context.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );

            particleCount = Math.min(
                55,
                Math.max(28, Math.floor(width / 25))
            );

            createParticles();

        }


        /* Draw the particle network */

        function drawParticles() {

            context.clearRect(0, 0, width, height);


            for (let i = 0; i < particles.length; i++) {

                const particle = particles[i];

                // Move the particle.

                particle.x += particle.vx;
                particle.y += particle.vy;


                // Keep particles inside the screen.

                if (particle.x < -5 || particle.x > width + 5) {

                    particle.vx *= -1;

                }

                if (particle.y < -5 || particle.y > height + 5) {

                    particle.vy *= -1;

                }


                // Draw the particle.

                context.beginPath();

                context.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                context.fillStyle = "rgba(165, 151, 255, 0.52)";

                context.fill();


                // Connect nearby particles.

                for (let j = i + 1; j < particles.length; j++) {

                    const other = particles[j];

                    const dx = particle.x - other.x;
                    const dy = particle.y - other.y;

                    const distance = Math.hypot(dx, dy);


                    if (distance < connectionDistance) {

                        const opacity =
                            (1 - distance / connectionDistance) * 0.13;

                        context.beginPath();

                        context.moveTo(
                            particle.x,
                            particle.y
                        );

                        context.lineTo(
                            other.x,
                            other.y
                        );

                        context.strokeStyle =
                            `rgba(104, 151, 255, ${opacity})`;

                        context.lineWidth = 0.7;

                        context.stroke();

                    }

                }

            }


            animationFrame = requestAnimationFrame(drawParticles);

        }


        /* Start animation */

        function startParticleAnimation() {

            if (
                window.innerWidth <= 700 ||
                document.hidden ||
                animationFrame !== null
            ) {

                return;

            }

            canvas.style.display = "block";

            animationFrame = requestAnimationFrame(drawParticles);

        }


        /* Stop animation */

        function stopParticleAnimation() {

            if (animationFrame !== null) {

                cancelAnimationFrame(animationFrame);

                animationFrame = null;

            }

        }


        /* Initialise the canvas */

        resizeCanvas();

        startParticleAnimation();


        /* Handle browser resizing */

        window.addEventListener("resize", () => {

            stopParticleAnimation();

            if (window.innerWidth <= 700) {

                context.clearRect(0, 0, width, height);

                canvas.style.display = "none";

                return;

            }

            resizeCanvas();

            startParticleAnimation();

        }, { passive: true });


        /* Save resources when the browser tab is inactive */

        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {

                stopParticleAnimation();

            } else {

                startParticleAnimation();

            }

        });

    }

}


/* =========================================
   END OF JSLearnia JAVASCRIPT
========================================= */


/* =========================================
   ACCESSIBILITY: CLOSE MOBILE MENU WITH ESCAPE
========================================= */

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuToggle) {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';

        if (isExpanded) {
            menuToggle.click();
            menuToggle.focus();
        }
    }
});

/* Click feedback: subtle ripple on buttons and interactive cards. */
if (!prefersReducedMotion) {
    document.querySelectorAll('a.button, button, .nav-cta, .feature-card, .language-card, .social-link').forEach((element) => {
        element.classList.add('click-ripple');
        element.addEventListener('click', (event) => {
            const rect = element.getBoundingClientRect();
            element.style.setProperty('--ripple-x', `${event.clientX - rect.left}px`);
            element.style.setProperty('--ripple-y', `${event.clientY - rect.top}px`);
            element.classList.remove('is-rippling');
            void element.offsetWidth;
            element.classList.add('is-rippling');
            window.setTimeout(() => element.classList.remove('is-rippling'), 600);
        });
    });
}


/* =========================================
   5. SITE THEME OPTIONS
========================================= */
(function initSiteTheme() {
    const themeSelect = document.getElementById("theme-select");
    const allowedThemes = ["midnight", "ocean", "light"];
    let savedTheme = "midnight";
    try {
        const storedTheme = window.localStorage.getItem("jslearnia-theme");
        if (allowedThemes.includes(storedTheme)) savedTheme = storedTheme;
    } catch (error) { /* Storage may be unavailable; use the default theme. */ }
    document.body.dataset.theme = savedTheme;
    if (themeSelect) {
        themeSelect.value = savedTheme;
        themeSelect.addEventListener("change", () => {
            const nextTheme = allowedThemes.includes(themeSelect.value) ? themeSelect.value : "midnight";
            document.body.dataset.theme = nextTheme;
            try { window.localStorage.setItem("jslearnia-theme", nextTheme); } catch (error) { /* Theme still applies for this page view. */ }
        });
    }
})();


/* JSLearnia search shortcut: Ctrl/Cmd + K opens the Hub search. */
document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.getElementById("global-search-trigger");
  const hubSearch = document.getElementById("hub-search");
  const hubLink = document.querySelector(".nav-dropdown > a");
  function openHubSearch() {
    if (hubSearch) { hubSearch.focus(); hubSearch.scrollIntoView({behavior: "smooth", block: "center"}); }
    else if (hubLink) { window.location.href = new URL(hubLink.getAttribute("href"), window.location.href).href + "#hub-search"; }
  }
  trigger?.addEventListener("click", openHubSearch);
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault(); openHubSearch();
    }
  });
  if (window.location.hash === "#hub-search" && hubSearch) hubSearch.focus();
});


/* JSLearnia search shortcut: Ctrl/Cmd + K opens the Hub search. */
document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.getElementById("global-search-trigger");
  const hubSearch = document.getElementById("hub-search");
  const hubUrl = new URL("programming/index.html", document.currentScript?.src || window.location.href);
  function openHubSearch() {
    if (hubSearch) { hubSearch.focus(); hubSearch.scrollIntoView({behavior: "smooth", block: "center"}); }
    else { window.location.href = new URL("programming/index.html", window.location.href).href + "#hub-search"; }
  }
  trigger?.addEventListener("click", openHubSearch);
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault(); openHubSearch();
    }
  });
  if (window.location.hash === "#hub-search" && hubSearch) hubSearch.focus();
});
