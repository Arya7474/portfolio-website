const path = require('path');

const screenshotDir = '/Users/scorvicsdomain/.gemini/antigravity/brain/27ea3593-3f1c-4366-83ba-ab0353b3430c';

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
  console.log('Launching browser...');
  const { default: puppeteer } = await import('puppeteer-core');
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    defaultViewport: { width: 375, height: 667 }
  });

  const page = await browser.newPage();
  console.log('Navigating to http://localhost:8000/...');
  await page.goto('http://localhost:8000/', { waitUntil: 'networkidle2' });

  const viewports = [320, 360, 375, 414, 768, 1024, 1440];
  
  for (const width of viewports) {
    await page.setViewport({ width, height: 800 });
    await sleep(200);
    
    const dimensions = await page.evaluate(() => {
      return {
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        bodyOffsetWidth: document.body.offsetWidth
      };
    });
    
    console.log(`Viewport Width: ${width}px | scrollWidth: ${dimensions.scrollWidth}px | bodyScrollWidth: ${dimensions.bodyScrollWidth}px`);
    
    if (dimensions.scrollWidth > dimensions.innerWidth) {
      console.error(`  [WARNING] Horizontal overflow detected at ${width}px!`);
      // Let's find which element is overflowing!
      const overflownElement = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const elements = document.querySelectorAll('*');
        let worst = null;
        let maxVal = 0;
        for (const el of elements) {
          const rect = el.getBoundingClientRect();
          if (rect.right > window.innerWidth + 1) {
            const val = rect.right - window.innerWidth;
            if (val > maxVal) {
              maxVal = val;
              worst = {
                tagName: el.tagName,
                id: el.id,
                className: el.className,
                rectRight: rect.right,
                rectLeft: rect.left,
                rectWidth: rect.width,
                overflowVal: val
              };
            }
          }
        }
        return worst;
      });
      if (overflownElement) {
        console.error(`  Worst Element: <${overflownElement.tagName.toLowerCase()} id="${overflownElement.id}" class="${overflownElement.className}"> has width ${overflownElement.rectWidth}px and extends to right position ${overflownElement.rectRight}px`);
      }
      
      // Log all children of .hero-content
      const childrenInfo = await page.evaluate(() => {
        const parent = document.querySelector('.hero-content');
        if (!parent) return [];
        return Array.from(parent.children).map(child => ({
          tagName: child.tagName,
          id: child.id,
          className: child.className,
          width: child.offsetWidth,
          scrollWidth: child.scrollWidth,
          boundingBoxWidth: child.getBoundingClientRect().width
        }));
      });
      console.log('  Children of .hero-content:');
      childrenInfo.forEach(child => {
        console.log(`    <${child.tagName.toLowerCase()} id="${child.id}" class="${child.className}"> | offsetWidth: ${child.width}px | boundingBoxWidth: ${child.boundingBoxWidth}px`);
      });
    } else {
      console.log(`  [OK] No horizontal overflow!`);
    }
  }

  // Capture final screenshots
  await page.setViewport({ width: 375, height: 667 });
  await sleep(500);
  await page.screenshot({ path: path.join(screenshotDir, '10_mobile_final.png') });
  
  await page.setViewport({ width: 768, height: 1024 });
  await sleep(500);
  await page.screenshot({ path: path.join(screenshotDir, '11_tablet_final.png') });

  console.log('Responsive overflow checks completed.');
  await browser.close();
})();
