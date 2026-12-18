const cutoutCache = new Map<string, HTMLCanvasElement>();

export async function createTransparentCutoutCanvas(
  imageUrl: string,
  lumaThreshold = 26
): Promise<HTMLCanvasElement> {
  const cacheKey = `${imageUrl}::${lumaThreshold}`;
  const cached = cutoutCache.get(cacheKey);
  if (cached) return cached;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load character image'));
    img.src = imageUrl;
  });

  const maxDim = 920;
  const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return canvas;

  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const total = w * h;

  // Border-seeded BFS flood fill removes exterior pure-black studio backdrop
  // while keeping dark armor & shadows inside the character silhouette solid.
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isDarkBgPixel = (idx: number): boolean => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    return maxC <= lumaThreshold;
  };

  const enqueue = (idx: number) => {
    if (visited[idx]) return;
    if (!isDarkBgPixel(idx)) return;
    visited[idx] = 1;
    queue[tail++] = idx;
  };

  // Seed top & bottom rows + left & right columns
  for (let x = 0; x < w; x++) {
    enqueue(x);
    enqueue((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    enqueue(y * w);
    enqueue(y * w + (w - 1));
  }

  while (head < tail) {
    const curr = queue[head++];
    data[curr * 4 + 3] = 0;

    const cx = curr % w;
    const cy = (curr - cx) / w;

    if (cx > 0) enqueue(curr - 1);
    if (cx < w - 1) enqueue(curr + 1);
    if (cy > 0) enqueue(curr - w);
    if (cy < h - 1) enqueue(curr + w);
  }

  // Soft 1px edge feathering on boundary pixels adjacent to transparent background
  const alphaCopy = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    alphaCopy[i] = data[i * 4 + 3];
  }

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (alphaCopy[idx] === 0) continue;

      const hasTransparentNeighbor =
        alphaCopy[idx - 1] === 0 ||
        alphaCopy[idx + 1] === 0 ||
        alphaCopy[idx - w] === 0 ||
        alphaCopy[idx + w] === 0;

      if (hasTransparentNeighbor) {
        const p = idx * 4;
        const maxC = Math.max(data[p], data[p + 1], data[p + 2]);
        if (maxC < lumaThreshold + 24) {
          const factor = Math.max(0.15, (maxC - lumaThreshold * 0.4) / 36);
          data[p + 3] = Math.round(Math.min(255, factor * 255));
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  cutoutCache.set(cacheKey, canvas);
  return canvas;
}
