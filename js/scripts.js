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

    // Contact form: client-side validation + real submission to Formspree
    const contactForm = document.querySelector('#contactForm');
    if (contactForm) {
        const fields = {
            name: contactForm.querySelector('#name'),
            email: contactForm.querySelector('#email'),
            phone: contactForm.querySelector('#phone'),
            message: contactForm.querySelector('#message'),
        };
        const emailFeedback = contactForm.querySelector('#emailFeedback');
        const submitButton = contactForm.querySelector('#submitButton');
        const submitText = submitButton.querySelector('.submit-text');
        const submitLoading = submitButton.querySelector('.submit-loading');
        const successMessage = contactForm.querySelector('#submitSuccessMessage');
        const errorMessage = contactForm.querySelector('#submitErrorMessage');
        const errorDetail = contactForm.querySelector('#submitErrorDetail');
        const defaultErrorText = errorDetail.textContent;

        const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const PHONE_PATTERN = /^[\d\s\-()+.]+$/;

        // Returns an error message for the field, or '' if it is valid
        const validators = {
            name: (value) => (value ? '' : 'A name is required.'),
            email: (value) => {
                if (!value) return 'An email is required.';
                return EMAIL_PATTERN.test(value) ? '' : 'Please enter a valid email address.';
            },
            phone: (value) => {
                if (!value) return ''; // optional
                const digits = value.replace(/\D/g, '');
                return PHONE_PATTERN.test(value) && digits.length >= 10 && digits.length <= 15
                    ? ''
                    : 'Please enter a valid phone number (at least 10 digits).';
            },
            message: (value) => (value ? '' : 'A message is required.'),
        };

        const validateField = (key) => {
            const input = fields[key];
            const value = input.value.trim();
            const error = validators[key](value);
            if (key === 'email' && error) {
                emailFeedback.textContent = error;
            }
            input.classList.toggle('is-invalid', Boolean(error));
            // Don't mark an empty optional field as "valid"
            input.classList.toggle('is-valid', !error && value !== '');
            input.setAttribute('aria-invalid', error ? 'true' : 'false');
            return !error;
        };

        const validateAll = () => {
            let firstInvalid = null;
            Object.keys(fields).forEach((key) => {
                if (!validateField(key) && !firstInvalid) {
                    firstInvalid = fields[key];
                }
            });
            if (firstInvalid) {
                firstInvalid.focus();
            }
            return !firstInvalid;
        };

        // Validate when leaving a field, then live while the user fixes an error
        Object.keys(fields).forEach((key) => {
            const input = fields[key];
            input.addEventListener('blur', () => {
                if (input.value.trim() || input.classList.contains('is-invalid')) {
                    validateField(key);
                }
            });
            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid')) {
                    validateField(key);
                }
            });
        });

        const setLoading = (isLoading) => {
            submitButton.disabled = isLoading;
            submitButton.setAttribute('aria-busy', isLoading ? 'true' : 'false');
            submitText.classList.toggle('d-none', isLoading);
            submitLoading.classList.toggle('d-none', !isLoading);
        };

        const showError = (detail) => {
            errorDetail.textContent = detail || defaultErrorText;
            errorMessage.classList.remove('d-none');
        };

        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            successMessage.classList.add('d-none');
            errorMessage.classList.add('d-none');

            if (!validateAll()) {
                return;
            }

            // Never pretend to send: refuse until a real Formspree form ID is configured
            if (contactForm.action.includes('FORM_ID')) {
                console.warn('Contact form is not configured: replace FORM_ID in the form action with your Formspree form ID.');
                showError('The contact form is not set up yet. Please reach me on LinkedIn in the meantime.');
                return;
            }

            setLoading(true);
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: { Accept: 'application/json' },
                });

                if (response.ok) {
                    contactForm.reset();
                    Object.values(fields).forEach((input) => {
                        input.classList.remove('is-valid', 'is-invalid');
                        input.removeAttribute('aria-invalid');
                    });
                    successMessage.classList.remove('d-none');
                    return;
                }

                // Formspree returns { errors: [{ message }] } on failure
                let detail = '';
                try {
                    const data = await response.json();
                    if (data && Array.isArray(data.errors)) {
                        detail = data.errors.map((err) => err.message).join(' ');
                    }
                } catch (parseError) {
                    // Non-JSON error body; fall back to the default message
                }
                showError(detail);
            } catch (networkError) {
                console.error('Contact form submission failed:', networkError);
                showError('');
            } finally {
                setLoading(false);
            }
        });
    }

});
