export interface SilentWordAnalysis {
  cleanWord: string;
  hasSilent: boolean;
  silentIndices: number[];
  silentLettersLabel: string;
  spokenGuide: string;
  explanationRoman: string;
}

interface RawSilentEntry {
  indices: number[];
  spoken: string;
  why: string;
}

/**
 * Comprehensive dictionary of English words with silent letters.
 * Indices are 0-based positions in the lowercase word.
 */
const SILENT_LEXICON: Record<string, RawSilentEntry> = {
  // Silent K (kn-)
  know: { indices: [0], spoken: 'no', why: 'Shuru mein "k" ke baad "n" aaye to K hamesha silent hota hai.' },
  knew: { indices: [0], spoken: 'nyoo', why: '"kn" rule: shuru ka K nahi bola jata.' },
  known: { indices: [0], spoken: 'non', why: '"kn" rule: shuru ka K silent hai.' },
  knowing: { indices: [0], spoken: 'no-ing', why: '"kn" rule: K silent rehta hai.' },
  knowledge: { indices: [0, 5], spoken: 'no-lij', why: 'Shuru ka K silent hai aur "dge" mein D halka/silent hota hai.' },
  knife: { indices: [0], spoken: 'naa-if', why: '"kn" rule: K silent hai, seedha "naa-if" bolte hain.' },
  knives: { indices: [0], spoken: 'naa-ivz', why: '"kn" rule: K silent hai.' },
  knock: { indices: [0], spoken: 'nok', why: '"kn" rule: K silent hai, "nok" padhte hain.' },
  knocked: { indices: [0], spoken: 'nokt', why: '"kn" rule: K silent hai.' },
  knocking: { indices: [0], spoken: 'no-king', why: '"kn" rule: K silent hai.' },
  knee: { indices: [0], spoken: 'nee', why: '"kn" rule: K silent hai, sirf "nee" bolte hain.' },
  knees: { indices: [0], spoken: 'neez', why: '"kn" rule: K silent hai.' },
  kneel: { indices: [0], spoken: 'neel', why: '"kn" rule: K silent hai.' },
  knelt: { indices: [0], spoken: 'nelt', why: '"kn" rule: K silent hai.' },
  knot: { indices: [0], spoken: 'not', why: '"kn" rule: K silent hai.' },
  knit: { indices: [0], spoken: 'nit', why: '"kn" rule: K silent hai.' },
  knight: { indices: [0, 3, 4], spoken: 'naa-it', why: 'Shuru ka K aur beech ka GH dono silent hain!' },
  knights: { indices: [0, 3, 4], spoken: 'naa-its', why: 'K aur GH dono silent hain.' },
  knuckle: { indices: [0], spoken: 'na-kal', why: '"kn" rule: shuru ka K silent hai.' },

  // Silent W (wr-, wh-, -sw-)
  write: { indices: [0], spoken: 'raa-it', why: '"wr" rule: W ke baad R aaye to W silent hota hai.' },
  writes: { indices: [0], spoken: 'raa-its', why: '"wr" rule: W silent hai.' },
  writing: { indices: [0], spoken: 'raa-i-ting', why: '"wr" rule: W silent hai.' },
  wrote: { indices: [0], spoken: 'rot', why: '"wr" rule: W silent hai.' },
  written: { indices: [0], spoken: 'ri-tan', why: '"wr" rule: W silent hai.' },
  wrong: { indices: [0], spoken: 'rong', why: '"wr" rule: W silent hai, seedha "rong" bolte hain.' },
  wrap: { indices: [0], spoken: 'raap', why: '"wr" rule: W silent hai.' },
  wrapped: { indices: [0], spoken: 'raapt', why: '"wr" rule: W silent hai.' },
  wrist: { indices: [0], spoken: 'rist', why: '"wr" rule: W silent hai.' },
  wreck: { indices: [0], spoken: 'rek', why: '"wr" rule: W silent hai.' },
  wrinkle: { indices: [0], spoken: 'ring-kal', why: '"wr" rule: W silent hai.' },
  who: { indices: [0], spoken: 'hoo', why: '"wh + o" mein W silent hota hai, H ki aawaz aati hai.' },
  whom: { indices: [0], spoken: 'hoom', why: '"wh + o" mein W silent hai.' },
  whose: { indices: [0], spoken: 'hooz', why: '"wh + o" mein W silent hai.' },
  whole: { indices: [0], spoken: 'hol', why: '"wh + o" mein W silent hai, isay "hol" bolte hain.' },
  whoever: { indices: [0], spoken: 'hoo-e-var', why: 'W silent hai.' },
  answer: { indices: [3], spoken: 'aan-sar', why: 'Is lafz mein beech ka W bilkul silent hai ("aan-sar").' },
  answered: { indices: [3], spoken: 'aan-sard', why: 'Beech ka W silent hai.' },
  answering: { indices: [3], spoken: 'aan-sa-ring', why: 'Beech ka W silent hai.' },
  answers: { indices: [3], spoken: 'aan-sarz', why: 'Beech ka W silent hai.' },
  sword: { indices: [1], spoken: 'sord', why: 'W silent hai, "sword" ko "sord" bolte hain.' },
  two: { indices: [1], spoken: 'too', why: 'W silent hai, sirf "too" bolte hain.' },

  // Silent H
  hour: { indices: [0], spoken: 'aa-war', why: 'Shuru ka H silent hai, isliye "an hour" kehte hain.' },
  hours: { indices: [0], spoken: 'aa-warz', why: 'Shuru ka H silent hai.' },
  honest: { indices: [0], spoken: 'aa-nest', why: 'Shuru ka H silent hai — "aa-nest" bolte hain, "ho-nest" nahi.' },
  honestly: { indices: [0], spoken: 'aa-nest-li', why: 'Shuru ka H silent hai.' },
  honesty: { indices: [0], spoken: 'aa-nes-ti', why: 'Shuru ka H silent hai.' },
  honor: { indices: [0], spoken: 'aa-nar', why: 'H silent hai.' },
  honour: { indices: [0], spoken: 'aa-nar', why: 'H silent hai.' },
  heir: { indices: [0], spoken: 'e-ar', why: 'H silent hai.' },
  ghost: { indices: [1], spoken: 'gost', why: '"gh" shuru mein aaye to H silent hota hai.' },
  ghoul: { indices: [1], spoken: 'gool', why: 'H silent hai.' },
  what: { indices: [1], spoken: 'wat', why: 'Aam spoken English mein "wh" ka H silent/halka rehta hai.' },
  where: { indices: [1], spoken: 'we-ar', why: 'H silent hai, W ki aawaz aati hai.' },
  when: { indices: [1], spoken: 'wen', why: 'H silent hai.' },
  why: { indices: [1], spoken: 'waa-ee', why: 'H silent hai.' },
  which: { indices: [1], spoken: 'wich', why: 'Pehla H silent hai.' },
  while: { indices: [1], spoken: 'waa-il', why: 'H silent hai.' },
  white: { indices: [1], spoken: 'waa-it', why: 'H silent hai.' },
  whisper: { indices: [1], spoken: 'wis-par', why: 'H silent hai, "wis-par" bolte hain.' },
  whispered: { indices: [1], spoken: 'wis-pard', why: 'H silent hai.' },
  whistle: { indices: [1, 4], spoken: 'wi-sal', why: 'Is mein H aur T dono silent hain!' },
  wheel: { indices: [1], spoken: 'weel', why: 'H silent hai.' },
  whether: { indices: [1], spoken: 'we-dar', why: 'Pehla H silent hai.' },
  rhythm: { indices: [1], spoken: 'ri-dam', why: '"rh" mein H silent hota hai.' },
  rhyme: { indices: [1], spoken: 'raa-im', why: '"rh" mein H silent hai.' },
  vehicle: { indices: [2], spoken: 'vee-i-kal', why: 'Beech ka H aam taur par silent hota hai.' },
  exhibit: { indices: [2], spoken: 'ig-zi-bit', why: 'H silent hai.' },
  exhausted: { indices: [2], spoken: 'ig-zos-tid', why: 'H silent hai.' },
  school: { indices: [2], spoken: 'skool', why: '"sch" mein H silent hai, K ki aawaz aati hai.' },
  schedule: { indices: [2], spoken: 'ske-jool', why: 'H silent hota hai.' },
  stomach: { indices: [6], spoken: 'sta-mak', why: 'Aakhir ke "ch" mein H silent hai ("k" sound).' },
  ache: { indices: [2], spoken: 'ek', why: 'H silent hai ("ek" bolte hain).' },
  headache: { indices: [6], spoken: 'hed-ek', why: 'H silent hai.' },
  character: { indices: [1], spoken: 'ke-rek-tar', why: '"ch" mein H silent hai.' },
  chaos: { indices: [1], spoken: 'ke-os', why: 'H silent hai.' },
  echo: { indices: [2], spoken: 'e-ko', why: 'H silent hai.' },

  // Silent B (-mb, -bt)
  climb: { indices: [4], spoken: 'klaa-im', why: '"mb" aakhir mein aaye to B silent hota hai.' },
  climbed: { indices: [4], spoken: 'klaa-imd', why: '"mb" rule: B silent hai.' },
  climbing: { indices: [4], spoken: 'klaa-i-ming', why: '"mb" rule: B silent hai.' },
  thumb: { indices: [4], spoken: 'tham', why: 'Aakhir ka B silent hai ("tham").' },
  comb: { indices: [3], spoken: 'kom', why: 'Aakhir ka B silent hai ("kom").' },
  bomb: { indices: [3], spoken: 'bom', why: 'Aakhir ka B silent hai.' },
  lamb: { indices: [3], spoken: 'laam', why: 'Aakhir ka B silent hai.' },
  dumb: { indices: [3], spoken: 'dam', why: 'Aakhir ka B silent hai.' },
  numb: { indices: [3], spoken: 'nam', why: 'Aakhir ka B silent hai.' },
  crumb: { indices: [4], spoken: 'kram', why: 'Aakhir ka B silent hai.' },
  plumber: { indices: [4], spoken: 'pla-mar', why: '"mb" mein B silent hai — "pla-mar" bolte hain.' },
  doubt: { indices: [3], spoken: 'daawt', why: '"bt" mein B silent hota hai ("daawt").' },
  doubted: { indices: [3], spoken: 'daaw-tid', why: 'B silent hai.' },
  debt: { indices: [2], spoken: 'det', why: '"bt" rule: B silent hai ("det").' },
  subtle: { indices: [2], spoken: 'sa-tal', why: '"bt" rule: B silent hai ("sa-tal").' },

  // Silent T (-sten, -stle, -ften, etc.)
  listen: { indices: [3], spoken: 'li-san', why: '"sten" mein T hamesha silent hota hai ("li-san").' },
  listened: { indices: [3], spoken: 'li-sand', why: '"sten" rule: T silent hai.' },
  listening: { indices: [3], spoken: 'lis-ning', why: '"sten" rule: T silent hai.' },
  fasten: { indices: [3], spoken: 'faa-san', why: '"sten" rule: T silent hai.' },
  often: { indices: [2], spoken: 'o-fan', why: '"ften" mein T aam taur par silent rehta hai.' },
  soften: { indices: [2], spoken: 'so-fan', why: '"ften" rule: T silent hai.' },
  castle: { indices: [3], spoken: 'kaa-sal', why: '"stle" mein T silent hota hai ("kaa-sal").' },
  wrestle: { indices: [0, 4], spoken: 're-sal', why: 'W aur T dono silent hain!' },
  christmas: { indices: [5], spoken: 'kris-mas', why: 'Beech ka T silent hai.' },
  match: { indices: [2], spoken: 'mach', why: '"tch" mein T silent rehta hai.' },
  watch: { indices: [2], spoken: 'woch', why: '"tch" mein T silent hai.' },
  watching: { indices: [2], spoken: 'wo-ching', why: '"tch" mein T silent hai.' },
  catch: { indices: [2], spoken: 'kach', why: '"tch" mein T silent hai.' },
  kitchen: { indices: [2], spoken: 'ki-chan', why: '"tch" mein T silent hai.' },
  mortgage: { indices: [3], spoken: 'mor-gij', why: 'Beech ka T silent hai.' },
  ballet: { indices: [5], spoken: 'ba-ley', why: 'French origin: aakhri T silent hai.' },
  buffet: { indices: [5], spoken: 'bu-fey', why: 'Aakhri T silent hai.' },
  debut: { indices: [4], spoken: 'dey-byoo', why: 'Aakhri T silent hai.' },

  // Silent L
  walk: { indices: [2], spoken: 'waak', why: '"lk" se pehle L silent hota hai ("waak").' },
  walked: { indices: [2], spoken: 'waakt', why: 'L silent hai.' },
  walking: { indices: [2], spoken: 'waa-king', why: 'L silent hai.' },
  talk: { indices: [2], spoken: 'taak', why: '"lk" rule: L silent hai ("taak").' },
  talked: { indices: [2], spoken: 'taakt', why: 'L silent hai.' },
  talking: { indices: [2], spoken: 'taa-king', why: 'L silent hai.' },
  chalk: { indices: [3], spoken: 'chaak', why: 'L silent hai.' },
  calm: { indices: [2], spoken: 'kaam', why: '"lm" mein L silent hai ("kaam").' },
  palm: { indices: [2], spoken: 'paam', why: '"lm" mein L silent hai.' },
  half: { indices: [2], spoken: 'haaf', why: '"lf" mein L silent hai ("haaf").' },
  calf: { indices: [2], spoken: 'kaaf', why: 'L silent hai.' },
  should: { indices: [4], spoken: 'shud', why: '"ould" mein L hamesha silent hai ("shud").' },
  would: { indices: [3], spoken: 'wud', why: '"ould" mein L silent hai ("wud").' },
  could: { indices: [3], spoken: 'kud', why: '"ould" mein L silent hai ("kud").' },
  salmon: { indices: [2], spoken: 'sa-man', why: 'Beech ka L bilkul silent hai ("sa-man").' },
  colonel: { indices: [2], spoken: 'kar-nal', why: 'First L silent hai aur isay "kar-nal" bolte hain.' },

  // Silent G & GH
  sign: { indices: [2], spoken: 'saa-in', why: '"gn" mein G silent hota hai ("saa-in").' },
  signed: { indices: [2], spoken: 'saa-ind', why: '"gn" rule: G silent hai.' },
  design: { indices: [4], spoken: 'di-zaa-in', why: '"gn" mein G silent hai.' },
  foreign: { indices: [5], spoken: 'fo-ren', why: '"gn" mein G silent hai.' },
  resign: { indices: [4], spoken: 'ri-zaa-in', why: '"gn" mein G silent hai.' },
  campaign: { indices: [6], spoken: 'kam-pen', why: '"gn" mein G silent hai.' },
  gnome: { indices: [0], spoken: 'nom', why: 'Shuru mein "gn" ho to G silent hota hai.' },
  night: { indices: [2, 3], spoken: 'naa-it', why: '"igh" mein GH silent hota hai.' },
  tonight: { indices: [4, 5], spoken: 'tu-naa-it', why: '"igh" mein GH silent hai.' },
  light: { indices: [2, 3], spoken: 'laa-it', why: 'GH silent hai.' },
  right: { indices: [2, 3], spoken: 'raa-it', why: 'GH silent hai.' },
  bright: { indices: [3, 4], spoken: 'braa-it', why: 'GH silent hai.' },
  might: { indices: [2, 3], spoken: 'maa-it', why: 'GH silent hai.' },
  high: { indices: [2, 3], spoken: 'haa-ee', why: 'Aakhir ka GH silent hai.' },
  though: { indices: [4, 5], spoken: 'do', why: 'Aakhir ka GH silent hai ("do").' },
  although: { indices: [6, 7], spoken: 'aal-do', why: 'GH silent hai.' },
  thought: { indices: [4, 5], spoken: 'thawt', why: '"ought" mein GH silent hai ("thawt").' },
  bought: { indices: [3, 4], spoken: 'bawt', why: 'GH silent hai.' },
  brought: { indices: [4, 5], spoken: 'brawt', why: 'GH silent hai.' },
  caught: { indices: [3, 4], spoken: 'kawt', why: 'GH silent hai.' },
  taught: { indices: [3, 4], spoken: 'tawt', why: 'GH silent hai.' },
  daughter: { indices: [4, 5], spoken: 'daa-tar', why: '"augh" mein GH silent hai ("daa-tar").' },
  neighbor: { indices: [4, 5], spoken: 'ney-bar', why: 'GH silent hai.' },
  neighbour: { indices: [4, 5], spoken: 'ney-bar', why: 'GH silent hai.' },
  weight: { indices: [3, 4], spoken: 'wet', why: 'GH silent hai.' },
  height: { indices: [3, 4], spoken: 'haa-it', why: 'GH silent hai.' },
  through: { indices: [5, 6], spoken: 'throo', why: 'GH silent hai ("throo").' },
  flight: { indices: [3, 4], spoken: 'flaa-it', why: 'GH silent hai.' },

  // Silent N (-mn)
  autumn: { indices: [5], spoken: 'aa-tam', why: '"mn" aakhir mein aaye to N silent hota hai.' },
  column: { indices: [5], spoken: 'ko-lam', why: '"mn" mein N silent hai.' },
  hymn: { indices: [3], spoken: 'him', why: '"mn" mein N silent hai.' },
  damn: { indices: [3], spoken: 'dam', why: '"mn" mein N silent hai.' },

  // Silent P (ps-, pt-, -p-)
  psychology: { indices: [0], spoken: 'saa-i-ko-lo-ji', why: '"ps" shuru mein aaye to P silent hota hai.' },
  psychologist: { indices: [0], spoken: 'saa-i-ko-lo-jist', why: '"ps" rule: P silent hai.' },
  pneumonia: { indices: [0], spoken: 'nyoo-mo-ni-ya', why: '"pn" shuru mein aaye to P silent hai.' },
  receipt: { indices: [5], spoken: 'ri-seet', why: 'Is word mein P bilkul silent hai ("ri-seet").' },
  cupboard: { indices: [2], spoken: 'ka-bard', why: 'P silent hai ("ka-bard" bolte hain).' },
  raspberry: { indices: [3], spoken: 'raaz-be-ri', why: 'P silent hai.' },

  // Silent C (sc-)
  science: { indices: [1], spoken: 'saa-ins', why: '"sc" ke baad I/E aaye to C silent rehta hai.' },
  scientist: { indices: [1], spoken: 'saa-in-tist', why: 'C silent hai.' },
  scene: { indices: [1], spoken: 'seen', why: 'C silent hai ("seen").' },
  scent: { indices: [1], spoken: 'sent', why: 'C silent hai ("sent").' },
  scissors: { indices: [1], spoken: 'si-zarz', why: 'C silent hai ("si-zarz").' },
  muscle: { indices: [3], spoken: 'ma-sal', why: 'C silent hai ("ma-sal").' },
  fascinating: { indices: [2], spoken: 'fa-si-ney-ting', why: 'C silent hai.' },

  // Silent D
  wednesday: { indices: [2], spoken: 'venz-day', why: 'Wednesday mein pehla D silent hota hai ("venz-day").' },
  sandwich: { indices: [3], spoken: 'san-wich', why: 'Bolte waqt D aksar silent rehta hai.' },
  handsome: { indices: [3], spoken: 'han-sam', why: 'D silent hai ("han-sam").' },
  handkerchief: { indices: [3], spoken: 'hang-kar-chif', why: 'D silent hai.' },
  edge: { indices: [1], spoken: 'ej', why: '"dge" mein D silent/merged rehta hai.' },
  bridge: { indices: [3], spoken: 'brij', why: '"dge" mein D silent hai.' },
  fridge: { indices: [3], spoken: 'frij', why: '"dge" mein D silent hai.' },
  judge: { indices: [2], spoken: 'jaj', why: '"dge" mein D silent hai.' },

  // Silent S
  island: { indices: [1], spoken: 'aai-land', why: 'S bilkul silent hai ("aai-land" bolte hain, "is-land" nahi!).' },
  islands: { indices: [1], spoken: 'aai-landz', why: 'S silent hai.' },
  aisle: { indices: [2], spoken: 'aail', why: 'S silent hai.' },
  debris: { indices: [5], spoken: 'deb-ree', why: 'Aakhri S silent hai.' },

  // Silent U (gu-)
  guess: { indices: [1], spoken: 'ges', why: '"gu + e/i" mein U silent hota hai.' },
  guessed: { indices: [1], spoken: 'gest', why: 'U silent hai.' },
  guest: { indices: [1], spoken: 'gest', why: 'U silent hai ("gest").' },
  guests: { indices: [1], spoken: 'gests', why: 'U silent hai.' },
  guard: { indices: [1], spoken: 'gaard', why: 'U silent hai ("gaard").' },
  guitar: { indices: [1], spoken: 'gi-taar', why: 'U silent hai ("gi-taar").' },
  guide: { indices: [1], spoken: 'gaa-id', why: 'U silent hai.' },
  build: { indices: [1], spoken: 'bild', why: 'U silent hai ("bild").' },
  building: { indices: [1], spoken: 'bil-ding', why: 'U silent hai.' },
  biscuit: { indices: [4], spoken: 'bis-kit', why: '"ui" mein U silent hai.' },
  circuit: { indices: [4], spoken: 'sar-kit', why: 'U silent hai.' },
  tongue: { indices: [4, 5], spoken: 'tang', why: 'Aakhir ke "ue" silent hain.' },
  dialogue: { indices: [6, 7], spoken: 'daa-i-log', why: 'Aakhir ke "ue" silent hain.' },

  // Silent vowels / contractions in everyday speech
  friend: { indices: [2], spoken: 'frend', why: 'Beech ka I silent hai ("frend" bolte hain).' },
  friends: { indices: [2], spoken: 'frendz', why: 'Beech ka I silent hai.' },
  business: { indices: [3], spoken: 'biz-nis', why: 'Beech ka I silent hai ("biz-nis").' },
  chocolate: { indices: [4], spoken: 'chok-lat', why: 'Beech ka O silent hota hai.' },
  different: { indices: [4], spoken: 'dif-rant', why: 'Beech ka E silent hota hai.' },
  every: { indices: [2], spoken: 'ev-ri', why: 'Beech ka E silent hota hai ("ev-ri").' },
  favorite: { indices: [4], spoken: 'feyv-rit', why: 'Beech ka O/I silent rehta hai.' },
  interesting: { indices: [5], spoken: 'in-tras-ting', why: 'Beech ka E silent hota hai.' },
  vegetable: { indices: [4], spoken: 'vej-ta-bal', why: 'Beech ka E silent hota hai.' },
  comfortable: { indices: [4], spoken: 'kamf-ta-bal', why: 'Beech ka OR halka/silent rehta hai.' },
  family: { indices: [3], spoken: 'faam-li', why: 'Fast speech mein beech ka I silent rehta hai.' },
  camera: { indices: [3], spoken: 'kam-ra', why: 'Beech ka E silent hota hai.' },
  february: { indices: [3], spoken: 'feb-yoo-a-ri', why: 'Pehla R aksar silent rehta hai.' },
  library: { indices: [2], spoken: 'laa-i-bra-ri', why: 'Kuch log pehla R halka bolte hain.' },
  because: { indices: [6], spoken: 'bi-koz', why: 'Aakhri E silent hai.' },
  please: { indices: [5], spoken: 'pleez', why: 'Aakhri E silent hai (sirf pehle vowel ko lamba karta hai).' },
  make: { indices: [3], spoken: 'meyk', why: 'Aakhri E silent hai (magic E).' },
  time: { indices: [3], spoken: 'taa-im', why: 'Aakhri E silent hai.' },
  home: { indices: [3], spoken: 'hom', why: 'Aakhri E silent hai.' },
  phone: { indices: [4], spoken: 'fon', why: 'Aakhri E silent hai.' },
  name: { indices: [3], spoken: 'neym', why: 'Aakhri E silent hai.' },
  come: { indices: [3], spoken: 'kam', why: 'Aakhri E silent hai.' },
  have: { indices: [3], spoken: 'hav', why: 'Aakhri E silent hai.' },
  give: { indices: [3], spoken: 'giv', why: 'Aakhri E silent hai.' },
  live: { indices: [3], spoken: 'liv', why: 'Aakhri E silent hai.' },
  take: { indices: [3], spoken: 'teyk', why: 'Aakhri E silent hai.' },
  love: { indices: [3], spoken: 'lav', why: 'Aakhri E silent hai.' },
  there: { indices: [4], spoken: 'de-ar', why: 'Aakhri E silent hai.' },
  here: { indices: [3], spoken: 'hi-ar', why: 'Aakhri E silent hai.' },
  sure: { indices: [3], spoken: 'shur', why: 'Aakhri E silent hai.' },
  nice: { indices: [3], spoken: 'naa-is', why: 'Aakhri E silent hai.' },
  late: { indices: [3], spoken: 'leyt', why: 'Aakhri E silent hai.' },
  coffee: { indices: [5], spoken: 'ko-fee', why: 'Double E ek hi lambi aawaz deta hai.' },
  people: { indices: [2, 5], spoken: 'pee-pal', why: 'O aur aakhri E silent hain ("pee-pal").' },
  wouldn: { indices: [3], spoken: 'wud-nt', why: '"ould" mein L silent hai.' },
  shouldn: { indices: [4], spoken: 'shud-nt', why: '"ould" mein L silent hai.' },
  couldn: { indices: [3], spoken: 'kud-nt', why: '"ould" mein L silent hai.' },
};

