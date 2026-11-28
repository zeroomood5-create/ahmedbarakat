import puppeteer from 'puppeteer-core';
import path from 'path';

const executablePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Tiger\\.gemini\\antigravity\\brain\\f89c9214-13f7-40b0-8737-74775764234d';
const desktopPath = path.join(artifactDir, 'phase3_desktop.png');
const mobilePath = path.join(artifactDir, 'phase3_mobile.png');

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 350;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          // Scroll back to top
          window.scrollTo(0, 0);
          resolve();
        }
      }, 80);
    });
  });
}

async function run() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // 1. Desktop capture
  console.log('Capturing Desktop view (1440x900)...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Trigger whileInView observers by scrolling
  await autoScroll(page);
  await new Promise(resolve => setTimeout(resolve, 1500));

  await page.screenshot({ path: desktopPath, fullPage: true });
  console.log('Desktop screenshot saved to:', desktopPath);

  // 2. Mobile capture
  console.log('Capturing Mobile view (390x844)...');
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Trigger whileInView observers by scrolling
  await autoScroll(page);
  await new Promise(resolve => setTimeout(resolve, 1500));

  await page.screenshot({ path: mobilePath, fullPage: true });
  console.log('Mobile screenshot saved to:', mobilePath);

  await browser.close();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
