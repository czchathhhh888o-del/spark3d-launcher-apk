import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Sparkles, Trash2 } from 'lucide-react';

type SubTool = 'whatsapp' | 'formatter';

function toTitleCase(input: string): string {
  return input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());
}

export function WhatsAppTextTool() {
  const [subTool, setSubTool] = useState<SubTool>('whatsapp');

  // WhatsApp Direct Link state
  const [countryCode, setCountryCode] = useState('92');
  const [phoneNumber, setPhoneNumber] = useState('3001234567');
  const [prefillMessage, setPrefillMessage] = useState('Assalam-o-Alaikum, mujhe details chahiye.');
  const [copiedLink, setCopiedLink] = useState(false);

  const sanitizedPhone = useMemo(() => {
    const cc = countryCode.replace(/\D/g, '');
    const num = phoneNumber.replace(/\D/g, '').replace(/^0+/, '');
    return `${cc}${num}`;
  }, [countryCode, phoneNumber]);

  const waUrl = useMemo(() => {
    if (!sanitizedPhone) return '';
    const base = `https://wa.me/${sanitizedPhone}`;
    const trimmedMsg = prefillMessage.trim();
    return trimmedMsg ? `${base}?text=${encodeURIComponent(trimmedMsg)}` : base;
  }, [sanitizedPhone, prefillMessage]);

  async function handleCopyLink() {
    if (!waUrl) return;
    try {
      await navigator.clipboard.writeText(waUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  }

  // Word Counter & Text Formatter state
  const [text, setText] = useState(
    'KaamTool helps you clean text, count words, and prepare SEO descriptions fast.\nPaste any paragraph here to format it instantly.'
  );
  const [copiedText, setCopiedText] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const readMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));
    return { words, charsWithSpaces, charsNoSpaces, lines, sentences, readMinutes };
  }, [text]);

  async function handleCopyFormattedText() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            WhatsApp Link &amp; Text Formatter
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Message any WhatsApp number without saving it, or clean and count text in seconds.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/70 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setSubTool('whatsapp')}
            className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
              subTool === 'whatsapp'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            WhatsApp Direct Link
          </button>
          <button
            type="button"
            onClick={() => setSubTool('formatter')}
            className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
              subTool === 'formatter'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Word Counter &amp; Case
          </button>
        </div>
      </div>

      {subTool === 'whatsapp' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Country Code
                </label>
                <input
                  type="text"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  placeholder="92"
                  className="w-full min-h-[42px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Phone Number (without leading zero)
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="3001234567"
                  className="w-full min-h-[42px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Pre-filled Message (Optional)
              </label>
              <textarea
                rows={4}
                value={prefillMessage}
                onChange={(e) => setPrefillMessage(e.target.value)}
                placeholder="Write a greeting or inquiry text..."
                className="w-full p-3 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Generated Direct Chat Link</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-mono-num text-slate-700 dark:text-slate-300 break-all min-h-[72px]">
                {waUrl || 'Enter a valid phone number to generate your link.'}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Share this link in your Instagram bio, Facebook page, or business card so buyers can message you with one tap.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={!waUrl}
                onClick={handleCopyLink}
                className="min-h-[42px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 text-xs font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                {copiedLink ? 'Copied Link' : 'Copy Link'}
              </button>

              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  Open in WhatsApp
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Words</p>
              <p className="font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100">
                {stats.words}
              </p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Characters</p>
              <p className="font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100">
                {stats.charsWithSpaces}
              </p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">No Spaces</p>
              <p className="font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100">
                {stats.charsNoSpaces}
              </p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Sentences</p>
              <p className="font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100">
                {stats.sentences}
              </p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Lines</p>
              <p className="font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100">
                {stats.lines}
              </p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Read Time</p>
              <p className="font-mono-num text-lg font-bold text-[#1E40AF] dark:text-sky-400">
                {stats.readMinutes} min
              </p>
            </div>
          </div>

          <textarea
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type your text here..."
            className="w-full p-3.5 text-sm leading-relaxed bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setText((prev) => prev.toUpperCase())}
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium cursor-pointer"
            >
              UPPERCASE
            </button>
            <button
              type="button"
              onClick={() => setText((prev) => prev.toLowerCase())}
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium cursor-pointer"
            >
              lowercase
            </button>
            <button
              type="button"
              onClick={() => setText((prev) => toTitleCase(prev))}
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium cursor-pointer"
            >
              Title Case
            </button>
            <button
              type="button"
              onClick={() =>
                setText((prev) =>
                  prev
                    .replace(/[ \t]+/g, ' ')
                    .replace(/\n{3,}/g, '\n\n')
                    .trim()
                )
              }
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Clean Extra Spaces
            </button>
            <button
              type="button"
              onClick={handleCopyFormattedText}
              disabled={!text}
              className="min-h-[36px] px-3.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedText ? 'Copied' : 'Copy Text'}
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 inline-flex items-center gap-1 cursor-pointer ml-auto"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
