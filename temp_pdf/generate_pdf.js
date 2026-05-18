const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

(async () => {
  try {
    console.log("Launching headless Chrome browser...");
    const browser = await puppeteer.launch({
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    
    const htmlPath = path.resolve(__dirname, '../index.html');
    const pdfPath = 'c:\\Users\\Parthiv\\OneDrive\\Desktop\\Portfolio\\public\\resume.pdf';
    
    console.log(`Loading local HTML file: ${htmlPath}`);
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
    
    console.log("Generating high-quality PDF directly into Portfolio assets...");
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0px',
        right: '0px',
        bottom: '0px',
        left: '0px'
      }
    });
    
    console.log(`PDF successfully generated and saved to: ${pdfPath}`);
    
    await browser.close();
    console.log("Browser closed. PDF generation complete!");
  } catch (error) {
    console.error("Error during PDF generation:", error);
    process.exit(1);
  }
})();
