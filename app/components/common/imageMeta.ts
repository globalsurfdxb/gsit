// Server only (reads the file system): use from page.tsx / metadata, not from client components.
import { readFileSync } from "node:fs";
import path from "node:path";

// Real pixel size and MIME type of an image in /public, read from the file itself (JPEG, PNG, WebP).
// Used for og:image / twitter:image so the share tags follow whatever image the page data points to.
export function imageMeta(publicPath: string): { width: number; height: number; type: string } {
  const b = readFileSync(path.join(process.cwd(), "public", publicPath));
  // PNG: IHDR width/height
  if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), type: "image/png" };
  // WebP (VP8 / VP8L / VP8X)
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const kind = b.toString("ascii", 12, 16);
    if (kind === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3), type: "image/webp" };
    if (kind === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff), type: "image/webp" };
    }
    return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff, type: "image/webp" };
  }
  // JPEG: first SOF marker
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5), type: "image/jpeg" };
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  throw new Error(`imageMeta: unsupported or unreadable image ${publicPath}`);
}
