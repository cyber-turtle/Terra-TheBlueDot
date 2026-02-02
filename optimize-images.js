import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const imagesDir = './public/images';
const images = fs.readdirSync(imagesDir).filter(f => f.endsWith('.jpg'));

for (const img of images) {
  const inputPath = path.join(imagesDir, img);
  const outputPath = path.join(imagesDir, `temp-${img}`);
  
  await sharp(inputPath)
    .resize(1200, 1200, { fit: 'inside' })
    .jpeg({ quality: 70 })
    .toFile(outputPath);
  
  fs.renameSync(outputPath, inputPath);
  console.log(`Optimized: ${img}`);
}
