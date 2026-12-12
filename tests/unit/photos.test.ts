import { globSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

const photos = globSync('src/content/**/*.{jpg,jpeg,png,webp}');

describe('photos', () => {
  it.each(photos)('%s went through "npm run photo"', async (path) => {
    const { exif, xmp, width, height } = await sharp(path).metadata();
    expect({ hasMetadata: Boolean(exif ?? xmp) }).toEqual({ hasMetadata: false });
    expect(Math.max(width, height)).toBeLessThanOrEqual(1600);
  });
});
