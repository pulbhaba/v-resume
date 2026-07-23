import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { load as loadYaml } from 'js-yaml';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DEFAULT_HOSTS = ['localhost', '127.0.0.1'];
const DEFAULT_PORTS = [4173, 5173, 5174, 5175, 5176];
const PAGE_LOAD_OPTIONS = { waitUntil: 'load', timeout: 10000 };

function parseArgs(args) {
  const options = {
    layout: undefined,
    format: undefined,
    outputDir: undefined,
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

    options.positional.push(arg);
  }

  if (!options.layout && options.positional.length > 0) {
    options.layout = options.positional.shift();
  }

  if (!options.format && options.positional.length > 0) {
    options.format = options.positional.shift();
  }

  return {
    layout: options.layout || 'classic',
    format: options.format || 'A4',
    outputDir: options.outputDir
      ? path.resolve(process.cwd(), options.outputDir)
      : path.join(__dirname, '../output'),
  };
}

function readYamlFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return undefined;
  }

  return loadYaml(fs.readFileSync(filePath, 'utf8'));
}

function compareDataDirectoryNames(left, right) {
  if (left === 'data') {
    return -1;
  }

  if (right === 'data') {
    return 1;
  }

  return left.localeCompare(right);
}

function getDataDirectoryRole(directoryName) {
  const headerPath = path.join(PROJECT_ROOT, directoryName, 'header.yml');
  const header = readYamlFile(headerPath);

  if (!header || typeof header.title !== 'string' || !header.title.trim()) {
    throw new Error(
      `Could not determine a role for ${directoryName}. Expected ${path.relative(
        PROJECT_ROOT,
        headerPath,
      )} to include a non-empty "title".`,
    );
  }

  return header.title.trim();
}

function getDataDirectories() {
  const directories = fs
    .readdirSync(PROJECT_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.endsWith('data'))
    .map((entry) => entry.name)
    .sort(compareDataDirectoryNames)
    .map((directoryName) => ({
      name: directoryName,
      role: getDataDirectoryRole(directoryName),
    }));

  if (directories.length === 0) {
    throw new Error('Could not find any project-root directories matching "*data".');
  }

  return directories;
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

function buildUrl(baseUrl, layout, dataDirectory) {
  const url = new URL(baseUrl);
  url.searchParams.set('layout', layout);
  url.searchParams.set('data', dataDirectory);
  return url.toString();
}

async function findLocalApp(browser, layout, dataDirectory) {
  for (const port of DEFAULT_PORTS) {
    for (const host of DEFAULT_HOSTS) {
      const baseUrl = `http://${host}:${port}`;
      const url = buildUrl(baseUrl, layout, dataDirectory);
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

async function printRolePdf(page, { baseUrl, layout, format, outputDir, dataDirectory, role, usedSlugs }) {
  const url = buildUrl(baseUrl, layout, dataDirectory);
  const pdfPath = getPdfPath(outputDir, role, usedSlugs);

  console.log(`Rendering ${dataDirectory} as "${role}" from ${url}...`);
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
  const dataDirectories = getDataDirectories();

  if (!fs.existsSync(options.outputDir)) {
    fs.mkdirSync(options.outputDir, { recursive: true });
  }

  let browser;

  try {
    browser = await chromium.launch();
    const { baseUrl, page } = await findLocalApp(browser, options.layout, dataDirectories[0].name);
    const usedSlugs = new Set();

    for (const dataDirectory of dataDirectories) {
      await printRolePdf(page, {
        baseUrl,
        layout: options.layout,
        format: options.format,
        outputDir: options.outputDir,
        dataDirectory: dataDirectory.name,
        role: dataDirectory.role,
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
