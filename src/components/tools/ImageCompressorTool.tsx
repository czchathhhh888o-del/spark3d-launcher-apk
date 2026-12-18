import React, { useEffect, useState } from 'react';
import { Download, Image as ImageIcon, RotateCcw, Upload } from 'lucide-react';

type OutputFormat = 'image/jpeg' | 'image/webp' | 'image/png';

interface CompressedResult {
  url: string;
  sizeBytes: number;
  width: number;
  height: number;
  fileName: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function ImageCompressorTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string>('');
  const [sourceDimensions, setSourceDimensions] = useState<{ w: number; h: number } | null>(null);
  const [quality, setQuality] = useState<number>(75);
  const [maxWidth, setMaxWidth] = useState<number>(1280);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('image/jpeg');
  const [result, setResult] = useState<CompressedResult | null>(null);
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (sourcePreviewUrl) URL.revokeObjectURL(sourcePreviewUrl);
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [sourcePreviewUrl, result]);

  const compressImage = (
    file: File,
    previewUrl: string,
    targetQuality: number,
    targetMaxWidth: number,
    format: OutputFormat
  ) => {
    setProcessing(true);
    setErrorMsg(null);

    const img = new window.Image();
    img.onload = () => {
      setSourceDimensions({ w: img.naturalWidth, h: img.naturalHeight });

      let width = img.naturalWidth;
      let height = img.naturalHeight;
      if (targetMaxWidth > 0 && width > targetMaxWidth) {
        const ratio = targetMaxWidth / width;
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setProcessing(false);
        setErrorMsg('Browser canvas unavailable.');
        return;
      }

      if (format === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);

      const q = format === 'image/png' ? undefined : targetQuality / 100;
      canvas.toBlob(
        (blob) => {
          setProcessing(false);
          if (!blob) {
            setErrorMsg('Could not compress this image format.');
            return;
          }
          const ext = format === 'image/webp' ? 'webp' : format === 'image/png' ? 'png' : 'jpg';
          const baseName = file.name.replace(/\.[^.]+$/, '') || 'compressed-image';
          const nextUrl = URL.createObjectURL(blob);
          setResult((prev) => {
            if (prev?.url) URL.revokeObjectURL(prev.url);
            return {
              url: nextUrl,
              sizeBytes: blob.size,
              width,
              height,
              fileName: `${baseName}-kaamtool.${ext}`,
            };
          });
        },
        format,
        q
      );
    };
    img.onerror = () => {
      setProcessing(false);
      setErrorMsg('Unable to read this image file. Please try JPG, PNG, or WebP.');
    };
    img.src = previewUrl;
  };

  const handleFileSelected = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (sourcePreviewUrl) URL.revokeObjectURL(sourcePreviewUrl);
    const nextPreview = URL.createObjectURL(file);
    setSourceFile(file);
    setSourcePreviewUrl(nextPreview);
    compressImage(file, nextPreview, quality, maxWidth, outputFormat);
  };

  const handleSettingChange = (
    nextQuality: number,
    nextMaxWidth: number,
    nextFormat: OutputFormat
  ) => {
    setQuality(nextQuality);
    setMaxWidth(nextMaxWidth);
    setOutputFormat(nextFormat);
    if (sourceFile && sourcePreviewUrl) {
      compressImage(sourceFile, sourcePreviewUrl, nextQuality, nextMaxWidth, nextFormat);
    }
  };

  const savingsPct =
    sourceFile && result
      ? Math.max(0, Math.round(((sourceFile.size - result.sizeBytes) / sourceFile.size) * 100))
      : 0;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
          Image Compressor &amp; KB Resizer
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Reduce photo file size for job portals, CNIC/passport uploads, and fast websites — 100% private inside your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls & Upload */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#1E40AF] rounded-xl p-6 text-center cursor-pointer transition-colors">
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => handleFileSelected(e.target.files?.[0])}
            />
            <Upload className="w-7 h-7 text-[#1E40AF] mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {sourceFile ? sourceFile.name : 'Choose a JPG, PNG, or WebP photo'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {sourceFile
                ? `Original: ${formatBytes(sourceFile.size)}${sourceDimensions ? ` · ${sourceDimensions.w}×${sourceDimensions.h}` : ''}`
                : 'Zero server upload — processed directly on your device'}
            </p>
          </label>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-700 dark:text-slate-300">Compression Quality</span>
                <span className="font-mono-num text-slate-900 dark:text-slate-100">{quality}%</span>
              </div>
              <input
                type="range"
                min={15}
                max={95}
                step={5}
                value={quality}
                onChange={(e) =>
                  handleSettingChange(Number(e.target.value), maxWidth, outputFormat)
                }
                className="w-full accent-[#1E40AF]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Max Width
                </label>
                <select
                  value={maxWidth}
                  onChange={(e) =>
                    handleSettingChange(quality, Number(e.target.value), outputFormat)
                  }
                  className="w-full min-h-[38px] px-3 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                >
                  <option value={0}>Original Width</option>
                  <option value={1920}>1920 px (HD)</option>
                  <option value={1280}>1280 px (Web)</option>
                  <option value={800}>800 px (Small KB)</option>
                  <option value={500}>500 px (Avatar / Form)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Output Format
                </label>
                <select
                  value={outputFormat}
                  onChange={(e) =>
                    handleSettingChange(quality, maxWidth, e.target.value as OutputFormat)
                  }
                  className="w-full min-h-[38px] px-3 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                >
                  <option value="image/jpeg">JPEG (Smallest Photos)</option>
                  <option value="image/webp">WebP (Modern Web)</option>
                  <option value="image/png">PNG (Lossless)</option>
                </select>
              </div>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
          )}

          {sourceFile && (
            <button
              type="button"
              onClick={() => {
                setSourceFile(null);
                setSourcePreviewUrl('');
                setSourceDimensions(null);
                setResult(null);
                setErrorMsg(null);
              }}
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Image
            </button>
          )}
        </div>

        {/* Preview & Download */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          {!result ? (
            <div className="py-16 text-center space-y-2">
              <ImageIcon className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {processing ? 'Compressing image...' : 'Compressed preview will appear here'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ideal for shrinking 3 MB mobile camera photos down to under 150 KB.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Original Size</p>
                  <p className="font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {sourceFile ? formatBytes(sourceFile.size) : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Compressed Size</p>
                  <p className="font-mono-num text-sm font-bold text-[#1E40AF] dark:text-sky-400">
                    {formatBytes(result.sizeBytes)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Space Saved</p>
                  <p className="font-mono-num text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    {savingsPct}% smaller
                  </p>
                </div>
              </div>

              <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden flex items-center justify-center">
                <img
                  src={result.url}
                  alt="Compressed output preview"
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  Output dimensions: {result.width} × {result.height} px
                </p>
                <a
                  href={result.url}
                  download={result.fileName}
                  className="min-h-[42px] px-5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  Download Compressed Image
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
