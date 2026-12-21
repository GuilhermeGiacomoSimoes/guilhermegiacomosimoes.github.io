// Optional reading preferences. Navigation and content work without JavaScript.
const themeButton = document.querySelector('[data-theme-toggle]');
let theme = 'light';
try { theme = localStorage.getItem('simoes-theme') || theme; } catch { /* Storage may be disabled. */ }
const applyTheme = () => {
    document.documentElement.dataset.theme = theme;
    if (themeButton) {
        themeButton.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
        themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
    document.dispatchEvent(new CustomEvent('site-theme-change', { detail: theme }));
};
applyTheme();
if (themeButton) {
    themeButton.hidden = false;
    themeButton.addEventListener('click', () => {
        theme = theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('simoes-theme', theme); } catch { /* Preference is still applied. */ }
        applyTheme();
    });
}
