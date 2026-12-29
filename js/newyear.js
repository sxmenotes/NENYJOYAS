// ==========================================================================
// JOYAS NENY — EDICIÓN AÑO NUEVO 2027 MODULAR (ARCHIVO 100% TEMPORAL Y AISLADO)
// ==========================================================================
// Para revertir cuando termine la temporada de Año Nuevo:
//   1. Cambiar NEW_YEAR_SEASON_ACTIVE = false, o bien:
//   2. En index.html y catalogo.html eliminar los bloques comentados con
//      [INICIO EDICIÓN AÑO NUEVO 2027 — TEMPORAL] ... [FIN EDICIÓN AÑO NUEVO 2027 — TEMPORAL]
//      y quitar la clase "theme-newyear" de <body>.
//   3. Eliminar css/newyear.css, js/newyear.js e img/newyear-2027-popup.webp.
// Ningún otro archivo JS o CSS base contiene código de Año Nuevo.
// ==========================================================================

const NEW_YEAR_SEASON_ACTIVE = true;

(function initNewYearDecorations() {
    function setup() {
        if (!NEW_YEAR_SEASON_ACTIVE) {
            if (document.body) document.body.classList.remove('theme-newyear');
            return;
        }
        if (!document.body || !document.body.classList.contains('theme-newyear')) return;

        injectTopRibbon();
        injectNewYearGreetingPopup(); // Antes de decorar logos para que el logo del pop-up reciba su destello
        decorateLogosWithNewYearCrest();
        injectHangingPendants();
        injectHeroPillToast();
        upgradeHeroFloatingIcons();
        injectGratitudSparkles();
        injectNewYearDividers();
        injectStarlightFringe();
        initHeroFireworks();
        initCelebrationCanvas();
    }

    // 1. Cinta metálica superior Oro Champán & Medianoche
    function injectTopRibbon() {
        if (document.querySelector('.ny-top-ribbon')) return;
        const ribbon = document.createElement('div');
        ribbon.className = 'ny-top-ribbon';
        ribbon.setAttribute('aria-hidden', 'true');
        document.body.prepend(ribbon);
    }

    // 2. Pop-up de Bienvenida Año Nuevo 2027 en index.html (no interfiere con catalogo.html)
    function injectNewYearGreetingPopup() {
        if (document.getElementById('catalogCampaignPopup')) return;
        if (document.getElementById('nyGreetingPopup')) return;

        const popup = document.createElement('div');
        popup.id = 'nyGreetingPopup';
        popup.className = 'ny-popup';
        popup.setAttribute('role', 'dialog');
        popup.setAttribute('aria-modal', 'true');
        popup.setAttribute('aria-label', 'Saludo de Feliz Año Nuevo 2027 de Joyería y Relojería Neny');
        popup.setAttribute('aria-hidden', 'true');

        popup.innerHTML = `
            <div id="nyGreetingCard" class="ny-popup__card">
                <div class="ny-popup__ribbon" aria-hidden="true"></div>
                <div class="ny-popup__filigree" aria-hidden="true"></div>

                <button type="button" id="closeNyPopupBtn" class="ny-popup__close" aria-label="Cerrar saludo de Año Nuevo">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>

                <div class="ny-popup__logo-box">
                    <img src="img/joyas-neny-logo.png?v=3.1.0" alt="Joyería y Relojería Neny" class="ny-popup__logo" />
                </div>

                <span class="ny-popup__badge">
                    <span aria-hidden="true">&#10022;</span> Edición Año Nuevo
                </span>

                <h3 class="ny-popup__title">
                    Desde Joyería y Relojería Neny les deseamos unas muy felices fiestas
                </h3>

                <p class="ny-popup__subtitle">
                    Que este nuevo año brille con recuerdos inolvidables junto a quienes más quieres.
                </p>

                <div class="ny-popup__poster-wrap">
                    <img id="nyGreetingPoster"
                         src="img/newyear-2027-popup.webp?v=1.0.1"
                         alt="Feliz Año Nuevo — Relojería y Joyería Neny"
                         class="ny-popup__poster"
                         loading="eager"
                         decoding="async" />
                </div>

                <button type="button" id="nyPopupActionBtn" class="ny-popup__cta">
                    <span aria-hidden="true">&#10022;</span>
                    <span>Explorar Joyas y Relojes para Regalar</span>
                </button>

                <a href="catalogo.html" class="ny-popup__sublink">
                    Ir directo al catálogo Festina &rarr;
                </a>
            </div>
        `;

        document.body.appendChild(popup);

        const closeBtn = document.getElementById('closeNyPopupBtn');
        const actionBtn = document.getElementById('nyPopupActionBtn');

        const closePopup = () => {
            if (!popup.classList.contains('is-open')) return;
            popup.classList.remove('is-open');
            popup.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        setTimeout(() => {
            popup.setAttribute('aria-hidden', 'false');
            popup.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }, 260);

        if (closeBtn) closeBtn.addEventListener('click', closePopup);

        if (actionBtn) {
            actionBtn.addEventListener('click', () => {
                closePopup();
                const joyeria = document.getElementById('joyeria');
                if (joyeria) {
                    setTimeout(() => joyeria.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
                }
            });
        }

        popup.addEventListener('click', (e) => {
            if (e.target === popup) closePopup();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && popup.classList.contains('is-open')) {
                closePopup();
            }
        });
    }

    // 3. Destello Estelar Dorado de Gala sobre el Diamante de los Logotipos Joyas Neny
    function createNewYearCrestSVG() {
        return `
            <svg class="logo-ny-crest" viewBox="0 0 110 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <linearGradient id="nyGoldGrad" x1="12" y1="68" x2="95" y2="10" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#A67C1E"/>
                        <stop offset="48%" stop-color="#F5D77F"/>
                        <stop offset="100%" stop-color="#D4AF37"/>
                    </linearGradient>
                </defs>
                <!-- Estrella polar principal de 4 puntas estilo alta joyería -->
                <path d="M52 4 L57.2 24.8 L78 30 L57.2 35.2 L52 56 L46.8 35.2 L26 30 L46.8 24.8 Z" fill="url(#nyGoldGrad)"/>
                <!-- Rayos diagonales finos de fuegos artificiales -->
                <line x1="37" y1="15" x2="67" y2="45" stroke="#FEF3C7" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="67" y1="15" x2="37" y2="45" stroke="#FEF3C7" stroke-width="1.6" stroke-linecap="round"/>
                <circle cx="52" cy="30" r="3.6" fill="#FFFFFF"/>
                <!-- Micro-destellos laterales de champán -->
                <path d="M86 10 L88.2 17.8 L96 20 L88.2 22.2 L86 30 L83.8 22.2 L76 20 L83.8 17.8 Z" fill="#F5D77F"/>
                <circle cx="22" cy="44" r="2.5" fill="#F5D77F"/>
                <circle cx="92" cy="42" r="2" fill="#FEF3C7"/>
            </svg>
        `;
    }

    function decorateLogosWithNewYearCrest() {
        const logoImgs = document.querySelectorAll('img[src*="joyas-neny-logo"]');
        logoImgs.forEach((img) => {
            if (img.closest('.logo-ny-wrap')) return;
            const parent = img.parentNode;
            if (!parent) return;

            const wrap = document.createElement('span');
            wrap.className = 'logo-ny-wrap';
            parent.insertBefore(wrap, img);
            wrap.appendChild(img);
            wrap.insertAdjacentHTML('beforeend', createNewYearCrestSVG());
        });
    }

    // 4. Pendientes colgantes de gala (estrellas de 8 puntas, gotas de diamante y medallón 2027)
    function buildHangingPendantHTML(type, len, delayClass, hideOnSmall) {
        const hideCls = hideOnSmall ? 'ny-pendant-item--hide-sm' : '';
        const gradId = `nyThread_${type}_${len}`;
        const threadDef = `
            <defs>
                <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="${len}" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.14"/>
                    <stop offset="65%" stop-color="#D4AF37" stop-opacity="0.28"/>
                    <stop offset="100%" stop-color="#D4AF37" stop-opacity="0.82"/>
                </linearGradient>
            </defs>
        `;
        if (type === 'starburst') {
            return `
                <svg class="ny-pendant-item ${delayClass} ${hideCls}" width="30" height="${len + 32}" viewBox="0 0 30 ${len + 32}" fill="none">
                    ${threadDef}
                    <line x1="15" y1="0" x2="15" y2="${len}" stroke="url(#${gradId})" stroke-width="1.15"/>
                    <path d="M15 ${len} L17.8 ${len + 10.2} L28 ${len + 13} L17.8 ${len + 15.8} L15 ${len + 26} L12.2 ${len + 15.8} L2 ${len + 13} L12.2 ${len + 10.2} Z" fill="#D4AF37"/>
                    <line x1="7" y1="${len + 5}" x2="23" y2="${len + 21}" stroke="#F5D77F" stroke-width="1.1"/>
                    <line x1="23" y1="${len + 5}" x2="7" y2="${len + 21}" stroke="#F5D77F" stroke-width="1.1"/>
                    <circle cx="15" cy="${len + 13}" r="2.4" fill="#FEF3C7"/>
                </svg>
            `;
        }
        if (type === 'medallion2027') {
            return `
                <svg class="ny-pendant-item ${delayClass} ${hideCls}" width="42" height="${len + 44}" viewBox="0 0 42 ${len + 44}" fill="none">
                    ${threadDef}
                    <line x1="21" y1="0" x2="21" y2="${len}" stroke="url(#${gradId})" stroke-width="1.2"/>
                    <circle cx="21" cy="${len + 19}" r="16.5" fill="#0B193D" stroke="#D4AF37" stroke-width="1.6"/>
                    <circle cx="21" cy="${len + 19}" r="13.2" stroke="#F5D77F" stroke-width="0.7" stroke-dasharray="2 2"/>
                    <text x="21" y="${len + 22.5}" text-anchor="middle" fill="#F5D77F" font-family="Georgia, serif" font-size="9.5" font-weight="700" letter-spacing="0.5">2027</text>
                </svg>
            `;
        }
        // Gota de diamante dorado
        return `
            <svg class="ny-pendant-item ${delayClass} ${hideCls}" width="28" height="${len + 34}" viewBox="0 0 28 ${len + 34}" fill="none">
                ${threadDef}
                <line x1="14" y1="0" x2="14" y2="${len}" stroke="url(#${gradId})" stroke-width="1.15"/>
                <path d="M14 ${len} L23 ${len + 13} L14 ${len + 28} L5 ${len + 13} Z" fill="#F5D77F" stroke="#B8891E" stroke-width="1.1"/>
                <path d="M14 ${len + 3} L19.5 ${len + 13} L14 ${len + 23} L8.5 ${len + 13} Z" fill="#FEF3C7" opacity="0.65"/>
            </svg>
        `;
    }

    function injectHangingPendants() {
        const heroBg = document.getElementById('hero-animated-bg');
        const targetHero = heroBg ? heroBg.parentElement : document.querySelector('main > div');
        if (!targetHero || targetHero.querySelector('.ny-hanging-pendants')) return;

        const container = document.createElement('div');
        container.className = 'ny-hanging-pendants';
        container.setAttribute('aria-hidden', 'true');
        container.innerHTML = `
            <div class="ny-pendant-cluster ny-pendant-cluster--left">
                ${buildHangingPendantHTML('starburst', 92, '', false)}
                ${buildHangingPendantHTML('diamond', 118, 'ny-pendant-item--delay-1', true)}
                ${buildHangingPendantHTML('medallion2027', 102, 'ny-pendant-item--delay-2', true)}
            </div>
            <div class="ny-pendant-cluster ny-pendant-cluster--right">
                ${buildHangingPendantHTML('diamond', 116, 'ny-pendant-item--delay-2', true)}
                ${buildHangingPendantHTML('starburst', 98, 'ny-pendant-item--delay-1', false)}
                ${buildHangingPendantHTML('medallion2027', 86, '', false)}
            </div>
        `;
        targetHero.prepend(container);
    }

    // 5. Enriquecer siluetas flotantes del Hero con motivos de Año Nuevo (copas de brindis, reloj a las 12, fuegos artificiales)
    function upgradeHeroFloatingIcons() {
        const heroBg = document.getElementById('hero-animated-bg');
        if (!heroBg) return;

        const nySvgs = [
            // Copas de champán brindando
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M8 3h4l-1 7a2.5 2.5 0 01-2.5 2.2A2.5 2.5 0 016 9.5L8 3z"/><path d="M16 3h-4l1 7a2.5 2.5 0 002.5 2.2A2.5 2.5 0 0018 9.5L16 3z"/><path d="M8.5 12.2L7 19m-2 0h4"/><path d="M15.5 12.2L17 19m-2 0h4"/><path d="M12 1.5v1.2"/></svg>`,
            // Destello de fuego artificial de gala
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M12 2v4m0 12v4M2 12h4m12 0h4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M19.07 4.93l-2.83 2.83M7.76 16.24l-2.83 2.83"/><circle cx="12" cy="12" r="2"/></svg>`,
            // Reloj marcando medianoche (12:00)
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l1.5-2.5"/><path d="M10 2h4"/><path d="M12 2v3"/></svg>`
        ];
        const nyColors = [
            'rgba(22, 44, 109, 0.34)',
            'rgba(184, 137, 30, 0.44)',
            'rgba(212, 175, 55, 0.46)',
            'rgba(15, 32, 75, 0.32)'
        ];

        const icons = heroBg.querySelectorAll('.anime-floating-icon');
        icons.forEach((iconEl, idx) => {
            iconEl.style.color = nyColors[idx % nyColors.length];
            if (idx % 2 === 1) {
                iconEl.innerHTML = nySvgs[(idx >> 1) % nySvgs.length];
            }
        });
    }

    // 6. Emblema de brindis dorado en la píldora superior del Hero
    function injectHeroPillToast() {
        const heroPill = document.querySelector('.anime-hero-text > span');
        if (!heroPill) return;
        heroPill.classList.add('ny-hero-pill');
        if (heroPill.querySelector('.ny-inline-toast')) return;

        const toastSpan = document.createElement('span');
        toastSpan.className = 'ny-inline-toast';
        toastSpan.setAttribute('aria-hidden', 'true');
        toastSpan.innerHTML = `
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" fill="#D4AF37"/>
                <circle cx="12" cy="12" r="2.2" fill="#FEF3C7"/>
            </svg>
        `;
        heroPill.prepend(toastSpan);
    }

    // 7. Filigranas doradas de celebración en tarjeta "14 Años de Gratitud"
    function injectGratitudSparkles() {
        const heroCta = document.querySelector('.anime-hero-text a[href="catalogo.html"]');
        if (heroCta) heroCta.classList.add('ny-hero-cta');

        const nosotros = document.getElementById('nosotros');
        if (!nosotros) return;
        const gratitudCard = nosotros.querySelector('.rounded-3xl.text-center.overflow-hidden');
        if (!gratitudCard || gratitudCard.querySelector('.ny-corner-spark')) return;

        gratitudCard.classList.add('ny-gratitud-card');
        const cornerSVG = (cls) => `
            <svg class="ny-corner-spark ${cls}" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                <path d="M58 10 L61.2 21.8 L73 25 L61.2 28.2 L58 40 L54.8 28.2 L43 25 L54.8 21.8 Z" fill="#D4AF37"/>
                <path d="M36 8 L37.5 13.5 L43 15 L37.5 16.5 L36 22 L34.5 16.5 L29 15 L34.5 13.5 Z" fill="#F5D77F"/>
                <circle cx="66" cy="46" r="2.5" fill="#D4AF37"/>
                <path d="M22 6 C46 6, 70 28, 72 56" stroke="#D4AF37" stroke-width="1.1" stroke-dasharray="2.5 3" opacity="0.65"/>
            </svg>
        `;
        gratitudCard.insertAdjacentHTML('beforeend', cornerSVG('ny-corner-spark--tr') + cornerSVG('ny-corner-spark--bl'));
    }

    // 8. Divisores editoriales "✦ 2027 ✦" entre secciones
    function injectNewYearDividers() {
        ['joyeria', 'testimonios'].forEach((secId) => {
            const sec = document.getElementById(secId);
            if (!sec || (sec.previousElementSibling && sec.previousElementSibling.classList && sec.previousElementSibling.classList.contains('ny-divider-band'))) {
                return;
            }
            const band = document.createElement('div');
            band.className = 'ny-divider-band bg-white py-2';
            band.setAttribute('aria-hidden', 'true');
            band.innerHTML = `
                <div class="ny-divider">
                    <span class="ny-divider__line"></span>
                    <span class="ny-divider__year">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" fill="#D4AF37"/>
                        </svg>
                        2027
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" fill="#D4AF37"/>
                        </svg>
                    </span>
                    <span class="ny-divider__line"></span>
                </div>
            `;
            sec.parentNode.insertBefore(band, sec);
        });
    }

    // 9. Friso de destellos estelares dorados en #relojeria y <footer>
    function injectStarlightFringe() {
        const targets = [document.getElementById('relojeria'), document.querySelector('footer')];
        const starColors = ['#F5D77F', '#FEF3C7', '#D4AF37', '#FDE68A'];
        let starsMarkup = '';
        const count = 24;

        for (let i = 0; i < count; i++) {
            const x = ((i + 0.5) / count) * 1200;
            const dropH = 8 + (i % 3) * 6;
            const color = starColors[i % starColors.length];
            const cls = `ny-star-node ny-star-node--${(i % 4) + 1}`;
            starsMarkup += `
                <line x1="${x}" y1="0" x2="${x}" y2="${dropH}" stroke="rgba(212,175,55,0.42)" stroke-width="1"/>
                <path class="${cls}" d="M${x} ${dropH} L${x + 1.8} ${dropH + 4.2} L${x + 6} ${dropH + 6} L${x + 1.8} ${dropH + 7.8} L${x} ${dropH + 12} L${x - 1.8} ${dropH + 7.8} L${x - 6} ${dropH + 6} L${x - 1.8} ${dropH + 4.2} Z" fill="${color}"/>
            `;
        }

        targets.forEach((el) => {
            if (!el || el.querySelector('.ny-starlight-fringe')) return;
            const fringe = document.createElement('div');
            fringe.className = 'ny-starlight-fringe';
            fringe.setAttribute('aria-hidden', 'true');
            fringe.innerHTML = `
                <svg viewBox="0 0 1200 32" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="0" y1="1" x2="1200" y2="1" stroke="rgba(212,175,55,0.5)" stroke-width="1.2"/>
                    ${starsMarkup}
                </svg>
            `;
            el.prepend(fringe);
        });
    }

    // 10. Fuegos Artificiales Decorativos en el Hero (cohetes ascendentes + crisantemos dorados y azul real)
    function initHeroFireworks() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const heroBg = document.getElementById('hero-animated-bg');
        const heroSection = heroBg ? heroBg.parentElement : null;
        if (!heroSection || document.getElementById('nyHeroFireworksCanvas')) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'nyHeroFireworksCanvas';
        canvas.setAttribute('aria-hidden', 'true');
        heroSection.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = heroSection.clientWidth || window.innerWidth;
        let height = heroSection.clientHeight || window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resize() {
            width = heroSection.clientWidth || window.innerWidth;
            height = heroSection.clientHeight || window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resize();
        window.addEventListener('resize', resize, { passive: true });

        // Paletas de alta visibilidad sobre el fondo marfil (#FDFBF7) armonizadas con Joyas Neny
        const palettes = [
            { primary: '196, 145, 26', secondary: '212, 175, 55', tip: '161, 110, 12' },   // Oro Imperial & Champán
            { primary: '22, 44, 109', secondary: '196, 145, 26', tip: '37, 70, 158' },    // Azul Real Neny & Oro
            { primary: '180, 118, 18', secondary: '22, 44, 109', tip: '212, 175, 55' }    // Ámbar Dorado & Zafiro
        ];

        const rockets = [];
        const sparks = [];
        const flashes = [];
        let launchSide = 0;

        function pickBurstTarget() {
            const isMobile = width < 640;
            const isLeft = (launchSide % 2) === 0;
            launchSide++;
            if (isMobile) {
                const tx = isLeft
                    ? width * (0.14 + Math.random() * 0.16)
                    : width * (0.70 + Math.random() * 0.16);
                const ty = height * (0.14 + Math.random() * 0.13);
                return { tx, ty };
            }
            // En escritorio, flancos abiertos izquierdo y derecho enmarcando el titular del Hero
            const tx = isLeft
                ? width * (0.09 + Math.random() * 0.15)
                : width * (0.76 + Math.random() * 0.15);
            const ty = height * (0.20 + Math.random() * 0.26);
            return { tx, ty };
        }

        function explodeFirework(x, y, palette) {
            flashes.push({ x, y, r: 5, maxR: width < 640 ? 40 : 58, alpha: 0.38, color: palette.primary });

            const outerCount = width < 640 ? 26 : 38;
            const innerCount = width < 640 ? 12 : 18;
            const baseScale = width < 640 ? 0.88 : 1.22;

            // Anillo exterior tipo crisantemo/sauce con estelas curvas elegantes
            for (let i = 0; i < outerCount; i++) {
                const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.1;
                const speed = (2.6 + Math.random() * 1.55) * baseScale;
                sparks.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    drag: 0.966,
                    gravity: 0.038,
                    life: 0,
                    maxLife: 58 + Math.floor(Math.random() * 22),
                    width: 1.85 + Math.random() * 0.75,
                    rgb: i % 3 === 0 ? palette.secondary : palette.primary,
                    tipRgb: palette.tip,
                    twinkle: i % 2 === 0,
                    trail: [{ x, y }]
                });
            }

            // Corona interior delicada
            for (let j = 0; j < innerCount; j++) {
                const angle = (Math.PI * 2 * j) / innerCount + 0.18;
                const speed = (1.15 + Math.random() * 0.75) * baseScale;
                sparks.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    drag: 0.964,
                    gravity: 0.026,
                    life: 0,
                    maxLife: 42 + Math.floor(Math.random() * 14),
                    width: 1.35,
                    rgb: palette.secondary,
                    tipRgb: palette.primary,
                    twinkle: true,
                    trail: [{ x, y }]
                });
            }
        }

        function launchRocket(immediateBurst) {
            const { tx, ty } = pickBurstTarget();
            const palette = palettes[Math.floor(Math.random() * palettes.length)];
            if (immediateBurst) {
                explodeFirework(tx, ty, palette);
                return;
            }
            const startX = tx + (Math.random() - 0.5) * 56;
            const startY = height * 0.92;
            const framesToTarget = 34 + Math.floor(Math.random() * 10);
            rockets.push({
                x: startX,
                y: startY,
                vx: (tx - startX) / framesToTarget,
                vy: (ty - startY) / framesToTarget,
                ty,
                palette,
                trail: [{ x: startX, y: startY }]
            });
        }

        let nextLaunchTimer = 55;
        let isHeroVisible = true;
        let rafId = null;

        // Estallido inaugural suave al abrir/cerrar pop-up para presencia inmediata
        launchRocket(true);
        setTimeout(() => { if (isHeroVisible && !document.hidden) launchRocket(false); }, 420);

        // Al cerrar el pop-up de bienvenida, lanzar un par de fuegos artificiales de celebración
        const closePopupBtn = document.getElementById('closeNyPopupBtn');
        const nyPopup = document.getElementById('nyGreetingPopup');
        const triggerWelcomeSalute = () => {
            if (!isHeroVisible || document.hidden) return;
            launchRocket(true);
            setTimeout(() => { if (isHeroVisible && !document.hidden) launchRocket(false); }, 280);
        };
        if (closePopupBtn) closePopupBtn.addEventListener('click', triggerWelcomeSalute, { once: true });
        if (nyPopup) {
            nyPopup.addEventListener('click', (e) => {
                if (e.target === nyPopup) triggerWelcomeSalute();
            }, { once: true });
        }

        function renderHeroFireworks() {
            if (document.hidden || !isHeroVisible) {
                rafId = null;
                return;
            }

            ctx.clearRect(0, 0, width, height);

            nextLaunchTimer--;
            if (nextLaunchTimer <= 0 && rockets.length < 3 && sparks.length < 180) {
                launchRocket(false);
                // Ocasionalmente lanzar un segundo cohete en par asimétrico
                if (Math.random() < 0.38) {
                    setTimeout(() => {
                        if (isHeroVisible && !document.hidden) launchRocket(false);
                    }, 260);
                }
                nextLaunchTimer = 78 + Math.floor(Math.random() * 52);
            }

            // 1. Cohetes ascendentes con estela dorada
            for (let i = rockets.length - 1; i >= 0; i--) {
                const r = rockets[i];
                r.x += r.vx;
                r.y += r.vy;
                r.vy *= 0.992;
                r.trail.push({ x: r.x, y: r.y });
                if (r.trail.length > 9) r.trail.shift();

                if (r.trail.length > 1) {
                    ctx.beginPath();
                    ctx.moveTo(r.trail[0].x, r.trail[0].y);
                    for (let t = 1; t < r.trail.length; t++) {
                        ctx.lineTo(r.trail[t].x, r.trail[t].y);
                    }
                    ctx.strokeStyle = `rgba(${r.palette.primary}, 0.48)`;
                    ctx.lineWidth = 1.7;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }

                ctx.beginPath();
                ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r.palette.primary}, 0.85)`;
                ctx.fill();

                if (r.y <= r.ty || Math.abs(r.vy) < 0.8) {
                    explodeFirework(r.x, r.y, r.palette);
                    rockets.splice(i, 1);
                }
            }

            // 2. Halo suave de apertura en el epicentro
            for (let i = flashes.length - 1; i >= 0; i--) {
                const fl = flashes[i];
                fl.r += (fl.maxR - fl.r) * 0.22;
                fl.alpha *= 0.84;
                if (fl.alpha < 0.02) {
                    flashes.splice(i, 1);
                    continue;
                }
                const grad = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.r);
                grad.addColorStop(0, `rgba(${fl.color}, ${fl.alpha.toFixed(3)})`);
                grad.addColorStop(1, `rgba(${fl.color}, 0)`);
                ctx.beginPath();
                ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
                ctx.fillStyle = grad;
                ctx.fill();
            }

            // 3. Chispas radiales con estela curva y centelleo final
            for (let i = sparks.length - 1; i >= 0; i--) {
                const sp = sparks[i];
                sp.life++;
                if (sp.life >= sp.maxLife) {
                    sparks.splice(i, 1);
                    continue;
                }

                sp.vx *= sp.drag;
                sp.vy = sp.vy * sp.drag + sp.gravity;
                sp.x += sp.vx;
                sp.y += sp.vy;

                sp.trail.push({ x: sp.x, y: sp.y });
                if (sp.trail.length > 9) sp.trail.shift();

                const progress = sp.life / sp.maxLife;
                let alpha = (1 - progress) * 0.82;
                if (sp.twinkle && progress > 0.55) {
                    alpha *= 0.55 + 0.45 * Math.sin(sp.life * 1.3);
                }

                if (sp.trail.length > 1) {
                    ctx.beginPath();
                    ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
                    for (let t = 1; t < sp.trail.length; t++) {
                        ctx.lineTo(sp.trail[t].x, sp.trail[t].y);
                    }
                    ctx.strokeStyle = `rgba(${sp.rgb}, ${(alpha * 0.72).toFixed(3)})`;
                    ctx.lineWidth = sp.width * (1 - progress * 0.45);
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }

                ctx.beginPath();
                ctx.arc(sp.x, sp.y, Math.max(0.8, sp.width * 0.72 * (1 - progress * 0.3)), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${sp.tipRgb}, ${Math.min(0.95, alpha * 1.12).toFixed(3)})`;
                ctx.fill();
            }

            rafId = requestAnimationFrame(renderHeroFireworks);
        }

        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    isHeroVisible = entry.isIntersecting;
                    if (isHeroVisible && !document.hidden && rafId === null) {
                        rafId = requestAnimationFrame(renderHeroFireworks);
                    }
                });
            }, { threshold: 0.05 });
            obs.observe(heroSection);
        }

        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && isHeroVisible && rafId === null) {
                rafId = requestAnimationFrame(renderHeroFireworks);
            }
        });

        rafId = requestAnimationFrame(renderHeroFireworks);
    }

    // 11. Lienzo de burbujas efervescentes de champán y suaves destellos de fuegos artificiales dorados
    function initCelebrationCanvas() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (document.getElementById('nyCelebrationCanvas')) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'nyCelebrationCanvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resize();
        window.addEventListener('resize', resize, { passive: true });

        // Burbujas de champán ascendentes
        const bubbleCount = width < 640 ? 18 : 34;
        const bubbles = Array.from({ length: bubbleCount }, (_, idx) => {
            const isBright = idx % 4 === 0;
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                r: isBright ? (Math.random() * 1.6 + 1.1) : (Math.random() * 1.8 + 0.9),
                vy: -(Math.random() * 0.55 + 0.25),
                vx: (Math.random() - 0.5) * 0.25,
                phase: Math.random() * Math.PI * 2,
                isBright,
                alpha: Math.random() * 0.32 + 0.22
            };
        });

        // Micro-destellos radiales sutiles (fuegos artificiales de alta joyería)
        const bursts = [];
        let burstCooldown = 90;

        function spawnSubtleBurst() {
            const cx = width * (0.12 + Math.random() * 0.76);
            const cy = height * (0.08 + Math.random() * 0.38);
            const rays = 10;
            for (let i = 0; i < rays; i++) {
                const angle = (Math.PI * 2 * i) / rays + (Math.random() - 0.5) * 0.15;
                const speed = 0.65 + Math.random() * 0.75;
                bursts.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 0,
                    maxLife: 58 + Math.floor(Math.random() * 20),
                    r: 1.3 + Math.random() * 0.8
                });
            }
        }

        let rafId = null;

        function render() {
            if (document.hidden) {
                rafId = null;
                return;
            }
            ctx.clearRect(0, 0, width, height);

            // Dibujar burbujas ascendentes de champán
            for (let i = 0; i < bubbles.length; i++) {
                const b = bubbles[i];
                b.phase += 0.018;
                b.y += b.vy;
                b.x += b.vx + Math.sin(b.phase) * 0.18;

                if (b.y < -10) {
                    b.y = height + 10;
                    b.x = Math.random() * width;
                }
                if (b.x > width + 10) b.x = -10;
                if (b.x < -10) b.x = width + 10;

                ctx.beginPath();
                ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
                if (b.isBright) {
                    const pulse = b.alpha * (0.72 + 0.28 * Math.sin(b.phase * 2));
                    ctx.fillStyle = `rgba(212, 175, 55, ${pulse.toFixed(3)})`;
                } else {
                    ctx.fillStyle = `rgba(245, 215, 127, ${b.alpha.toFixed(3)})`;
                }
                ctx.fill();
            }

            // Actualizar y dibujar destellos radiales suaves
            burstCooldown--;
            if (burstCooldown <= 0 && bursts.length < 24) {
                spawnSubtleBurst();
                burstCooldown = 140 + Math.floor(Math.random() * 90);
            }

            for (let i = bursts.length - 1; i >= 0; i--) {
                const sp = bursts[i];
                sp.life++;
                sp.x += sp.vx;
                sp.y += sp.vy + 0.012 * sp.life * 0.15;
                sp.vx *= 0.985;
                sp.vy *= 0.985;

                if (sp.life >= sp.maxLife) {
                    bursts.splice(i, 1);
                    continue;
                }
                const progress = sp.life / sp.maxLife;
                const alpha = (1 - progress) * 0.42;
                ctx.beginPath();
                ctx.arc(sp.x, sp.y, sp.r * (1 - progress * 0.4), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${alpha.toFixed(3)})`;
                ctx.fill();
            }

            rafId = requestAnimationFrame(render);
        }

        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && rafId === null) {
                rafId = requestAnimationFrame(render);
            }
        });

        rafId = requestAnimationFrame(render);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();
