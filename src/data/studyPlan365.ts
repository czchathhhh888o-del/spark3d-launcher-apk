import { BOOK_PAGES } from './bookPages';
import { DICTIONARY_PAGES_AM } from './dictionaryEntriesAM';
import { DICTIONARY_PAGES_NZ } from './dictionaryEntriesNZ';
import type { BookPageData, DictionaryWordEntry } from '../types/book';

export interface StudyMonthPlan {
  month: number;
  dayStart: number;
  dayEnd: number;
  title: string;
  romanSubtitle: string;
  dailyTarget: string;
  whatToMemorize: string[];
  chapterLinks: Array<{
    label: string;
    pageNumber: number;
  }>;
  speakingDrillRoman: string;
}

export interface DailySentenceTarget {
  english: string;
  romanUrdu: string;
}

export interface DailyMission {
  day: number;
  monthPlan: StudyMonthPlan;
  recommendedPage: BookPageData;
  todaysWords: DictionaryWordEntry[];
  todaysSentences: DailySentenceTarget[];
  dailyChecklist: string[];
}

function findPageNum(predicate: (p: BookPageData) => boolean, fallback: number): number {
  return BOOK_PAGES.find(predicate)?.pageNumber ?? fallback;
}

function getAllDictionaryEntries(): DictionaryWordEntry[] {
  const rows: DictionaryWordEntry[] = [];
  for (const page of [...DICTIONARY_PAGES_AM, ...DICTIONARY_PAGES_NZ]) {
    for (const [word, pos, spokenAs, romanMeaning, example, exampleRoman] of page.entries) {
      rows.push({
        word,
        pos,
        spokenAs,
        romanMeaning,
        example,
        exampleRoman,
      });
    }
  }
  return rows;
}

let cachedDictEntries: DictionaryWordEntry[] | null = null;
function getCachedDictEntries(): DictionaryWordEntry[] {
  if (!cachedDictEntries) {
    cachedDictEntries = getAllDictionaryEntries();
  }
  return cachedDictEntries;
}

