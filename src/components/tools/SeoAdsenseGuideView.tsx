import React, { useState } from 'react';
import { Check, CheckCircle2, ExternalLink, Globe, Search } from 'lucide-react';
import type { AdSenseConfig } from './AdSlotFrame';

interface SeoAdsenseGuideViewProps {
  config: AdSenseConfig;
  onChangeConfig: (next: AdSenseConfig) => void;
}

export function SeoAdsenseGuideView({ config, onChangeConfig }: SeoAdsenseGuideViewProps) {
  const [savedNotice, setSavedNotice] = useState(false);

  const isPublisherValid =
    config.publisherId.trim() === '' || /^ca-pub-\d{10,20}$/.test(config.publisherId.trim());

  function updateField<K extends keyof AdSenseConfig>(key: K, value: AdSenseConfig[K]) {
    onChangeConfig({ ...config, [key]: value });
  }

  function handleSaveNotice() {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
          Owner Console: Google SEO &amp; AdSense Setup
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Connect your Google AdSense IDs and follow the checklist to index your domain on Google Search.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* AdSense Settings Card */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Google AdSense Ad Slots
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Control non-intrusive top &amp; in-content ad zones across tool pages.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={config.enabled}
                onChange={(e) => updateField('enabled', e.target.checked)}
                className="w-4 h-4 accent-[#1E40AF]"
              />
              Show Ad Slots
            </label>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                AdSense Publisher ID
              </label>
              <input
                type="text"
                value={config.publisherId}
                onChange={(e) => updateField('publisherId', e.target.value)}
                placeholder="ca-pub-1234567890123456"
                className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
              {!isPublisherValid && (
                <p className="text-[11px] text-amber-600 dark:text-amber-400">
                  Format should look like ca-pub-1234567890123456
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Header Banner Slot ID
                </label>
                <input
                  type="text"
                  value={config.topSlotId}
                  onChange={(e) => updateField('topSlotId', e.target.value)}
                  placeholder="e.g. 9482716253"
                  className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  In-Content Slot ID
                </label>
                <input
                  type="text"
                  value={config.inlineSlotId}
                  onChange={(e) => updateField('inlineSlotId', e.target.value)}
                  placeholder="e.g. 3819204756"
                  className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Saved automatically in this browser
            </span>
            <button
              type="button"
              onClick={handleSaveNotice}
              className="min-h-[38px] px-4 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {savedNotice ? <Check className="w-3.5 h-3.5" /> : null}
              {savedNotice ? 'Settings Saved' : 'Apply Settings'}
            </button>
          </div>
        </div>

        {/* Built-in Technical SEO Endpoints */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#1E40AF] dark:text-sky-400" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Built-in Technical SEO Readiness
            </h3>
          </div>

          <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Dynamic Page Titles &amp; Meta Descriptions:</strong> Har tool open karne par page title aur URL automatically Google-friendly banta hai.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Schema.org Structured Data (JSON-LD):</strong> WebApplication aur FAQPage schema already <code className="text-xs font-mono-num">index.html</code> mein mojood hai.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Zero-Upload Fast UX:</strong> Sare tools browser ke andar foran chalte hain — bounce rate kam aur user retention zyada rehta hai.
              </span>
            </li>
          </ul>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono-num text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              /robots.txt
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono-num text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              /sitemap.xml
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Clear Honest Roman Urdu Guide */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#1E40AF] dark:text-sky-400" />
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Roman Urdu Guide: Google Search aur AdSense Se Earning Kaise Shuru Karein
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg space-y-1.5">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              1. Apna Domain Connect Karein
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              App publish karne ke baad apna real domain (jaise <span className="font-mono-num">kaamtool.pk</span> ya <span className="font-mono-num">.com</span>) connect karein. Koi bhi website sirf preview link se Google mein top par nahi aati — apna domain hona zaroori hai.
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg space-y-1.5">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              2. Google Search Console Mein Submit Karein
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              <span className="font-mono-num">search.google.com/search-console</span> khol kar apna domain verify karein aur wahan apna <span className="font-mono-num">/sitemap.xml</span> submit kar dein. Is se Google aap ke Image Compressor, QR Maker aur Calculators pages ko search results mein dikhana shuru kar deta hai.
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg space-y-1.5">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              3. Google AdSense Approval Lein
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Jab log aap ke tools use karne lagein, toh <span className="font-mono-num">adsense.google.com</span> par apna domain apply karein. Approval milne ke baad apna <span className="font-mono-num">ca-pub-...</span> ID aur Slot IDs upar wale box mein daalein — phir jab log tools use kareinge toh ads chalne se earning hogi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
