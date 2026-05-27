// ===== Contact Constants =====
// Replace these two values once with the real numbers — they propagate everywhere.
const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // e.g. '919876543210' (country code + number, no +)
const HELPLINE_NUMBER = '+91-XXXXXXXXXX';

document.addEventListener('DOMContentLoaded', () => {
    // Replace any wa.me link still containing the placeholder
    document.querySelectorAll('a[href*="wa.me/91XXXXXXXXXX"]').forEach((a) => {
        a.href = a.href.replace('91XXXXXXXXXX', WHATSAPP_NUMBER);
    });
    // Replace any tel: link still containing the placeholder
    document.querySelectorAll('a[href*="+91XXXXXXXXXX"]').forEach((a) => {
        a.href = a.href.replace('+91XXXXXXXXXX', HELPLINE_NUMBER);
    });
});

// Sticky Navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const closeBtn = document.querySelector('.close-btn');
const overlay = document.querySelector('.overlay');

if (hamburger && mobileMenu && closeBtn && overlay) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    const closeMenu = () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
}

// Number Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200; // The lower the slower

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            // Lower inc to slow and higher to fast
            const inc = target / speed;

            // Check if target is reached
            if (count < target) {
                // Add inc to count and output in counter
                counter.innerText = Math.ceil(count + inc);
                // Call function every ms
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };

        updateCount();
    });
};

// Intersection Observer for Counter Animation Trigger
const counterSection = document.querySelector('.impact-numbers');
if (counterSection) {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    observer.observe(counterSection);
}

// Google Translate Initialization
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'hi',
        includedLanguages: 'hi,en,pa,bn,te,ta,mr,gu,kn,ml,or,ur',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
}

// Custom Language Selector — drives the hidden Google Translate combo
document.addEventListener('DOMContentLoaded', () => {
    const selector = document.querySelector('.lang-selector');
    if (!selector) return;

    const trigger = selector.querySelector('.lang-selector__trigger');
    const currentLabel = selector.querySelector('.lang-selector__current');
    const menu = selector.querySelector('.lang-selector__menu');
    const options = menu.querySelectorAll('li[data-lang]');

    const closeMenu = () => {
        selector.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
    };
    const toggleMenu = () => {
        const willOpen = !selector.classList.contains('is-open');
        selector.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
    };

    trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleMenu();
    });

    document.addEventListener('click', (event) => {
        if (!selector.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });

    const setGoogleTransCookie = (langCode) => {
        const value = '/auto/' + langCode;
        const domain = window.location.hostname;
        document.cookie = 'googtrans=' + value + ';path=/';
        if (domain) {
            document.cookie = 'googtrans=' + value + ';path=/;domain=' + domain;
            document.cookie = 'googtrans=' + value + ';path=/;domain=.' + domain;
        }
    };

    const readCurrentLang = () => {
        const match = document.cookie.match(/(?:^|; )googtrans=\/[^/]+\/([^;]+)/);
        return match ? decodeURIComponent(match[1]) : 'hi';
    };

    const syncTriggerToLang = (langCode) => {
        const matching = Array.from(options).find((o) => o.getAttribute('data-lang') === langCode);
        if (!matching) return;
        options.forEach((other) => other.classList.toggle('is-active', other === matching));
        currentLabel.textContent = matching.textContent.trim();
    };
    syncTriggerToLang(readCurrentLang());

    options.forEach((option) => {
        option.addEventListener('click', () => {
            const langCode = option.getAttribute('data-lang');
            closeMenu();
            setGoogleTransCookie(langCode);
            window.location.reload();
        });
    });
});
