const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const PROFILE = path.join(__dirname, 'profile');
  const ctx = await chromium.launchPersistentContext(PROFILE, {
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: false, viewport: null,
    args: ['--remote-debugging-port=9222', '--start-maximized', '--disable-blink-features=AutomationControlled', '--no-first-run', '--no-default-browser-check',
      '--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights'],
    ignoreDefaultArgs: ['--enable-automation'],
  });
  const page = ctx.pages()[0] || await ctx.newPage();
  page.on('console', m => { const t = m.text(); if (/CORS|local address|blocked/i.test(t)) console.log('CONSOLE:', t.slice(0, 160)); });
  await page.goto('https://webgispro.e6yun.com/map/#/track', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(10000);
  const info = await page.evaluate(() => ({
    maplet: !!window.maplet,
    input: !!document.querySelector('.tack-search-box .el-select.item-r input'),
    bodyLen: (document.body.innerText || '').length,
  }));
  console.log('INFO:', JSON.stringify(info));
  await page.screenshot({ path: path.join(__dirname, '..', 'outputs', '_diag_ready.png') });
  await ctx.close();
})();
