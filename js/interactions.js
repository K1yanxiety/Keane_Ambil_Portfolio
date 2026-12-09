// 5. Guiding ideas carousel
(function () {
    const carousel = document.querySelector('.carousel');
    if (!carousel) return;
    const row = carousel.querySelector('.carousel-row');
    const slides = Array.from(carousel.querySelectorAll('.slide'));
    if (!row || slides.length < 2) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let paused = reducedMotion.matches;
    let hovered = false;
    let focused = false;
    let timer;

    const controls = document.createElement('div');
    controls.className = 'carousel-controls';
    controls.innerHTML = `
        <button type="button" class="carousel-prev" aria-label="Previous idea">&#8592;</button>
        <span class="carousel-count" aria-hidden="true"></span>
        <button type="button" class="carousel-next" aria-label="Next idea">&#8594;</button>
        <button type="button" class="carousel-pause">Pause</button>
        <span class="sr-only" role="status" aria-live="polite"></span>`;
    row.append(controls);
    const count = controls.querySelector('.carousel-count');
    const pauseButton = controls.querySelector('.carousel-pause');
    const status = controls.querySelector('[role="status"]');

    function showSlide(next, announce = false) {
        index = (next + slides.length) % slides.length;
        slides.forEach(function (slide, i) {
            slide.hidden = i !== index;
        });
        count.textContent = `${index + 1} / ${slides.length}`;
        if (announce) status.textContent = `Idea ${index + 1} of ${slides.length}: ${slides[index].textContent}`;
    }

    function updateTimer() {
        clearInterval(timer);
        pauseButton.textContent = paused ? 'Play' : 'Pause';
        pauseButton.setAttribute('aria-label', paused ? 'Play automatic carousel' : 'Pause automatic carousel');
        if (!paused && !hovered && !focused && !document.hidden) {
            timer = setInterval(function () { showSlide(index + 1); }, 4500);
        }
    }

    function move(step) {
        showSlide(index + step, true);
        updateTimer();
    }

    controls.querySelector('.carousel-prev').addEventListener('click', function () { move(-1); });
    controls.querySelector('.carousel-next').addEventListener('click', function () { move(1); });
    pauseButton.addEventListener('click', function () {
        paused = !paused;
        updateTimer();
    });
    carousel.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
        }
    });
    carousel.addEventListener('mouseenter', function () { hovered = true; updateTimer(); });
    carousel.addEventListener('mouseleave', function () { hovered = false; updateTimer(); });
    carousel.addEventListener('focusin', function () { focused = true; updateTimer(); });
    carousel.addEventListener('focusout', function (event) {
        if (!carousel.contains(event.relatedTarget)) { focused = false; updateTimer(); }
    });
    document.addEventListener('visibilitychange', updateTimer);
    reducedMotion.addEventListener('change', function (event) {
        if (event.matches) paused = true;
        updateTimer();
    });

    carousel.classList.add('carousel-ready');
    showSlide(0);
    updateTimer();
})();

// 6. Full-size certificate previews
(function () {
    const links = document.querySelectorAll('.cert-open');
    if (!links.length || typeof HTMLDialogElement === 'undefined' ||
        typeof HTMLDialogElement.prototype.showModal !== 'function') return;

    const dialog = document.createElement('dialog');
    dialog.className = 'cert-dialog';
    dialog.setAttribute('aria-labelledby', 'cert-preview-title');
    dialog.innerHTML = `
        <div class="cert-preview">
            <div class="cert-preview-header">
                <h2 id="cert-preview-title">Certificate preview</h2>
                <button type="button" class="cert-close" aria-label="Close certificate preview">&#215;</button>
            </div>
            <img class="cert-full" alt="">
            <a class="link cert-original" target="_blank" rel="noopener">Open original image</a>
        </div>`;
    document.body.append(dialog);

    const image = dialog.querySelector('.cert-full');
    const title = dialog.querySelector('h2');
    const original = dialog.querySelector('.cert-original');
    const closeButton = dialog.querySelector('.cert-close');
    let opener;

    links.forEach(function (link) {
        link.addEventListener('click', function (event) {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
            const thumbnail = link.querySelector('img');
            const heading = link.closest('.cert')?.querySelector('h3');
            image.src = link.href;
            image.alt = thumbnail ? thumbnail.alt : 'Certificate';
            title.textContent = heading ? heading.textContent : 'Certificate preview';
            original.href = link.href;
            try { dialog.showModal(); } catch (error) { return; }
            event.preventDefault();
            opener = link;
            closeButton.focus();
        });
    });
    closeButton.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
        image.removeAttribute('src');
        if (opener) opener.focus({ preventScroll: true });
    });
})();
