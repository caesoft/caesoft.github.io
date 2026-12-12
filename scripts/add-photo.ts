/** Shrinks a photo, removes its metadata (phones store the GPS position) and saves it as JPEG. */
import sharp from 'sharp';

const [source, target] = process.argv.slice(2);
if (!source || !target?.endsWith('.jpg')) {
  throw new Error('Usage: npm run photo -- <original> <src/content/.../name.jpg>');
}

const { width, height, size } = await sharp(source)
  .rotate()
  .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(target);
console.log(`${target}: ${width}x${height}, ${Math.round(size / 1024)} KB`);
