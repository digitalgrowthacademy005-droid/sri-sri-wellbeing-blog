
document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".blog-hero");

    if (!hero) return;


    /* =================================
       SCROLL REVEAL ANIMATION
    ================================= */

    const revealElements = hero.querySelectorAll(
        ".hero-highlight, .hero-blog-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("hero-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        revealElements.forEach(function (element, index) {

            element.classList.add("hero-reveal");

            element.style.transitionDelay = (index % 3) * 100 + "ms";

            observer.observe(element);

        });

    }


    /* =================================
       SMOOTH SCROLL FOR FEATURE CARDS
    ================================= */

    const featureCards = hero.querySelectorAll(
        '.hero-blog-card[href^="#"]'
    );

    featureCards.forEach(function (card) {

        card.addEventListener("click", function (event) {

            const targetId = card.getAttribute("href");

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


});











document.addEventListener("DOMContentLoaded", function () {

    const viewport = document.getElementById("blogViewport");
    const track = document.getElementById("blogTrack");
    const prevBtn = document.getElementById("blogPrev");
    const nextBtn = document.getElementById("blogNext");

    if (!viewport || !track || !prevBtn || !nextBtn) {
        return;
    }

    const cards = Array.from(track.querySelectorAll(".blog-card"));

    if (cards.length === 0) {
        return;
    }

    let currentIndex = 0;

    // Number of visible cards based on screen width
    function getVisibleCards() {

        if (window.innerWidth <= 480) {
            return 1;
        }

        if (window.innerWidth <= 900) {
            return 2;
        }

        return 3;
    }

    // Calculate slider movement
    function updateSlider() {

        const visibleCards = getVisibleCards();

        const maxIndex = Math.max(
            0,
            cards.length - visibleCards
        );

        currentIndex = Math.min(currentIndex, maxIndex);

        const cardHeight = cards[0].getBoundingClientRect().height;

        const trackStyles = window.getComputedStyle(track);

        const gap = parseFloat(trackStyles.rowGap) ||
                    parseFloat(trackStyles.gap) || 0;

        const moveDistance = currentIndex * (cardHeight + gap);

        track.style.transform = `translateY(-${moveDistance}px)`;

        // Button states
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;
    }

    // Next button
    nextBtn.addEventListener("click", function () {

        const maxIndex = Math.max(
            0,
            cards.length - getVisibleCards()
        );

        if (currentIndex < maxIndex) {

            currentIndex = Math.min(
                currentIndex + getVisibleCards(),
                maxIndex
            );

            updateSlider();
        }

    });

    // Previous button
    prevBtn.addEventListener("click", function () {

        if (currentIndex > 0) {

            currentIndex = Math.max(
                currentIndex - getVisibleCards(),
                0
            );

            updateSlider();
        }

    });

    // Update when screen size changes
    window.addEventListener("resize", updateSlider);

    // Initial setup
    updateSlider();

});