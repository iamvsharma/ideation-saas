const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '../../..');
const componentsSrc = path.join(rootDir, 'packages/components/src');
const primitivesSrc = path.join(rootDir, 'packages/primitives/src');

const templatesDir = path.join(rootDir, 'packages/cli/templates');
const destComponents = path.join(templatesDir, 'components');
const destPrimitives = path.join(templatesDir, 'primitives');

// Helper to copy directory contents matching filter
function copyDir(src, dest, filter) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const files = fs.readdirSync(src);
  for (const file of files) {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);
    const stat = fs.statSync(srcPath);
    if (stat.isFile() && filter(file)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied template: ${file}`);
    }
  }
}

console.log('Copying component templates...');
copyDir(componentsSrc, destComponents, (name) => name.endsWith('.tsx') && !name.includes('.stories.'));

console.log('Copying primitive templates...');
copyDir(primitivesSrc, destPrimitives, (name) => name.endsWith('.ts'));

console.log('Templates copy completed successfully.');
