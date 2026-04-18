document.addEventListener('DOMContentLoaded', () => {

    const fadeElements = document.querySelectorAll('.fade-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        fadeObserver.observe(el);
    });

    const navbar = document.querySelector('.navbar');
    const heroSection = document.getElementById('heroCarousel');

    const navbarObserverOptions = {
        threshold: 0.1
    };

    const navbarObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                navbar.classList.add('hidden');
            } else {
                navbar.classList.remove('hidden');
            }
        });
    }, navbarObserverOptions);

    if (heroSection) {
        navbarObserver.observe(heroSection);
    }

    const swiper = new Swiper('.swiper-container-custom', {
        direction: 'horizontal',
        loop: false,
        slidesPerView: 1,
        spaceBetween: 30,
        breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 40 },
            1024: { slidesPerView: 3, spaceBetween: 50 }
        },
        pagination: { el: '.swiper-pagination', clickable: true },
    });

    const heroSlides = document.querySelectorAll('.hero-bg-layer');
    const heroControls = document.querySelectorAll('#heroControls .control-line');
    const heroThumb = document.getElementById('heroThumb');
    const heroTitle = document.getElementById('heroTitle');
    const heroDesc = document.getElementById('heroDesc');

    let currentHeroSlide = 0;
    let isZoomingIn = true;

    const heroContent = [
        {
            title: "CALVON®",
            desc: "Recupera tu confianza con la fórmula de minoxidil más avanzada del mercado. Resultados reales en menos de 90 días.",
            bg: "assets/images/hero-bg.png"
        },
        {
            title: "CIENCIA®",
            desc: "Fórmulas dermatológicamente testeadas y diseñadas para detener la caída y estimular el crecimiento.",
            bg: "assets/images/hero-scientific.png"
        },
        {
            title: "PREMIUM®",
            desc: "Descubre el estándar de oro en regeneración capilar con Calvon Minoxidil de alta pureza.",
            bg: "assets/images/hero-product.png"
        }
    ];

    function updateHeroSlide(index) {
        const prevSlide = heroSlides[currentHeroSlide];

        heroControls.forEach(c => c.classList.remove('active'));

        currentHeroSlide = index;
        const activeSlide = heroSlides[currentHeroSlide];

        activeSlide.classList.add('active');

        if (isZoomingIn) {
            activeSlide.classList.add('zoom-in');
        } else {
            activeSlide.classList.add('zoom-out');
        }
        isZoomingIn = !isZoomingIn;

        if (prevSlide && prevSlide !== activeSlide) {
            prevSlide.classList.remove('active');
            setTimeout(() => {
                if (!prevSlide.classList.contains('active')) {
                    prevSlide.classList.remove('zoom-in');
                    prevSlide.classList.remove('zoom-out');
                }
            }, 2600);
        }

        heroControls[currentHeroSlide].classList.add('active');

        heroTitle.style.transition = 'opacity 1s ease';
        heroDesc.style.transition = 'opacity 1s ease';
        heroTitle.style.opacity = 0;
        heroDesc.style.opacity = 0;

        setTimeout(() => {
            heroTitle.innerText = heroContent[currentHeroSlide].title;
            heroDesc.innerText = heroContent[currentHeroSlide].desc;
            heroTitle.style.opacity = 1;
            heroDesc.style.opacity = 1;
        }, 800);

        const nextIndex = (currentHeroSlide + 1) % heroContent.length;
        heroThumb.style.backgroundImage = `url('${heroContent[nextIndex].bg}')`;
    }

    updateHeroSlide(0);


    let heroInterval = setInterval(() => {
        let next = (currentHeroSlide + 1) % heroSlides.length;
        updateHeroSlide(next);
    }, 5000);

    function resetAutoCycle() {
        clearInterval(heroInterval);
        heroInterval = setInterval(() => {
            let next = (currentHeroSlide + 1) % heroSlides.length;
            updateHeroSlide(next);
        }, 5000);
    }

    const glassCards = document.querySelectorAll('.glass-card');

    glassCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
    const bgGlow = document.querySelector('.bg-glow');
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        if (bgGlow) {
            bgGlow.style.transform = `translate(calc(-50% + ${x * 40}px), calc(-50% + ${y * 40}px))`;
        }
    });

});
