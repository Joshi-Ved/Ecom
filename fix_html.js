import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filesToUpdate = [
  'admin.html',
  'admin_analytics.html',
  'admin_crm.html',
  'admin_scm.html'
];

for (const file of filesToUpdate) {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf8');

  // Fix the closing header tag
  content = content.replace(/<\/div>(\s*)<strong class="alert-title">/g, '</header>$1<strong class="alert-title">');
  
  // Fix the closing article tag
  content = content.replace(/<\/button>(\s*)<\/div>/g, '</button>$1</article>');
  
  // Fix alerts-sidebar inline styles
  content = content.replace(/<aside class="alerts-sidebar card"[^>]*>/g, '<aside class="alerts-sidebar card">');

  fs.writeFileSync(filePath, content, 'utf8');
}
console.log("HTML structure repaired!");
