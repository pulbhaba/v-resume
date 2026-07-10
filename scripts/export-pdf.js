import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function exportPDF() {
  const args = process.argv.slice(2);
  const layout = args[0] || 'classic';
  const format = args[1] || 'A4';
  
  const outputDir = path.join(__dirname, '../output');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    
    // Try ports in common Vite range
    const ports = [4173, 5173, 5174, 5175, 5176];
    let connected = false;

    for (const port of ports) {
      const url = `http://localhost:${port}?layout=${layout}`;
      try {
        console.log(`Trying to connect to ${url}...`);
        await page.goto(url, { waitUntil: 'networkidle', timeout: 5000 });
        connected = true;
        console.log(`Connected to ${url}`);
        break;
      } catch {
        console.log(`Port ${port} not available or timed out.`);
      }
    }

    if (!connected) {
      throw new Error('Could not connect to any local dev server ports (5173-5176). Please make sure "npm run dev" is running.');
    }
    
    // Wait a bit for any remaining animations
    await page.waitForTimeout(1000);

    const pdfPath = path.join(outputDir, 'cv.pdf');
    console.log(`Exporting PDF with layout "${layout}" and page size "${format}"...`);
    await page.pdf({
      path: pdfPath,
      format: format,
      printBackground: true,
      preferCSSPageSize: true,
    });

    console.log(`PDF exported successfully to ${pdfPath}`);
  } catch (error) {
    console.error('Error exporting PDF:', error.message || error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

exportPDF();
