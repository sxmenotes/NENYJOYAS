import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pagesToTest = ['/', '/catalogo.html'];

test.describe('Auditoría General de Joyas Neni', () => {

  for (const path of pagesToTest) {
    test.describe(`Página: ${path}`, () => {
      
      test('Sin errores de consola de JavaScript', async ({ page }) => {
        const errors: string[] = [];
        page.on('console', msg => {
          if (msg.type() === 'error') {
            errors.push(msg.text());
          }
        });
        await page.goto(path);
        // Esperamos un momento para que se ejecute JS
        await page.waitForTimeout(1000);
        expect(errors).toEqual([]);
      });

      test('Tiempo de carga aceptable (< 5 segundos)', async ({ page }) => {
        const start = Date.now();
        await page.goto(path, { waitUntil: 'networkidle' });
        const loadTime = Date.now() - start;
        expect(loadTime).toBeLessThan(5000);
      });

      test('Validación de links e imágenes sin errores (sin 404)', async ({ page }) => {
        const failedRequests: string[] = [];
        page.on('response', response => {
          // Ignoramos Google Analytics/Tag Manager/Whatsapp
          const url = response.url();
          if (url.includes('google') || url.includes('wa.me')) return;
          if (response.status() >= 400 && response.status() !== 999) {
            failedRequests.push(`Status ${response.status()}: ${url}`);
          }
        });
        await page.goto(path, { waitUntil: 'networkidle' });
        
        // Revisamos manualmente todos los href locales por si acaso
        const locs = await page.$$eval('a', links => links.map(a => a.href));
        for (const link of locs) {
            if(link.startsWith('http://localhost') && !link.includes('#')) {
                const res = await page.request.get(link);
                expect(res.ok()).toBeTruthy();
            }
        }
        expect(failedRequests).toEqual([]);
      });

      test('Captura visual Full Page', async ({ page }) => {
        await page.addInitScript(() => {
          let s = 42;
          Math.random = () => {
            s = (1103515245 * s + 12345) % 2147483648;
            return s / 2147483648;
          };
        });
        await page.goto(path, { waitUntil: 'networkidle' });
        const name = path === '/' ? 'homepage' : 'catalogo';
        const mask = path === '/' 
          ? [page.locator('#featuredWatchesGrid'), page.locator('.jewel-showcase'), page.locator('#festinaCinemaStage')] 
          : [];
        if (path === '/catalogo.html') {
          await expect(page.locator('#catalogCampaignPopup')).toHaveClass(/is-open/);
          await page.waitForTimeout(450);
        }
        await expect(page).toHaveScreenshot(`${name}-full.png`, { 
          fullPage: true, 
          animations: 'disabled',
          mask,
          maxDiffPixelRatio: 0.1
        });
      });

      test('Sin desbordamiento horizontal (Responsive/Móvil)', async ({ page }) => {
        await page.goto(path, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(400);
        const dims = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(dims.scrollWidth).toBeLessThanOrEqual(dims.innerWidth);
      });

      test('Accesibilidad Básica (Axe Core)', async ({ page }) => {
        await page.goto(path);
        const results = await new AxeBuilder({ page })
          .disableRules(['color-contrast', 'region'])
          .analyze();
        expect(results.violations.length).toBe(0);
      });
    });
  }

  test('Portada Festina (#relojeria) y Galería Orfebrería (#joyeria) operativas', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // Portada Festina: visor, botón de sonido y 3 tarjetas dentro del viewport
    const stage = page.locator('#festinaCinemaStage');
    const muteBtn = page.locator('#festinaMuteBtn');
    const videoA = page.locator('#festinaVideoA');
    await stage.scrollIntoViewIfNeeded();
    await expect(stage).toBeVisible();
    await expect(muteBtn).toBeVisible();

    await expect.poll(() => videoA.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);
    await muteBtn.click();
    await expect.poll(() => videoA.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
    await muteBtn.click();
    await expect.poll(() => videoA.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);

    const watchCards = page.locator('#featuredWatchesGrid > div');
    await expect(watchCards).toHaveCount(3);
    const vp = page.viewportSize()!;
    for (let i = 0; i < 3; i++) {
      const box = await watchCards.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(vp.width + 1);
    }

    // Galería Orfebrería: sin "Destacados", con "Cadenas" y "Estudio Clásico" con imágenes cargadas
    const tabs = page.locator('#joyasCategoryTabs button');
    const tabTexts = await tabs.allTextContents();
    expect(tabTexts).not.toContain('Destacados');
    expect(tabTexts).toContain('Cadenas');
    expect(tabTexts).toContain('Estudio Clásico');

    await page.locator('#joyasCategoryTabs button', { hasText: 'Estudio Clásico' }).click();
    const firstImg = page.locator('#joyasInteractiveGrid .joya-card__img').first();
    await expect(firstImg).toBeVisible();
    await firstImg.scrollIntoViewIfNeeded();
    await expect.poll(() => firstImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  });

  test('Pop-up de Campaña en Catálogo (#catalogCampaignPopup)', async ({ page }) => {
    await page.goto('/catalogo.html', { waitUntil: 'domcontentloaded' });

    const popup = page.locator('#catalogCampaignPopup');
    const card = page.locator('#catalogCampaignCard');
    const closeBtn = page.locator('#closeCatalogPopupBtn');

    await expect(popup).toHaveClass(/is-open/);
    await expect(card).toBeVisible();

    const vp = page.viewportSize()!;
    const box = await card.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(vp.width + 1);
    expect(box!.y + box!.height).toBeLessThanOrEqual(vp.height + 1);

    await closeBtn.click();
    await expect(popup).not.toHaveClass(/is-open/);
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('');
  });

  test('Validación Formulario de Contacto (WhatsApp URL)', async ({ page, context }) => {
    await page.goto('/');

    await page.fill('#formName', 'Juan Perez');
    await page.fill('#formPhone', '987654321');
    await page.click('#btnSelectRelojes');
    await page.fill('#formMessage', 'Prueba automatizada');

    // Interceptar la nueva pestaña que se abre
    const pagePromise = context.waitForEvent('page');
    await page.click('button[type="submit"]');
    const newPage = await pagePromise;
    
    const waUrl = newPage.url();
    expect(waUrl).toMatch(/(wa\.me\/56996234090|api\.whatsapp\.com\/send\/\?phone=56996234090)/);
    expect(decodeURIComponent(waUrl).replace(/\+/g, ' ')).toContain('Juan Perez');
    await newPage.close();
  });

});
