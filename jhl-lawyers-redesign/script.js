document.addEventListener('DOMContentLoaded', () => {

    // ── Sticky Header ──────────────────────────────────────────────────────────
    const header = document.querySelector('.site-header');

    const handleScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ── Mobile Menu Toggle ─────────────────────────────────────────────────────
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    const closeMenu = () => {
        mainNav.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('active');
        const spans = menuToggle.querySelectorAll('span');
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            closeMenu();
        }
    });

    // Close on nav link click
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // ── Scroll Reveal (IntersectionObserver) ───────────────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ── Contact Form Validation ────────────────────────────────────────────────
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const successBox = document.getElementById('formSuccess');

    const showError = (inputEl, errorId, message) => {
        inputEl.classList.add('is-invalid');
        document.getElementById(errorId).textContent = message;
    };

    const clearError = (inputEl, errorId) => {
        inputEl.classList.remove('is-invalid');
        document.getElementById(errorId).textContent = '';
    };

    // Live clear on input
    fullNameInput.addEventListener('input', () => clearError(fullNameInput, 'fullNameError'));
    emailInput.addEventListener('input', () => clearError(emailInput, 'emailError'));
    messageInput.addEventListener('input', () => clearError(messageInput, 'messageError'));

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        if (!fullNameInput.value.trim()) {
            showError(fullNameInput, 'fullNameError', 'Please enter your full name.');
            valid = false;
        }

        if (!emailInput.value.trim()) {
            showError(emailInput, 'emailError', 'Please enter your email address.');
            valid = false;
        } else if (!validateEmail(emailInput.value.trim())) {
            showError(emailInput, 'emailError', 'Please enter a valid email address.');
            valid = false;
        }

        if (!messageInput.value.trim()) {
            showError(messageInput, 'messageError', 'Please briefly describe your matter.');
            valid = false;
        }

        if (!valid) return;

        // Simulate submission
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';

        setTimeout(() => {
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Enquiry <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>';
            successBox.textContent = '✓ Thank you! Your enquiry has been received. We\'ll be in touch within one business day.';
            successBox.classList.add('visible');
            setTimeout(() => successBox.classList.remove('visible'), 6000);
        }, 1200);
    });
});
