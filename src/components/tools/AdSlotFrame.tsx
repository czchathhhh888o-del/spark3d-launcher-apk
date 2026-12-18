import React from 'react';

export interface AdSenseConfig {
  enabled: boolean;
  publisherId: string;
  topSlotId: string;
  inlineSlotId: string;
}

interface AdSlotFrameProps {
  config: AdSenseConfig;
  placement: 'top' | 'inline';
  onOpenSettings: () => void;
}

export function AdSlotFrame({ config, placement, onOpenSettings }: AdSlotFrameProps) {
  if (!config.enabled) return null;

  const slotId = placement === 'top' ? config.topSlotId : config.inlineSlotId;
  const hasRealIds =
    /^ca-pub-\d{10,20}$/.test(config.publisherId.trim()) && slotId.trim().length > 0;

  return (
    <aside
      aria-label={placement === 'top' ? 'Header Advertisement Slot' : 'In-Content Advertisement Slot'}
      className={`w-full border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 rounded-xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 print:hidden ${
        placement === 'top' ? 'min-h-[76px] py-3' : 'min-h-[96px] py-4'
      }`}
    >
      {hasRealIds ? (
        <div className="w-full text-center space-y-1">
          <p className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
            Google AdSense Configured · {config.publisherId} · Slot {slotId}
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            Live ads render here automatically once your custom domain is approved in Google AdSense.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-0.5 text-center sm:text-left">
            <p className="font-medium text-slate-600 dark:text-slate-300">
              {placement === 'top'
                ? 'AdSense Display Zone (728×90 Desktop · 320×100 Mobile)'
                : 'AdSense Responsive In-Content Zone'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Add your Google AdSense Publisher ID to activate ads on your live domain.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="min-h-[32px] px-3 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Configure AdSense
          </button>
        </>
      )}
    </aside>
  );
}
