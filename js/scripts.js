/*!
* Start Bootstrap - Freelancer v7.0.7 (https://startbootstrap.com/theme/freelancer)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
*/
//
// Scripts
//

// ----------------------------------------------------------------------------
// Error handling helpers
// ----------------------------------------------------------------------------

// Log any uncaught error or unhandled promise rejection in one consistent
// format. These only log; they never stop the browser's default handling.
window.addEventListener('error', (event) => {
    if (!event.filename && event.message === 'Script error.') {
        // Browsers hide the details of errors thrown by scripts from other domains
        console.error('[site] Uncaught error in a third-party script (details hidden by the browser).');
        return;
    }
    console.error('[site] Uncaught error:', event.message,
        event.filename ? `(${event.filename}:${event.lineno}:${event.colno})` : '');
});
window.addEventListener('unhandledrejection', (event) => {
    console.error('[site] Unhandled promise rejection:', event.reason);
});

// querySelector that returns null instead of throwing on a bad selector
// or a missing root element.
function safeQuerySelector(selector, root = document) {
    if (!root || typeof root.querySelector !== 'function') {
        console.warn(`[site] safeQuerySelector: invalid root for "${selector}"`);
        return null;
    }
    try {
        return root.querySelector(selector);
    } catch (error) {
        console.warn(`[site] safeQuerySelector: invalid selector "${selector}"`, error);
        return null;
    }
}

// addEventListener that skips (with a warning) when the target is missing.
// Returns true if the listener was attached.
function safeAddEventListener(target, type, handler, options) {
    if (!target || typeof target.addEventListener !== 'function') {
        console.warn(`[site] safeAddEventListener: no target for "${type}" listener`);
        return false;
    }
    try {
        target.addEventListener(type, handler, options);
        return true;
    } catch (error) {
        console.warn(`[site] safeAddEventListener: could not attach "${type}" listener`, error);
        return false;
    }
}

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = safeQuerySelector('#mainNav', document.body);
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar
    navbarShrink();

    // Shrink the navbar when page is scrolled
    safeAddEventListener(document, 'scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    // (skipped with a warning if the Bootstrap script failed to load)
    const mainNav = safeQuerySelector('#mainNav', document.body);
    const hasScrollSpy = typeof bootstrap !== 'undefined' && typeof bootstrap.ScrollSpy === 'function';
    if (mainNav && !hasScrollSpy) {
        console.warn('[site] Bootstrap ScrollSpy is unavailable; nav highlighting is disabled.');
    }
    if (mainNav && hasScrollSpy) {
        try {
            new bootstrap.ScrollSpy(document.body, {
                target: '#mainNav',
                rootMargin: '0px 0px -40%',
            });
        } catch (error) {
            console.warn('[site] Could not start Bootstrap ScrollSpy.', error);
        }
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = safeQuerySelector('.navbar-toggler', document.body);
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        safeAddEventListener(responsiveNavItem, 'click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});
