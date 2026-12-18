import type { BookEntry, CompendiumMeta } from '../types/library';
import { BOOKS_PART_1 } from './booksPart1';
import { BOOKS_PART_2 } from './booksPart2';
import { BOOKS_PART_3 } from './booksPart3';
import { BOOKS_PART_4 } from './booksPart4';
import { BOOKS_PART_5 } from './booksPart5';

export const COMPENDIUM_META: CompendiumMeta = {
  titleEn: 'The Grand Compendium of 100 Wisdom Books',
  titleUr: 'سو عظیم کتب کا جامع خزانہ',
  subtitleEn:
    'One Master Bilingual Book Containing 100 Essential Works in English & Urdu',
  subtitleUr:
    'ایک عظیم الشان کتاب جس میں دنیا کی ۱۰۰ بہترین کتب مکمل انگریزی اور اردو میں یکجا ہیں',
  editorEn: 'Complete Bilingual Library Edition · Volumes 001–100',
  editorUr: 'مکمل دو لسانی ایڈیشن · کتب نمبر ۰۰۱ تا ۱۰۰',
  prefaceTitleEn: 'Preface to the 100-Book Master Volume',
  prefaceTitleUr: 'سو عظیم کتب کے مجموعے کا دیباچہ',
  prefaceParagraphsEn: [
    'Every transformative book inside this grand volume—including all thirty iconic works pictured on the cover and seventy foundational classics of psychology, habits, wealth, communication, and philosophy—has been gathered into a single serene reading room.',
    'Rather than skimming scattered fragments, you can open any of the 100 books in English, Urdu, or side-by-side bilingual layout, study its core chapters, mark daily actions, save personal margin notes, and seal each finished book with its bespoke emblem.',
  ],
  prefaceParagraphsUr: [
    'اس عظیم مجموعے میں سرورق کی تصویر میں موجود تمام تیس مشہور کتابوں سمیت دنیا کی ۱۰۰ بہترین کتب—نفسیات، عادات، مالی حکمتِ عملی، گفتگو کا فن اور فلسفۂ حیات—کو ایک ہی خوبصورت کتابی شکل میں یکجا کیا گیا ہے۔',
    'آپ ہر کتاب کو الگ باب کی صورت میں انگریزی، اردو یا دونوں زبانوں میں ایک ساتھ پڑھ سکتے ہیں، ہر کتاب کے اختتام پر اس کا مخصوص لوگو اور مہر دیکھ سکتے ہیں، سرچ بار سے فوری کتاب تلاش کر سکتے ہیں اور آخر میں GitHub کے ذریعے اپنی موبائل ایپ بھی تیار کر سکتے ہیں۔',
  ],
  quoteEn: 'A room without books is like a body without a soul.',
  quoteUr: 'کتابوں کے بغیر کمرہ ایسے ہے جیسے روح کے بغیر جسم۔',
  quoteAuthor: 'Marcus Tullius Cicero',
};

export const ALL_100_BOOKS: BookEntry[] = [
  ...BOOKS_PART_1,
  ...BOOKS_PART_2,
  ...BOOKS_PART_3,
  ...BOOKS_PART_4,
  ...BOOKS_PART_5,
];
