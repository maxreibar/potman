/* ==========================================================
   POTMAN JENEVER — JavaScript
   ========================================================== */

(function () {
    'use strict';

    const PRIJS_PER_FLES = 39.95;

    // --- Navbar scroll effect ---
    const navbar = document.getElementById('navbar');

    function updateNavbar() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // --- Mobile menu toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', function () {
            navLinks.classList.toggle('open');
        });

        // Sluit menu bij klik op link
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
            });
        });
    }

    // --- Aantal selector: prijs berekenen ---
    const aantalSelect = document.getElementById('aantal');
    const totaalDisplay = document.getElementById('totaal-display');
    const sidebarAantal = document.getElementById('sidebar-aantal');
    const sidebarTotaal = document.getElementById('sidebar-totaal');

    function formatPrijs(bedrag) {
        return '\u20AC' + bedrag.toFixed(2).replace('.', ',');
    }

    function updateTotaal() {
        var aantal = parseInt(aantalSelect.value, 10);
        var totaal = aantal * PRIJS_PER_FLES;
        var totaalFormatted = formatPrijs(totaal);

        if (totaalDisplay) totaalDisplay.textContent = totaalFormatted;
        if (sidebarAantal) sidebarAantal.textContent = aantal + 'x';
        if (sidebarTotaal) sidebarTotaal.textContent = totaalFormatted;
    }

    if (aantalSelect) {
        aantalSelect.addEventListener('change', updateTotaal);
        updateTotaal();
    }

    // --- Bezorgadres tonen/verbergen ---
    var ophalenSelect = document.getElementById('ophalen');
    var adresGroep = document.getElementById('adres-groep');

    if (ophalenSelect) {
        ophalenSelect.addEventListener('change', function () {
            if (this.value === 'bezorgen') {
                adresGroep.style.display = 'block';
                document.getElementById('adres').setAttribute('required', '');
            } else {
                adresGroep.style.display = 'none';
                document.getElementById('adres').removeAttribute('required');
            }
        });
    }

    // --- Formulier verzenden ---
    var bestelForm = document.getElementById('bestel-form');
    var bestelSucces = document.getElementById('bestel-succes');

    if (bestelForm) {
        bestelForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Leeftijdscheck
            var leeftijdCheck = document.getElementById('leeftijd');
            if (!leeftijdCheck.checked) {
                alert('Je moet bevestigen dat je 18 jaar of ouder bent.');
                return;
            }

            // Verzamel formulierdata
            var formData = new FormData(bestelForm);
            var bestelling = {};
            formData.forEach(function (value, key) {
                bestelling[key] = value;
            });
            bestelling.totaal = parseInt(aantalSelect.value, 10) * PRIJS_PER_FLES;

            // Log bestelling (vervang dit door een echte backend call)
            console.log('Bestelling ontvangen:', bestelling);

            /*
                ==========================================================
                BACKEND INTEGRATIE
                ==========================================================

                Vervang bovenstaande console.log door een fetch() call
                naar je backend / betaalprovider. Bijvoorbeeld met Mollie:

                fetch('/api/bestelling', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(bestelling)
                })
                .then(response => response.json())
                .then(data => {
                    // Redirect naar Mollie betaalpagina
                    window.location.href = data.checkout_url;
                })
                .catch(error => {
                    console.error('Fout bij bestelling:', error);
                    alert('Er ging iets mis. Probeer het opnieuw.');
                });

                ==========================================================
            */

            // Toon succesmelding (tijdelijk zonder backend)
            bestelForm.style.display = 'none';
            document.querySelector('.bestel-sidebar').style.display = 'none';
            bestelSucces.style.display = 'block';

            // Scroll naar succesmelding
            bestelSucces.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // --- Scroll animaties (fade-in) ---
    function initScrollAnimations() {
        var animatedElements = document.querySelectorAll(
            '.section-header, .verhaal-blok, .verhaal-visual, ' +
            '.fles-showcase, .doel-banner, .bestel-form, .sidebar-card'
        );

        animatedElements.forEach(function (el) {
            el.classList.add('fade-in');
        });

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );

        animatedElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    if ('IntersectionObserver' in window) {
        initScrollAnimations();
    }

    // --- Smooth scroll voor anker-links ---
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var offset = navbar.offsetHeight + 20;
                var position = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: position, behavior: 'smooth' });
            }
        });
    });

})();
