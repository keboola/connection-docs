// Tests for src/integrations/image-dimensions.mjs. Run: npm test

import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import imageDimensions, { densityCorrected, readDimensions, readExif, sizeImages } from '../src/integrations/image-dimensions.mjs';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'imgdims-'));
after(() => fs.rmSync(dir, { recursive: true, force: true }));
const write = (name: string, data: Buffer | string) => {
  const file = path.join(dir, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
  return file;
};

// Smallest headers each parser accepts.
const pngBytes = (w: number, h: number) => {
  const b = Buffer.alloc(24);
  b.writeUInt32BE(0x89504e47, 0);
  b.writeUInt32BE(0x0d0a1a0a, 4);
  b.write('IHDR', 12, 'latin1');
  b.writeUInt32BE(w, 16);
  b.writeUInt32BE(h, 20);
  return b;
};
const jpegBytes = (w: number, h: number) =>
  Buffer.from([0xff, 0xd8, 0xff, 0xc0, 0x00, 0x11, 0x08, h >> 8, h & 0xff, w >> 8, w & 0xff, 0x03, 0, 0, 0, 0]);

test('reads a PNG', () => {
  assert.deepEqual(readDimensions(write('a.png', pngBytes(640, 480))), { width: 640, height: 480 });
});

test('reads a JPEG saved with a .png extension', () => {
  assert.deepEqual(readDimensions(write('mislabeled.png', jpegBytes(1200, 1600))), { width: 1200, height: 1600 });
});

const gifBytes = (w: number, h: number) => {
  const b = Buffer.alloc(10);
  b.write('GIF89a', 0, 'latin1');
  b.writeUInt16LE(w, 6);
  b.writeUInt16LE(h, 8);
  return b;
};
// RIFF container with one WebP chunk; the parser needs 30 bytes.
const webpBytes = (chunk: string, fill: (b: Buffer) => void) => {
  const b = Buffer.alloc(30);
  b.write('RIFF', 0, 'latin1');
  b.writeUInt32LE(22, 4);
  b.write('WEBP', 8, 'latin1');
  b.write(chunk, 12, 'latin1');
  b.writeUInt32LE(10, 16);
  fill(b);
  return b;
};

test('reads a GIF', () => {
  assert.deepEqual(readDimensions(write('a.gif', gifBytes(320, 240))), { width: 320, height: 240 });
});

test('reads a lossy WebP (VP8)', () => {
  const b = webpBytes('VP8 ', (b) => {
    b.writeUInt8(0x9d, 23);
    b.writeUInt8(0x01, 24);
    b.writeUInt8(0x2a, 25);
    b.writeUInt16LE(1024, 26);
    b.writeUInt16LE(768, 28);
  });
  assert.deepEqual(readDimensions(write('lossy.webp', b)), { width: 1024, height: 768 });
});

test('reads a lossless WebP (VP8L)', () => {
  // 14 bits of width-1, then 14 bits of height-1.
  const b = webpBytes('VP8L', (b) => {
    b.writeUInt8(0x2f, 20);
    b.writeUInt32LE((1000 - 1) | ((600 - 1) << 14), 21);
  });
  assert.deepEqual(readDimensions(write('lossless.webp', b)), { width: 1000, height: 600 });
});

test('reads an extended WebP (VP8X)', () => {
  const b = webpBytes('VP8X', (b) => {
    b.writeUIntLE(4000 - 1, 24, 3);
    b.writeUIntLE(3000 - 1, 27, 3);
  });
  assert.deepEqual(readDimensions(write('extended.webp', b)), { width: 4000, height: 3000 });
});

test('reads a JPEG whose frame header sits past the first 64 KB', () => {
  // Two 40 KB APP1 segments push SOF0 past the header window, forcing the full re-read.
  const app1 = Buffer.alloc(40002);
  app1.writeUInt16BE(0xffe1, 0);
  app1.writeUInt16BE(40000, 2);
  const file = write('late-sof.jpg', Buffer.concat([Buffer.from([0xff, 0xd8]), app1, app1, jpegBytes(2048, 1536).subarray(2)]));
  assert.ok(fs.statSync(file).size > 65536);
  assert.deepEqual(readDimensions(file), { width: 2048, height: 1536 });
});

test('SVG: px and unitless sizes are read', () => {
  assert.deepEqual(readDimensions(write('px.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="120px" height="80">')), { width: 120, height: 80 });
});

test('SVG: width="100%" falls back to the viewBox', () => {
  assert.deepEqual(
    readDimensions(write('pct.svg', '<svg width="100%" height="100%" viewBox="0 0 800 400">')),
    { width: 800, height: 400 },
  );
});

test('SVG: stroke-width is not the width', () => {
  assert.deepEqual(
    readDimensions(write('stroke.svg', '<svg stroke-width="2" viewBox="0 0 800 400" height="400">')),
    { width: 800, height: 400 },
  );
});

test('SVG: em units fall back to the viewBox', () => {
  assert.deepEqual(
    readDimensions(write('em.svg', '<?xml version="1.0"?>\n<svg width="20em" height="10em" viewBox="0 0 640 320">')),
    { width: 640, height: 320 },
  );
});

test('returns null for a file that is no image at all', () => {
  assert.equal(readDimensions(write('notes.png', 'just text')), null);
});

test('sizes a root-relative and a page-relative <img>, skips /_astro/ and author sizes', () => {
  write('docs/page/shot.png', pngBytes(300, 200));
  write('docs/page/local.png', pngBytes(10, 20));
  const html = [
    '<img src="/docs/page/shot.png" alt="a">',
    '<img src="./local.png" alt="b" />',
    '<img src="/_astro/x.webp" alt="c">',
    '<img src="/docs/page/shot.png" width="45%" alt="d">',
    '<img src="https://example.com/e.png" alt="e">',
  ].join('\n');
  const res = sizeImages(html, '/docs/page/', dir);
  assert.equal(res.sized, 2);
  assert.match(res.html, /<img src="\/docs\/page\/shot\.png" alt="a" width="300" height="200">/);
  assert.match(res.html, /<img src="\.\/local\.png" alt="b" width="10" height="20"\/>/);
  assert.match(res.html, /<img src="\/_astro\/x\.webp" alt="c">/);
  assert.match(res.html, /width="45%" alt="d">/);
  assert.deepEqual(res.missing, []);
});

test('a missing image warns locally and fails the build in CI', async () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'imgdims-dist-'));
  fs.mkdirSync(path.join(out, 'a'));
  fs.writeFileSync(path.join(out, 'a', 'index.html'), '<p><img src="/nope.png" alt="x"></p>');
  const warnings: string[] = [];
  const logger = { warn: (s: string) => warnings.push(s), info: () => {} };
  const run = () => imageDimensions().hooks['astro:build:done']({ dir: pathToFileURL(out + '/'), logger } as any);
  const ci = process.env.CI;
  try {
    delete process.env.CI;
    await run();
    assert.deepEqual(warnings, ['missing image /a/ → /nope.png']);
    process.env.CI = 'true';
    await assert.rejects(run, /1 image\(s\) referenced but not in the build/);
  } finally {
    if (ci === undefined) delete process.env.CI;
    else process.env.CI = ci;
    fs.rmSync(out, { recursive: true, force: true });
  }
});

