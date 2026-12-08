/**
 * image-dimensions.mjs: an Astro integration that stamps intrinsic width/height
 * onto every <img> in the built HTML whose file is served from `public/`.
 *
 * Why this exists: Astro sizes the images it processes itself (they come out as
 * `/_astro/…` with width and height), but it never touches `public/`, so it
 * cannot know the intrinsic size of an image referenced the way AGENTS.md
 * prescribes, `![Alt](/section/page/image.png)`. Those ship as a bare
 * `<img src alt>`, and the browser has no aspect ratio to reserve space with
 * until the bytes arrive.
 *
 * Starlight already ships `max-width: 100%; height: auto` for content images,
 * which is the pairing that makes intrinsic attributes correct: the browser
 * derives the ratio from width/height, `max-width` caps the displayed size and
 * `height: auto` keeps the proportion.
 *
 * It runs in `astro:build:done` over every built `.html` page rather than as a remark
 * plugin, so it sees every image the reader gets (markdown images, figures that
 * beacon-transforms writes as raw HTML, hand-written <img> tags) and always
 * reads the files that shipped: Astro's content cache can't serve stale sizes
 * after a screenshot is replaced under the same name. It doesn't run in
 * `astro dev`, which is fine for a layout-shift fix.
 *
 * Dimensions are read straight from the file header, no decode and no new
 * dependency. They are the size the browser reports as naturalWidth/Height,
 * which for a JPEG means applying EXIF density correction and orientation (see
 * densityCorrected below); starlight-image-zoom zooms to that size.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Enough for every header we parse; JPEG re-reads in full if SOF sits later. */
const HEADER_BYTES = 65536;

/**
 * Resolved path → {width, height} | null (null = parsed and unusable). Cleared
 * at the start of every build, so a replaced screenshot is always re-read.
 */
const cache = new Map();

