// ── CURSOR ──
const cur = document.getElementById('cur'), cur2 = document.getElementById('cur2');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function loop() {
    cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    rx += (mx - rx) * .13; ry += (my - ry) * .13;
    cur2.style.left = rx + 'px'; cur2.style.top = ry + 'px';
    requestAnimationFrame(loop);
})();
document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; cur2.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cur.style.opacity = '1'; cur2.style.opacity = '1'; });

// ── WAVEFORM CANVAS ──
(function () {
    const canvas = document.getElementById('waveCanvas');
    const ctx = canvas.getContext('2d');
    let W, H;
    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = 180; }
    resize();
    window.addEventListener('resize', resize);

    // Multiple wave layers
    const waves = [
        { amp: 28, freq: .018, speed: .018, phase: 0, color: 'rgba(201,123,42,', width: 2 },
        { amp: 18, freq: .025, speed: .024, phase: 2.1, color: 'rgba(232,168,50,', width: 1.2 },
        { amp: 38, freq: .012, speed: .012, phase: 0.7, color: 'rgba(160,80,26,', width: 1.5 },
        { amp: 12, freq: .04, speed: .035, phase: 4.2, color: 'rgba(232,168,50,', width: .7 },
    ];
    let t = 0;
    function draw() {
        ctx.clearRect(0, 0, W, H);
        waves.forEach((w, i) => {
            ctx.beginPath();
            for (let x = 0; x <= W; x += 2) {
                // scroll influence
                const scrollY = window.scrollY;
                const yOff = Math.sin(x * w.freq + t * w.speed + w.phase) * w.amp
                    + Math.sin(x * w.freq * .5 + t * w.speed * .7) * w.amp * .4;
                const y = H * 0.55 + yOff;
                x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            const alpha = .18 + i * .04;
            ctx.strokeStyle = w.color + alpha + ')';
            ctx.lineWidth = w.width;
            ctx.stroke();
        });
        t++;
        requestAnimationFrame(draw);
    }
    draw();
})();

// ── SCROLL REVEAL ──
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: .1 });
document.querySelectorAll('.reveal,.tl-item,.legend-row').forEach(el => io.observe(el));

// ── TIMELINE STAGGER ──
document.querySelectorAll('.tl-item').forEach((el, i) => {
    el.style.transitionDelay = (i * .12) + 's';
});

// ── LEGEND ROW STAGGER ──
document.querySelectorAll('.legend-row').forEach((el, i) => {
    el.style.transitionDelay = (i * .08) + 's';
    el.style.transition = 'opacity .7s, transform .7s, border-color .3s';
});

// ── PARALLAX GUITAR ──
const guitarWrap = document.querySelector('.guitar-wrap');
window.addEventListener('scroll', () => {
    if (guitarWrap) {
        const sy = window.scrollY;
        guitarWrap.style.transform = `translateY(${sy * .22}px)`;
    }
});