test('a > inside a quoted attribute does not end the tag', () => {
  write('docs/page/menu.png', pngBytes(40, 30));
  const res = sizeImages('<img alt="Settings > Users" src="/docs/page/menu.png">', '/docs/page/', dir);
  assert.equal(res.html, '<img alt="Settings > Users" src="/docs/page/menu.png" width="40" height="30">');
});

test('reports a missing image', () => {
  const res = sizeImages('<img src="/nope.png" alt="x">', '/', dir);
  assert.deepEqual(res.missing, ['/nope.png']);
  assert.equal(res.sized, 0);
});

test('reports a missing image even when the author set its width', () => {
  const res = sizeImages('<img src="/nope.png" width="45%" alt="x">', '/', dir);
  assert.deepEqual(res.missing, ['/nope.png']);
  assert.equal(res.sized, 0);
});

// --- EXIF density correction ---------------------------------------------------

type Exif = { pixX?: number; pixY?: number; resX?: number; resY?: number; unit?: number; orientation?: number; be?: boolean };

/** A TIFF structure: IFD0 (resolution, unit, orientation, Exif pointer) and an Exif IFD (PixelX/YDimension). */
const tiffBytes = ({ pixX, pixY, resX = 144, resY = 144, unit = 2, orientation, be = false }: Exif) => {
  const ifd0: [number, number, number][] = [
    [0x011a, 5, 0],
    [0x011b, 5, 0],
    [0x0128, 3, unit],
    ...(orientation ? [[0x0112, 3, orientation] as [number, number, number]] : []),
    [0x8769, 4, 0],
  ];
  const exif: [number, number, number][] = [];
  if (pixX !== undefined) exif.push([0xa002, 4, pixX]);
  if (pixY !== undefined) exif.push([0xa003, 4, pixY]);
  const ifd0At = 8;
  const exifAt = ifd0At + 2 + 12 * ifd0.length + 4;
  const ratAt = exifAt + 2 + 12 * exif.length + 4;
  const b = Buffer.alloc(ratAt + 16);
  const u16 = (v: number, o: number) => (be ? b.writeUInt16BE(v, o) : b.writeUInt16LE(v, o));
  const u32 = (v: number, o: number) => (be ? b.writeUInt32BE(v, o) : b.writeUInt32LE(v, o));
  b.write(be ? 'MM' : 'II', 0, 'latin1');
  u16(42, 2);
  u32(ifd0At, 4);
  const writeIfd = (at: number, entries: [number, number, number][]) => {
    u16(entries.length, at);
    entries.forEach(([tag, type, v], i) => {
      const e = at + 2 + 12 * i;
      u16(tag, e);
      u16(type, e + 2);
      u32(1, e + 4);
      if (tag === 0x011a) u32(ratAt, e + 8);
      else if (tag === 0x011b) u32(ratAt + 8, e + 8);
      else if (tag === 0x8769) u32(exifAt, e + 8);
      else if (type === 3) u16(v, e + 8);
      else u32(v, e + 8);
    });
  };
  writeIfd(ifd0At, ifd0);
  writeIfd(exifAt, exif);
  u32(resX, ratAt);
  u32(1, ratAt + 4);
  u32(resY, ratAt + 8);
  u32(1, ratAt + 12);
  return b;
};

