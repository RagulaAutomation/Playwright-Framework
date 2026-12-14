import { test, expect } from '@playwright/test';

test('Screenshots', async ({ page }) => {

    // Open Amazon website
    await page.goto('https://www.amazon.in/');

    // 1. Capture visible part of the webpage
    await page.screenshot({path: 'Screenshots/amazon.png'});

    // 2. Capture full-page screenshot
    await page.screenshot({path: 'Screenshots/amazon-fullpage.png',fullPage: true});

    // 3. Capture screenshot with dynamic timestamp
    await page.screenshot({path: `Screenshots/amazonS-${Date.now()}.png` });

    // 4. Capture screenshot of a particular element
    const ele = page.locator('#twotabsearchtextbox');

    await ele.screenshot({path: 'Screenshots/amazon-searchbox.png'});

});