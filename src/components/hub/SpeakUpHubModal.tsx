import React, { useEffect, useState } from 'react';
import {
  Camera,
  Gamepad2,
  Headphones,
  Mic,
  Sparkles,
  X,
} from 'lucide-react';
import { GamesTrackTab } from './GamesTrackTab';
import { SpeakTab } from './SpeakTab';
import { StoriesAudioTab } from './StoriesAudioTab';
import { ToolsTab } from './ToolsTab';

export type HubCategory = 'speak' | 'tools' | 'stories' | 'games';

interface SpeakUpHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  speechRate: 0.75 | 1;
  savedWordsCount: number;
  practicedCount: number;
  completedDaysCount: number;
  onPracticeSuccess?: (sentence: string) => void;
  initialCategory?: HubCategory;
  onOpenFriendCall?: () => void;
}

export const SpeakUpHubModal: React.FC<SpeakUpHubModalProps> = ({
  isOpen,
  onClose,
  speechRate,
  savedWordsCount,
  practicedCount,
  completedDaysCount,
  onPracticeSuccess,
  initialCategory = 'speak',
  onOpenFriendCall,
}) => {
  const [category, setCategory] = useState<HubCategory>(initialCategory);

  useEffect(() => {
    if (isOpen) {
      setCategory(initialCategory);
    }
  }, [isOpen, initialCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5">
      <div
        className="fixed inset-0 bg-[#0F172A]/65 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-[#BAE6FD] dark:border-[#1E293B] bg-[#FFFCF5] dark:bg-[#0F172A] text-[#0F172A] dark:text-[#F8FAFC] shadow-2xl overflow-hidden">
        {/* Vibrant Colorful Hub Header */}
        <div className="bg-gradient-to-r from-[#0284C7] via-[#0D9488] to-[#059669] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/images/speakup_3d_app_icon_1797245363053.jpg"
              alt="SpeakUp Hub"
              className="w-11 h-11 rounded-xl border-2 border-white/40 shadow-md object-cover shrink-0"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FDE047]" />
                <h2 className="font-book text-lg sm:text-xl font-bold leading-tight">
                  SpeakUp Smart Hub · All Features
                </h2>
              </div>
              <p className="text-xs text-white/90">
                Ek hi jagah: AI Call Roleplay, Photo Scanner, Voice Translator, Games, Stories, Diary aur Certificate
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close SpeakUp Hub"
            className="min-h-[42px] min-w-[42px] rounded-xl bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Category Switcher Bar */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#F0F9FF] dark:bg-[#151923] border-b border-[#BAE6FD] dark:border-[#1E293B] flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'speak' as const, label: 'Bolna & AI Call', icon: Mic, activeBg: 'bg-[#0284C7]' },
            { id: 'tools' as const, label: 'SOS, Camera & 12 Tense', icon: Camera, activeBg: 'bg-[#E11D48]' },
            { id: 'stories' as const, label: 'Natural, Stories & Audio', icon: Headphones, activeBg: 'bg-[#7C3AED]' },
            { id: 'games' as const, label: 'Games, Diary & Certificate', icon: Gamepad2, activeBg: 'bg-[#059669]' },
          ].map((cat) => {
            const Icon = cat.icon;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                  active
                    ? `${cat.activeBg} text-white shadow-sm`
                    : 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#E2E8F0] border border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Active Suite */}
        <div className="flex-1 overflow-y-auto book-scroll p-4 sm:p-6">
          {category === 'speak' && (
            <SpeakTab
              speechRate={speechRate}
              onPracticeSuccess={onPracticeSuccess}
              onOpenFriendCall={onOpenFriendCall}
            />
          )}
          {category === 'tools' && <ToolsTab speechRate={speechRate} />}
          {category === 'stories' && <StoriesAudioTab speechRate={speechRate} />}
          {category === 'games' && (
            <GamesTrackTab
              speechRate={speechRate}
              savedWordsCount={savedWordsCount}
              practicedCount={practicedCount}
              completedDaysCount={completedDaysCount}
            />
          )}
        </div>
      </div>
    </div>
  );
};