export function getStudyPlanMonths(): StudyMonthPlan[] {
  const ch1Page = findPageNum((p) => p.partName.includes('Chapter 1 (Start Here)'), 3);
  const phonicsPage = findPageNum((p) => p.partName.includes('Zero Se Reading'), 4);
  const silentPage = findPageNum((p) => p.partName.startsWith('Part 1'), 7);
  const speakPage = findPageNum((p) => p.chapterTitle.includes('English Kaise Bolni Hai'), 10);
  const fastPage = findPageNum((p) => p.chapterTitle.includes('Fast English Kaise Bolein'), 11);
  const kabKyaPage = findPageNum((p) => p.chapterTitle.includes('Kab Kya Bolna Hai'), 12);
  const friendHiPage = findPageNum((p) => p.chapterTitle.includes('Dost Ne "Hi" Likha Hai'), 13);
  const dailyPage = findPageNum((p) => p.partName.startsWith('Part 4'), 21);
  const doctorPage = findPageNum((p) => p.chapterTitle.includes('Doctors') || p.partName.includes('Doctor'), 41);
  const familyPage = findPageNum((p) => p.partName.includes('Family Conversations'), 27);
  const qaPage = findPageNum((p) => p.kind === 'qa-rules', 51);
  const tensesPage = findPageNum((p) => p.kind === 'tenses-lesson', 66);
  const gluePage = findPageNum((p) => p.chapterTitle.includes('6 Spoken Power Formulas'), 61);
  const mistakesPage = findPageNum(
    (p) => p.chapterTitle.includes('Common Mistakes') || p.partRoman.includes('Common Desi-English'),
    60
  );
  const strangerPage = findPageNum((p) => p.partName.startsWith('Part 6'), 85);
  const workPage = findPageNum((p) => p.partName.startsWith('Volume 6 · Professional'), 96);
  const roleplayPage = findPageNum((p) => p.kind === 'roleplay-practice', 94);
  const storyPage = findPageNum((p) => p.kind === 'reading-story', 110);
  const realStoriesPage = findPageNum((p) => p.kind === 'novel-story', 630);
  const enc1Page = findPageNum((p) => p.partName.startsWith('Volume 8A'), 125);
  const enc2Page = findPageNum((p) => p.partName.startsWith('Volume 8F'), 250);
  const verbBankPage = findPageNum((p) => p.kind === 'vocab-bank', 375);
  const dictPage = findPageNum((p) => p.partName.startsWith('Volume 9'), 380);
  const idiomsPage = findPageNum((p) => p.partName.startsWith('Volume 10'), 605);
  const quizPage = findPageNum((p) => p.kind === 'master-quiz', 615);

  return [
    {
      month: 1,
      dayStart: 1,
      dayEnd: 30,
      title: 'Month 1: Spoken Shuruat, Phonics, Fast Bolna & Kab Kya Bolein',
      romanSubtitle: 'Days 1–30 · Zero se Reading, Natural Speed aur Day-1 Bolna',
      dailyTarget: '5 naye lafz + Phonics/Silent rule + 5 Ready Starter Blocks Mic par bolna',
      whatToMemorize: [
        '5 Ready Starter Blocks: I want to, I need to, Can you, Let me, I am going to',
        'Fast Linking Secrets: gonna, wanna, gotta, lemme, gimme, whatcha, dunno',
        'A–Z Sounds, C/G Rules, V vs W, Magic-E aur Silent K/W/H/B/T/L',
        'Kab Kya Bolna Hai: Morning/Night greetings, Thanks/Sorry replies, Phone/Guest phrases',
      ],
      chapterLinks: [
        { label: 'Ch 1: Spoken Start', pageNumber: ch1Page },
        { label: 'Phonics Rules', pageNumber: phonicsPage },
        { label: 'English Kaise Bolein', pageNumber: speakPage },
        { label: 'Fast English (Gonna)', pageNumber: fastPage },
        { label: 'Kab Kya Bolna Hai', pageNumber: kabKyaPage },
      ],
      speakingDrillRoman: 'Har din 5 chhote jumle 0.75x par sunein aur Mic par 80%+ match ke saath bolein.',
    },
    {
      month: 2,
      dayStart: 31,
      dayEnd: 60,
      title: 'Month 2: Dost Ka "Hi" Master Chapter & Daily Routine',
      romanSubtitle: 'Days 31–60 · Dost Se Chat, 10-Step Flow aur Rozana Routine',
      dailyTarget: '5 naye lafz + Dost ke 3 "Hi" replies + 1 Daily Routine section',
      whatToMemorize: [
        'Dost ke "Hi" par 20+ Simple, Funny, Busy aur Purane Dost wale replies',
        '"Hi" se Meetup tak 10-Step Conversation Flow + Mood Off / Bore / Help situations',
        'Subah uthne se raat sone tak ke rozmarra routine sentences',
        'Voice note, Call par bulane aur Shaista Alvida kehne ke jumle',
      ],
      chapterLinks: [
        { label: 'Dost Ka "Hi" (5 Pages)', pageNumber: friendHiPage },
        { label: 'Daily Routine', pageNumber: dailyPage },
      ],
      speakingDrillRoman: '"Dost Ka Hi" Simulator mein dono situations ko bina dekhe bol kar aur type karke pass karein.',
    },
    {
      month: 3,
      dayStart: 61,
      dayEnd: 90,
      title: 'Month 3: Ghar, Family, Doctors & Sabziyon Ki English',
      romanSubtitle: 'Days 61–90 · Abbu, Ammi, Bhai/Behan, Clinic aur Bazaar',
      dailyTarget: '5 naye lafz + 1 Family Dialogue + 5 Doctors / Vegetables names',
      whatToMemorize: [
        'Abbu se ijazat lena, Ammi se ghar ki baat, Bhai/Behan aur Padosi se guftagu',
        'Tamam Doctors & Specialists (Cardiologist, Dentist, Dermatologist, ENT) ke naam',
        'Clinic mein apni bimari (gala dard, bukhar, pet dard) aasaani se batana',
        'Sabziyon, Phalon aur Rozmarra kitchen ke 150 alfaaz',
      ],
      chapterLinks: [
        { label: 'Family Baat-Cheet', pageNumber: familyPage },
        { label: 'Doctors & Sabzi', pageNumber: doctorPage },
        { label: 'Silent Letters', pageNumber: silentPage },
      ],
      speakingDrillRoman: 'Poori Family aur Doctor conversation ki dono roles (A aur B) oonchi aawaz mein padhein.',
    },
    {
      month: 4,
      dayStart: 91,
      dayEnd: 120,
      title: 'Month 4: Sawal-Jawab (Q&A), 12 Tenses & Power Formulas',
      romanSubtitle: 'Days 91–120 · Waqt ki Pehchan, Sawal Banana aur Sentence Lab',
      dailyTarget: '1 Tense card + 5 Action Verbs (V1/V2/V3) + 4 Q&A pairs',
      whatToMemorize: [
        'W-H Question Words: What, Where, When, Why, Who, Which, How',
        '12 Tenses ki Pehchan: Abhi (Present), Guzra Kal (Past), Aane Wala Kal (Future)',
        '6 Spoken Power Formulas: have to, used to, going to, want to, need to, supposed to',
        'Is/Am/Are vs Do/Does/Did ka sahi farq',
      ],
      chapterLinks: [
        { label: 'Sawal-Jawab Rules', pageNumber: qaPage },
        { label: 'Tenses Mastery', pageNumber: tensesPage },
        { label: '6 Power Formulas', pageNumber: gluePage },
      ],
      speakingDrillRoman: 'Kisi bhi ek sentence ko Positive, Negative aur Question teenon mein khud bol kar badlein.',
    },
    {
      month: 5,
      dayStart: 121,
      dayEnd: 150,
      title: 'Month 5: Desi Mistakes Fixed & Strangers Talk',
      romanSubtitle: 'Days 121–150 · Galatiyan Sudharna aur Bahar Bolna',
      dailyTarget: '5 naye lafz + 3 Common Mistakes check + 1 Bahar ka Dialogue',
      whatToMemorize: [
        'Desi English ki sabse aam galatiyan ("I am go", "Did you went", "Backside") aur unka sahi roop',
        'Ajnabi se rasta poochna, Dukandar, Bank aur Safar ke jumle',
        'Polite Request Patterns: "Could you please...", "Would you mind..."',
        '150 Safar, Bazar, Sehat aur Jagahon ke lafz',
      ],
      chapterLinks: [
        { label: 'Mistakes Fixed', pageNumber: mistakesPage },
        { label: 'Strangers & Market', pageNumber: strangerPage },
      ],
      speakingDrillRoman: 'Roleplay mode mein "Think First: ON" rakh kar pehle khud jawab sochein aur bolein.',
    },
    {
      month: 6,
      dayStart: 151,
      dayEnd: 180,
      title: 'Month 6: Job Interview, Office & Freelancing English',
      romanSubtitle: 'Days 151–180 · Karobar, Office aur Client Calls',
      dailyTarget: '5 Professional Words + 1 Work Dialogue + 1 Live Roleplay',
      whatToMemorize: [
        'Khud ka taaruf (Self-Introduction) interview aur client ke samne',
        'Phone Call, Meeting, Email aur Deadline par baat karne ke jumle',
        'Apni rai dena ("In my opinion...", "I agree with you, however...")',
        '150 Kaam, Computer, Salary aur Business ke lafz',
      ],
      chapterLinks: [
        { label: 'Office & Freelance', pageNumber: workPage },
        { label: 'Live Roleplay', pageNumber: roleplayPage },
      ],
      speakingDrillRoman: 'Har roleplay step par Mic se apna reply bolein aur 80%+ score hasil karein.',
    },
    {
      month: 7,
      dayStart: 181,
      dayEnd: 210,
      title: 'Month 7: Long Stories & Reading Speed Fluency',
      romanSubtitle: 'Days 181–210 · Lambi Kahaniyan Bina Atke Padhna',
      dailyTarget: '5 naye lafz + 2 Reading Paragraphs + Silent Letter Scan',
      whatToMemorize: [
        'Kahani jodne wale lafz: However, Meanwhile, Suddenly, Although, Finally',
        'Silent Letters ko dekhte hi pehchanne ki tez nazar (Silent Scanner)',
        'Bina Roman Urdu padhe seedha English paragraph samajhne ki mashq',
        '150 Adverbs aur Kahaniyon ke khas alfaaz',
      ],
      chapterLinks: [
        { label: 'Lambi Kahaniyan', pageNumber: storyPage },
        { label: 'Real Book Stories', pageNumber: realStoriesPage },
      ],
      speakingDrillRoman: 'Pehle 0.75x par story sunein, phir 1x speed ke saath saath padhein (shadowing).',
    },
    {
      month: 8,
      dayStart: 211,
      dayEnd: 240,
      title: 'Month 8: 250-Topic Sentences (Part 1: Daily Life)',
      romanSubtitle: 'Days 211–240 · Topics 1–125 Rozana Zindagi',
      dailyTarget: '5 naye lafz + Encyclopedia ke 4 Topics (24+ jumle roz)',
      whatToMemorize: [
        'Mausam, Khana, Sehat, Kharidari, Mobile, Banking, Traffic ke mukammal jumle',
        'Har topic ke 2–3 mukhtalif jawab dene ka tareeqa',
        '150 Naye A–Z Dictionary Words (M–S)',
      ],
      chapterLinks: [
        { label: 'Encyclopedia Pt 1', pageNumber: enc1Page },
      ],
      speakingDrillRoman: 'Har topic mein se kam az kam 3 jumle "Khud Bolo / Likho" par pass karein.',
    },
    {
      month: 9,
      dayStart: 241,
      dayEnd: 270,
      title: 'Month 9: 250-Topic Sentences (Part 2: Deep Topics)',
      romanSubtitle: 'Days 241–270 · Topics 126–250 Rai, Masail aur Behas',
      dailyTarget: '5 naye lafz + Encyclopedia ke 4 Advanced Topics',
      whatToMemorize: [
        'Kisi baat se ittefaq ya ikhtilaf karna (Polite Disagreement)',
        'Mashwara dena, Shikayat karna, Tareef aur Dilasa dena',
        '150 Naye A–Z Dictionary Words (T–Z aur Advanced)',
      ],
      chapterLinks: [
        { label: 'Encyclopedia Pt 2', pageNumber: enc2Page },
      ],
      speakingDrillRoman: 'Aaj "Roman Urdu: OFF" kar ke sirf English jumla samajhne ki koshish karein.',
    },
    {
      month: 10,
      dayStart: 271,
      dayEnd: 300,
      title: 'Month 10: Complete A–Z Dictionary & Irregular Verbs',
      romanSubtitle: 'Days 271–300 · 1,400+ Lughat aur Tamam Verb Forms',
      dailyTarget: '10 Dictionary Entries + 5 Irregular Verb Rows (V1/V2/V3)',
      whatToMemorize: [
        'Tamam aam Irregular Verbs ke 3 roop (write-wrote-written, speak-spoke-spoken)',
        'A se Z tak har harf ke ahem alfaaz aur unke misali jumle',
        'Har naye word ka sahi Spoken Pronunciation aur Silent Letters',
      ],
      chapterLinks: [
        { label: 'Irregular Verbs', pageNumber: verbBankPage },
        { label: 'A–Z Dictionary', pageNumber: dictPage },
      ],
      speakingDrillRoman: 'Dictionary ke har page par 3 words ka apna khud ka naya jumla banayein aur type karein.',
    },
    {
      month: 11,
      dayStart: 301,
      dayEnd: 330,
      title: 'Month 11: Phrasal Verbs, Idioms & Native Flow',
      romanSubtitle: 'Days 301–330 · Muhaware aur Natural Angrezi Andaaz',
      dailyTarget: '5 Phrasal Verbs / Idioms + 1 Unassisted Live Roleplay',
      whatToMemorize: [
        'Aam Phrasal Verbs: wake up, give up, look after, figure out, run out of',
        'Mashhoor Muhaware (Idioms): piece of cake, once in a blue moon, break a leg',
        'Natural Conversation Connectors: "By the way", "To be honest", "Makes sense"',
      ],
      chapterLinks: [
        { label: 'Phrasal Verbs & Idioms', pageNumber: idiomsPage },
        { label: 'Think-First Roleplay', pageNumber: roleplayPage },
      ],
      speakingDrillRoman: 'Roleplay mein "Think First: ON" rakh kar har sawal ka jawab pehle khud bolein.',
    },
    {
      month: 12,
      dayStart: 331,
      dayEnd: 365,
      title: 'Month 12: Mastery Quizzes, Full Revision & Fluency',
      romanSubtitle: 'Days 331–365 · Imtehan, Kamzoriyan Door Karna aur Rawani',
      dailyTarget: '1 Mastery Quiz + 10 Purane Jumlon ka Speaking Review',
      whatToMemorize: [
        'Tamam 12 mahinon ke Saved Words aur Practiced Sentences ka mukammal revision',
        'Zero-Roman-Urdu Mode mein aaram se baat-cheet aur reading',
        'Face-to-Face English mein bina jhijhak sawal poochna aur jawab dena',
      ],
      chapterLinks: [
        { label: 'Mastery Quizzes', pageNumber: quizPage },
        { label: 'Real Stories Library', pageNumber: realStoriesPage },
        { label: 'Ch 1 Revision', pageNumber: ch1Page },
      ],
      speakingDrillRoman: 'Har Mastery Quiz mein 80%+ score hasil karein aur apni Diary check karein!',
    },
  ];
}

