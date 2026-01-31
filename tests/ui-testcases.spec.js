const { test, expect } = require('@playwright/test');

test('Pos_UI_0001 - Conversion occurs only after SPACE', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });

  const textarea = page.locator('#transliterateTextarea');

  await textarea.type('vanakkam', { delay: 50 });
  await page.keyboard.press(' ');

  const value = await textarea.inputValue();
  expect(value).toContain('வணக்கம்');
});


test('Neg_UI_0002 - No conversion without SPACE', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/', {
        waitUntil: 'domcontentloaded'
      });      

  const textarea = page.locator('#transliterateTextarea');

  await textarea.fill('vanakkam');
  await page.waitForTimeout(300);

  const value = await textarea.inputValue();
  expect(value).toBe('vanakkam');
});
