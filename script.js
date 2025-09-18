document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const langFromURL = params.get('lang');
    const userLang = langFromURL || localStorage.getItem('language') || 'ko';
    changeLanguage(userLang);
});

function changeLanguage(lang) {
    // Store selected language
    localStorage.setItem('language', lang);

    // Hide all language-specific elements
    document.body.querySelectorAll('[lang]').forEach(el => {
        el.style.display = 'none';
    });

    // Show elements for the selected language
    document.body.querySelectorAll(`[lang="${lang}"]`).forEach(el => {
        el.style.display = 'block';
    });

    // Show privacy link for the selected language
    const privacyLinks = {
        ko: 'privacy-link-ko',
        en: 'privacy-link-en',
        ja: 'privacy-link-ja',
        zh: 'privacy-link-zh'
    };
    Object.values(privacyLinks).forEach(id => {
        const link = document.getElementById(id);
        if (link) link.style.display = 'none';
    });
    const activeLink = document.getElementById(privacyLinks[lang]);
    if (activeLink) activeLink.style.display = 'inline';


    // Update active state on buttons
    document.querySelectorAll('.language-selector button').forEach(btn => {
        if (btn.getAttribute('onclick') === `changeLanguage('${lang}')`) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Set html lang attribute
    document.documentElement.lang = lang;
}