const pngChunk = (type: string, data: Buffer) => {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 'latin1');
  return Buffer.concat([head, data, Buffer.alloc(4)]); // CRC isn't checked
};
const pngWithExif = (w: number, h: number, exif: Exif) => {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  const sig = pngBytes(w, h).subarray(0, 8);
  return Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('eXIf', tiffBytes(exif)), pngChunk('IDAT', Buffer.alloc(4))]);
};

const jpegWithExif = (w: number, h: number, exif: Exif) => {
  const body = Buffer.concat([Buffer.from('Exif\0\0', 'latin1'), tiffBytes(exif)]);
  const app1 = Buffer.alloc(4);
  app1.writeUInt16BE(0xffe1, 0);
  app1.writeUInt16BE(body.length + 2, 2);
  return Buffer.concat([Buffer.from([0xff, 0xd8]), app1, body, jpegBytes(w, h).subarray(2)]);
};

test('readExif reads both byte orders', () => {
  for (const be of [false, true]) {
    const t = readExif(tiffBytes({ pixX: 36, pixY: 24, resX: 144, resY: 216, be }));
    assert.deepEqual(
      [t?.[0x0128], t?.[0x011a], t?.[0x011b], t?.[0xa002], t?.[0xa003]],
      [2, 144, 216, 36, 24],
    );
  }
  assert.equal(readExif(Buffer.from('not a tiff')), null);
});

// Expected values below were checked against Chromium's naturalWidth/naturalHeight.
test('JPEG: 144 dpi with PixelX/YDimension at the halved size is halved', () => {
  assert.deepEqual(readDimensions(write('retina.jpg', jpegWithExif(72, 72, { pixX: 36, pixY: 36 }))), { width: 36, height: 36 });
  assert.deepEqual(readDimensions(write('retina-be.jpg', jpegWithExif(72, 72, { pixX: 36, pixY: 36, be: true }))), { width: 36, height: 36 });
});

test('JPEG: per-axis resolution and rounding follow the browser', () => {
  assert.deepEqual(readDimensions(write('xy.jpg', jpegWithExif(72, 72, { pixX: 36, pixY: 24, resY: 216 }))), { width: 36, height: 24 });
  // 73 × 72 / 144 = 36.5, which rounds to 37.
  assert.deepEqual(readDimensions(write('round.jpg', jpegWithExif(73, 72, { pixX: 37, pixY: 36 }))), { width: 37, height: 36 });
  assert.deepEqual(readDimensions(write('round-no.jpg', jpegWithExif(73, 72, { pixX: 36, pixY: 36 }))), { width: 73, height: 72 });
});

test('JPEG: no density correction when a condition fails', () => {
  // A macOS Retina screenshot: 144 dpi, but PixelX/YDimension hold the pixel size.
  assert.deepEqual(readDimensions(write('mac.jpg', jpegWithExif(72, 72, { pixX: 72, pixY: 72 }))), { width: 72, height: 72 });
  // Centimetres, not inches.
  assert.deepEqual(readDimensions(write('cm.jpg', jpegWithExif(72, 72, { pixX: 36, pixY: 36, unit: 3 }))), { width: 72, height: 72 });
  // No PixelX/YDimension at all.
  assert.deepEqual(readDimensions(write('nodim.jpg', jpegWithExif(72, 72, {}))), { width: 72, height: 72 });
});

