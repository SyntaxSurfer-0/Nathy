function createFloatingHeart() {
    const heartsContainer = document.getElementById('bgHearts');
    const heart = document.createElement('div');
    heart.className = 'tiny-heart';
    heart.innerHTML = '💕';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createFloatingHeart, 300);

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        item.style.transform = 'scale(1.1) rotate(2deg)';
        setTimeout(() => item.style.transform = 'scale(1)', 300);
    });
});

const surpriseBtn = document.getElementById('surpriseBtn');
const surprise = document.getElementById('surprise');
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
function createParticle() {
    particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * -15 - 5,
        color: `hsl(${Math.random() * 60 + 300}, 70%, 60%)`,
        size: Math.random() * 5 + 3
    });
}
function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.3;
        p.life = (p.life || 1) - 0.02;
        if (p.life > 0) {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        } else particles.splice(i, 1);
    });
    requestAnimationFrame(animateConfetti);
}

surpriseBtn.addEventListener('click', () => {
    surprise.classList.remove('hidden');
    for (let i = 0; i < 100; i++) createParticle();
    setTimeout(() => surprise.classList.add('hidden'), 5000);
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
