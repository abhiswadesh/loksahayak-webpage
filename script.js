// Sticky Navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// AI Bot Logic
document.addEventListener('DOMContentLoaded', () => {
    const aiBotBtn = document.getElementById('aiBotBtn');
    const aiBotModal = document.getElementById('aiBotModal');
    const closeAiBot = document.getElementById('closeAiBot');
    const aiBotSend = document.getElementById('aiBotSend');
    const aiBotInput = document.getElementById('aiBotInput');
    const aiBotBody = document.getElementById('aiBotBody');

    if (aiBotBtn && aiBotModal) {
        aiBotBtn.addEventListener('click', () => {
            aiBotModal.classList.add('active');
            aiBotBtn.style.display = 'none';
        });

        closeAiBot.addEventListener('click', () => {
            aiBotModal.classList.remove('active');
            aiBotBtn.style.display = 'flex';
        });

        const handleSend = () => {
            const text = aiBotInput.value.trim();
            if (!text) return;

            // Add user message
            const userDiv = document.createElement('div');
            userDiv.className = 'user-msg';
            userDiv.textContent = text;
            aiBotBody.appendChild(userDiv);
            aiBotInput.value = '';

            // Scroll to bottom
            aiBotBody.scrollTop = aiBotBody.scrollHeight;

            // Simulated AI Response
            setTimeout(() => {
                const aiDiv = document.createElement('div');
                aiDiv.className = 'ai-msg';
                aiDiv.textContent = "धन्यवाद! हम आपके सवाल को समझ रहे हैं। अधिक जानकारी के लिए आप हमारे WhatsApp हेल्पलाइन पर भी संपर्क कर सकते हैं।";
                aiBotBody.appendChild(aiDiv);
                aiBotBody.scrollTop = aiBotBody.scrollHeight;
            }, 1000);
        };

        aiBotSend.addEventListener('click', handleSend);
        aiBotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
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