test('JPEG: EXIF orientation 5-8 swaps the axes', () => {
  assert.deepEqual(readDimensions(write('rot.jpg', jpegWithExif(80, 40, { pixX: 40, pixY: 20, orientation: 6 }))), { width: 20, height: 40 });
  assert.deepEqual(readDimensions(write('rot8.jpg', jpegWithExif(80, 40, { pixX: 80, pixY: 40, orientation: 8 }))), { width: 40, height: 80 });
});

test('PNG: a macOS Retina screenshot keeps its pixel size', () => {
  // The Kai icons: 72 × 72, 144 dpi, PixelX/YDimension 72. Browsers show 72 × 72.
  assert.deepEqual(readDimensions(write('kai.png', pngWithExif(72, 72, { pixX: 72, pixY: 72 }))), { width: 72, height: 72 });
  assert.deepEqual(readDimensions(write('72dpi.png', pngWithExif(50, 40, { pixX: 50, pixY: 40, resX: 72, resY: 72 }))), { width: 50, height: 40 });
});

test('PNG: EXIF that would density-correct is left unsized (browsers disagree)', () => {
  assert.equal(readDimensions(write('ambiguous.png', pngWithExif(72, 72, { pixX: 36, pixY: 36 }))), null);
});

test('densityCorrected applies the spec conditions', () => {
  const size = { width: 288, height: 144 };
  const tags = { 0x0128: 2, 0x011a: 144, 0x011b: 144, 0xa002: 144, 0xa003: 72 };
  assert.deepEqual(densityCorrected(size, tags), { width: 144, height: 72 });
  assert.equal(densityCorrected(size, { ...tags, 0x011a: 0 }), size);
  assert.equal(densityCorrected(size, null), size);
});

// --- Tag scanning -------------------------------------------------------------

test('an <img> inside an Expressive Code data-code attribute is not a tag', () => {
  write('docs/page/real.png', pngBytes(12, 8));
  const button = '<button data-code="&lt;div&gt;<img src=&#x22;x.png&#x22;>" title="Copy">';
  const single = "<button data-code='<img src=\"y.png\" alt=\"z\">'>";
  const html = `${button}${single}<img src="/docs/page/real.png" alt="r">`;
  const res = sizeImages(html, '/docs/page/', dir);
  assert.deepEqual(res.missing, []);
  assert.equal(res.sized, 1);
  assert.equal(res.html, `${button}${single}<img src="/docs/page/real.png" alt="r" width="12" height="8">`);
});

test('<script>, <style>, <template> and comments are skipped', () => {
  const html = [
    '<script>const s = "<img src=\'/nope1.png\'>";</script>',
    '<style>/* <img src="/nope2.png"> */</style>',
    '<template><img src="/nope3.png"></template>',
    '<!-- <img src="/nope4.png"> -->',
    '<SCRIPT type="module">x = "<img src=/nope5.png>"</SCRIPT >',
  ].join('\n');
  const res = sizeImages(html, '/', dir);
  assert.deepEqual(res.missing, []);
  assert.equal(res.html, html);
});

test('width counts only as an attribute, and a style width or height is an author size', () => {
  write('docs/page/w.png', pngBytes(5, 6));
  const res = sizeImages('<img alt="width = 100" src="/docs/page/w.png"><img src="/docs/page/w.png" style="width: 50%">', '/docs/page/', dir);
  assert.equal(res.sized, 1);
  assert.equal(res.html, '<img alt="width = 100" src="/docs/page/w.png" width="5" height="6"><img src="/docs/page/w.png" style="width: 50%">');
  // max-width doesn't set a size.
  assert.equal(sizeImages('<img src="/docs/page/w.png" style="max-width:100%">', '/docs/page/', dir).sized, 1);
});

test('src is entity-decoded and a stray % falls back to the raw path', () => {
  write('docs/page/a&b.png', pngBytes(3, 4));
  write('docs/page/100%.png', pngBytes(7, 9));
  const res = sizeImages('<img src="/docs/page/a&amp;b.png"><img src="/docs/page/100%.png"><img src="/docs/page/a&#38;b.png">', '/docs/page/', dir);
  assert.deepEqual(res.missing, []);
  assert.equal(res.sized, 3);
});

test('SVG: the root tag is found past the first 8 KB', () => {
  const svgFile = write('late.svg', `<?xml version="1.0"?>\n<!-- ${'x'.repeat(10000)} -->\n<svg width="64" height="32">`);
  assert.deepEqual(readDimensions(svgFile), { width: 64, height: 32 });
});
