export interface ZipInputFile {
  name: string;
  content: string | Uint8Array;
}

export interface ZipArchiveOptions {
  /**
   * Optional synchronous raw-DEFLATE compressor (e.g. `node:zlib` `deflateRawSync`).
   * When provided and compression reduces byte size, entries are written with PKZIP method 8 (DEFLATE).
   */
  compress?: (data: Uint8Array) => Uint8Array;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function writeUint16(view: DataView, offset: number, value: number) {
  view.setUint16(offset, value & 0xffff, true);
}

function writeUint32(view: DataView, offset: number, value: number) {
  view.setUint32(offset, value >>> 0, true);
}

interface PreparedZipEntry {
  nameBytes: Uint8Array;
  rawSize: number;
  payloadBytes: Uint8Array;
  crc: number;
  method: 0 | 8;
}

function assembleZipEntries(entries: PreparedZipEntry[]): Uint8Array {
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  if (entries.length > 0xffff) {
    throw new Error("ZIP64 is unsupported: archive exceeds 65535 entries.");
  }

  let offset = 0;

  // Fixed DOS timestamp (2026-11-21 12:00:00) for deterministic archives
  const dosTime = 0x6000;
  const dosDate = ((2026 - 1980) << 9) | (11 << 5) | 21;

  for (const entry of entries) {
    const { nameBytes, rawSize, payloadBytes, crc, method } = entry;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    writeUint32(lv, 0, 0x04034b50); // Local file header signature
    writeUint16(lv, 4, 20); // Version needed to extract (2.0 for DEFLATE/STORE)
    writeUint16(lv, 6, 0x0800); // UTF-8 filename flag
    writeUint16(lv, 8, method); // Compression method: 0 (STORE) or 8 (DEFLATE)
    writeUint16(lv, 10, dosTime);
    writeUint16(lv, 12, dosDate);
    writeUint32(lv, 14, crc);
    writeUint32(lv, 18, payloadBytes.length);
    writeUint32(lv, 22, rawSize);
    writeUint16(lv, 26, nameBytes.length);
    writeUint16(lv, 28, 0);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, payloadBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    writeUint32(cv, 0, 0x02014b50); // Central directory file header signature
    writeUint16(cv, 4, 20);
    writeUint16(cv, 6, 20);
    writeUint16(cv, 8, 0x0800);
    writeUint16(cv, 10, method);
    writeUint16(cv, 12, dosTime);
    writeUint16(cv, 14, dosDate);
    writeUint32(cv, 16, crc);
    writeUint32(cv, 20, payloadBytes.length);
    writeUint32(cv, 24, rawSize);
    writeUint16(cv, 28, nameBytes.length);
    writeUint16(cv, 30, 0);
    writeUint16(cv, 32, 0);
    writeUint16(cv, 34, 0);
    writeUint16(cv, 36, 0);
    writeUint32(cv, 38, 0);
    writeUint32(cv, 42, offset);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + payloadBytes.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  if (offset > 0xffffffff || centralSize > 0xffffffff) {
    throw new Error("ZIP64 is unsupported: archive exceeds 4 GiB limit.");
  }
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  writeUint32(ev, 0, 0x06054b50); // End of central directory signature
  writeUint16(ev, 4, 0);
  writeUint16(ev, 6, 0);
  writeUint16(ev, 8, entries.length);
  writeUint16(ev, 10, entries.length);
  writeUint32(ev, 12, centralSize);
  writeUint32(ev, 16, offset);
  writeUint16(ev, 20, 0);

  const totalLength = offset + centralSize + eocd.length;
  const archive = new Uint8Array(totalLength);
  let cursor = 0;

  for (const part of localParts) {
    archive.set(part, cursor);
    cursor += part.length;
  }
  for (const part of centralParts) {
    archive.set(part, cursor);
    cursor += part.length;
  }
  archive.set(eocd, cursor);

  return archive;
}

function hasControlChar(str: string): boolean {
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

function sanitizeZipEntryName(raw: string): string {
  const posix = raw.replace(/\\/g, "/").replace(/^[A-Za-z]:/, "");
  const parts = posix.split("/").filter((segment) => {
    if (!segment || segment === "." || segment === "..") return false;
    return !hasControlChar(segment);
  });
  return parts.join("/");
}

/**
 * Creates a standard PKZIP archive compatible with Node, browsers, and Cloudflare Workers.
 * Uses DEFLATE (method 8) when `options.compress` shrinks the payload, otherwise STORE (method 0).
 */
export function createZipArchive(
  files: ZipInputFile[],
  options: ZipArchiveOptions = {}
): Uint8Array {
  const encoder = new TextEncoder();
  const entries: PreparedZipEntry[] = [];

  for (const file of files) {
    const safeName = sanitizeZipEntryName(file.name);
    if (!safeName) continue;
    const nameBytes = encoder.encode(safeName);
    const rawBytes = typeof file.content === "string" ? encoder.encode(file.content) : file.content;
    const crc = crc32(rawBytes);

    let payloadBytes = rawBytes;
    let method: 0 | 8 = 0;
    if (options.compress && rawBytes.length > 0) {
      const deflated = options.compress(rawBytes);
      if (deflated.length < rawBytes.length) {
        payloadBytes = deflated;
        method = 8;
      }
    }

    entries.push({
      nameBytes,
      rawSize: rawBytes.length,
      payloadBytes,
      crc,
      method,
    });
  }

  return assembleZipEntries(entries);
}

async function deflateRawWeb(bytes: Uint8Array): Promise<Uint8Array> {
  if (typeof CompressionStream === "undefined") {
    return bytes;
  }
  const stream = new CompressionStream("deflate-raw");
  const writer = stream.writable.getWriter();
  const reader = stream.readable.getReader();
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);

  const writePromise = writer.write(copy).then(() => writer.close());
  const chunks: Uint8Array[] = [];
  let total = 0;
  const readPromise = (async () => {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      chunks.push(value);
      total += value.byteLength;
    }
  })();

  await Promise.all([writePromise, readPromise]);

  const out = new Uint8Array(total);
  let pos = 0;
  for (const chunk of chunks) {
    out.set(chunk, pos);
    pos += chunk.byteLength;
  }
  return out;
}

/**
 * Async PKZIP creator using Web Standard `CompressionStream("deflate-raw")` (method 8 DEFLATE).
 * Works natively in Cloudflare Workers, Node 22+, and modern browsers with zero third-party deps.
 */
export async function createCompressedZipArchive(files: ZipInputFile[]): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const entries: PreparedZipEntry[] = [];

  for (const file of files) {
    const safeName = sanitizeZipEntryName(file.name);
    if (!safeName) continue;
    const nameBytes = encoder.encode(safeName);
    const rawBytes = typeof file.content === "string" ? encoder.encode(file.content) : file.content;
    const crc = crc32(rawBytes);

    let payloadBytes = rawBytes;
    let method: 0 | 8 = 0;
    if (rawBytes.length > 32 && typeof CompressionStream !== "undefined") {
      try {
        const deflated = await deflateRawWeb(rawBytes);
        if (deflated.length < rawBytes.length) {
          payloadBytes = deflated;
          method = 8;
        }
      } catch {
        // Fallback to STORE if runtime lacks deflate-raw support
      }
    }

    entries.push({
      nameBytes,
      rawSize: rawBytes.length,
      payloadBytes,
      crc,
      method,
    });
  }

  return assembleZipEntries(entries);
}
