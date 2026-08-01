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

    await page.goto(
        'https://www.google.com/maps/search/ITP+AUTO+VITAN',
        {
            waitUntil: 'networkidle',
            timeout: 60000
        }
    );

    fs.mkdirSync('output', { recursive: true });

    await page.screenshot({
        path: 'output/google-maps.png',
        fullPage: true
    });

    console.log(await page.title());

    await browser.close();
})();