/**
 * Rule-based silent-letter fallback for words not explicitly listed
 * so even pasted user text detects silent patterns intelligently.
 */
function inferSilentIndices(lower: string): { indices: number[]; spoken: string; why: string } | null {
  if (lower.length < 3) return null;

  if (lower.startsWith('kn') && lower.length > 2) {
    return {
      indices: [0],
      spoken: lower.slice(1),
      why: '"kn" pattern: Shuru mein K ke baad N aaye to K silent hota hai.',
    };
  }
  if (lower.startsWith('wr') && lower.length > 2) {
    return {
      indices: [0],
      spoken: lower.slice(1),
      why: '"wr" pattern: Shuru mein W ke baad R aaye to W silent hota hai.',
    };
  }
  if (lower.startsWith('ps') && lower.length > 3) {
    return {
      indices: [0],
      spoken: lower.slice(1),
      why: '"ps" pattern: Shuru ka P silent hota hai.',
    };
  }
  if (lower.startsWith('gn') && lower.length > 2) {
    return {
      indices: [0],
      spoken: lower.slice(1),
      why: '"gn" pattern: Shuru ka G silent hota hai.',
    };
  }
  if (lower.endsWith('mb') && lower.length > 3) {
    return {
      indices: [lower.length - 1],
      spoken: lower.slice(0, -1),
      why: '"-mb" pattern: Aakhir mein M ke baad B silent hota hai.',
    };
  }
  if (lower.endsWith('mn') && lower.length > 3) {
    return {
      indices: [lower.length - 1],
      spoken: lower.slice(0, -1),
      why: '"-mn" pattern: Aakhir mein M ke baad N silent hota hai.',
    };
  }
  const ighIdx = lower.indexOf('igh');
  if (ighIdx !== -1) {
    return {
      indices: [ighIdx + 1, ighIdx + 2],
      spoken: lower.replace('igh', 'aa-i'),
      why: '"igh" pattern: GH hamesha silent hota hai.',
    };
  }
  const stenIdx = lower.indexOf('sten');
  if (stenIdx !== -1) {
    return {
      indices: [stenIdx + 1],
      spoken: lower.replace('sten', 'san'),
      why: '"sten" pattern: T silent rehta hai.',
    };
  }
  const stleIdx = lower.indexOf('stle');
  if (stleIdx !== -1) {
    return {
      indices: [stleIdx + 1],
      spoken: lower.replace('stle', 'sal'),
      why: '"stle" pattern: T silent rehta hai.',
    };
  }
  const tchIdx = lower.indexOf('tch');
  if (tchIdx !== -1) {
    return {
      indices: [tchIdx],
      spoken: lower.replace('tch', 'ch'),
      why: '"tch" pattern: T silent rehta hai.',
    };
  }
  const dgeIdx = lower.indexOf('dge');
  if (dgeIdx !== -1) {
    return {
      indices: [dgeIdx],
      spoken: lower.replace('dge', 'j'),
      why: '"dge" pattern: D silent/merged hota hai.',
    };
  }
  return null;
}

