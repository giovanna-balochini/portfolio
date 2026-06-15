const typingTarget = document.querySelector("#typing-text");
const phrases = [
    "Fullstack em formação",
    "Dados/BI • Power BI",
    "React • Angular • Dart • Flutter",
    "IA • Machine Learning • evolução contínua"
];
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function tickTypewriter() {
    if (!typingTarget) {
        return;
    }

    const currentPhrase = phrases[phraseIndex] ?? "";
    const nextText = currentPhrase.slice(0, charIndex);
    typingTarget.textContent = nextText;

    if (!isDeleting) {
        charIndex += 1;
        if (charIndex > currentPhrase.length) {
            isDeleting = true;
            setTimeout(tickTypewriter, 900);
            return;
        }
        setTimeout(tickTypewriter, 40);
        return;
    }

    charIndex -= 1;
    if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tickTypewriter, 350);
        return;
    }
    setTimeout(tickTypewriter, 22);
}

if (typingTarget) {
    if (prefersReducedMotion) {
        typingTarget.textContent = phrases.join(" • ");
    } else {
        tickTypewriter();
    }
}

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-grid .card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        projectCards.forEach((card) => {
            const category = card.dataset.category;
            const shouldShow = selectedFilter === "all" || category === selectedFilter;
            card.classList.toggle("card-hidden", !shouldShow);
        });
    });
});

const revealItems = document.querySelectorAll(".reveal");
if (prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add("active"));
} else {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
}

const toTopButton = document.querySelector(".to-top");

window.addEventListener("scroll", () => {
    if (!toTopButton) {
        return;
    }

    const shouldShow = window.scrollY > 380;
    toTopButton.classList.toggle("visible", shouldShow);
});

toTopButton?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
