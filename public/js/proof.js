export const PROOF_MAX_BYTES = 5 * 1024 * 1024;
export const PROOF_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const SIGNATURES = [
  { mime: 'image/jpeg', bytes: [0xff, 0xd8, 0xff] },
  { mime: 'image/png', bytes: [0x89, 0x50, 0x4e, 0x47] },
  { mime: 'image/webp', bytes: [0x52, 0x49, 0x46, 0x46] },
];

export function sniffImageMime(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 12) {
    return null;
  }

  for (const signature of SIGNATURES) {
    if (signature.bytes.every((value, index) => bytes[index] === value)) {
      if (signature.mime === 'image/webp') {
        const tag = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
        return tag === 'WEBP' ? 'image/webp' : null;
      }
      return signature.mime;
    }
  }

  return null;
}

export function validateProofFile(file, bytes) {
  if (!file) {
    return 'Add a payment screenshot.';
  }
  if (file.size > PROOF_MAX_BYTES) {
    return 'Screenshot must be 5 MB or smaller.';
  }

  const sniffed = sniffImageMime(bytes);
  if (!sniffed || !PROOF_MIME_TYPES.includes(sniffed)) {
    return 'Use a JPEG, PNG, or WebP screenshot.';
  }
  if (file.type && file.type !== sniffed) {
    return 'The file type does not match the image content.';
  }
  return '';
}

export function proofObjectPath(paymentId, mimeType) {
  const extension =
    mimeType === 'image/png' ? 'png' : mimeType === 'image/webp' ? 'webp' : 'jpg';
  return `${paymentId}/${crypto.randomUUID()}.${extension}`;
}

export async function sha256Hex(buffer) {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return [...new Uint8Array(digest)]
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('');
}
