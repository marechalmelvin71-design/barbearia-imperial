// --- INTRO ---
const introScreen = document.getElementById('intro-screen');
const mainSite = document.getElementById('main-site');
const introBtn = document.getElementById('intro-btn');

function enterSite() {
    introScreen.classList.add('hidden');
    mainSite.classList.add('active');
    triggerScrollAnimations();
}

introBtn.addEventListener('click', enterSite);
introScreen.addEventListener('click', enterSite);

setTimeout(() => { enterSite(); }, 2800);

// --- REVEAL NO SCROLL ---
function triggerScrollAnimations() {
    const cards = document.querySelectorAll('.card, .review-card, .card-diferencial, .item-preco, .box-info');
    cards.forEach(card => card.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
}

// --- PARTÍCULAS NO FUNDO ---
const canvas = document.getElementById('bg-particles');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
const particleCount = 45;

for (let i = 0; i < particleCount; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        color: Math.random() > 0.4 ? 'rgba(229, 9, 20, ' : 'rgba(255, 255, 255, ',
        opacity: Math.random() * 0.6 + 0.2,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -Math.random() * 0.7 - 0.2
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.opacity + ')';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#e50914';
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();