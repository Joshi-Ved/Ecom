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

  // Replace Critical
  content = content.replace(
    /<div class="alert-item" style="background: rgba\(255, 92, 92, 0\.05\); border-left: 4px solid #ff5c5c; padding: 1\.25rem; border-radius: 8px;">/g,
    '<article class="alert-card critical">'
  );
  content = content.replace(
    /<span style="font-size: 0\.75rem; font-weight: 800; color: #ff5c5c; text-transform: uppercase; letter-spacing: 1px;">Ticket Raised<\/span>/g,
    '<span class="alert-badge">Ticket Raised</span>'
  );
  content = content.replace(
    /<button style="margin-top: 1rem; background: transparent; border: 1px solid rgba\(255, 92, 92, 0\.5\); color: #ff5c5c; padding: 0\.4rem 1rem; border-radius: 4px; font-size: 0\.75rem; cursor: pointer; font-weight: 600; width: 100%; text-transform: uppercase;">Escalate to Tier 3<\/button>/g,
    '<button class="alert-btn action">Escalate to Tier 3</button>'
  );

  // Replace Warning
  content = content.replace(
    /<div class="alert-item" style="background: rgba\(255, 166, 0, 0\.05\); border-left: 4px solid #ffa600; padding: 1\.25rem; border-radius: 8px;">/g,
    '<article class="alert-card warning">'
  );
  content = content.replace(
    /<span style="font-size: 0\.75rem; font-weight: 800; color: #ea9600; text-transform: uppercase; letter-spacing: 1px;">1-Star Review<\/span>/g,
    '<span class="alert-badge">1-Star Review</span>'
  );
  content = content.replace(
    /<button style="margin-top: 1rem; background: transparent; border: 1px solid rgba\(255, 166, 0, 0\.5\); color: #ea9600; padding: 0\.4rem 1rem; border-radius: 4px; font-size: 0\.75rem; cursor: pointer; font-weight: 600; width: 100%; text-transform: uppercase;">Route to QA<\/button>/g,
    '<button class="alert-btn action">Route to QA</button>'
  );

  // Replace Info
  content = content.replace(
    /<div class="alert-item" style="background: rgba\(50, 150, 255, 0\.05\); border-left: 4px solid #3296ff; padding: 1\.25rem; border-radius: 8px;">/g,
    '<article class="alert-card info">'
  );
  content = content.replace(
    /<span style="font-size: 0\.75rem; font-weight: 800; color: #3296ff; text-transform: uppercase; letter-spacing: 1px;">System Notice<\/span>/g,
    '<span class="alert-badge">System Notice</span>'
  );
  
  // Strip out remaining inline styles that I missed matching explicitly
  content = content.replace(/<span style="font-size: 0\.75rem; color: #888;">(.*?)<\/span>/g, '<span class="alert-time">$1</span>');
  content = content.replace(/<strong style="display: block; font-size: 1rem; margin-bottom: 0\.5rem;">(.*?)<\/strong>/g, '<strong class="alert-title">$1</strong>');
  content = content.replace(/<p style="font-size: 0\.85rem; margin: 0; line-height: 1\.5;">(.*?)<\/p>/g, '<p class="alert-msg">$1</p>');
  content = content.replace(/<div style="display: flex; justify-content: space-between; margin-bottom: 0\.75rem;">/g, '<header class="alert-header">');

  fs.writeFileSync(filePath, content, 'utf8');
}
console.log("HTML alerts cleaned.");
