
/* =========================
   NAVBAR SCROLL EFFECT
========================= */

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "rgba(10, 14, 25, 0.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "rgba(10, 14, 25, 0.8)";
        header.style.boxShadow = "none";
    }
});


/* =========================
   SMOOTH SCROLLING
========================= */

document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* =========================
   SIMPLE FADE-IN ANIMATION ON SCROLL
========================= */

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(".service-box, .card, .about, .contact").forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.6s ease-out";

    observer.observe(el);
});


/* =========================
   FORM SUBMISSION (DEMO ALERT)
========================= */

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value;

    alert(`Thank you ${name}! Your message has been received.`);

    form.reset();
});


/* =========================
   BUTTON GLOW EFFECT ON CLICK
========================= */

document.querySelectorAll(".btn, button").forEach(btn => {
    btn.addEventListener("click", () => {

        btn.style.boxShadow = "0 0 20px #00e5ff";

        setTimeout(() => {
            btn.style.boxShadow = "none";
        }, 300);

    });
});


/* =========================
   TYPEWRITER EFFECT (HERO TITLE)
========================= */

const heroText = document.querySelector(".hero-text h1");

if (heroText) {
    const text = heroText.innerText;
    heroText.innerText = "";

    let i = 0;

    function typeEffect() {
        if (i < text.length) {
            heroText.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeEffect, 60);
        }
    }

    typeEffect();
}
