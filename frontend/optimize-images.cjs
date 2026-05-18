const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'public/images/herosection');
const outputDir = path.join(__dirname, 'public/images/herosection_webp');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function optimize() {
  const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.png'));
  
  let originalSize = 0;
  let optimizedSize = 0;
  
  console.log(`Starting optimization of ${files.length} frames...`);
  
  const promises = files.map(async (file, index) => {
    const inputPath = path.join(inputDir, file);
    const outputFileName = file.replace('.png', '.webp');
    const outputPath = path.join(outputDir, outputFileName);
    
    const stats = fs.statSync(inputPath);
    originalSize += stats.size;
    
    await sharp(inputPath)
      .resize({ width: 1280, withoutEnlargement: true })
      .webp({ quality: 80 }) // keep quality high for visual fidelity
      .toFile(outputPath);
      
    const outStats = fs.statSync(outputPath);
    optimizedSize += outStats.size;
    
    if (index % 50 === 0 || index === files.length - 1) {
       console.log(`Processed ${index + 1}/${files.length} frames`);
    }
  });

  await Promise.all(promises);
  
  console.log('--- Optimization Complete ---');
  console.log(`Original Total Size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Optimized Total Size: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Reduction: ${(((originalSize - optimizedSize) / originalSize) * 100).toFixed(2)}%`);
}

optimize().catch(err => {
  console.error("Optimization failed:", err);
  process.exit(1);
});