function readHead(file, bytes) {
  let fd;
  try {
    fd = fs.openSync(file, 'r');
    const size = fs.fstatSync(fd).size;
    const buf = Buffer.alloc(Math.min(size, bytes));
    fs.readSync(fd, buf, 0, buf.length, 0);
    return buf;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

function png(b) {
  // 8-byte signature, then the IHDR chunk: length(4) type(4) width(4) height(4).
  if (b.length < 24) return null;
  if (b.readUInt32BE(0) !== 0x89504e47 || b.readUInt32BE(4) !== 0x0d0a1a0a) return null;
  if (b.toString('latin1', 12, 16) !== 'IHDR') return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

function gif(b) {
  if (b.length < 10) return null;
  const sig = b.toString('latin1', 0, 6);
  if (sig !== 'GIF87a' && sig !== 'GIF89a') return null;
  return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
}

/** Frame markers that carry the dimensions; C4/C8/CC are tables, not frames. */
const JPEG_SOF = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
]);

function jpeg(b) {
  if (b.length < 4 || b.readUInt16BE(0) !== 0xffd8) return null;
  let i = 2;
  while (i + 3 < b.length) {
    if (b[i] !== 0xff) {
      i += 1; // resync past padding
      continue;
    }
    const marker = b[i + 1];
    // Standalone markers carry no length field.
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) return null; // EOI / start of scan
    const len = b.readUInt16BE(i + 2);
    if (len < 2) return null;
    if (JPEG_SOF.has(marker)) {
      if (i + 9 > b.length) return null;
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

function webp(b) {
  if (b.length < 30) return null;
  if (b.toString('latin1', 0, 4) !== 'RIFF' || b.toString('latin1', 8, 12) !== 'WEBP') return null;
  const chunk = b.toString('latin1', 12, 16);
  if (chunk === 'VP8 ') {
    // Lossy: 3-byte frame tag, 3-byte sync code, then 14-bit dimensions.
    if (b.readUInt8(23) !== 0x9d || b.readUInt8(24) !== 0x01 || b.readUInt8(25) !== 0x2a) return null;
    return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    // Lossless: signature byte, then two 14-bit values packed across 4 bytes.
    if (b.readUInt8(20) !== 0x2f) return null;
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') {
    // Extended: canvas size as two 24-bit little-endian values, minus one.
    const w = b.readUIntLE(24, 3) + 1;
    const h = b.readUIntLE(27, 3) + 1;
    return { width: w, height: h };
  }
  return null;
}

function svg(b) {
  const head = b.toString('utf8');
  const tag = head.match(/<svg\b[^>]*>/i);
  if (!tag) return null;
  // Only a plain number or px counts. The name must start the attribute, so
  // stroke-width doesn't match, and %, em and friends fall through to the viewBox:
  // width="100%" sets no intrinsic size.
  const attr = (name) => {
    const m = tag[0].match(new RegExp(`\\s${name}\\s*=\\s*(["']?)\\s*([\\d.]+)\\s*(?:px)?\\s*\\1(?=[\\s/>])`, 'i'));
    return m ? Number.parseFloat(m[2]) : null;
  };
  const w = attr('width');
  const h = attr('height');
  if (w && h) return { width: Math.round(w), height: Math.round(h) };
  // No usable width/height: fall back to the viewBox's own aspect ratio.
  const vb = tag[0].match(/\bviewBox\s*=\s*["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (vb) return { width: Math.round(Number.parseFloat(vb[1])), height: Math.round(Number.parseFloat(vb[2])) };
  return null;
}

/** EXIF tags we read. */
const TAG = {
  orientation: 0x0112,
  xResolution: 0x011a,
  yResolution: 0x011b,
  resolutionUnit: 0x0128,
  exifIfd: 0x8769,
  pixelX: 0xa002,
  pixelY: 0xa003,
};

/**
 * Reads the few tags we need from a TIFF structure (the body of an EXIF block),
 * either byte order: IFD0, plus the Exif sub-IFD that PixelX/YDimension live in.
 * Returns {tag: number}, or null if the structure is malformed.
 */
export function readExif(t) {
  if (t.length < 8) return null;
  const order = t.toString('latin1', 0, 2);
  if (order !== 'II' && order !== 'MM') return null;
  const le = order === 'II';
  const u16 = (o) => (le ? t.readUInt16LE(o) : t.readUInt16BE(o));
  const u32 = (o) => (le ? t.readUInt32LE(o) : t.readUInt32BE(o));
  if (u16(2) !== 42) return null;
  const tags = {};
  const ifd = (off) => {
    if (off < 8 || off + 2 > t.length) return;
    const n = u16(off);
    for (let i = 0; i < n; i++) {
      const e = off + 2 + 12 * i;
      if (e + 12 > t.length) return;
      const tag = u16(e);
      const type = u16(e + 2);
      if (u32(e + 4) !== 1) continue; // every tag we read holds a single value
      let v;
      if (type === 3) v = u16(e + 8); // SHORT
      else if (type === 4) v = u32(e + 8); // LONG
      else if (type === 5) {
        // RATIONAL: numerator/denominator, stored at an offset.
        const o = u32(e + 8);
        if (o + 8 > t.length) continue;
        const den = u32(o + 4);
        v = den ? u32(o) / den : NaN;
      } else continue;
      if (!(tag in tags)) tags[tag] = v;
    }
  };
  try {
    ifd(u32(4));
    if (tags[TAG.exifIfd] !== undefined) ifd(tags[TAG.exifIfd]);
  } catch {
    return null; // truncated
  }
  return tags;
}

/** The TIFF body of a PNG's eXIf chunk, or null. Chunks are walked in order up to IDAT. */
function pngExif(b) {
  let i = 8;
  while (i + 8 <= b.length) {
    const len = b.readUInt32BE(i);
    const type = b.toString('latin1', i + 4, i + 8);
    if (type === 'eXIf') return i + 8 + len <= b.length ? b.subarray(i + 8, i + 8 + len) : null;
    if (type === 'IDAT' || type === 'IEND') return null;
    i += 12 + len;
  }
  return null;
}

/** The TIFF body of a JPEG's APP1 "Exif\0\0" segment, or null. */
function jpegExif(b) {
  let i = 2;
  while (i + 4 <= b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    if (marker === 0xff) {
      i += 1; // fill byte
      continue;
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) return null;
    const len = b.readUInt16BE(i + 2);
    if (len < 2) return null;
    if (marker === 0xe1 && len >= 8 && b.toString('latin1', i + 4, i + 10) === 'Exif\0\0') {
      return b.subarray(i + 10, Math.min(b.length, i + 2 + len));
    }
    i += 2 + len;
  }
  return null;
}

/**
 * The HTML spec's density-corrected natural size ("preparing an image for
 * presentation"): with ResolutionUnit = inch, positive X/YResolution and
 * positive PixelX/YDimension, and physical × 72 / resolution equal to the
 * PixelX/YDimension, the natural size is PixelX/YDimension. Otherwise the pixel
 * size stands. Chromium compares after rounding (ToRoundedSize), so we do too.
 *
 * Note the last condition: a macOS Retina screenshot says 144 dpi but stores
 * the pixel size in PixelX/YDimension, so it fails the check and browsers show
 * it at its full pixel size. Only files whose PixelX/YDimension already carry the
 * halved size get halved.
 */
export function densityCorrected(size, tags) {
  if (!tags) return size;
  const resX = tags[TAG.xResolution];
  const resY = tags[TAG.yResolution];
  const dimX = tags[TAG.pixelX];
  const dimY = tags[TAG.pixelY];
  if (tags[TAG.resolutionUnit] !== 2) return size;
  if (!(resX > 0) || !(resY > 0) || !(dimX > 0) || !(dimY > 0)) return size;
  if (Math.round((size.width * 72) / resX) !== dimX || Math.round((size.height * 72) / resY) !== dimY) return size;
  return { width: dimX, height: dimY };
}

/**
 * Applies EXIF to a JPEG's size: density correction, then orientation (browsers
 * default to image-orientation: from-image, and 5-8 are quarter turns).
 */
function withJpegExif(size, b) {
  const tags = readExif(jpegExif(b) ?? Buffer.alloc(0));
  if (!tags) return size;
  const out = densityCorrected(size, tags);
  const o = tags[TAG.orientation];
  return o >= 5 && o <= 8 ? { width: out.height, height: out.width } : out;
}

/**
 * A PNG with EXIF that meets the density-correction conditions is shown at
 * different sizes by different browsers (Chromium ignores PNG eXIf density; the
 * spec doesn't), so no single width/height is right: leave it unsized.
 */
function pngNeedsNoSize(size, b) {
  const out = densityCorrected(size, readExif(pngExif(b) ?? Buffer.alloc(0)));
  return out.width !== size.width || out.height !== size.height; // 72 dpi corrects to itself
}

/**
 * Picks the parser from the file's first bytes, not its extension: some files
 * in public/ are JPEGs named `.png`, and trusting the name would skip them.
 */
function sniff(b) {
  if (b.length >= 4 && b.readUInt32BE(0) === 0x89504e47) return png;
  if (b.length >= 2 && b.readUInt16BE(0) === 0xffd8) return jpeg;
  if (b.length >= 4 && b.toString('latin1', 0, 4) === 'GIF8') return gif;
  if (b.length >= 12 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return webp;
  if (/^\s*(?:﻿)?\s*<(?:\?xml|svg|!--|!DOCTYPE)/i.test(b.toString('utf8', 0, Math.min(b.length, 256)))) return svg;
  return null;
}

/** Reads intrinsic size from `file`, or null if the format/file is unusable. */
export function readDimensions(file) {
  if (cache.has(file)) return cache.get(file);
  let out = null;
  try {
    const head = readHead(file, HEADER_BYTES);
    const parse = sniff(head);
    if (parse) {
      let buf = head;
      out = parse(buf);
      // A JPEG's frame header can sit past our window; that is the only format
      // where re-reading in full is worth it.
      if (!out && parse === jpeg) out = jpeg((buf = fs.readFileSync(file)));
      if (out && parse === jpeg) out = withJpegExif(out, buf);
      if (out && parse === png && pngNeedsNoSize(out, buf)) out = null;
    }
  } catch {
    out = null; // unreadable or malformed; the build warns about it
  }
  if (out && (!Number.isFinite(out.width) || !Number.isFinite(out.height) || out.width <= 0 || out.height <= 0)) {
    out = null;
  }
  cache.set(file, out);
  return out;
}

/** Every `.html` file under `dir`. The `index.md` twins are left alone. */
function htmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Decodes character references in an attribute value (named basics and numeric). */
function decodeEntities(v) {
  return v.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));?/gi, (m, hex, dec, name) => {
    if (hex || dec) {
      const cp = Number.parseInt(hex ?? dec, hex ? 16 : 10);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : m;
    }
    return ENTITIES[name.toLowerCase()] ?? m;
  });
}

/** Elements whose content is not markup an <img> could appear in. */
const RAW_TEXT = new Set(['script', 'style', 'template', 'textarea', 'title']);

/**
 * Walks the start tags of an HTML document the way the tokenizer does: comments,
 * doctypes and raw-text element bodies are skipped, and attribute values are
 * consumed whole, so a '<img' inside data-code="…" or alt="…" is never a tag.
 * Calls onTag(name, attrs, start, end) for each start tag, where attrs maps
 * lowercase names to decoded values (first occurrence wins, as in HTML) and
 * html.slice(start, end) is the tag's source.
 */
function scanTags(html, onTag) {
  const n = html.length;
  let i = 0;
  while (i < n) {
    const lt = html.indexOf('<', i);
    if (lt < 0) return;
    i = lt + 1;
    if (html.startsWith('!--', i)) {
      const close = html.indexOf('-->', i + 3);
      i = close < 0 ? n : close + 3;
      continue;
    }
    if (html[i] === '!' || html[i] === '?') {
      // Doctype, CDATA in SVG, or a bogus comment: runs to the next '>' (or ']]>').
      const close = html.startsWith('![CDATA[', i) ? html.indexOf(']]>', i) : html.indexOf('>', i);
      i = close < 0 ? n : close + 1;
      continue;
    }
    const closing = html[i] === '/';
    if (closing) i += 1;
    if (!/[a-z]/i.test(html[i] ?? '')) continue; // a bare '<' in text
    let j = i;
    while (j < n && !/[\s/>]/.test(html[j])) j += 1;
    const name = html.slice(i, j).toLowerCase();
    const attrs = {};
    // Attributes: name [= value], value quoted or not.
    while (j < n && html[j] !== '>') {
      if (/[\s/]/.test(html[j])) {
        j += 1;
        continue;
      }
      let k = j + 1; // the first character may be '=' and still be part of the name
      while (k < n && !/[\s/>=]/.test(html[k])) k += 1;
      const attrName = html.slice(j, k).toLowerCase();
      while (k < n && /\s/.test(html[k])) k += 1;
      let value = '';
      if (html[k] === '=') {
        k += 1;
        while (k < n && /\s/.test(html[k])) k += 1;
        const q = html[k];
        if (q === '"' || q === "'") {
          const close = html.indexOf(q, k + 1);
          const stop = close < 0 ? n : close;
          value = html.slice(k + 1, stop);
          k = stop + 1;
        } else {
          const v0 = k;
          while (k < n && !/[\s>]/.test(html[k])) k += 1;
          value = html.slice(v0, k);
        }
      }
      if (!(attrName in attrs)) attrs[attrName] = decodeEntities(value);
      j = k;
    }
    const end = Math.min(j + 1, n);
    if (!closing) onTag(name, attrs, lt, end);
    i = end;
    if (!closing && RAW_TEXT.has(name)) {
      const re = new RegExp(`</${name}[\\s/>]`, 'ig');
      re.lastIndex = i;
      const m = re.exec(html);
      i = m ? m.index : n;
    }
  }
}

/** True when an inline style sets width or height (max-width and friends don't count). */
function styleSetsSize(style) {
  return /(?:^|[;\s])(?:width|height)\s*:/i.test(style ?? '');
}

/**
 * Resolves an <img src> to a file in the build output, or null when it is not
 * ours to size (external, data URI, or produced by Astro's own pipeline).
 * Relative sources resolve against the page's URL, the way the browser does.
 * `src` is already entity-decoded.
 */
function resolveSrc(src, pageUrl, outDir) {
  if (!src) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith('//')) return null; // http:, data:, …
  let pathname;
  try {
    pathname = new URL(src, `https://x${pageUrl}`).pathname;
  } catch {
    return null;
  }
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    // A stray '%' that isn't an escape: the server would look for it literally.
  }
  if (pathname.startsWith('/_astro/')) return null; // already sized by Astro
  return path.join(outDir, pathname);
}

/** Sizes the images on one built page. Returns the new HTML and what it saw. */
export function sizeImages(html, pageUrl, outDir) {
  let sized = 0;
  const missing = [];
  const unsized = [];
  const edits = []; // [start, end, replacement], in document order
  scanTags(html, (name, attrs, start, end) => {
    if (name !== 'img') return;
    const src = attrs.src;
    const file = resolveSrc(src, pageUrl, outDir);
    if (!file) return;
    // Checked before the author-size skip, so a sized <img> with a mistyped path
    // still fails CI.
    if (!fs.existsSync(file)) {
      missing.push(src);
      return;
    }
    // An author-set width or height (like width="45%", or style="width: 50%") is a
    // layout choice; leave it.
    if ('width' in attrs || 'height' in attrs || styleSetsSize(attrs.style)) return;
    const size = readDimensions(file);
    if (!size) {
      unsized.push(src);
      return;
    }
    sized += 1;
    const tag = html.slice(start, end);
    edits.push([start, end, tag.replace(/\s*(\/?)>$/, ` width="${size.width}" height="${size.height}"$1>`)]);
  });
  let out = '';
  let at = 0;
  for (const [start, end, rep] of edits) {
    out += html.slice(at, start) + rep;
    at = end;
  }
  out += html.slice(at);
  return { html: out, sized, missing, unsized };
}

/** The URL a built file is served at: `kai/settings/index.html` → `/kai/settings/`. */
function pageUrlFor(file, outDir) {
  const rel = path.relative(outDir, file).split(path.sep).join('/');
  return '/' + rel.replace(/(^|\/)index\.html$/, '$1');
}

export default function imageDimensions() {
  return {
    name: 'image-dimensions',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        cache.clear();
        let sized = 0;
        let pages = 0;
        const missing = [];
        const unsized = [];
        for (const file of htmlFiles(outDir)) {
          const html = fs.readFileSync(file, 'utf8');
          if (!/<img\b/i.test(html)) continue;
          const pageUrl = pageUrlFor(file, outDir);
          const res = sizeImages(html, pageUrl, outDir);
          for (const src of res.missing) missing.push(`${pageUrl} → ${src}`);
          for (const src of res.unsized) unsized.push(`${pageUrl} → ${src}`);
          if (res.sized) {
            fs.writeFileSync(file, res.html);
            sized += res.sized;
            pages += 1;
          }
        }
        for (const m of missing) logger.warn(`missing image ${m}`);
        for (const u of unsized) logger.warn(`could not size ${u} (unreadable, or EXIF makes its display size browser-dependent)`);
        logger.info(`Sized ${sized} images on ${pages} pages`);
        // A missing image fails the build in CI (GitHub Actions and Vercel both
        // set CI), so a mistyped public/ path can't ship. Locally it only warns,
        // so a page can be edited before its screenshot lands.
        if (missing.length && process.env.CI) {
          throw new Error(`[image-dimensions] ${missing.length} image(s) referenced but not in the build; see the warnings above`);
        }
      },
    },
  };
}
