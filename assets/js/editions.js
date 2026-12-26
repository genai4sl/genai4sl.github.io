// Keep the native anchor links functional offline and when JavaScript is disabled.
const navigation = document.querySelector('#nav');
const editions = navigation.querySelector('.editions');
const menuButton = navigation.querySelector('#nav-toggle');
const menu = navigation.querySelector('#nav-menu');
const sectionLinks = [...menu.querySelectorAll('a[href^="#"]')];
const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));
const mobile = window.matchMedia('(max-width: 980px)');

function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.classList.toggle('active', open);
    menu.classList.toggle('nav-open', open);
}

navigation.classList.add('interactive');
menuButton.addEventListener('click', () => {
    editions.open = false;
    setMenu(!menu.classList.contains('nav-open'));
});
editions.addEventListener('toggle', () => {
    if (editions.open) setMenu(false);
});
mobile.addEventListener('change', () => {
    setMenu(false);
    editions.open = false;
});

function closeMenus(event) {
    if (!editions.contains(event.target)) editions.open = false;
    if (!navigation.contains(event.target) || event.target.closest('a')) setMenu(false);
}

document.addEventListener('click', closeMenus);
document.addEventListener('focusin', event => {
    if (!navigation.contains(event.target)) closeMenus(event);
    else if (!editions.contains(event.target)) editions.open = false;
});
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (editions.open) {
        editions.open = false;
        editions.querySelector('summary').focus();
    } else if (menu.classList.contains('nav-open')) {
        setMenu(false);
        menuButton.focus();
    }
});

// Switch the active item as headings cross the sticky navigation.
function highlightSection() {
    const top = navigation.offsetHeight + 40;
    let active = 0;
    sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= top) active = index;
    });
    sectionLinks.forEach((link, index) => {
        link.classList.toggle('active', index === active);
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}
if (sections.length) {
    const observer = new IntersectionObserver(highlightSection, {
        rootMargin: '-100px 0px 0px 0px'
    });
    sections.forEach(section => observer.observe(section));
    window.addEventListener('hashchange', highlightSection);
    highlightSection();
}
