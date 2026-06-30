if (typeof Swiper !== 'undefined') {
    new Swiper('.meme-swiper', {
        slidesPerView: 1.15,
        spaceBetween: 20,
        loop: true,
        grabCursor: true,
        pagination: {
            el: '.meme-swiper .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.meme-swiper .swiper-button-next',
            prevEl: '.meme-swiper .swiper-button-prev',
        },
        breakpoints: {
            600: {
                slidesPerView: 2,
                spaceBetween: 24,
            },
            900: {
                slidesPerView: 3,
                spaceBetween: 28,
            },
            1200: {
                slidesPerView: 4,
                spaceBetween: 28,
            },
        },
    });
}

const navToggle = document.getElementById('nav-toggle');
document.querySelectorAll('.nav-menu a').forEach((link) => {
    link.addEventListener('click', () => {
        if (navToggle) navToggle.checked = false;
    });
});

document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
        const el = document.querySelector(btn.dataset.copy);
        if (!el) return;

        try {
            await navigator.clipboard.writeText(el.textContent.trim());
            btn.classList.add('copied');
            btn.setAttribute('aria-label', 'Copied');
            setTimeout(() => {
                btn.classList.remove('copied');
                btn.setAttribute('aria-label', 'Copy contract address');
            }, 2000);
        } catch {

        }
    });
});

