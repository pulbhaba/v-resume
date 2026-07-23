import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { load as loadYaml } from 'js-yaml';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_HOSTS = ['localhost', '127.0.0.1'];
const DEFAULT_PORTS = [4173, 5173, 5174, 5175, 5176];
const PAGE_LOAD_OPTIONS = { waitUntil: 'load', timeout: 10000 };

function parseArgs(args) {
  const options = {
    layout: undefined,
    format: undefined,
    outputDir: undefined,
    roles: [],
    batchMode: false,
    positional: [],
  };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === '--') {
      continue;
    }

    if (arg === '--layout' || arg === '-l') {
      options.layout = args[index + 1];
      index += 1;
      continue;
    }

    if (arg === '--format' || arg === '-f') {
      options.format = args[index + 1];
      index += 1;
      continue;
    }

    if (arg === '--output-dir' || arg === '-o') {
      options.outputDir = args[index + 1];
      index += 1;
      continue;
    }

    if (arg === '--role' || arg === '-r') {
      const role = args[index + 1];

      if (role) {
        options.roles.push(role);
      }

      index += 1;
      continue;
    }

    if (arg === '--roles') {
      options.batchMode = true;
      continue;
    }

    options.positional.push(arg);
  }

  if (!options.layout && !options.batchMode && options.positional.length > 0) {
    options.layout = options.positional.shift();
  }

  if (!options.format && !options.batchMode && options.positional.length > 0) {
    options.format = options.positional.shift();
  }

  options.roles.push(...options.positional);

  return {
    layout: options.layout || 'classic',
    format: options.format || 'A4',
    outputDir: options.outputDir
      ? path.resolve(process.cwd(), options.outputDir)
      : path.join(__dirname, '../output'),
    roles: options.roles.map((role) => role.trim()).filter(Boolean),
  };
}

function readYamlFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return undefined;
  }

  return loadYaml(fs.readFileSync(filePath, 'utf8'));
}

function getDefaultRole() {
  const header =
    readYamlFile(path.join(__dirname, '../data/header.yml')) ||
    readYamlFile(path.join(__dirname, '../example-data/header.yml'));

  if (!header || typeof header.title !== 'string' || !header.title.trim()) {
    throw new Error(
      'Could not determine a default role from data/header.yml or example-data/header.yml. Pass one with --role "Role Name".',
    );
  }

  return header.title.trim();
}

function slugifyRole(role) {
  const slug = role
    .trim()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return slug || 'cv';
}

function getPdfPath(outputDir, role, usedSlugs) {
  const slug = slugifyRole(role);
  let candidate = slug;
  let count = 2;

  while (usedSlugs.has(candidate)) {
    candidate = `${slug}-${count}`;
    count += 1;
  }

  usedSlugs.add(candidate);
  return path.join(outputDir, `${candidate}.pdf`);
}

function buildUrl(baseUrl, layout, role) {
  const url = new URL(baseUrl);
  url.searchParams.set('layout', layout);
  url.searchParams.set('role', role);
  return url.toString();
}

async function findLocalApp(browser, layout, role) {
  for (const port of DEFAULT_PORTS) {
    for (const host of DEFAULT_HOSTS) {
      const baseUrl = `http://${host}:${port}`;
      const url = buildUrl(baseUrl, layout, role);
      const page = await browser.newPage();

      try {
        console.log(`Trying to connect to ${url}...`);
        await page.goto(url, PAGE_LOAD_OPTIONS);
        console.log(`Connected to ${baseUrl}`);
        return { baseUrl, page };
      } catch (error) {
        const message = String(error.message || error).split('\n')[0];
        console.log(`${baseUrl} not available or timed out: ${message}`);
        await page.close().catch(() => {});
      }
    }
  }

  throw new Error(
    'Could not connect to any local dev server ports (4173, 5173-5176). Please make sure "npm run dev" or "pnpm dev" is running.',
  );
}

async function printRolePdf(page, { baseUrl, layout, format, outputDir, role, usedSlugs }) {
  const url = buildUrl(baseUrl, layout, role);
  const pdfPath = getPdfPath(outputDir, role, usedSlugs);

  console.log(`Rendering role "${role}" from ${url}...`);
  await page.goto(url, PAGE_LOAD_OPTIONS);

  // Wait a bit for any remaining animations
  await page.waitForTimeout(1000);

  console.log(`Exporting PDF with layout "${layout}" and page size "${format}"...`);
  await page.pdf({
    path: pdfPath,
    format: format,
    printBackground: true,
    preferCSSPageSize: true,
  });

  console.log(`PDF exported successfully to ${pdfPath}`);
}

async function exportPDF() {
  const options = parseArgs(process.argv.slice(2));
  const roles = options.roles.length > 0 ? options.roles : [getDefaultRole()];

  if (!fs.existsSync(options.outputDir)) {
    fs.mkdirSync(options.outputDir, { recursive: true });
  }

  let browser;

  try {
    browser = await chromium.launch();
    const { baseUrl, page } = await findLocalApp(browser, options.layout, roles[0]);
    const usedSlugs = new Set();

    for (const role of roles) {
      await printRolePdf(page, {
        baseUrl,
        layout: options.layout,
        format: options.format,
        outputDir: options.outputDir,
        role,
        usedSlugs,
      });
    }
  } catch (error) {
    console.error('Error exporting PDF:', error.message || error);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

exportPDF();
