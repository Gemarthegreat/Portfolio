/* ==========================================================================
   Portfolio interactivity - vanilla JavaScript, no dependencies
   1. Mobile navigation toggle
   2. Smooth scrolling + active link highlighting
   3. Light / dark theme toggle (persisted)
   4. Project filter
   5. Scroll reveal
   6. Footer year
   ========================================================================== */
(function () {
    'use strict';

    var root = document.documentElement;
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Mobile navigation ---------- */
    var menuToggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('site-nav');

    function setMenu(open) {
        if (!menuToggle || !nav) return;
        nav.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function () {
            setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
        });

        // Close after choosing a link
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });

        // Close with Escape and return focus to the button
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                setMenu(false);
                menuToggle.focus();
            }
        });

        // Reset when the viewport grows to the desktop layout
        window.matchMedia('(min-width: 900px)').addEventListener('change', function (e) {
            if (e.matches) setMenu(false);
        });
    }

    /* ---------- 2. Smooth scrolling + active link ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            var id = link.getAttribute('href');
            if (id.length < 2) return;
            var target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
            history.pushState(null, '', id);
        });
    });

    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
    var sections = navLinks
        .map(function (a) { return document.querySelector(a.getAttribute('href')); })
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (a) {
                    var active = a.getAttribute('href') === '#' + entry.target.id;
                    a.classList.toggle('is-active', active);
                    if (active) a.setAttribute('aria-current', 'true');
                    else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach(function (s) { spy.observe(s); });
    }

    /* ---------- 3. Theme toggle ---------- */
    var themeToggle = document.getElementById('theme-toggle');

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (themeToggle) {
            var dark = theme === 'dark';
            themeToggle.setAttribute('aria-pressed', String(dark));
            themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
        }
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#161615' : '#fbfbfa');
    }

    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch (err) { /* storage unavailable */ }
        });
    }

    /* ---------- 4. Project filter ---------- */
    var filterButtons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.project-card');
    var emptyState = document.getElementById('empty-state');

    function filterProjects(category) {
        var visible = 0;
        cards.forEach(function (card) {
            var categories = (card.getAttribute('data-category') || '').split(' ');
            var show = category === 'all' || categories.indexOf(category) !== -1;
            card.hidden = !show;
            if (show) {
                visible += 1;
                // Make sure newly shown cards are not stuck in the pre-reveal state
                card.classList.add('is-visible');
            }
        });
        if (emptyState) emptyState.hidden = visible !== 0;
    }

    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterButtons.forEach(function (b) {
                var on = b === btn;
                b.classList.toggle('is-active', on);
                b.setAttribute('aria-pressed', String(on));
            });
            filterProjects(btn.getAttribute('data-filter'));
        });
    });

    /* ---------- 5. Scroll reveal ---------- */
    var revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        var io = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- 6. Footer year ---------- */
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
})();