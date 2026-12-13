document.addEventListener('DOMContentLoaded', () => {
    // Año dinámico en footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ==========================================
    // 1. MENÚ MÓVIL MODAL DE CRISTAL (GLASSMORPHISM)
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        const modalContent = mobileMenu.querySelector('div');

        const openMenu = () => {
            mobileMenu.classList.remove('hidden');
            anime({
                targets: mobileMenu,
                opacity: [0, 1],
                duration: 250,
                easing: 'easeOutQuad'
            });
            if (modalContent) {
                anime({
                    targets: modalContent,
                    scale: [0.92, 1],
                    opacity: [0, 1],
                    duration: 300,
                    easing: 'easeOutBack'
                });
            }
        };

        const closeMenu = () => {
            if (modalContent) {
                anime({
                    targets: modalContent,
                    scale: [1, 0.92],
                    opacity: [1, 0],
                    duration: 200,
                    easing: 'easeInQuad'
                });
            }
            anime({
                targets: mobileMenu,
                opacity: [1, 0],
                duration: 200,
                easing: 'easeInQuad',
                complete: () => {
                    mobileMenu.classList.add('hidden');
                }
            });
        };

        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (mobileMenu.classList.contains('hidden')) {
                openMenu();
            } else {
                closeMenu();
            }
        });

        if (closeMobileMenuBtn) {
            closeMobileMenuBtn.addEventListener('click', closeMenu);
        }

        // Cerrar al hacer clic fuera de la tarjeta de cristal
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                closeMenu();
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // ==========================================
    // 2. ENTRADA SUAVE DEL HERO (ANIME.JS)
    // ==========================================
    anime({
        targets: '.anime-hero-text',
        opacity: [0, 1],
        translateY: [15, 0],
        duration: 800,
        easing: 'easeOutQuad',
        delay: 50
    });

    anime({
        targets: '.anime-hero-img',
        opacity: [0, 1],
        translateY: [15, 0],
        duration: 850,
        easing: 'easeOutQuad',
        delay: 150
    });

    // ==========================================
    // 3. SCROLL REVEAL SUAVE (INTERSECTION OBSERVER)
    // ==========================================
    const revealElements = document.querySelectorAll('.anime-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [12, 0],
                    duration: 600,
                    easing: 'easeOutQuad'
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 4. FORMULARIO DE CONTACTO -> WHATSAPP
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const btnSelectArgollas = document.getElementById('btnSelectArgollas');
    const btnSelectRelojes = document.getElementById('btnSelectRelojes');
    const relojesWarning = document.getElementById('relojesWarning');
    const formType = document.getElementById('formType');

    const resetTypeSelectors = () => {
        if (btnSelectArgollas && btnSelectRelojes && relojesWarning) {
            btnSelectArgollas.classList.remove('bg-royal-blue', 'text-white', 'border-royal-blue');
            btnSelectArgollas.classList.add('bg-white', 'text-gray-600', 'border-gray-300');
            btnSelectRelojes.classList.remove('bg-royal-blue', 'text-white', 'border-royal-blue');
            btnSelectRelojes.classList.add('bg-white', 'text-gray-600', 'border-gray-300');
            relojesWarning.classList.add('hidden');
        }
    };

    if (btnSelectArgollas && btnSelectRelojes) {
        btnSelectArgollas.addEventListener('click', () => {
            resetTypeSelectors();
            btnSelectArgollas.classList.remove('bg-white', 'text-gray-600', 'border-gray-300');
            btnSelectArgollas.classList.add('bg-royal-blue', 'text-white', 'border-royal-blue');
            if (formType) formType.value = 'Argollas/Joyas';
        });

        btnSelectRelojes.addEventListener('click', () => {
            resetTypeSelectors();
            btnSelectRelojes.classList.remove('bg-white', 'text-gray-600', 'border-gray-300');
            btnSelectRelojes.classList.add('bg-royal-blue', 'text-white', 'border-royal-blue');
            if (formType) formType.value = 'Relojes Festina';
            if (relojesWarning) relojesWarning.classList.remove('hidden');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('formName')?.value.trim() || '';
            const phone = document.getElementById('formPhone')?.value.trim() || '';
            const message = document.getElementById('formMessage')?.value.trim() || '';
            const type = formType ? formType.value : '';

            let typeText = type ? `[Consulta sobre: ${type}] ` : '';
            let waText = `Hola Joyería Neny, mi nombre es ${name} (Tel: ${phone}). ${typeText}Quisiera consultar lo siguiente: ${message}`;

            const waUrl = `https://wa.me/56996234090?text=${encodeURIComponent(waText)}`;
            window.open(waUrl, '_blank');
            contactForm.reset();
            resetTypeSelectors();
            if (formType) formType.value = '';
        });
    }
});

    // ==========================================
    // 5. ANIMACIÓN DE FONDO DEL HERO (SILUETAS)
    // ==========================================
    const heroBg = document.getElementById('hero-animated-bg');
    if (heroBg) {
        const svgs = [
            // Diamante
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M6 3h12l4 6-10 13L2 9z"></path><path d="M12 22V9"></path><path d="M2 9h20"></path><path d="M6 3l6 6"></path><path d="M18 3l-6 6"></path></svg>`,
            // Anillo
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M8 8l4-4 4 4"></path><circle cx="12" cy="15" r="6"></circle></svg>`,
            // Brillo / Estrella (Sparkle)
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"></path></svg>`,
            // Reloj (Rediseñado - Limpio y minimalista)
            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><rect x="7" y="2" width="10" height="4" rx="1"></rect><rect x="7" y="18" width="10" height="4" rx="1"></rect><circle cx="12" cy="12" r="6"></circle><polyline points="12 9 12 12 14 12"></polyline></svg>`
        ];

        // Crear elementos aleatorios
        const numElements = 15; // Cantidad de siluetas flotantes
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < numElements; i++) {
            const el = document.createElement('div');
            // Estilos iniciales
            const size = Math.floor(Math.random() * 40) + 30; // 30px a 70px
            el.className = 'absolute text-royal-blue/40 flex items-center justify-center anime-floating-icon';
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;
            
            // Distribuir de izquierda a derecha uniformemente, con pequeña variación
            const leftPos = (i / numElements) * 100 + (Math.random() * 10 - 5);
            el.style.left = `${Math.max(0, Math.min(100, leftPos))}%`;
            el.style.top = `${Math.random() * 90 + 5}%`;
            
            // Inyectar SVG aleatorio
            el.innerHTML = svgs[Math.floor(Math.random() * svgs.length)];
            
            fragment.appendChild(el);
        }

        heroBg.appendChild(fragment);

        // Animar continuamente cada icono con valores nuevos
        function animateIcon(el) {
            anime({
                targets: el,
                translateX: anime.random(-300, 300),
                translateY: anime.random(-300, 300),
                rotate: anime.random(-180, 180),
                scale: anime.random(0.8, 1.5),
                opacity: [0, 1, 0],
                duration: anime.random(5000, 9000), // Movimiento fluido pero constante
                easing: 'easeInOutSine',
                complete: function() {
                    animateIcon(el); // Volver a animar con nuevos valores
                }
            });
        }

        // Iniciar animaciones con un delay aleatorio para que no partan todas igual
        document.querySelectorAll('.anime-floating-icon').forEach(icon => {
            setTimeout(() => animateIcon(icon), anime.random(0, 2000));
        });
    }

    // ==========================================
    // 6. MODELOS DESTACADOS FESTINA ALEATORIOS & PORTADA CINEMA
    // ==========================================
    function renderFeaturedWatches() {
        const container = document.getElementById('featuredWatchesGrid');
        if (!container) return;

        // Obtener relojes de la base global de datos
        const source = (typeof watches !== 'undefined' && Array.isArray(watches) && watches.length) 
            ? watches 
            : null;

        if (!source) return;

        // Mezclar aleatoriamente y tomar 3 modelos únicos
        const shuffled = [...source].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, 3);

        container.innerHTML = '';
        selected.forEach((watch) => {
            const item = document.createElement('div');
            item.className = 'flex flex-col h-full';
            item.innerHTML = `
                <a href="catalogo.html" class="festina-watch-card p-3 sm:p-4 lg:p-5 h-full flex flex-row sm:flex-col items-center sm:items-stretch sm:justify-between gap-3.5 sm:gap-0 text-left sm:text-center group cursor-pointer" title="${watch.name}">
                    <!-- Marco Marfil para el Reloj -->
                    <div class="w-20 h-20 sm:w-full sm:h-auto sm:aspect-square flex-shrink-0 rounded-xl sm:rounded-2xl bg-[#FDFBF7] border border-white/20 p-2 sm:p-4 lg:p-5 sm:mb-3.5 shadow-md relative flex items-center justify-center overflow-hidden">
                        <img src="${watch.imagePath}" alt="${watch.name}" class="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-500 group-hover:scale-105" />
                    </div>

                    <!-- Información del Modelo -->
                    <div class="flex-1 min-w-0 sm:w-full flex flex-col justify-center sm:justify-between">
                        <div>
                            <!-- Cabecera sutil: Línea y Código -->
                            <div class="flex items-center justify-start sm:justify-between gap-2 mb-1 sm:mb-2 text-[10px] font-sans font-bold uppercase tracking-[0.15em]">
                                <span class="text-blue-200/70">${watch.gender || 'Festina'}</span>
                                <span class="text-blue-300">${watch.photoNum || 'Festina'}</span>
                            </div>

                            <!-- Nombre del Modelo -->
                            <h3 class="text-xs font-sans font-bold tracking-[0.06em] sm:tracking-[0.08em] text-white uppercase line-clamp-2 group-hover:text-blue-200 transition-colors leading-snug">
                                ${watch.name}
                            </h3>
                        </div>

                        <span class="inline-flex items-center justify-start sm:justify-center gap-1 mt-1.5 sm:mt-3 text-[10px] font-sans font-bold uppercase tracking-widest text-blue-300/80 group-hover:text-white transition-colors">
                            <span>Ver ficha</span>
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                        </span>
                    </div>
                </a>
            `;
            container.appendChild(item);
        });

        if (typeof anime !== 'undefined') {
            anime({
                targets: '#featuredWatchesGrid > div',
                opacity: [0, 1],
                translateY: [16, 0],
                delay: anime.stagger(80),
                duration: 500,
                easing: 'easeOutQuad'
            });
        }
    }

    function initFestinaCampaignCinema() {
        const stage = document.getElementById('festinaCinemaStage');
        const videoA = document.getElementById('festinaVideoA');
        const videoB = document.getElementById('festinaVideoB');
        const clickLayer = document.getElementById('festinaVideoClickLayer');
        const prevBtn = document.getElementById('festinaPrevVideoBtn');
        const nextBtn = document.getElementById('festinaNextVideoBtn');
        const playPauseBtn = document.getElementById('festinaPlayPauseBtn');
        const iconPause = document.getElementById('festinaIconPause');
        const iconPlay = document.getElementById('festinaIconPlay');
        const muteBtn = document.getElementById('festinaMuteBtn');
        const muteText = document.getElementById('festinaMuteText');
        const iconMuted = document.getElementById('festinaIconMuted');
        const iconUnmuted = document.getElementById('festinaIconUnmuted');
        const segmentBtns = Array.from(document.querySelectorAll('#festinaProgressSegments .festina-cinema__seg'));

        if (!stage || !videoA || !videoB) return;

        const playlist = [
            'assets/videos/festina/festina-01.mp4',
            'assets/videos/festina/festina-02.mp4',
            'assets/videos/festina/festina-03.mp4',
            'assets/videos/festina/festina-04.mp4',
            'assets/videos/festina/festina-05.mp4'
        ];

        let currentIdx = 0;
        let activeVideo = videoA;
        let standbyVideo = videoB;
        let isMuted = true;
        let isUserPaused = false;
        let isInViewport = false;
        let isSwitching = false;
        let rafId = null;

        [videoA, videoB].forEach((v) => {
            v.defaultMuted = true;
            v.muted = true;
            v.volume = 1;
        });

        function preloadNextClip() {
            const nextIdx = (currentIdx + 1) % playlist.length;
            const targetSrc = playlist[nextIdx];
            if (standbyVideo.getAttribute('src') !== targetSrc) {
                standbyVideo.setAttribute('src', targetSrc);
                standbyVideo.preload = 'auto';
                standbyVideo.load();
            }
        }

        function updatePlayPauseUI() {
            const paused = activeVideo.paused || isUserPaused;
            if (iconPause) iconPause.classList.toggle('hidden', paused);
            if (iconPlay) iconPlay.classList.toggle('hidden', !paused);
            if (playPauseBtn) {
                playPauseBtn.setAttribute('aria-label', paused ? 'Reproducir video' : 'Pausar video');
            }
        }

        function updateMuteUI() {
            if (iconMuted) iconMuted.classList.toggle('hidden', !isMuted);
            if (iconUnmuted) iconUnmuted.classList.toggle('hidden', isMuted);
            if (muteText) muteText.textContent = isMuted ? 'Activar sonido' : 'Sonido activo';
            if (muteBtn) {
                muteBtn.classList.toggle('is-unmuted', !isMuted);
                muteBtn.setAttribute('aria-label', isMuted ? 'Activar sonido' : 'Silenciar sonido');
            }
        }

        function updateSegmentsUI(progressRatio = 0) {
            segmentBtns.forEach((btn, idx) => {
                const fill = btn.querySelector('.festina-cinema__seg-fill');
                btn.classList.toggle('is-active', idx === currentIdx);
                if (!fill) return;
                if (idx < currentIdx) {
                    fill.style.width = '100%';
                } else if (idx > currentIdx) {
                    fill.style.width = '0%';
                } else {
                    const pct = Math.max(0, Math.min(100, progressRatio * 100));
                    fill.style.width = `${pct}%`;
                }
            });
        }

        function stopProgressLoop() {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        function tickProgress() {
            if (activeVideo.duration && Number.isFinite(activeVideo.duration) && activeVideo.duration > 0) {
                updateSegmentsUI(activeVideo.currentTime / activeVideo.duration);
            }
            if (!activeVideo.paused && !activeVideo.ended) {
                rafId = requestAnimationFrame(tickProgress);
            } else {
                rafId = null;
            }
        }

        function startProgressLoop() {
            stopProgressLoop();
            rafId = requestAnimationFrame(tickProgress);
        }

        function playActiveVideo() {
            if (!isInViewport || isUserPaused || document.hidden) return;
            activeVideo.muted = isMuted;
            activeVideo.volume = 1;
            const playPromise = activeVideo.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise.then(() => {
                    updatePlayPauseUI();
                    startProgressLoop();
                }).catch(() => {
                    updatePlayPauseUI();
                });
            } else {
                updatePlayPauseUI();
                startProgressLoop();
            }
        }

        function switchToIndex(nextIdx) {
            if (isSwitching) return;
            const normalizedIdx = ((nextIdx % playlist.length) + playlist.length) % playlist.length;
            if (normalizedIdx === currentIdx && activeVideo.currentTime > 0 && !activeVideo.ended) {
                activeVideo.currentTime = 0;
                playActiveVideo();
                return;
            }

            isSwitching = true;
            stopProgressLoop();

            const incoming = standbyVideo;
            const outgoing = activeVideo;
            const nextSrc = playlist[normalizedIdx];

            if (incoming.getAttribute('src') !== nextSrc) {
                incoming.setAttribute('src', nextSrc);
                incoming.preload = 'auto';
                incoming.load();
            }

            incoming.currentTime = 0;
            incoming.muted = isMuted;
            incoming.volume = 1;

            currentIdx = normalizedIdx;
            updateSegmentsUI(0);

            const finalizeSwap = () => {
                incoming.classList.add('is-active');
                outgoing.classList.remove('is-active');

                activeVideo = incoming;
                standbyVideo = outgoing;

                if (!isUserPaused && isInViewport && !document.hidden) {
                    activeVideo.muted = isMuted;
                    activeVideo.play().then(() => {
                        updatePlayPauseUI();
                        startProgressLoop();
                    }).catch(() => {
                        updatePlayPauseUI();
                    });
                } else {
                    updatePlayPauseUI();
                }

                setTimeout(() => {
                    outgoing.pause();
                    isSwitching = false;
                    preloadNextClip();
                }, 560);
            };

            if (incoming.readyState >= 2) {
                finalizeSwap();
            } else {
                let swapped = false;
                const onReady = () => {
                    if (swapped) return;
                    swapped = true;
                    incoming.removeEventListener('canplay', onReady);
                    finalizeSwap();
                };
                incoming.addEventListener('canplay', onReady);
                setTimeout(onReady, 900);
            }
        }

        function toggleMute(forceUnmute = false) {
            isMuted = forceUnmute ? false : !isMuted;
            videoA.muted = isMuted;
            videoB.muted = isMuted;
            videoA.volume = 1;
            videoB.volume = 1;
            updateMuteUI();

            if (activeVideo.paused && isInViewport && !isUserPaused) {
                playActiveVideo();
            }
        }

        function togglePlayPause() {
            if (activeVideo.paused) {
                isUserPaused = false;
                isInViewport = true;
                playActiveVideo();
            } else {
                isUserPaused = true;
                activeVideo.pause();
                stopProgressLoop();
                updatePlayPauseUI();
            }
        }

        // Eventos ended y preloading en ambos buffers
        [videoA, videoB].forEach((videoEl) => {
            videoEl.addEventListener('ended', () => {
                if (videoEl !== activeVideo) return;
                switchToIndex((currentIdx + 1) % playlist.length);
            });
            videoEl.addEventListener('playing', () => {
                if (videoEl !== activeVideo) return;
                updatePlayPauseUI();
                startProgressLoop();
                preloadNextClip();
            });
            videoEl.addEventListener('pause', () => {
                if (videoEl !== activeVideo) return;
                stopProgressLoop();
                updatePlayPauseUI();
            });
        });

        if (muteBtn) {
            muteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleMute(false);
            });
        }

        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                togglePlayPause();
            });
        }

        if (clickLayer) {
            clickLayer.addEventListener('click', () => {
                if (isMuted) {
                    toggleMute(true);
                } else {
                    togglePlayPause();
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                isUserPaused = false;
                switchToIndex(currentIdx - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                isUserPaused = false;
                switchToIndex(currentIdx + 1);
            });
        }

        segmentBtns.forEach((btn, idx) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                isUserPaused = false;
                switchToIndex(idx);
            });
        });

        // Control por visibilidad en pantalla y cambio de pestaña
        if ('IntersectionObserver' in window) {
            const cinemaObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    isInViewport = entry.isIntersecting;
                    if (entry.isIntersecting && !isUserPaused && !document.hidden) {
                        playActiveVideo();
                    } else if (!entry.isIntersecting) {
                        activeVideo.pause();
                        standbyVideo.pause();
                        stopProgressLoop();
                        updatePlayPauseUI();
                    }
                });
            }, { threshold: 0.15 });
            cinemaObserver.observe(stage);
        } else {
            isInViewport = true;
            playActiveVideo();
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                activeVideo.pause();
                stopProgressLoop();
                updatePlayPauseUI();
            } else if (isInViewport && !isUserPaused) {
                playActiveVideo();
            }
        });

        updateMuteUI();
        updatePlayPauseUI();
        updateSegmentsUI(0);
    }

    function initRelojeriaPortada() {
        renderFeaturedWatches();
        initFestinaCampaignCinema();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initRelojeriaPortada);
    } else {
        initRelojeriaPortada();
    }

// ==========================================
// 7. SISTEMA MULTI-GALERÍA INTERACTIVA & LIGHTBOX MINIMALISTA (ORFEBRERÍA)
// ==========================================
(function initOrfebreriaInteractiveSystem() {
    if (typeof joyasCatalog === 'undefined' || typeof joyasCategories === 'undefined') return;

    const PAGE_SIZE = 12;
    let activeCategoryId = (joyasCategories[0] && joyasCategories[0].id) ? joyasCategories[0].id : 'cadenas';
    let activeItems = [];
    let visibleCount = PAGE_SIZE;

    // Estado del Lightbox
    let lightboxIdx = 0;
    let touchStartX = 0;

    // Referencias DOM — Explorador y Categorías
    const tabsContainer = document.getElementById('joyasCategoryTabs');
    const gridContainer = document.getElementById('joyasInteractiveGrid');
    const loadMoreBtn = document.getElementById('joyasLoadMoreBtn');
    const loadMoreText = document.getElementById('joyasLoadMoreText');
    const collapseBtn = document.getElementById('joyasCollapseBtn');

    // Referencias DOM — Galería de Portada (Bento Trio con carpeta Modelo, sin zoom)
    const mainSlidesEl = document.getElementById('showcaseMainSlides');
    const sub1SlidesEl = document.getElementById('showcaseSub1Slides');
    const sub2SlidesEl = document.getElementById('showcaseSub2Slides');

    // Referencias DOM — Lightbox Modal Minimalista
    const lightbox = document.getElementById('jewelLightbox');
    const closeLightboxBtn = document.getElementById('closeJewelLightboxBtn');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
    const lightboxNextBtn = document.getElementById('lightboxNextBtn');

    function getItemsForCategory(catId) {
        return joyasCatalog.filter(item => item.category === catId);
    }

    // 1. Renderizar Pestañas de Categorías (Limpias)
    function renderCategoryTabs() {
        if (!tabsContainer) return;
        tabsContainer.innerHTML = '';

        joyasCategories.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('aria-pressed', cat.id === activeCategoryId ? 'true' : 'false');
            btn.className = `joya-tab-btn ${cat.id === activeCategoryId ? 'is-active' : ''}`;
            btn.textContent = cat.shortName;
            btn.addEventListener('click', () => {
                if (activeCategoryId === cat.id) return;
                selectCategory(cat.id);
            });
            tabsContainer.appendChild(btn);
        });
    }

    // 2. Actualizar imagen con sobre-fundido (over-fade) sin parpadeos ni huecos de carga
    const slideGenMap = new WeakMap();

    function decodeImageReady(imgEl) {
        if (typeof imgEl.decode === 'function') {
            return imgEl.decode().catch(() => {});
        }
        if (imgEl.complete) return Promise.resolve();
        return new Promise((resolve) => {
            imgEl.onload = () => resolve();
            imgEl.onerror = () => resolve();
        });
    }

    function crossfadeSlide(containerEl, src) {
        if (!containerEl || !src) return Promise.resolve();

        const activeCurrent = containerEl.querySelector('img.gc-slide.is-active');
        if (activeCurrent && activeCurrent.getAttribute('src') === src) {
            return Promise.resolve();
        }

        const nextGen = (slideGenMap.get(containerEl) || 0) + 1;
        slideGenMap.set(containerEl, nextGen);

        const newImg = document.createElement('img');
        newImg.src = src;
        newImg.alt = 'Joyería Neny';
        newImg.className = 'gc-slide';
        newImg.loading = 'eager';
        newImg.decoding = 'async';

        // Decodificar en memoria ANTES de iniciar la transición en el DOM
        return decodeImageReady(newImg).then(() => {
            if (slideGenMap.get(containerEl) !== nextGen) return;

            const previousImgs = Array.from(containerEl.querySelectorAll('img.gc-slide'));
            // Conservar como fondo opaco únicamente la última capa ya visible (.is-active o .is-outgoing)
            const visibleCandidates = previousImgs.filter(
                (img) => img.classList.contains('is-active') || img.classList.contains('is-outgoing')
            );
            const baseImg = visibleCandidates.length
                ? visibleCandidates[visibleCandidates.length - 1]
                : (previousImgs[previousImgs.length - 1] || null);

            previousImgs.forEach((staleImg) => {
                if (staleImg !== baseImg && staleImg.parentNode === containerEl) {
                    containerEl.removeChild(staleImg);
                }
            });

            if (baseImg) {
                baseImg.classList.remove('is-active');
                baseImg.classList.add('is-outgoing');
            }

            containerEl.appendChild(newImg);
            // Forzar cálculo de estilo inicial (opacity: 0) antes de activar la transición a opacity: 1
            void newImg.offsetWidth;

            return new Promise((resolve) => {
                requestAnimationFrame(() => {
                    if (slideGenMap.get(containerEl) !== nextGen) {
                        resolve();
                        return;
                    }
                    newImg.classList.add('is-active');

                    let cleaned = false;
                    const cleanup = () => {
                        if (cleaned) return;
                        cleaned = true;
                        Array.from(containerEl.querySelectorAll('img.gc-slide')).forEach((oldImg) => {
                            if (oldImg !== newImg && oldImg.parentNode === containerEl) {
                                containerEl.removeChild(oldImg);
                            }
                        });
                    };

                    newImg.addEventListener('transitionend', cleanup, { once: true });
                    setTimeout(cleanup, 1100);
                    resolve();
                });
            });
        });
    }

    // 3. Galería de Portada Aleatoria e Intercalada (Exclusiva carpeta Modelo, sin zoom)
    function initModeloCoverShowcase() {
        const coverPool = (typeof joyasModeloCover !== 'undefined' && Array.isArray(joyasModeloCover) && joyasModeloCover.length >= 3)
            ? joyasModeloCover.slice()
            : [];
        if (!coverPool.length) return;

        const frames = [mainSlidesEl, sub1SlidesEl, sub2SlidesEl];
        if (frames.some(f => !f)) return;

        const showcaseRoot = document.getElementById('interactive-gallery-container') || mainSlidesEl;
        const currentVisible = [null, null, null];
        let deck = [];
        let frameTurn = 0;
        let cycleTimer = null;
        let isShowcaseVisible = true;

        function shuffleArray(arr) {
            const copy = arr.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = copy[i];
                copy[i] = copy[j];
                copy[j] = tmp;
            }
            return copy;
        }

        function drawNextModeloPhoto() {
            if (!deck.length) {
                deck = shuffleArray(coverPool);
            }
            // Buscar la primera foto del mazo barajado que no esté visible actualmente en ninguno de los 3 cuadros
            let chosenIdx = deck.findIndex(src => !currentVisible.includes(src));
            if (chosenIdx === -1) {
                deck = shuffleArray(coverPool);
                chosenIdx = deck.findIndex(src => !currentVisible.includes(src));
                if (chosenIdx === -1) chosenIdx = 0;
            }
            const [picked] = deck.splice(chosenIdx, 1);

            // Pre-calentar en caché la siguiente foto del mazo para transición instantánea
            if (deck.length) {
                const preloadImg = new Image();
                preloadImg.src = deck[0];
            }
            return picked;
        }

        function stopCycle() {
            if (cycleTimer !== null) {
                clearTimeout(cycleTimer);
                cycleTimer = null;
            }
        }

        function scheduleNextCycle() {
            stopCycle();
            if (document.hidden || !isShowcaseVisible) return;

            cycleTimer = setTimeout(() => {
                cycleTimer = null;
                if (document.hidden || !isShowcaseVisible) return;

                const targetTurn = frameTurn;
                frameTurn = (frameTurn + 1) % frames.length;
                const nextSrc = drawNextModeloPhoto();
                currentVisible[targetTurn] = nextSrc;

                crossfadeSlide(frames[targetTurn], nextSrc).finally(() => {
                    scheduleNextCycle();
                });
            }, 2600);
        }

        // Selección aleatoria inicial limpia sobre las imágenes base sin doble destello
        frames.forEach((frameEl, idx) => {
            const initialSrc = drawNextModeloPhoto();
            currentVisible[idx] = initialSrc;
            const existingImg = frameEl.querySelector('img.gc-slide');
            if (existingImg) {
                existingImg.loading = 'eager';
                existingImg.src = initialSrc;
                existingImg.classList.add('is-active');
                existingImg.classList.remove('is-outgoing');
            } else {
                crossfadeSlide(frameEl, initialSrc);
            }
        });

        if ('IntersectionObserver' in window && showcaseRoot) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    isShowcaseVisible = entry.isIntersecting;
                    if (isShowcaseVisible && !document.hidden) {
                        if (cycleTimer === null) scheduleNextCycle();
                    } else {
                        stopCycle();
                    }
                });
            }, { rootMargin: '200px 0px', threshold: 0.01 });
            observer.observe(showcaseRoot);
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopCycle();
            } else if (isShowcaseVisible && cycleTimer === null) {
                scheduleNextCycle();
            }
        });

        scheduleNextCycle();
    }

    // 4. Renderizar la Galería Interactiva (Únicamente Fotografías Limpias)
    function renderInteractiveGrid(animateNewFrom = 0) {
        if (!gridContainer) return;
        const slice = activeItems.slice(0, visibleCount);

        if (animateNewFrom === 0) {
            gridContainer.innerHTML = '';
        }

        slice.forEach((item, index) => {
            if (index < animateNewFrom) return;

            const card = document.createElement('div');
            card.className = 'joya-card';
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', 'Ver fotografía en tamaño completo');
            card.innerHTML = `
                <img src="${item.src}" alt="Joyería Neny" class="joya-card__img" loading="${index < 8 ? 'eager' : 'lazy'}" decoding="async" />
            `;

            const openHandler = () => openLightbox(index);
            card.addEventListener('click', openHandler);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openHandler();
                }
            });

            gridContainer.appendChild(card);
        });

        const shown = Math.min(visibleCount, activeItems.length);

        if (loadMoreBtn && loadMoreText) {
            const remaining = activeItems.length - shown;
            if (remaining > 0) {
                loadMoreBtn.classList.remove('hidden');
                loadMoreText.textContent = 'Ver más fotografías';
            } else {
                loadMoreBtn.classList.add('hidden');
            }
        }

        if (collapseBtn) {
            if (shown > PAGE_SIZE) {
                collapseBtn.classList.remove('hidden');
            } else {
                collapseBtn.classList.add('hidden');
            }
        }

        if (typeof anime !== 'undefined') {
            const allCards = Array.from(gridContainer.children);
            const targetCards = allCards.slice(animateNewFrom);
            if (targetCards.length) {
                anime({
                    targets: targetCards,
                    opacity: [0, 1],
                    translateY: [14, 0],
                    delay: anime.stagger(35),
                    duration: 420,
                    easing: 'easeOutCubic'
                });
            }
        }
    }

    // 5. Seleccionar Categoría
    function selectCategory(catId) {
        activeCategoryId = catId;
        activeItems = getItemsForCategory(catId);
        visibleCount = PAGE_SIZE;

        renderCategoryTabs();
        renderInteractiveGrid(0);
    }

    // 6. Lightbox Minimalista con Transición Suave
    function updateLightboxImage(animateFade = false) {
        if (!activeItems.length || !lightboxImg) return;
        const total = activeItems.length;
        lightboxIdx = ((lightboxIdx % total) + total) % total;
        const item = activeItems[lightboxIdx];

        if (!animateFade) {
            lightboxImg.src = item.src;
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
            return;
        }

        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.97)';
        setTimeout(() => {
            lightboxImg.src = item.src;
            lightboxImg.onload = () => {
                lightboxImg.style.opacity = '1';
                lightboxImg.style.transform = 'scale(1)';
            };
        }, 140);
    }

    function openLightbox(index) {
        if (!lightbox || !activeItems.length) return;
        lightboxIdx = index;
        updateLightboxImage(false);
        lightbox.setAttribute('aria-hidden', 'false');
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Eventos de Paginación
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            const prevCount = visibleCount;
            visibleCount = Math.min(activeItems.length, visibleCount + PAGE_SIZE);
            renderInteractiveGrid(prevCount);
        });
    }

    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => {
            visibleCount = PAGE_SIZE;
            renderInteractiveGrid(0);
            const explorerEl = document.getElementById('joyas-catalogo-interactivo');
            if (explorerEl) explorerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // Eventos del Lightbox
    if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('jewel-lightbox__stage')) {
                closeLightbox();
            }
        });
        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        lightbox.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(deltaX) > 45) {
                if (deltaX < 0) {
                    lightboxIdx = (lightboxIdx + 1) % activeItems.length;
                } else {
                    lightboxIdx = (lightboxIdx - 1 + activeItems.length) % activeItems.length;
                }
                updateLightboxImage(true);
            }
        }, { passive: true });
    }

    if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxIdx = (lightboxIdx - 1 + activeItems.length) % activeItems.length;
            updateLightboxImage(true);
        });
    }

    if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxIdx = (lightboxIdx + 1) % activeItems.length;
            updateLightboxImage(true);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') {
            lightboxIdx = (lightboxIdx - 1 + activeItems.length) % activeItems.length;
            updateLightboxImage(true);
        }
        if (e.key === 'ArrowRight') {
            lightboxIdx = (lightboxIdx + 1) % activeItems.length;
            updateLightboxImage(true);
        }
    });

    // Inicializar Galería de Portada (Modelo) y Galería de Categorías
    initModeloCoverShowcase();
    selectCategory(activeCategoryId);
})();


