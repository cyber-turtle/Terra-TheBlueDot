import fs from 'fs';

// Copy a different image temporarily
const source = 'public/images/fossil.jpg';
const dest = 'public/images/renewable-energy.jpg';

fs.copyFileSync(source, dest);

const stats = fs.statSync(dest);
console.log(`Copied: ${(stats.size / 1024).toFixed(0)} KB`);
