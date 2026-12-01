const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TARGET_DIRS = [path.join(ROOT, 'src'), path.join(ROOT, 'scripts')];

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else results.push(full);
  }
  return results;
}

function checkJavaScriptFiles() {
  const jsFiles = TARGET_DIRS.flatMap((d) => walk(d)).filter((f) => f.endsWith('.js'));
  for (const file of jsFiles) {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  }
  return jsFiles.length;
}

function checkHtmlLocalReferences() {
  const htmlFiles = walk(path.join(ROOT, 'src')).filter((f) => f.endsWith('.html'));
  const missing = [];

  for (const htmlFile of htmlFiles) {
    const html = fs.readFileSync(htmlFile, 'utf8');
    const dir = path.dirname(htmlFile);
    const matches = html.matchAll(/(?:src|href)="([^"]+)"/g);
    for (const match of matches) {
      const ref = match[1];
      if (/^(https?:|#|mailto:|data:)/i.test(ref)) continue;
      const target = path.resolve(dir, ref.split('?')[0]);
      if (!fs.existsSync(target)) {
        missing.push(`${path.relative(ROOT, htmlFile)} -> ${ref}`);
      }
    }
  }
  return { htmlCount: htmlFiles.length, missing };
}

try {
  const jsCount = checkJavaScriptFiles();
  const { htmlCount, missing } = checkHtmlLocalReferences();
  if (missing.length > 0) {
    console.error('Missing local HTML references:\n' + missing.join('\n'));
    process.exit(1);
  }
  console.log(`Build check passed: ${jsCount} JS files, ${htmlCount} HTML files verified.`);
} catch (err) {
  console.error('Build check failed:', err.message);
  process.exit(1);
}