export function analyzeWordSilentLetters(rawWord: string): SilentWordAnalysis {
  const cleanWord = rawWord.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
  const lower = cleanWord.toLowerCase();

  if (!lower) {
    return {
      cleanWord: rawWord,
      hasSilent: false,
      silentIndices: [],
      silentLettersLabel: '',
      spokenGuide: rawWord,
      explanationRoman: '',
    };
  }

  const direct = SILENT_LEXICON[lower];
  if (direct) {
    const letters = direct.indices.map((i) => cleanWord[i]?.toUpperCase() || '').join('');
    return {
      cleanWord,
      hasSilent: direct.indices.length > 0,
      silentIndices: direct.indices,
      silentLettersLabel: letters,
      spokenGuide: direct.spoken,
      explanationRoman: direct.why,
    };
  }

  // Handle common suffixes (e.g., "knights", "listening", "climbed")
  const baseCandidates = [
    lower.endsWith('s') ? lower.slice(0, -1) : '',
    lower.endsWith('es') ? lower.slice(0, -2) : '',
    lower.endsWith('ed') ? lower.slice(0, -2) : '',
    lower.endsWith('ing') ? lower.slice(0, -3) : '',
    lower.endsWith('ly') ? lower.slice(0, -2) : '',
  ].filter((c) => c.length >= 3);

  for (const base of baseCandidates) {
    const match = SILENT_LEXICON[base];
    if (match) {
      const validIndices = match.indices.filter((i) => i < cleanWord.length);
      const letters = validIndices.map((i) => cleanWord[i]?.toUpperCase() || '').join('');
      return {
        cleanWord,
        hasSilent: validIndices.length > 0,
        silentIndices: validIndices,
        silentLettersLabel: letters,
        spokenGuide: match.spoken + (lower.endsWith('ing') ? '-ing' : lower.endsWith('s') ? 'z' : ''),
        explanationRoman: match.why,
      };
    }
  }

  const inferred = inferSilentIndices(lower);
  if (inferred) {
    const letters = inferred.indices.map((i) => cleanWord[i]?.toUpperCase() || '').join('');
    return {
      cleanWord,
      hasSilent: inferred.indices.length > 0,
      silentIndices: inferred.indices,
      silentLettersLabel: letters,
      spokenGuide: inferred.spoken,
      explanationRoman: inferred.why,
    };
  }

  return {
    cleanWord,
    hasSilent: false,
    silentIndices: [],
    silentLettersLabel: '',
    spokenGuide: lower,
    explanationRoman: '',
  };
}

export function extractSilentWordsFromText(text: string): SilentWordAnalysis[] {
  const tokens = text.split(/\s+/);
  const seen = new Set<string>();
  const results: SilentWordAnalysis[] = [];

  for (const token of tokens) {
    const analysis = analyzeWordSilentLetters(token);
    const key = analysis.cleanWord.toLowerCase();
    if (analysis.hasSilent && key && !seen.has(key)) {
      seen.add(key);
      results.push(analysis);
    }
  }
  return results;
}
