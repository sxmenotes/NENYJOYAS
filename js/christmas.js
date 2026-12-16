// ==========================================================================
// JOYAS NENY — EDICIÓN NAVIDEÑA MODULAR (ARCHIVO 100% TEMPORAL Y AISLADO)
// ==========================================================================
// Para revertir cuando terminen las fiestas ("Se fueron las fiestas"):
//   1. Cambiar CHRISTMAS_SEASON_ACTIVE = false, o bien:
//   2. En index.html y catalogo.html eliminar los bloques comentados con
//      [INICIO EDICIÓN NAVIDAD — TEMPORAL] y quitar "theme-christmas" de <body>.
//   3. Eliminar css/christmas.css, js/christmas.js y assets/videos/xmas-greeting*.*
// Ningún otro archivo JS o CSS base contiene código navideño.
// ==========================================================================

const CHRISTMAS_SEASON_ACTIVE = true;

(function initChristmasDecorations() {
    function setup() {
        if (!CHRISTMAS_SEASON_ACTIVE) {
            if (document.body) document.body.classList.remove('theme-christmas');
            return;
        }
        if (!document.body || !document.body.classList.contains('theme-christmas')) return;

        injectTopRibbon();
        injectHolidayGreetingPopup(); // Antes de decorar logos para que el logo del pop-up reciba su gorro
        decorateLogosWithSantaHat();
        injectHangingOrnaments();
        injectHeroPillHolly();
        upgradeHeroFloatingIcons();
        injectGratitudHolly();
        injectFestiveDividers();
        injectLightsGarland();
        initSnowCanvas();
    }

    // 1. Cinta festiva superior
    function injectTopRibbon() {
        if (document.querySelector('.xmas-top-ribbon')) return;
        const ribbon = document.createElement('div');
        ribbon.className = 'xmas-top-ribbon';
        ribbon.setAttribute('aria-hidden', 'true');
        document.body.prepend(ribbon);
    }

    // 2. Pop-up Navideño de Felices Fiestas en index.html (no interfiere con catalogo.html)
    function injectHolidayGreetingPopup() {
        if (document.getElementById('catalogCampaignPopup')) return;
        if (document.getElementById('xmasGreetingPopup')) return;

        const popup = document.createElement('div');
        popup.id = 'xmasGreetingPopup';
        popup.className = 'xmas-popup';
        popup.setAttribute('role', 'dialog');
        popup.setAttribute('aria-modal', 'true');
        popup.setAttribute('aria-label', 'Saludo de Felices Fiestas de Joyería y Relojería Neny');
        popup.setAttribute('aria-hidden', 'true');

        popup.innerHTML = `
            <div id="xmasGreetingCard" class="xmas-popup__card">
                <div class="xmas-popup__ribbon" aria-hidden="true"></div>
                <div class="xmas-popup__filigree" aria-hidden="true"></div>

                <button type="button" id="closeXmasPopupBtn" class="xmas-popup__close" aria-label="Cerrar saludo navideño">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>

                <div class="xmas-popup__logo-box">
                    <img src="img/joyas-neny-logo.png?v=3.1.0" alt="Joyería y Relojería Neny" class="xmas-popup__logo" />
                </div>

                <span class="xmas-popup__badge">
                    <span aria-hidden="true">&#10022;</span> Edición Navideña
                </span>

                <h3 class="xmas-popup__title">
                    Desde Joyería y Relojería Neny les deseamos unas muy felices fiestas
                </h3>

                <p class="xmas-popup__subtitle">
                    Que esta Navidad brille con recuerdos inolvidables junto a quienes más quieres.
                </p>

                <div class="xmas-popup__video-wrap">
                    <video id="xmasGreetingVideo"
                           class="xmas-popup__video"
                           src="assets/videos/xmas-greeting.mp4"
                           poster="assets/videos/xmas-greeting-poster.webp"
                           autoplay
                           muted
                           loop
                           playsinline
                           webkit-playsinline
                           preload="auto"
                           aria-label="Video saludo navideño de Joyería y Relojería Neny">
                    </video>
                    <button type="button" id="xmasPopupMuteBtn" class="xmas-popup__mute-btn" aria-label="Activar sonido del video">
                        <svg id="xmasIconMuted" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M11 5L6 9H2v6h4l5 4V5z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M23 9l-6 6M17 9l6 6"/>
                        </svg>
                        <svg id="xmasIconUnmuted" class="w-4 h-4 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M11 5L6 9H2v6h4l5 4V5z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"/>
                        </svg>
                    </button>
                </div>

                <button type="button" id="xmasPopupActionBtn" class="xmas-popup__cta">
                    <span aria-hidden="true">&#10022;</span>
                    <span>Explorar Joyas y Relojes para Regalar</span>
                </button>

                <a href="catalogo.html" class="xmas-popup__sublink">
                    Ir directo al catálogo Festina &rarr;
                </a>
            </div>
        `;

        document.body.appendChild(popup);

        const closeBtn = document.getElementById('closeXmasPopupBtn');
        const actionBtn = document.getElementById('xmasPopupActionBtn');
        const videoEl = document.getElementById('xmasGreetingVideo');
        const muteBtn = document.getElementById('xmasPopupMuteBtn');
        const iconMuted = document.getElementById('xmasIconMuted');
        const iconUnmuted = document.getElementById('xmasIconUnmuted');

        if (muteBtn && videoEl) {
            muteBtn.addEventListener('click', () => {
                videoEl.muted = !videoEl.muted;
                if (videoEl.paused) {
                    videoEl.play().catch(() => {});
                }
                if (iconMuted) iconMuted.classList.toggle('hidden', !videoEl.muted);
                if (iconUnmuted) iconUnmuted.classList.toggle('hidden', videoEl.muted);
                muteBtn.setAttribute('aria-label', videoEl.muted ? 'Activar sonido del video' : 'Silenciar video');
            });
        }

        const closePopup = () => {
            if (!popup.classList.contains('is-open')) return;
            popup.classList.remove('is-open');
            popup.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (videoEl) {
                videoEl.pause();
            }
        };

        setTimeout(() => {
            popup.setAttribute('aria-hidden', 'false');
            popup.classList.add('is-open');
            document.body.style.overflow = 'hidden';
            if (videoEl) {
                videoEl.play().catch(() => {});
            }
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

    // 3. Sombrero de Papá Noel sobre todos los logotipos Joyas Neny
    function createSantaHatSVG() {
        return `
            <svg class="logo-santa-hat" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <linearGradient id="xmasHatVelvet" x1="18" y1="70" x2="96" y2="18" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#991B1B"/>
                        <stop offset="52%" stop-color="#DC2626"/>
                        <stop offset="100%" stop-color="#7F1D1D"/>
                    </linearGradient>
                    <linearGradient id="xmasHatFluff" x1="0" y1="68" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#FFFFFF"/>
                        <stop offset="100%" stop-color="#E2E8F0"/>
                    </linearGradient>
                </defs>
                <!-- Gorro terciopelo rojo con caída hacia la derecha -->
                <path d="M16 74 C20 35, 45 12, 78 18 C92 21, 102 33, 106 49 C96 42, 87 40, 81 44 C78 60, 82 68, 86 74 Z" fill="url(#xmasHatVelvet)"/>
                <!-- Pliegue de luz sutil sobre la tela -->
                <path d="M27 65 C33 37, 52 20, 76 23 C63 26, 52 40, 47 65 Z" fill="#F87171" opacity="0.28"/>
                <!-- Banda blanca afelpada -->
                <path d="M10 73 C10 66, 22 64, 34 66 C45 64, 59 64, 71 66 C82 64, 92 67, 92 74 C92 81, 82 84, 70 82 C58 84, 44 84, 33 82 C20 84, 10 80, 10 73 Z" fill="url(#xmasHatFluff)" stroke="#CBD5E1" stroke-width="0.9"/>
                <!-- Pompón mullido -->
                <circle cx="105" cy="52" r="10.5" fill="url(#xmasHatFluff)" stroke="#CBD5E1" stroke-width="0.9"/>
                <circle cx="102" cy="49" r="4" fill="#FFFFFF" opacity="0.9"/>
            </svg>
        `;
    }

    function decorateLogosWithSantaHat() {
        const logoImgs = document.querySelectorAll('img[src*="joyas-neny-logo"]');
        logoImgs.forEach((img) => {
            if (img.closest('.logo-xmas-wrap')) return;
            const parent = img.parentNode;
            if (!parent) return;

            const wrap = document.createElement('span');
            wrap.className = 'logo-xmas-wrap';
            parent.insertBefore(wrap, img);
            wrap.appendChild(img);
            wrap.insertAdjacentHTML('beforeend', createSantaHatSVG());
        });
    }

    // 4. Esferas rubí / champán y estrellas colgantes en los extremos del Hero
    function buildHangingOrnamentHTML(type, len, delayClass, hideOnSmall) {
        const hideCls = hideOnSmall ? 'xmas-ornament-item--hide-sm' : '';
        if (type === 'star') {
            return `
                <svg class="xmas-ornament-item ${delayClass} ${hideCls}" width="26" height="${len + 28}" viewBox="0 0 26 ${len + 28}" fill="none">
                    <line x1="13" y1="0" x2="13" y2="${len}" stroke="#D4AF37" stroke-width="1.2" opacity="0.78"/>
                    <path d="M13 ${len} L15.8 ${len + 8.5} L24 ${len + 11.5} L15.8 ${len + 14.5} L13 ${len + 23} L10.2 ${len + 14.5} L2 ${len + 11.5} L10.2 ${len + 8.5} Z" fill="#D4AF37"/>
                    <circle cx="13" cy="${len + 11.5}" r="2.2" fill="#FEF08A"/>
                </svg>
            `;
        }
        const isRuby = type === 'ruby';
        const ballFill = isRuby ? '#B91C1C' : '#D4AF37';
        const highlight = isRuby ? '#FCA5A5' : '#FEF9C3';
        return `
            <svg class="xmas-ornament-item ${delayClass} ${hideCls}" width="32" height="${len + 36}" viewBox="0 0 32 ${len + 36}" fill="none">
                <line x1="16" y1="0" x2="16" y2="${len}" stroke="#D4AF37" stroke-width="1.2" opacity="0.78"/>
                <rect x="12" y="${len}" width="8" height="4.5" rx="1.2" fill="#D4AF37"/>
                <circle cx="16" cy="${len + 17.5}" r="13" fill="${ballFill}"/>
                <circle cx="11.5" cy="${len + 13}" r="3.4" fill="${highlight}" opacity="0.55"/>
                <path d="M5 ${len + 18} Q16 ${len + 24} 27 ${len + 18}" stroke="#FDE047" stroke-width="1" fill="none" opacity="0.65"/>
            </svg>
        `;
    }

    function injectHangingOrnaments() {
        const heroBg = document.getElementById('hero-animated-bg');
        const targetHero = heroBg ? heroBg.parentElement : document.querySelector('main > div');
        if (!targetHero || targetHero.querySelector('.xmas-hanging-ornaments')) return;

        const container = document.createElement('div');
        container.className = 'xmas-hanging-ornaments';
        container.setAttribute('aria-hidden', 'true');
        container.innerHTML = `
            <div class="xmas-ornament-cluster xmas-ornament-cluster--left">
                ${buildHangingOrnamentHTML('ruby', 78, '', false)}
                ${buildHangingOrnamentHTML('star', 48, 'xmas-ornament-item--delay-1', true)}
                ${buildHangingOrnamentHTML('gold', 102, 'xmas-ornament-item--delay-2', true)}
            </div>
            <div class="xmas-ornament-cluster xmas-ornament-cluster--right">
                ${buildHangingOrnamentHTML('gold', 92, 'xmas-ornament-item--delay-2', true)}
                ${buildHangingOrnamentHTML('star', 52, 'xmas-ornament-item--delay-1', false)}
                ${buildHangingOrnamentHTML('ruby', 74, '', false)}
            </div>
        `;
        targetHero.prepend(container);
    }

    // 5. Enriquecer siluetas flotantes del Hero sin modificar js/main.js
    function upgradeHeroFloatingIcons() {
        const heroBg = document.getElementById('hero-animated-bg');
        if (!heroBg) return;

        const festiveSvgs = [
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><line x1="12" y1="2" x2="12" y2="22"/><line x1="3.34" y1="7" x2="20.66" y2="17"/><line x1="20.66" y1="7" x2="3.34" y2="17"/><path d="M10 4.5l2 2 2-2M10 19.5l2-2 2 2M5 9.5l1.5-2.5-2.5-.5M19 14.5l-1.5 2.5 2.5.5"/></svg>`,
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 010-5A4.8 8 0 0112 8a4.8 8 0 014.5-5 2.5 2.5 0 010 5"/></svg>`,
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M10 4h4v2.5h-4z"/><path d="M12 2v2"/><circle cx="12" cy="14" r="7.5"/><path d="M5.5 12.5c2 1.8 4.2 1.8 6.5 0s4.5-1.8 6.5 0"/></svg>`
        ];
        const festiveColors = ['rgba(22, 44, 109, 0.35)', 'rgba(185, 28, 28, 0.32)', 'rgba(201, 162, 39, 0.42)', 'rgba(22, 101, 52, 0.28)'];

        const icons = heroBg.querySelectorAll('.anime-floating-icon');
        icons.forEach((iconEl, idx) => {
            iconEl.style.color = festiveColors[idx % festiveColors.length];
            if (idx % 2 === 1) {
                iconEl.innerHTML = festiveSvgs[(idx >> 1) % festiveSvgs.length];
            }
        });
    }

    // 6. Detalle de acebo en la píldora superior del Hero
    function injectHeroPillHolly() {
        const heroPill = document.querySelector('.anime-hero-text > span');
        if (!heroPill) return;
        heroPill.classList.add('xmas-hero-pill');
        if (heroPill.querySelector('.xmas-inline-holly')) return;

        const hollySpan = document.createElement('span');
        hollySpan.className = 'xmas-inline-holly';
        hollySpan.setAttribute('aria-hidden', 'true');
        hollySpan.innerHTML = `
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 13 C8 12, 4 9, 3 5 C7 5, 11 7, 12 13 Z" fill="#166534"/>
                <path d="M12 13 C16 12, 20 9, 21 5 C17 5, 13 7, 12 13 Z" fill="#15803D"/>
                <circle cx="10.5" cy="14" r="2.1" fill="#B91C1C"/>
                <circle cx="13.8" cy="14.2" r="2.1" fill="#DC2626"/>
                <circle cx="12" cy="11.8" r="1.9" fill="#991B1B"/>
            </svg>
        `;
        heroPill.prepend(hollySpan);
    }

    // 7. Ramilletes de acebo y realce dorado en "14 Años de Gratitud"
    function injectGratitudHolly() {
        const heroCta = document.querySelector('.anime-hero-text a[href="catalogo.html"]');
        if (heroCta) heroCta.classList.add('xmas-hero-cta');

        const nosotros = document.getElementById('nosotros');
        if (!nosotros) return;
        const gratitudCard = nosotros.querySelector('.rounded-3xl.text-center.overflow-hidden');
        if (!gratitudCard || gratitudCard.querySelector('.xmas-holly-sprig')) return;

        gratitudCard.classList.add('xmas-gratitud-card');
        const sprigSVG = (cls) => `
            <svg class="xmas-holly-sprig ${cls}" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                <path d="M56 22 C44 18, 36 8, 38 2 C48 6, 56 12, 56 22 Z" fill="#14532D"/>
                <path d="M58 24 C66 16, 75 18, 78 26 C70 28, 63 29, 58 24 Z" fill="#166534"/>
                <path d="M55 26 C57 38, 66 44, 73 42 C72 34, 65 26, 55 26 Z" fill="#15803D"/>
                <circle cx="53" cy="24" r="4" fill="#B91C1C"/>
                <circle cx="60" cy="28" r="3.6" fill="#DC2626"/>
                <circle cx="54" cy="31" r="3.4" fill="#991B1B"/>
                <circle cx="52" cy="22.8" r="1.1" fill="#FCA5A5" opacity="0.8"/>
            </svg>
        `;
        gratitudCard.insertAdjacentHTML('beforeend', sprigSVG('xmas-holly-sprig--tr') + sprigSVG('xmas-holly-sprig--bl'));
    }

    // 8. Divisores festivos sutiles entre secciones editoriales
    function injectFestiveDividers() {
        ['joyeria', 'testimonios'].forEach((secId) => {
            const sec = document.getElementById(secId);
            if (!sec || (sec.previousElementSibling && sec.previousElementSibling.classList && sec.previousElementSibling.classList.contains('xmas-divider-band'))) {
                return;
            }
            const band = document.createElement('div');
            band.className = 'xmas-divider-band bg-white py-2';
            band.setAttribute('aria-hidden', 'true');
            band.innerHTML = `
                <div class="xmas-divider">
                    <span class="xmas-divider__line"></span>
                    <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                        <circle cx="4" cy="10" r="2" fill="#B91C1C"/>
                        <path d="M14 2 L16.2 7.8 L22 10 L16.2 12.2 L14 18 L11.8 12.2 L6 10 L11.8 7.8 Z" fill="#D4AF37"/>
                        <circle cx="24" cy="10" r="2" fill="#B91C1C"/>
                    </svg>
                    <span class="xmas-divider__line"></span>
                </div>
            `;
            sec.parentNode.insertBefore(band, sec);
        });
    }

    // 9. Guirnalda de luces cálidas en #relojeria y <footer>
    function injectLightsGarland() {
        const targets = [document.getElementById('relojeria'), document.querySelector('footer')];
        const bulbColors = ['#FDE047', '#F87171', '#FEF9C3', '#4ADE80'];
        let bulbsMarkup = '';
        const count = 24;
        for (let i = 0; i < count; i++) {
            const x = ((i + 0.5) / count) * 1200;
            const swayY = 10 + Math.sin((i / count) * Math.PI * 10) * 6;
            const color = bulbColors[i % bulbColors.length];
            const cls = `xmas-bulb xmas-bulb--${(i % 4) + 1}`;
            bulbsMarkup += `
                <rect x="${x - 1.5}" y="${swayY - 3}" width="3" height="3.5" fill="#D4AF37" rx="0.5"/>
                <circle class="${cls}" cx="${x}" cy="${swayY + 3.5}" r="3.4" fill="${color}"/>
                <circle class="${cls}" cx="${x}" cy="${swayY + 3.5}" r="6.5" fill="${color}" opacity="0.22"/>
            `;
        }

        targets.forEach((el) => {
            if (!el || el.querySelector('.xmas-lights-garland')) return;
            const garland = document.createElement('div');
            garland.className = 'xmas-lights-garland';
            garland.setAttribute('aria-hidden', 'true');
            garland.innerHTML = `
                <svg viewBox="0 0 1200 28" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0,4 Q75,18 150,6 T300,6 T450,6 T600,6 T750,6 T900,6 T1050,6 T1200,6" stroke="rgba(212,175,55,0.45)" stroke-width="1.3" fill="none"/>
                    ${bulbsMarkup}
                </svg>
            `;
            el.prepend(garland);
        });
    }

    // 10. Canvas de nieve suave + destellos dorados
    function initSnowCanvas() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (document.getElementById('xmasSnowCanvas')) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'xmasSnowCanvas';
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

        const count = width < 640 ? 20 : 42;
        const particles = Array.from({ length: count }, (_, idx) => {
            const isGold = idx % 5 === 0;
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                r: isGold ? (Math.random() * 1.4 + 1.1) : (Math.random() * 2.1 + 1.2),
                vy: Math.random() * 0.65 + 0.35,
                vx: (Math.random() - 0.5) * 0.35,
                phase: Math.random() * Math.PI * 2,
                isGold,
                alpha: Math.random() * 0.35 + 0.35
            };
        });

        let rafId = null;

        function render() {
            if (document.hidden) {
                rafId = null;
                return;
            }
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.phase += 0.015;
                p.y += p.vy;
                p.x += p.vx + Math.sin(p.phase) * 0.25;

                if (p.y > height + 8) {
                    p.y = -8;
                    p.x = Math.random() * width;
                }
                if (p.x > width + 8) p.x = -8;
                if (p.x < -8) p.x = width + 8;

                ctx.beginPath();
                if (p.isGold) {
                    ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillStyle = `rgba(148, 176, 218, ${p.alpha * 0.65})`;
                    ctx.arc(p.x, p.y, p.r + 0.8, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.beginPath();
                    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.9, p.alpha + 0.35)})`;
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fill();
                }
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
