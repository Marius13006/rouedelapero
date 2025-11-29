import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';

async function generateIcons() {
  const sizes = [192, 512];
  const inputSvg = path.join(process.cwd(), 'client', 'public', 'icons', 'icon.svg');
  
  try {
    for (const size of sizes) {
      const outputPng = path.join(process.cwd(), 'client', 'public', 'icons', `icon-${size}x${size}.png`);
      
      await sharp(inputSvg)
        .resize(size, size)
        .png()
        .toFile(outputPng);
      
      console.log(`Generated ${size}x${size} icon`);
    }
  } catch (error) {
    console.error('Error generating icons:', error);
  }
}

generateIcons();