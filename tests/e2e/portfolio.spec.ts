import path from 'node:path';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = path.resolve(
  'C:/Users/Admin/.gemini/antigravity/brain/44eadabe-b3bf-43d7-9457-d3ccadbc210d/scratch/screenshots'
);

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'laptop-1280', width: 1280, height: 800 },
  { name: 'tablet-862', width: 862, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 780 },
];

test.describe('AI Agent Studio Portfolio visual & functional verification', () => {
  for (const vp of VIEWPORTS) {
    test(`renders cleanly with zero horizontal overflow at ${vp.name}`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(850);

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);

      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${vp.name}-hero.png`),
        fullPage: false,
      });

      if (vp.name === 'mobile-390') {
        await page.getByRole('button', { name: /Open navigation menu/i }).click();
        await page.waitForTimeout(300);
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `mobile-390-drawer.png`),
          fullPage: false,
        });
        await page.getByRole('button', { name: /Close navigation menu/i }).click();
      }

      expect(consoleErrors).toEqual([]);
    });
  }

  test('interactive pipeline, architecture lab, and dedicated project route work', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(850);

    // 1. Hero interactive pipeline state switch
    await page.getByRole('tab', { name: 'Refused' }).click();
    await expect(
      page.getByText(/Cosine distance exceeds 0\.55 threshold/i)
    ).toBeVisible();

    // 2. Scroll through Philosophy & Systems and verify all 4 live Streamlit app links
    const systemsSection = page.locator('#systems');
    await systemsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    const expectedLiveUrls = [
      'https://ai-agent-internship-portfolio.streamlit.app/',
      'https://ai-agent-review-summariser.streamlit.app/',
      'https://ai-agent-campus-faq-agent.streamlit.app/',
      'https://ai-agent-research-brief-generator.streamlit.app/',
    ];
    for (const url of expectedLiveUrls) {
      await expect(systemsSection.locator(`a[href="${url}"]`)).toBeVisible();
    }
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-systems.png'),
      fullPage: false,
    });

    // 3. Architecture Visualization Lab switch
    const archSection = page.locator('#architecture');
    await archSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    await archSection.getByRole('tab', { name: /Campus Knowledge Assistant/i }).click();
    await page.waitForTimeout(450);
    await expect(archSection.getByText(/Open Full Campus Knowledge Assistant Spec/i)).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-architecture.png'),
      fullPage: false,
    });

    // 4. Testing & About
    await page.locator('#testing').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-testing.png'),
      fullPage: false,
    });

    // 5. Navigate to dedicated project detail route
    await page.getByRole('link', { name: /Inspect Case Study/i }).first().click();
    await page.waitForURL('**/systems/workflow-automation');
    await expect(
      page.getByRole('heading', { name: /Workflow Automation Agent/i })
    ).toBeVisible();
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-1440-detail.png'),
      fullPage: false,
    });

    // 6. Switch tabs on detail route
    await page.getByRole('tab', { name: 'TESTING' }).click();
    await expect(page.getByText('test_load_sample_dataset')).toBeVisible();

    await page.getByRole('tab', { name: 'TECH STACK' }).click();
    await expect(page.getByText(/AttendanceStatusReport/i).first()).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });
});
