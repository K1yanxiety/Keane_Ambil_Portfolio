// Full-size certificate previews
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
