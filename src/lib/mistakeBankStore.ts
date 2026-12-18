export interface MistakeBankItem {
  id: string;
  prompt: string;
  correctAnswer: string;
  romanMeaning: string;
  audioText?: string;
  source: 'Exam' | 'Dictation' | 'Spot Mistake';
  wrongCount: number;
  updatedAt: number;
}

const STORAGE_MISTAKE_BANK = 'bolenglish_mistake_bank_v1';

export function loadMistakeBank(): MistakeBankItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_MISTAKE_BANK);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MistakeBankItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMistakeBank(items: MistakeBankItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_MISTAKE_BANK, JSON.stringify(items.slice(0, 80)));
  } catch {
    // ignore storage quota errors
  }
}

export function recordMistakeItem(
  item: Omit<MistakeBankItem, 'wrongCount' | 'updatedAt'>
): MistakeBankItem[] {
  const list = loadMistakeBank();
  const idx = list.findIndex(
    (x) =>
      x.correctAnswer.trim().toLowerCase() === item.correctAnswer.trim().toLowerCase() &&
      x.source === item.source
  );
  if (idx >= 0) {
    const existing = list[idx];
    const updated: MistakeBankItem = {
      ...existing,
      ...item,
      wrongCount: existing.wrongCount + 1,
      updatedAt: Date.now(),
    };
    const next = [updated, ...list.filter((_, i) => i !== idx)];
    saveMistakeBank(next);
    return next;
  }

  const next = [{ ...item, wrongCount: 1, updatedAt: Date.now() }, ...list];
  saveMistakeBank(next);
  return next;
}

export function resolveMistakeItem(id: string): MistakeBankItem[] {
  const next = loadMistakeBank().filter((x) => x.id !== id);
  saveMistakeBank(next);
  return next;
}

export function clearMistakeBank(): MistakeBankItem[] {
  saveMistakeBank([]);
  return [];
}
