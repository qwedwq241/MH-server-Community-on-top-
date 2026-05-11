// ===== INVITE BUTTON FLOW =====
const joinBtns = document.querySelectorAll('#join-server-btn, #cta-join-btn');
const overlay = document.getElementById('invite-overlay');
const progressBar = document.getElementById('progress-bar');
const statusText = document.getElementById('status-text');

joinBtns.forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', (e) => {
        overlay.classList.remove('hidden');
        setTimeout(() => { progressBar.style.width = '30%'; statusText.innerText = 'Creating Secure Connection...'; }, 500);
        setTimeout(() => { progressBar.style.width = '70%'; statusText.innerText = 'Retrieving Server Data...'; }, 1500);
        setTimeout(() => { progressBar.style.width = '100%'; statusText.innerText = 'Redirecting to Discord...'; }, 2500);
        setTimeout(() => {
            overlay.classList.add('hidden');
            progressBar.style.width = '0%';
            statusText.innerText = 'جارٍ المصادقة مع ديسكورد...';
        }, 3200);
    });
});

// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress) scrollProgress.style.width = (scrollTop / docHeight * 100) + '%';
});

// ===== NAV SCROLL EFFECT =====
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== ACTIVE NAV LINK TRACKING =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

sections.forEach(section => navObserver.observe(section));

// ===== MOBILE MENU =====
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
}

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.style.animationDelay || '0s';
            const ms = parseFloat(delay) * 1000;
            setTimeout(() => entry.target.classList.add('visible'), ms);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ===== ANIMATED COUNTERS =====
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target);
            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) { current = target; clearInterval(timer); }
                el.textContent = current + '+';
            }, 40);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
statNumbers.forEach(el => counterObserver.observe(el));

// ===== CURSOR GLOW =====
const cursorGlow = document.getElementById('cursor-glow');
let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    glowX += (mouseX - glowX) * 0.15;
    glowY += (mouseY - glowY) * 0.15;
    if (cursorGlow) {
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
    }
    requestAnimationFrame(animateCursor);
}
animateCursor();

// ===== CARD MOUSE TRACKING (Radial Hover Glow) =====
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px');
    });
});

// ===== 3D TILT ON GAME CARDS =====
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'all 0.4s cubic-bezier(0.4,0,0.2,1)';
    });
    card.addEventListener('mouseenter', () => { card.style.transition = 'box-shadow 0.4s, border-color 0.4s'; });
});

// ===== PARTICLES =====
const particlesContainer = document.getElementById('particles-container');
if (particlesContainer) {
    for (let i = 0; i < 35; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 4 + 1;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 12 + 8) + 's';
        p.style.animationDelay = (Math.random() * 8) + 's';
        p.style.background = Math.random() > 0.5
            ? 'var(--accent-purple)' : 'var(--accent-cyan)';
        p.style.boxShadow = `0 0 ${size * 3}px currentColor`;
        particlesContainer.appendChild(p);
    }
}

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
