const { chromium } = require('playwright');
const fs = require('fs');

(async () => {

    const browser = await chromium.launch({
        headless: true
    });

    const page = await browser.newPage({
        viewport: {
            width: 1600,
            height: 900
        }
    });

    await page.goto('https://example.com');

    fs.mkdirSync('output', { recursive: true });

    await page.screenshot({
        path: 'output/example.png',
        fullPage: true
    });

    await browser.close();

    console.log("Screenshot created.");

})();