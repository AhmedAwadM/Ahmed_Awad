import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

function hasIndexableHtml(dir) {
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      if (hasIndexableHtml(fullPath)) return true;
    } else if (entry.endsWith('.html')) {
      const content = readFileSync(fullPath, 'utf8');
      if (content.includes('data-pagefind-body')) return true;
    }
  }
  return false;
}

if (hasIndexableHtml('dist')) {
  console.log('Building Pagefind search index...');
  execSync('npx pagefind --site dist', { stdio: 'inherit' });
} else {
  console.log('Skipping Pagefind (Launching Soon mode: no indexable content pages).');
}
