const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  let grandTotal = 0;

  for (let seed = 17; seed <= 26; seed++) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

    console.log(`Opening ${url}`);

    await page.goto(url, {
      waitUntil: 'networkidle'
    });

    // Wait for the table to appear
    await page.waitForSelector('table');

    // Read every table cell
    const values = await page.$$eval('table td', tds =>
      tds.map(td => Number(td.textContent.trim()))
    );

    const sum = values.reduce((a, b) => a + b, 0);

    console.log(`Seed ${seed}: ${sum}`);

    grandTotal += sum;
  }

  console.log('========================');
  console.log('TOTAL =', grandTotal);
  console.log('========================');

  await browser.close();
})();