function extractPageSentences(page: BookPageData, fallbackWords: DictionaryWordEntry[]): DailySentenceTarget[] {
  const out: DailySentenceTarget[] = [];
  const pushClean = (en?: string, ur?: string) => {
    const cleanEn = (en || '').replace(/\s*\(NOT\s+[^)]+\)/gi, '').trim();
    const cleanUr = (ur || '').trim();
    if (!cleanEn || !cleanUr || cleanEn.length > 95) return;
    if (!out.some((item) => item.english.toLowerCase() === cleanEn.toLowerCase())) {
      out.push({ english: cleanEn, romanUrdu: cleanUr });
    }
  };

  page.grammarPoints?.forEach((gp) =>
    gp.examples.forEach((ex) => pushClean(ex.english, ex.romanUrdu))
  );
  page.qaPairs?.forEach((qa) => {
    pushClean(qa.questionEnglish, qa.questionRoman);
    qa.replies.forEach((r) => pushClean(r.english, r.romanUrdu));
  });
  page.chatSections?.forEach((sec) =>
    sec.messages.forEach((m) => pushClean(m.english, m.romanUrdu))
  );
  page.conversationLines?.forEach((line) => pushClean(line.english, line.romanUrdu));
  page.sentenceGroups?.forEach((grp) =>
    grp.items.forEach((it) => pushClean(it.english, it.romanUrdu))
  );
  page.tenseCards?.forEach((tc) => {
    pushClean(tc.positive.english, tc.positive.romanUrdu);
    pushClean(tc.question.english, tc.question.romanUrdu);
  });
  page.silentRules?.forEach((sr) =>
    sr.examples.forEach((ex) => pushClean(ex.sampleSentence, ex.sampleRoman))
  );
  page.doctorSpecialists?.forEach((d) => pushClean(d.sampleSentence, d.sampleRoman));
  page.vegetablesList?.forEach((v) => pushClean(v.sampleSentence, v.sampleRoman));
  page.vocabRows?.forEach((row) => pushClean(row.example, row.exampleRoman));

  for (const w of fallbackWords) {
    if (out.length >= 3) break;
    pushClean(w.example, w.exampleRoman);
  }

  return out.slice(0, 3);
}

