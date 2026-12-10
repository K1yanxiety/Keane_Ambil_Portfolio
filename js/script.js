// 1. Dark and light mode
const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');
const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('site-nav');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let transitioning = false;

function setTheme(theme, save = false) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    themeButton.setAttribute('aria-checked', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#080808' : '#f8f8f8';
    if (save) {
        try { localStorage.setItem('theme', theme); } catch (error) { /* Storage may be unavailable. */ }
        document.dispatchEvent(new Event('themechange'));
    }
}

// The initial theme is set before CSS loads in index.html.
setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

themeButton.addEventListener('click', function () {
    if (transitioning) return;
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduceMotion.matches) {
        setTheme(nextTheme, true);
        return;
    }
    const rect = themeButton.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    transitioning = true;
    try {
        const transition = document.startViewTransition(() => setTheme(nextTheme, true));
        transition.ready.then(() => root.animate({
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]
        }, {
            duration: 550,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)'
        })).catch(() => {});
        transition.finished.catch(() => {}).finally(() => { transitioning = false; });
    } catch (error) {
        transitioning = false;
        setTheme(nextTheme, true);
    }
});

// 2. Mobile navigation
function setMenu(open) {
    navigation.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuButton.textContent = open ? '×' : '☰';
}

menuButton.addEventListener('click', function () {
    setMenu(!navigation.classList.contains('open'));
});

navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        setMenu(false);
    });
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
        setMenu(false);
        menuButton.focus();
    }
});

// Reset the menu when switching to the desktop layout.
window.matchMedia('(min-width: 900px)').addEventListener('change', function (event) {
    if (event.matches) setMenu(false);
});

// Keep the original navigation usable if JavaScript is disabled.
themeButton.hidden = false;
menuButton.hidden = false;
root.classList.add('js-ready');


// 3. Animated particles (particles.js)
(function () {
    const host = document.getElementById('particles-js');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!host || typeof window.particlesJS !== 'function') return;
    const small = window.innerWidth < 700;
    const dark = () => root.dataset.theme === 'dark';
    const particleColor = () => dark() ? '#f2f2f2' : '#1a1a1a';
    const particleOpacity = () => dark() ? 0.7 : 0.6;
    const lineOpacity = () => dark() ? 0.32 : 0.3;
    const color = particleColor();

    try {
        window.particlesJS('particles-js', {
            particles: {
                number: { value: small ? 38 : 85, density: { enable: true, value_area: 900 } },
                color: { value: color },
                shape: { type: 'circle' },
                opacity: { value: particleOpacity() },
                size: { value: small ? 2.8 : 3.5, random: true },
                line_linked: { enable: true, distance: small ? 110 : 150, color, opacity: lineOpacity(), width: 1 },
                move: { enable: !reducedMotion.matches, speed: 1, out_mode: 'out' }
            },
            interactivity: {
                detect_on: 'window',
                events: { onhover: { enable: !reducedMotion.matches, mode: 'grab' }, onclick: { enable: false }, resize: true },
                modes: { grab: { distance: 170, line_linked: { opacity: 0.6 } } }
            },
            retina_detect: true
        });
    } catch (error) { host.replaceChildren(); return; }

    function getInstance() {
        return (window.pJSDom || []).find(entry => entry.pJS.canvas.el.parentElement === host)?.pJS;
    }

    document.addEventListener('themechange', function () {
        const instance = getInstance();
        if (!instance) return;
        const p = instance.particles;
        const shade = dark() ? 242 : 26;
        const rgb = { r: shade, g: shade, b: shade };
        p.color.value = particleColor();
        p.opacity.value = particleOpacity();
        p.line_linked.color = particleColor();
        p.line_linked.color_rgb_line = rgb;
        p.line_linked.opacity = lineOpacity();
        p.array.forEach(function (particle) {
            particle.color.rgb = rgb;
            particle.opacity = particleOpacity();
        });
        // A static canvas must be redrawn explicitly after a theme change.
        if (!p.move.enable) instance.fn.particlesDraw();
    });

    reducedMotion.addEventListener('change', function (event) {
        const instance = getInstance();
        if (!instance) return;
        // Cancel the old animation loop before starting or drawing a still frame.
        cancelAnimationFrame(instance.tmp.drawAnimFrame);
        instance.particles.move.enable = !event.matches;
        instance.interactivity.events.onhover.enable = !event.matches;
        instance.fn.vendors.draw();
    });
})();

// 4. Interactive dotted portrait (Canvas API)
(function () {
    const canvas = document.querySelector('.dot-portrait');
    const fallback = document.querySelector('.portrait-fallback');
    const data = window.PORTRAIT_DATA;
    if (!canvas || !fallback || !data) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const { cols, rows, ink } = data;
    let points = [], width = 0, height = 0, dpr = 1;
    let targetX = 0, targetY = 0, currentX = 0, currentY = 0, frame = 0;

    function draw() {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = getComputedStyle(root).getPropertyValue('--text').trim();
        for (const point of points) {
            ctx.globalAlpha = point.alpha;
            ctx.beginPath();
            ctx.arc(point.x + currentX * point.depth * 16,
                point.y + currentY * point.depth * 12, point.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function build() {
        const rect = canvas.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        const sx = width / cols, sy = height / rows;
        const step = Math.min(sx, sy);
        points = [];
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                const value = Number(ink[y * cols + x]) / 9;
                if (!value) continue;
                const bulge = 1 - Math.min(1, Math.hypot((x / cols - 0.5) * 1.6, (y / rows - 0.45) * 1.2) * 1.6);
                points.push({
                    x: (x + 0.5) * sx, y: (y + 0.5) * sy,
                    radius: 0.4 + value * step * 0.4,
                    depth: value * 0.7 + bulge * 0.6 - 0.6,
                    alpha: 0.35 + value * 0.65
                });
            }
        }
        draw();
    }

    function animate() {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        draw();
        frame = Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002
            ? requestAnimationFrame(animate) : 0;
    }

    // Keep the original image if canvas initialization fails.
    canvas.hidden = false;
    try { build(); } catch (error) { canvas.hidden = true; return; }
    fallback.hidden = true;
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(build, 150);
    });
    document.addEventListener('themechange', draw);
    window.addEventListener('pointermove', function (event) {
        if (reducedMotion.matches || event.pointerType === 'touch') return;
        const rect = canvas.getBoundingClientRect();
        targetX = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (window.innerWidth / 2)));
        targetY = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (window.innerHeight / 2)));
        if (!frame) frame = requestAnimationFrame(animate);
    }, { passive: true });
    reducedMotion.addEventListener('change', function (event) {
        if (event.matches) {
            cancelAnimationFrame(frame);
            frame = 0;
            targetX = targetY = currentX = currentY = 0;
            draw();
        }
    });
})();

// 5. Keep the copyright year current.
const copyrightYear = document.getElementById('year');
if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();
