// 1. Dark and light mode
const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');
const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('site-nav');

function setTheme(theme, save = false) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
    themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    document.querySelector('meta[name="theme-color"]').content = dark ? '#080808' : '#f8f8f8';

    if (save) {
        try {
            localStorage.setItem('theme', theme);
        } catch (error) {
            // The toggle still works if browser storage is blocked.
        }
        document.dispatchEvent(new Event('themechange'));
    }
}

let savedTheme = 'light';
try {
    if (localStorage.getItem('theme') === 'dark') savedTheme = 'dark';
} catch (error) {
    // Use light mode when storage is unavailable.
}
setTheme(savedTheme);

themeButton.addEventListener('click', function () {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme, true);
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
