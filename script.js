document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.ads').forEach((logoStrip) => {
        const logos = Array.from(logoStrip.children)
            .filter((child) => child.tagName === 'IMG');
        if (!logos.length) return;

        const track = document.createElement('div');
        track.className = 'ads-track';
        const group = document.createElement('div');
        group.className = 'ads-group';

        logos.forEach((logo) => group.appendChild(logo));
        track.appendChild(group);

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const cloneGroup = group.cloneNode(true);
            cloneGroup.setAttribute('aria-hidden', 'true');
            cloneGroup.querySelectorAll('img').forEach((logo) => {
                logo.alt = '';
            });
            track.appendChild(cloneGroup);
        }

        logoStrip.appendChild(track);
    });

    const carousel = document.querySelector('.Box-One:not(.hew)');
    const backgrounds = [
        'url("images/carousel-1.jpg.jpeg")',
        'url("images/carousel-2.jpg.jpeg")'
    ];
    let currentIndex = 0;

    function setBackground(index) {
        if (!carousel) return;
        currentIndex = (index + backgrounds.length) % backgrounds.length;
        carousel.style.backgroundImage = backgrounds[currentIndex];
    }

    window.changeBackground = function changeBackground(direction) {
        setBackground(currentIndex + direction);
    };

    if (carousel) {
        setBackground(0);

        document.querySelectorAll('.carosel i').forEach((arrow, index) => {
            arrow.setAttribute('role', 'button');
            arrow.setAttribute('tabindex', '0');
            arrow.setAttribute('aria-label', index === 0 ? 'Previous slide' : 'Next slide');

            arrow.addEventListener('click', () => {
                changeBackground(index === 0 ? -1 : 1);
            });

            arrow.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    changeBackground(index === 0 ? -1 : 1);
                }
            });
        });
    }

    function animateOnScroll() {
        document.querySelectorAll('.animate-up, .animate-down, .animate-left, .animate-right')
            .forEach((element) => {
                const bounds = element.getBoundingClientRect();
                if (bounds.top < window.innerHeight && bounds.bottom > 0) {
                    element.style.opacity = '1';
                    element.style.transform = 'translate(0)';
                }
            });
    }

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    const menuBtn = document.querySelector('.hambugar');
    const closeBtn = document.querySelector('.mobile-close');
    const mobileNav = document.querySelector('.Nright');

    function closeMenu() {
        if (menuBtn) menuBtn.classList.remove('is-active');
        if (mobileNav) mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        document.querySelectorAll('.show').forEach((toggle) => {
            toggle.classList.remove('active');
            const link = toggle.querySelector('a');
            if (link) link.setAttribute('aria-expanded', 'false');
        });
    }

    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', () => {
            const isOpen = mobileNav.classList.toggle('active');
            menuBtn.classList.toggle('is-active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    document.querySelectorAll('.show').forEach((toggle) => {
        const link = toggle.querySelector('a');
        if (!link) return;
        const dropdown = toggle.querySelector('.dropdown');

        link.setAttribute('aria-haspopup', 'true');
        link.setAttribute('aria-expanded', 'false');
        if (dropdown) dropdown.setAttribute('role', 'menu');

        link.addEventListener('click', (event) => {
            if (window.innerWidth <= 768) {
                event.preventDefault();
                document.querySelectorAll('.show').forEach((otherToggle) => {
                    if (otherToggle !== toggle) {
                        otherToggle.classList.remove('active');
                        const otherLink = otherToggle.querySelector('a');
                        if (otherLink) otherLink.setAttribute('aria-expanded', 'false');
                    }
                });
                const isOpen = toggle.classList.toggle('active');
                link.setAttribute('aria-expanded', String(isOpen));
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });

    const searchLinks = document.querySelectorAll('.ward');
    if (searchLinks.length) {
        const searchDialog = document.createElement('dialog');
        searchDialog.className = 'site-search';
        searchDialog.setAttribute('aria-labelledby', 'site-search-title');
        searchDialog.innerHTML = `
            <button class="site-search-close" type="button" aria-label="Close search">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <h2 id="site-search-title">Search this site</h2>
            <form class="site-search-form">
                <label class="sr-only" for="site-search-input">Search pages</label>
                <input id="site-search-input" type="search" placeholder="Enter a search term" required>
                <button type="submit">Search</button>
            </form>
            <p class="site-search-status" aria-live="polite"></p>
            <ul class="site-search-results"></ul>
        `;
        document.body.appendChild(searchDialog);

        const searchInput = searchDialog.querySelector('#site-search-input');
        const searchForm = searchDialog.querySelector('.site-search-form');
        const searchStatus = searchDialog.querySelector('.site-search-status');
        const searchResults = searchDialog.querySelector('.site-search-results');
        let siteIndexPromise;

        async function loadSiteIndex() {
            if (!siteIndexPromise) {
                const pages = [
                    'index.html',
                    'about.html',
                    'service.html',
                    'features.html',
                    'pricing.html',
                    'free.html',
                    'team.html',
                    'testimonia.html',
                    'blogGrid.html',
                    'blogDetails.html',
                    'contact.html'
                ];

                siteIndexPromise = Promise.all(pages.map(async (path) => {
                    const response = await fetch(path);
                    if (!response.ok) {
                        throw new Error(`Could not load ${path} for search (${response.status})`);
                    }

                    const markup = await response.text();
                    const page = new DOMParser().parseFromString(markup, 'text/html');
                    page.querySelectorAll('script, style, .navbar, .topnav, .stick, footer, .ads, .Box-One')
                        .forEach((element) => element.remove());

                    return {
                        path,
                        title: page.title || path,
                        text: page.body.textContent.replace(/\s+/g, ' ').trim()
                    };
                })).catch((error) => {
                    siteIndexPromise = null;
                    throw error;
                });
            }

            return siteIndexPromise;
        }

        searchLinks.forEach((link) => {
            link.href = '#site-search';
            link.setAttribute('aria-label', 'Search this site');
            link.addEventListener('click', (event) => {
                event.preventDefault();
                closeMenu();
                searchDialog.showModal();
                searchInput.focus();
            });
        });

        searchDialog.querySelector('.site-search-close').addEventListener('click', () => {
            searchDialog.close();
        });

        searchForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const query = searchInput.value.trim();
            if (!query) return;

            searchResults.replaceChildren();
            searchStatus.textContent = 'Searching pages…';

            try {
                const pages = await loadSiteIndex();
                const normalizedQuery = query.toLocaleLowerCase();
                const matches = pages.flatMap((page) => {
                    const matchIndex = page.text.toLocaleLowerCase().indexOf(normalizedQuery);
                    if (matchIndex === -1) return [];

                    const start = Math.max(0, matchIndex - 55);
                    const end = Math.min(page.text.length, matchIndex + query.length + 100);
                    const snippet = `${start ? '…' : ''}${page.text.slice(start, end)}${end < page.text.length ? '…' : ''}`;
                    return [{ ...page, snippet }];
                });

                searchStatus.textContent = matches.length
                    ? `${matches.length} page${matches.length === 1 ? '' : 's'} found`
                    : `No pages found for "${query}".`;

                matches.forEach((match) => {
                    const item = document.createElement('li');
                    const link = document.createElement('a');
                    const title = document.createElement('strong');
                    const snippet = document.createElement('span');

                    link.href = match.path;
                    title.textContent = match.title;
                    snippet.textContent = match.snippet;
                    link.append(title, snippet);
                    item.appendChild(link);
                    searchResults.appendChild(item);
                });
            } catch (error) {
                console.error('Site search failed:', error);
                searchStatus.textContent = 'Search could not load pages. Please try again.';
            }
        });
    }

    document.querySelectorAll('.btn3, #backToTop').forEach((button) => {
        button.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    const contactForm = document.querySelector('.Contacts form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const fields = Array.from(contactForm.querySelectorAll('input, textarea'));
            let isValid = true;

            contactForm.querySelectorAll('.error-message').forEach((message) => message.remove());
            fields.forEach((field) => {
                field.style.borderColor = '';
                if (!field.value.trim()) {
                    showError(field, 'This field is required');
                    isValid = false;
                }
            });

            const email = contactForm.querySelector('input[type="email"]');
            if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }

            if (isValid) {
                alert('Form submitted successfully!');
                contactForm.reset();
            }
        });
    }
});

function showError(input, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#ff0000';
    errorDiv.style.fontSize = '14px';
    errorDiv.style.marginTop = '5px';
    errorDiv.textContent = message;
    input.style.borderColor = '#ff0000';
    input.parentNode.insertBefore(errorDiv, input.nextSibling);

    input.addEventListener('input', () => {
        errorDiv.remove();
        input.style.borderColor = '';
    }, { once: true });
}