export function getDailyMission(dayInput: number): DailyMission {
  const day = Math.max(1, Math.min(365, Math.round(dayInput)));
  const months = getStudyPlanMonths();
  const monthPlan =
    months.find((m) => day >= m.dayStart && day <= m.dayEnd) || months[0];

  const links = monthPlan.chapterLinks;
  const linkIndex = (day - monthPlan.dayStart) % links.length;
  const targetPageNum = links[linkIndex].pageNumber;
  const recommendedPage =
    BOOK_PAGES.find((p) => p.pageNumber === targetPageNum) || BOOK_PAGES[2];

  const allWords = getCachedDictEntries();
  const todaysWords: DictionaryWordEntry[] = [];
  if (allWords.length > 0) {
    const startIdx = ((day - 1) * 5) % allWords.length;
    for (let i = 0; i < 5; i++) {
      todaysWords.push(allWords[(startIdx + i) % allWords.length]);
    }
  }

  const todaysSentences = extractPageSentences(recommendedPage, todaysWords);

  const dailyChecklist = [
    `Chapter Padhein: "${recommendedPage.chapterTitle}" (Page ${recommendedPage.pageNumber})`,
    `Aaj ke 5 Lafz yaad karein: ${todaysWords.map((w) => w.word).join(', ')}`,
    'Neeche "Practical Test (Sunna & Likhna)" de kar apni galtiyan check karein',
    monthPlan.speakingDrillRoman,
  ];

  return {
    day,
    monthPlan,
    recommendedPage,
    todaysWords,
    todaysSentences,
    dailyChecklist,
  };
}
