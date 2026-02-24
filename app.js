lucide.createIcons();

document.getElementById('year').textContent = new Date().getFullYear();

gsap.registerPlugin(ScrollTrigger);

const initAnimations = () => {
    gsap.utils.toArray('.gs-reveal').forEach((elem) => {
        gsap.fromTo(elem, 
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    });
};

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

let currentLang = 'fr';
let dict = {};

const loadDict = async () => {
    try {
        const res = await fetch('data.json');
        dict = await res.json();
        updateContent();
    } catch (e) {
        console.error('Failed to load dictionary');
    }
};

const updateContent = () => {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[currentLang] && dict[currentLang][key]) {
            el.textContent = dict[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[currentLang] && dict[currentLang][key]) {
            el.setAttribute('placeholder', dict[currentLang][key]);
        }
    });

    document.documentElement.lang = currentLang;
    document.getElementById('langLabel').textContent = currentLang.toUpperCase();
};

document.getElementById('langToggle').addEventListener('click', () => {
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    updateContent();
});

window.addEventListener('DOMContentLoaded', () => {
    loadDict();
    initAnimations();
});
