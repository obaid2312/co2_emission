const MAX_RAW_BYTES = 10 * 1024 * 1024; // 10 MB raw guardrail
const MAX_OUT_LENGTH = 280_000; // base64 chars — slightly below backend's 300k cap

export function isImageFile(file) {
  return file && typeof file.type === 'string' && file.type.startsWith('image/');
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not read image'));
    img.src = src;
  });
}

export async function fileToCompressedDataURL(file, { maxWidth = 800, quality = 0.75 } = {}) {
  if (!file) throw new Error('No file selected');
  if (!isImageFile(file)) throw new Error('Please choose an image file (PNG, JPG, or WebP)');
  if (file.size > MAX_RAW_BYTES) throw new Error('Image is too large (over 10 MB)');

  const objectUrl = URL.createObjectURL(file);
  let dataUrl;
  try {
    const img = await loadImage(objectUrl);
    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas not supported in this browser');
    ctx.drawImage(img, 0, 0, w, h);

    dataUrl = canvas.toDataURL('image/jpeg', quality);

    // If still too large, retry with a smaller width / lower quality
    if (dataUrl.length > MAX_OUT_LENGTH) {
      const fallbackCanvas = document.createElement('canvas');
      const fw = Math.min(640, w);
      const fh = Math.round((h / w) * fw);
      fallbackCanvas.width = fw;
      fallbackCanvas.height = fh;
      fallbackCanvas.getContext('2d').drawImage(img, 0, 0, fw, fh);
      dataUrl = fallbackCanvas.toDataURL('image/jpeg', 0.6);
    }
  } finally {
    URL.revokeObjectURL(objectUrl);
  }

  if (dataUrl.length > MAX_OUT_LENGTH) {
    throw new Error('Image is too detailed to compress within size limit. Try a smaller photo.');
  }

  return dataUrl;
}

export function approxKB(dataUrl) {
  // base64 string length → bytes (3/4 ratio)
  return Math.round((dataUrl.length * 3) / 4 / 1024);
}
