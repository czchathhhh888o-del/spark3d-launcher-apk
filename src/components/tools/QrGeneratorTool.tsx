import React, { useMemo, useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Download } from 'lucide-react';

type QrMode = 'url' | 'whatsapp' | 'wifi' | 'text';

export function QrGeneratorTool() {
  const [mode, setMode] = useState<QrMode>('url');
  const [urlValue, setUrlValue] = useState('https://example.com');
  const [waPhone, setWaPhone] = useState('923001234567');
  const [waMessage, setWaMessage] = useState('Assalam-o-Alaikum, mujhe maloomat chahiye.');
  const [wifiSsid, setWifiSsid] = useState('HomeFiber5G');
  const [wifiPass, setWifiPass] = useState('');
  const [textValue, setTextValue] = useState('KaamTool Free QR Code');

  const [fgColor, setFgColor] = useState('#0F172A');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [sizePx, setSizePx] = useState<number>(240);

  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const svgWrapRef = useRef<HTMLDivElement | null>(null);

  const qrPayload = useMemo(() => {
    if (mode === 'url') {
      return urlValue.trim() || 'https://example.com';
    }
    if (mode === 'whatsapp') {
      const digits = waPhone.replace(/\D/g, '') || '923001234567';
      const msg = waMessage.trim() ? `?text=${encodeURIComponent(waMessage.trim())}` : '';
      return `https://wa.me/${digits}${msg}`;
    }
    if (mode === 'wifi') {
      return `WIFI:T:WPA;S:${wifiSsid.trim() || 'MyWiFi'};P:${wifiPass};;`;
    }
    return textValue.trim() || 'KaamTool QR';
  }, [mode, urlValue, waPhone, waMessage, wifiSsid, wifiPass, textValue]);

  const handleDownloadPng = () => {
    const canvas = canvasWrapRef.current?.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `kaamtool-qr-${mode}.png`;
    a.click();
  };

  const handleDownloadSvg = () => {
    const svg = svgWrapRef.current?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kaamtool-qr-${mode}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
          QR Code Maker (PNG &amp; SVG)
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Create scannable QR codes for websites, WhatsApp business numbers, Wi-Fi passwords, or shop menus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/70 rounded-lg overflow-x-auto">
            {(
              [
                ['url', 'Website Link'],
                ['whatsapp', 'WhatsApp Chat'],
                ['wifi', 'Wi-Fi Login'],
                ['text', 'Plain Text'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                  mode === key
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'url' && (
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Website or Store URL
              </label>
              <input
                type="url"
                value={urlValue}
                onChange={(e) => setUrlValue(e.target.value)}
                placeholder="https://yourwebsite.com"
                className="w-full min-h-[40px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
          )}

          {mode === 'whatsapp' && (
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  WhatsApp Number (with Country Code, e.g. 923001234567)
                </label>
                <input
                  type="text"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Pre-filled Message
                </label>
                <input
                  type="text"
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full min-h-[40px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
            </div>
          )}

          {mode === 'wifi' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Wi-Fi Network Name (SSID)
                </label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className="w-full min-h-[40px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Wi-Fi Password
                </label>
                <input
                  type="text"
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  className="w-full min-h-[40px] px-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
            </div>
          )}

          {mode === 'text' && (
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Custom Text
              </label>
              <textarea
                rows={3}
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                className="w-full p-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                QR Color
              </label>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-full h-[38px] rounded border border-slate-200 dark:border-slate-800 cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Background
              </label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-[38px] rounded border border-slate-200 dark:border-slate-800 cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Size (px)
              </label>
              <select
                value={sizePx}
                onChange={(e) => setSizePx(Number(e.target.value))}
                className="w-full h-[38px] px-2 text-xs font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                <option value={180}>180 × 180</option>
                <option value={240}>240 × 240</option>
                <option value={320}>320 × 320</option>
                <option value={512}>512 × 512</option>
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col items-center gap-5">
          <div
            ref={canvasWrapRef}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
          >
            <QRCodeCanvas
              value={qrPayload}
              size={Math.min(260, sizePx)}
              fgColor={fgColor}
              bgColor={bgColor}
              level="M"
              includeMargin
            />
          </div>

          {/* Hidden SVG render for crisp vector export */}
          <div ref={svgWrapRef} className="hidden" aria-hidden="true">
            <QRCodeSVG
              value={qrPayload}
              size={sizePx}
              fgColor={fgColor}
              bgColor={bgColor}
              level="M"
              includeMargin
            />
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="min-h-[42px] px-4 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="min-h-[42px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download SVG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
