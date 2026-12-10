// Checks that an uploaded file really is the type its extension claims, by
// reading its first bytes ("magic bytes"). A renamed program, archive or web page
// is caught here; the file's content is never opened or run.
//
// To accept a new type on a form, add a check to SIGNATURES below and the
// extension to that form's list in FORM_UPLOAD_EXTENSIONS_BY_KEY (app/types/formSubmission.ts).

const HEAD_BYTES = 1024;

function ascii(bytes: Uint8Array, start = 0, end = bytes.length) {
  return String.fromCharCode(...bytes.subarray(start, end));
}

function startsWith(bytes: Uint8Array, signature: number[]) {
  return signature.every((byte, index) => bytes[index] === byte);
}

const HEIC_BRANDS = new Set(["heic", "heix", "heim", "heis", "hevc", "hevx", "mif1", "msf1"]);

const SIGNATURES: Record<string, (bytes: Uint8Array) => boolean> = {
  // PDF readers accept the header anywhere in the first 1 KB.
  pdf: (bytes) => ascii(bytes).includes("%PDF-"),
  png: (bytes) => startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  jpg: (bytes) => startsWith(bytes, [0xff, 0xd8, 0xff]),
  jpeg: (bytes) => startsWith(bytes, [0xff, 0xd8, 0xff]),
  webp: (bytes) => ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP",
  heic: (bytes) => ascii(bytes, 4, 8) === "ftyp" && HEIC_BRANDS.has(ascii(bytes, 8, 12)),
  // AutoCAD drawings start with a version code such as "AC1032".
  dwg: (bytes) => /^AC\d/.test(ascii(bytes, 0, 6)),
  // DXF is either a text file of "group code / value" lines, or a binary variant.
  dxf: (bytes) =>
    ascii(bytes, 0, 18) === "AutoCAD Binary DXF" || /^\s*(0|999)\s*\r?\n/.test(ascii(bytes, 0, 64)),
  // Word 97-2003 (.doc) is an OLE2 compound file.
  doc: (bytes) => startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]),
  // Word .docx is a zip whose first entries are Office package parts.
  docx: (bytes) =>
    startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]) && /\[Content_Types\]\.xml|_rels\/|word\//.test(ascii(bytes)),
};

// Zip-based types: the zip block below does not apply to them, their own check does.
const ZIP_BASED = new Set(["docx"]);

// Never accepted, whatever the extension says: Windows and Linux programs,
// archives (zip, rar, 7z), scripts and web pages.
const BLOCKED: number[][] = [
  [0x4d, 0x5a], // MZ: Windows .exe / .dll
  [0x7f, 0x45, 0x4c, 0x46], // ELF: Linux program
  [0x50, 0x4b], // PK: zip
  [0x52, 0x61, 0x72, 0x21], // Rar!
  [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c], // 7z
  [0x23, 0x21], // #!: script
];

function isBlocked(bytes: Uint8Array) {
  if (BLOCKED.some((signature) => startsWith(bytes, signature))) return true;
  // HTML, SVG or XML pretending to be something else.
  return /^\s*</.test(ascii(bytes, 0, 64));
}

/** True when the file's first bytes match its extension and are not a blocked type. */
export async function fileMatchesExtension(file: File, extension: string) {
  const check = SIGNATURES[extension];
  if (!check) return false;
  const bytes = new Uint8Array(await file.slice(0, HEAD_BYTES).arrayBuffer());
  return (ZIP_BASED.has(extension) || !isBlocked(bytes)) && check(bytes);
}
