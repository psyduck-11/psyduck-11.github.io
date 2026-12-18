import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const htmlPath = path.join(rootDir, 'resume', 'resume.html');
const pdfPath = path.join(rootDir, 'public', 'resume.pdf');
const namedPdfPath = path.join(rootDir, 'resume', 'Nguyen_Anh_Duc_Resume.pdf');

const candidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

const browser = candidates.find((p) => p && fs.existsSync(p));
if (!browser) {
  console.error('Could not find Chrome or Edge to render resume.pdf.');
  process.exit(1);
}

fs.mkdirSync(path.dirname(pdfPath), { recursive: true });

execFileSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${pdfPath}`,
    pathToFileURL(htmlPath).href,
  ],
  { stdio: 'inherit' }
);

if (!fs.existsSync(pdfPath) || fs.statSync(pdfPath).size === 0) {
  console.error('Failed to generate public/resume.pdf');
  process.exit(1);
}

fs.copyFileSync(pdfPath, namedPdfPath);
const bytes = fs.statSync(pdfPath).size;
console.log(`Generated ${pdfPath} (${bytes} bytes) using ${path.basename(browser)}`);
console.log(`Exported  ${namedPdfPath} (${bytes} bytes)`);
