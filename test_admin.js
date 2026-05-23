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
    defaultViewport: { width: 1200, height: 800 }
  });

  const page = await browser.newPage();
  
  // Intercept and block Firebase scripts to test Local Fallback Mode
  console.log('Enabling Request Interception to block Firebase SDK...');
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    if (request.url().includes('firebasejs') || request.url().includes('firestore.googleapis.com') || request.url().includes('identitytoolkit.googleapis.com')) {
      console.log(`  [BLOCKED] ${request.url()}`);
      request.abort();
    } else {
      request.continue();
    }
  });

  console.log('Navigating to http://localhost:8000/...');
  await page.goto('http://localhost:8000/', { waitUntil: 'networkidle2' });

  // 1. Check default hero title badge
  const initialBadge = await page.evaluate(() => {
    return document.getElementById('dynamic-badge').textContent;
  });
  console.log(`Initial Hero Title Badge: "${initialBadge}"`);

  // 2. Click terminal to focus input
  console.log('Focusing terminal...');
  await page.click('#terminal-body');
  await sleep(200);

  // 3. Type "sudo" and press Enter
  console.log('Typing "sudo"...');
  await page.type('#terminal-input', 'sudo');
  await page.keyboard.press('Enter');
  await sleep(300);

  // 4. Verify password mode
  const terminalState = await page.evaluate(() => {
    const input = document.getElementById('terminal-input');
    const prompt = document.querySelector('.terminal-input-line .prompt');
    return {
      type: input.type,
      promptText: prompt.textContent
    };
  });
  console.log(`Terminal Prompt Mode: "${terminalState.promptText}" (Input type: ${terminalState.type})`);
  if (terminalState.type !== 'password' || terminalState.promptText !== 'Password: ') {
    console.error('FAIL: Terminal did not transition to password mode!');
    process.exit(1);
  }

  // 5. Type correct local password "admin"
  console.log('Typing correct local fallback password "admin"...');
  await page.type('#terminal-input', 'admin');
  await page.keyboard.press('Enter');
  await sleep(1500); // wait for authentication and dashboard loading

  // 6. Verify admin panel is visible
  const adminPanelVisible = await page.evaluate(() => {
    const panel = document.getElementById('admin-panel');
    return panel && window.getComputedStyle(panel).display !== 'none';
  });
  console.log(`Admin Panel Visible: ${adminPanelVisible}`);
  if (!adminPanelVisible) {
    console.error('FAIL: Admin Panel did not open after entering password!');
    process.exit(1);
  }

  // Take screenshot of admin panel
  await page.screenshot({ path: path.join(screenshotDir, '12_admin_panel_open.png') });
  console.log('Captured admin panel open state.');

  // 7. Verify tab button wrapping has been fixed
  const isWrapped = await page.evaluate(() => {
    const tabBtns = document.querySelectorAll('.admin-sidebar .tab-btn');
    for (const btn of tabBtns) {
      // Check if button text height matches normal line height or if height indicates wrapping
      if (btn.textContent.includes('Actions') && btn.offsetHeight > 45) {
        return true;
      }
    }
    return false;
  });
  console.log(`Sidebar Tab Buttons wrapped: ${isWrapped}`);
  if (isWrapped) {
    console.error('FAIL: Sidebar tab buttons are still wrapping!');
    process.exit(1);
  }

  // 8. Modify Hero Badge in the profile form
  console.log('Modifying Title/Badge in Admin Form...');
  await page.evaluate(() => {
    const badgeInput = document.getElementById('admin-badge');
    badgeInput.value = 'Distinguished Enterprise Architect';
  });

  // 9. Save Changes
  console.log('Clicking Save...');
  // Intercept dialog alerts since save Action triggers alert()
  page.on('dialog', async dialog => {
    console.log(`  [DIALOG] "${dialog.message()}"`);
    await dialog.accept();
  });
  await page.click('#admin-save-btn');
  await sleep(1000); // wait for reload/re-render

  // 10. Verify change reflected in Hero section badge
  const updatedBadge = await page.evaluate(() => {
    return document.getElementById('dynamic-badge').textContent;
  });
  console.log(`Updated Hero Title Badge: "${updatedBadge}"`);
  if (updatedBadge !== 'Distinguished Enterprise Architect') {
    console.error('FAIL: Title Badge was not updated in the UI!');
    process.exit(1);
  }
  console.log('SUCCESS: Local fallback and admin workflow completed successfully!');

  // Reset to default
  console.log('Purging test state...');
  await page.evaluate(() => {
    localStorage.removeItem("portfolio_data");
  });

  await browser.close();
})();
