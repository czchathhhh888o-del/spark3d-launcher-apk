import { ALL_DICTIONARY_COMPACT_PAGES } from '../data/coreSpoken3000All';

export interface QuickWordEntry {
  meaning: string;
  pos: string;
  spoken?: string;
  example?: string;
  exampleRoman?: string;
}

const WORD_DICTIONARY: Record<string, QuickWordEntry> = {
  // Pronouns & Helpers
  i: { meaning: 'Main', pos: 'Pronoun', spoken: 'aa-ee' },
  you: { meaning: 'Aap / Tum', pos: 'Pronoun', spoken: 'yoo' },
  we: { meaning: 'Hum', pos: 'Pronoun', spoken: 'wee' },
  they: { meaning: 'Woh sab', pos: 'Pronoun', spoken: 'dey' },
  he: { meaning: 'Woh (ladka)', pos: 'Pronoun', spoken: 'hee' },
  she: { meaning: 'Woh (ladki)', pos: 'Pronoun', spoken: 'shee' },
  it: { meaning: 'Yeh / Woh (cheez)', pos: 'Pronoun', spoken: 'it' },
  my: { meaning: 'Mera / Meri', pos: 'Pronoun', spoken: 'maa-ee' },
  your: { meaning: 'Aapka / Tumhara', pos: 'Pronoun', spoken: 'yor' },
  our: { meaning: 'Hamara', pos: 'Pronoun', spoken: 'aa-war' },
  their: { meaning: 'Unka', pos: 'Pronoun', spoken: 'de-ar' },
  his: { meaning: 'Uska (ladka)', pos: 'Pronoun', spoken: 'hiz' },
  her: { meaning: 'Uska (ladki)', pos: 'Pronoun', spoken: 'har' },
  its: { meaning: 'Iska / Uska (cheez)', pos: 'Pronoun', spoken: 'its' },
  me: { meaning: 'Mujhe', pos: 'Pronoun', spoken: 'mee' },
  him: { meaning: 'Usay (ladka)', pos: 'Pronoun', spoken: 'him' },
  them: { meaning: 'Unhein', pos: 'Pronoun', spoken: 'dem' },
  us: { meaning: 'Humein', pos: 'Pronoun', spoken: 'as' },
  myself: { meaning: 'Main khud', pos: 'Pronoun', spoken: 'maa-i-self' },
  yourself: { meaning: 'Aap khud', pos: 'Pronoun', spoken: 'yor-self' },
  this: { meaning: 'Yeh', pos: 'Determiner', spoken: 'dis' },
  that: { meaning: 'Woh / Ke', pos: 'Determiner', spoken: 'dat' },
  these: { meaning: 'Yeh sab', pos: 'Determiner', spoken: 'deez' },
  those: { meaning: 'Woh sab', pos: 'Determiner', spoken: 'doz' },

  // Contractions
  "i'm": { meaning: 'Main hoon (I am)', pos: 'Contraction', spoken: 'aa-im' },
  "you're": { meaning: 'Aap hain (You are)', pos: 'Contraction', spoken: 'yor' },
  "we're": { meaning: 'Hum hain (We are)', pos: 'Contraction', spoken: 'wee-ar' },
  "they're": { meaning: 'Woh hain (They are)', pos: 'Contraction', spoken: 'de-ar' },
  "he's": { meaning: 'Woh hai (He is/has)', pos: 'Contraction', spoken: 'heez' },
  "she's": { meaning: 'Woh hai (She is/has)', pos: 'Contraction', spoken: 'sheez' },
  "it's": { meaning: 'Yeh hai (It is)', pos: 'Contraction', spoken: 'its' },
  "i've": { meaning: 'Mere paas / Main ne (I have)', pos: 'Contraction', spoken: 'aa-iv' },
  "i'll": { meaning: 'Main karunga (I will)', pos: 'Contraction', spoken: 'aa-il' },
  "don't": { meaning: 'Nahi (Do not)', pos: 'Contraction', spoken: 'dont' },
  "doesn't": { meaning: 'Nahi karta (Does not)', pos: 'Contraction', spoken: 'da-zant' },
  "didn't": { meaning: 'Nahi kiya (Did not)', pos: 'Contraction', spoken: 'di-dant' },
  "won't": { meaning: 'Nahi hoga/karega (Will not)', pos: 'Contraction', spoken: 'wont' },
  "can't": { meaning: 'Nahi sakta (Cannot)', pos: 'Contraction', spoken: 'kaant' },
  "couldn't": { meaning: 'Nahi saka (Could not)', pos: 'Contraction', spoken: 'kud-nt' },
  "shouldn't": { meaning: 'Nahi chahiye (Should not)', pos: 'Contraction', spoken: 'shud-nt' },
  "wouldn't": { meaning: 'Nahi karta (Would not)', pos: 'Contraction', spoken: 'wud-nt' },
  "isn't": { meaning: 'Nahi hai (Is not)', pos: 'Contraction', spoken: 'i-zant' },
  "aren't": { meaning: 'Nahi hain (Are not)', pos: 'Contraction', spoken: 'aarnt' },
  "wasn't": { meaning: 'Nahi tha (Was not)', pos: 'Contraction', spoken: 'wo-zant' },
  "weren't": { meaning: 'Nahi the (Were not)', pos: 'Contraction', spoken: 'warnt' },
  "let's": { meaning: 'Chalo karte hain (Let us)', pos: 'Contraction', spoken: 'lets' },
  "what's": { meaning: 'Kya hai (What is)', pos: 'Contraction', spoken: 'wots' },
  "how's": { meaning: 'Kaisa hai (How is)', pos: 'Contraction', spoken: 'haawz' },
  "that's": { meaning: 'Woh hai (That is)', pos: 'Contraction', spoken: 'dats' },
  "there's": { meaning: 'Wahan hai (There is)', pos: 'Contraction', spoken: 'de-arz' },

  // Helping Verbs & Modals
  am: { meaning: 'Hoon', pos: 'Helping Verb', spoken: 'aam' },
  is: { meaning: 'Hai', pos: 'Helping Verb', spoken: 'iz' },
  are: { meaning: 'Hain / Ho', pos: 'Helping Verb', spoken: 'aar' },
  was: { meaning: 'Tha / Thi', pos: 'Helping Verb', spoken: 'woz' },
  were: { meaning: 'The / Thin', pos: 'Helping Verb', spoken: 'war' },
  be: { meaning: 'Hona', pos: 'Verb', spoken: 'bee' },
  been: { meaning: 'Raha hai / Hua', pos: 'Verb', spoken: 'been' },
  being: { meaning: 'Ho raha', pos: 'Verb', spoken: 'bee-ing' },
  have: { meaning: 'Paas hona / Chuka', pos: 'Helping Verb', spoken: 'hav' },
  has: { meaning: 'Paas hai / Chuka hai', pos: 'Helping Verb', spoken: 'haz' },
  had: { meaning: 'Paas tha / Chuka tha', pos: 'Helping Verb', spoken: 'had' },
  do: { meaning: 'Karna / Kya (present)', pos: 'Helping Verb', spoken: 'doo' },
  does: { meaning: 'Karta hai / Kya', pos: 'Helping Verb', spoken: 'daz' },
  did: { meaning: 'Kiya / Kya (past)', pos: 'Helping Verb', spoken: 'did' },
  will: { meaning: 'Ga / Gi / Ge (future)', pos: 'Modal', spoken: 'wil' },
  would: { meaning: 'Chahunga / Karta tha', pos: 'Modal', spoken: 'wud' },
  can: { meaning: 'Sakta hoon / Sakte ho', pos: 'Modal', spoken: 'kan' },
  could: { meaning: 'Sakta tha / Kya aap... (polite)', pos: 'Modal', spoken: 'kud' },
  should: { meaning: 'Chahiye', pos: 'Modal', spoken: 'shud' },
  must: { meaning: 'Zaroor chahiye', pos: 'Modal', spoken: 'mast' },
  may: { meaning: 'Shayad / Ijazat', pos: 'Modal', spoken: 'mey' },
  might: { meaning: 'Shayad ho sakta hai', pos: 'Modal', spoken: 'maa-it' },

  // Question Words
  what: { meaning: 'Kya', pos: 'Question', spoken: 'wat' },
  where: { meaning: 'Kahan', pos: 'Question', spoken: 'we-ar' },
  when: { meaning: 'Kab', pos: 'Question', spoken: 'wen' },
  why: { meaning: 'Kyun', pos: 'Question', spoken: 'waa-ee' },
  who: { meaning: 'Kaun', pos: 'Question', spoken: 'hoo' },
  whom: { meaning: 'Kisay', pos: 'Question', spoken: 'hoom' },
  whose: { meaning: 'Kiska', pos: 'Question', spoken: 'hooz' },
  which: { meaning: 'Kaunsa', pos: 'Question', spoken: 'wich' },
  how: { meaning: 'Kaise', pos: 'Question', spoken: 'haaw' },

  // Articles & Connectors
  a: { meaning: 'Ek', pos: 'Article', spoken: 'a' },
  an: { meaning: 'Ek (vowel se pehle)', pos: 'Article', spoken: 'an' },
  the: { meaning: 'Khas / Woh', pos: 'Article', spoken: 'da / dee' },
  and: { meaning: 'Aur', pos: 'Connector', spoken: 'and' },
  but: { meaning: 'Lekin', pos: 'Connector', spoken: 'bat' },
  or: { meaning: 'Ya', pos: 'Connector', spoken: 'or' },
  so: { meaning: 'To / Isliye', pos: 'Connector', spoken: 'so' },
  because: { meaning: 'Kyunki', pos: 'Connector', spoken: 'bi-koz' },
  if: { meaning: 'Agar', pos: 'Connector', spoken: 'if' },
  then: { meaning: 'Phir / Tab', pos: 'Connector', spoken: 'den' },
  of: { meaning: 'Ka / Ki / Ke', pos: 'Preposition', spoken: 'ov' },
  out: { meaning: 'Bahar', pos: 'Preposition', spoken: 'aawt' },
  up: { meaning: 'Upar', pos: 'Preposition', spoken: 'ap' },
  down: { meaning: 'Neeche', pos: 'Preposition', spoken: 'daawn' },
  off: { meaning: 'Band / Door', pos: 'Preposition', spoken: 'of' },
  into: { meaning: 'Ke andar', pos: 'Preposition', spoken: 'in-too' },
  onto: { meaning: 'Ke upar', pos: 'Preposition', spoken: 'on-too' },
  over: { meaning: 'Upar / Khatam', pos: 'Preposition', spoken: 'o-var' },
  under: { meaning: 'Neeche', pos: 'Preposition', spoken: 'an-dar' },
  not: { meaning: 'Nahi', pos: 'Adverb', spoken: 'not' },
  no: { meaning: 'Nahi / Koi nahi', pos: 'Determiner', spoken: 'no' },
  yes: { meaning: 'Haan', pos: 'Adverb', spoken: 'yes' },
  all: { meaning: 'Sab / Tamam', pos: 'Determiner', spoken: 'aal' },
  some: { meaning: 'Kuch / Thoda', pos: 'Determiner', spoken: 'sam' },
  any: { meaning: 'Koi bhi', pos: 'Determiner', spoken: 'e-ni' },
  actually: { meaning: 'Asal mein', pos: 'Adverb', spoken: 'ak-chu-li' },
  really: { meaning: 'Sach mein / Waqai', pos: 'Adverb', spoken: 'ri-li' },
  very: { meaning: 'Bahut', pos: 'Adverb', spoken: 've-ri' },
  too: { meaning: 'Bhi / Bahut zyada', pos: 'Adverb', spoken: 'too' },
  also: { meaning: 'Bhi', pos: 'Adverb', spoken: 'aal-so' },
  just: { meaning: 'Bas / Abhi', pos: 'Adverb', spoken: 'jast' },
  now: { meaning: 'Ab / Abhi', pos: 'Time', spoken: 'naaw' },
  today: { meaning: 'Aaj', pos: 'Time', spoken: 'tu-dey' },
  tomorrow: { meaning: 'Kal (aanewala)', pos: 'Time', spoken: 'tu-mo-ro' },
  yesterday: { meaning: 'Kal (guzra hua)', pos: 'Time', spoken: 'yes-tar-dey' },
  tonight: { meaning: 'Aaj raat', pos: 'Time', spoken: 'tu-naa-it' },
  morning: { meaning: 'Subah', pos: 'Time', spoken: 'mor-ning' },
  evening: { meaning: 'Shaam', pos: 'Time', spoken: 'eev-ning' },
  night: { meaning: 'Raat', pos: 'Time', spoken: 'naa-it' },
  always: { meaning: 'Hamesha', pos: 'Time', spoken: 'aal-weyz' },
  never: { meaning: 'Kabhi nahi', pos: 'Time', spoken: 'ne-var' },
  sometimes: { meaning: 'Kabhi kabhi', pos: 'Time', spoken: 'sam-taa-imz' },
  often: { meaning: 'Aksar', pos: 'Time', spoken: 'o-fan' },
  soon: { meaning: 'Jaldi', pos: 'Time', spoken: 'soon' },
  later: { meaning: 'Baad mein', pos: 'Time', spoken: 'ley-tar' },
  here: { meaning: 'Yahan', pos: 'Place', spoken: 'hi-ar' },
  there: { meaning: 'Wahan', pos: 'Place', spoken: 'de-ar' },
  still: { meaning: 'Abhi bhi / Shant', pos: 'Adverb', spoken: 'stil' },
  only: { meaning: 'Sirf', pos: 'Adverb', spoken: 'on-li' },
  even: { meaning: 'Yahan tak ke', pos: 'Adverb', spoken: 'ee-van' },
  again: { meaning: 'Dobara', pos: 'Adverb', spoken: 'a-gen' },

  // Prepositions
  in: { meaning: 'Mein / Andar', pos: 'Preposition', spoken: 'in' },
  on: { meaning: 'Par', pos: 'Preposition', spoken: 'on' },
  at: { meaning: 'Par / Pe', pos: 'Preposition', spoken: 'at' },
  to: { meaning: 'Ko / Tak / Ke liye', pos: 'Preposition', spoken: 'too' },
  for: { meaning: 'Ke liye', pos: 'Preposition', spoken: 'for' },
  from: { meaning: 'Se', pos: 'Preposition', spoken: 'from' },
  with: { meaning: 'Ke saath', pos: 'Preposition', spoken: 'wid' },
  without: { meaning: 'Ke baghair', pos: 'Preposition', spoken: 'wi-daawt' },
  about: { meaning: 'Ke baare mein', pos: 'Preposition', spoken: 'a-baawt' },
  after: { meaning: 'Ke baad', pos: 'Preposition', spoken: 'aaf-tar' },
  before: { meaning: 'Se pehle', pos: 'Preposition', spoken: 'bi-for' },
  near: { meaning: 'Qareeb', pos: 'Preposition', spoken: 'ni-ar' },
  between: { meaning: 'Ke darmiyan', pos: 'Preposition', spoken: 'bit-ween' },
  through: { meaning: 'Ke zariye / Se guzarte hue', pos: 'Preposition', spoken: 'throo' },

  // Everyday Verbs & Irregular Past/Participles
  go: { meaning: 'Jana', pos: 'Verb', spoken: 'go' },
  going: { meaning: 'Ja raha', pos: 'Verb', spoken: 'go-ing' },
  went: { meaning: 'Gaya', pos: 'Verb (V2)', spoken: 'went' },
  gone: { meaning: 'Ja chuka / Gaya', pos: 'Verb (V3)', spoken: 'gon' },
  come: { meaning: 'Aana', pos: 'Verb', spoken: 'kam' },
  coming: { meaning: 'Aa raha', pos: 'Verb', spoken: 'ka-ming' },
  came: { meaning: 'Aaya', pos: 'Verb (V2)', spoken: 'keym' },
  make: { meaning: 'Banana', pos: 'Verb', spoken: 'meyk' },
  making: { meaning: 'Bana raha', pos: 'Verb', spoken: 'mey-king' },
  made: { meaning: 'Banaya', pos: 'Verb (V2)', spoken: 'meyd' },
  take: { meaning: 'Lena', pos: 'Verb', spoken: 'teyk' },
  took: { meaning: 'Liya', pos: 'Verb (V2)', spoken: 'tuk' },
  taken: { meaning: 'Liya hua', pos: 'Verb (V3)', spoken: 'tey-kan' },
  give: { meaning: 'Dena', pos: 'Verb', spoken: 'giv' },
  gave: { meaning: 'Diya', pos: 'Verb (V2)', spoken: 'geyv' },
  given: { meaning: 'Diya hua', pos: 'Verb (V3)', spoken: 'gi-van' },
  see: { meaning: 'Dekhna', pos: 'Verb', spoken: 'see' },
  saw: { meaning: 'Dekha', pos: 'Verb (V2)', spoken: 'saw' },
  seen: { meaning: 'Dekha hua', pos: 'Verb (V3)', spoken: 'seen' },
  look: { meaning: 'Dekhna / Dikhna', pos: 'Verb', spoken: 'luk' },
  watch: { meaning: 'Ghaur se dekhna', pos: 'Verb', spoken: 'woch' },
  know: { meaning: 'Janna', pos: 'Verb', spoken: 'no' },
  knew: { meaning: 'Janta tha', pos: 'Verb (V2)', spoken: 'nyoo' },
  known: { meaning: 'Jana hua / Mashhoor', pos: 'Verb (V3)', spoken: 'non' },
  think: { meaning: 'Sochna / Lagna', pos: 'Verb', spoken: 'think' },
  thought: { meaning: 'Socha / Khayal', pos: 'Verb (V2)', spoken: 'thawt' },
  speak: { meaning: 'Bolna', pos: 'Verb', spoken: 'speek' },
  speaking: { meaning: 'Bol raha', pos: 'Verb', spoken: 'spee-king' },
  spoke: { meaning: 'Bola', pos: 'Verb (V2)', spoken: 'spok' },
  spoken: { meaning: 'Boli hui', pos: 'Verb (V3)', spoken: 'spo-kan' },
  talk: { meaning: 'Baat karna', pos: 'Verb', spoken: 'taak' },
  talking: { meaning: 'Baat kar raha', pos: 'Verb', spoken: 'taa-king' },
  say: { meaning: 'Kehna', pos: 'Verb', spoken: 'sey' },
  said: { meaning: 'Kaha', pos: 'Verb (V2)', spoken: 'sed' },
  tell: { meaning: 'Batana', pos: 'Verb', spoken: 'tel' },
  told: { meaning: 'Bataya', pos: 'Verb (V2)', spoken: 'told' },
  ask: { meaning: 'Poochna', pos: 'Verb', spoken: 'aask' },
  answer: { meaning: 'Jawab dena', pos: 'Verb', spoken: 'aan-sar' },
  listen: { meaning: 'Sunna', pos: 'Verb', spoken: 'li-san' },
  hear: { meaning: 'Sunai dena', pos: 'Verb', spoken: 'hi-ar' },
  heard: { meaning: 'Suna', pos: 'Verb (V2)', spoken: 'hard' },
  read: { meaning: 'Padhna', pos: 'Verb', spoken: 'reed / red' },
  write: { meaning: 'Likhna', pos: 'Verb', spoken: 'raa-it' },
  wrote: { meaning: 'Likha', pos: 'Verb (V2)', spoken: 'rot' },
  written: { meaning: 'Likha hua', pos: 'Verb (V3)', spoken: 'ri-tan' },
  learn: { meaning: 'Seekhna', pos: 'Verb', spoken: 'larn' },
  teach: { meaning: 'Sikhana', pos: 'Verb', spoken: 'teech' },
  taught: { meaning: 'Sikhaya', pos: 'Verb (V2)', spoken: 'tawt' },
  understand: { meaning: 'Samajhna', pos: 'Verb', spoken: 'an-dar-stand' },
  understood: { meaning: 'Samjha', pos: 'Verb (V2)', spoken: 'an-dar-stud' },
  work: { meaning: 'Kaam / Kaam karna', pos: 'Verb/Noun', spoken: 'wark' },
  play: { meaning: 'Khelna', pos: 'Verb', spoken: 'pley' },
  eat: { meaning: 'Khana', pos: 'Verb', spoken: 'eet' },
  ate: { meaning: 'Khaya', pos: 'Verb (V2)', spoken: 'eyt' },
  eaten: { meaning: 'Khaya hua', pos: 'Verb (V3)', spoken: 'ee-tan' },
  drink: { meaning: 'Peena', pos: 'Verb', spoken: 'drink' },
  drank: { meaning: 'Piya', pos: 'Verb (V2)', spoken: 'drank' },
  sleep: { meaning: 'Sona', pos: 'Verb', spoken: 'sleep' },
  slept: { meaning: 'Soya', pos: 'Verb (V2)', spoken: 'slept' },
  sleepy: { meaning: 'Neend se bhara', pos: 'Adjective', spoken: 'slee-pi' },
  wake: { meaning: 'Jaagna', pos: 'Verb', spoken: 'weyk' },
  woke: { meaning: 'Jaaga', pos: 'Verb (V2)', spoken: 'wok' },
  walk: { meaning: 'Chalna', pos: 'Verb', spoken: 'waak' },
  run: { meaning: 'Daudna', pos: 'Verb', spoken: 'ran' },
  ran: { meaning: 'Dauda', pos: 'Verb (V2)', spoken: 'ran' },
  sit: { meaning: 'Baithna', pos: 'Verb', spoken: 'sit' },
  sat: { meaning: 'Baitha', pos: 'Verb (V2)', spoken: 'sat' },
  stand: { meaning: 'Khada hona', pos: 'Verb', spoken: 'stand' },
  stood: { meaning: 'Khada hua', pos: 'Verb (V2)', spoken: 'stud' },
  buy: { meaning: 'Khareedna', pos: 'Verb', spoken: 'baa-ee' },
  bought: { meaning: 'Khareeda', pos: 'Verb (V2)', spoken: 'bawt' },
  bring: { meaning: 'Laana', pos: 'Verb', spoken: 'bring' },
  brought: { meaning: 'Laaya', pos: 'Verb (V2)', spoken: 'brawt' },
  catch: { meaning: 'Pakadna', pos: 'Verb', spoken: 'kach' },
  caught: { meaning: 'Pakda', pos: 'Verb (V2)', spoken: 'kawt' },
  pay: { meaning: 'Ada karna / Paise dena', pos: 'Verb', spoken: 'pey' },
  paid: { meaning: 'Ada kiya', pos: 'Verb (V2)', spoken: 'peyd' },
  feel: { meaning: 'Mehsoos karna', pos: 'Verb', spoken: 'feel' },
  felt: { meaning: 'Mehsoos kiya', pos: 'Verb (V2)', spoken: 'felt' },
  keep: { meaning: 'Rakhna', pos: 'Verb', spoken: 'keep' },
  kept: { meaning: 'Rakha', pos: 'Verb (V2)', spoken: 'kept' },
  leave: { meaning: 'Chhodna / Nikalna', pos: 'Verb', spoken: 'leev' },
  left: { meaning: 'Chhoda / Baayein', pos: 'Verb/Adj', spoken: 'left' },
  meet: { meaning: 'Milna', pos: 'Verb', spoken: 'meet' },
  met: { meaning: 'Mila', pos: 'Verb (V2)', spoken: 'met' },
  send: { meaning: 'Bhejna', pos: 'Verb', spoken: 'send' },
  sent: { meaning: 'Bheja', pos: 'Verb (V2)', spoken: 'sent' },
  spend: { meaning: 'Kharch karna / Waqt guzarna', pos: 'Verb', spoken: 'spend' },
  spent: { meaning: 'Kharch kiya / Guzara', pos: 'Verb (V2)', spoken: 'spent' },
  forget: { meaning: 'Bhool jana', pos: 'Verb', spoken: 'for-get' },
  forgot: { meaning: 'Bhool gaya', pos: 'Verb (V2)', spoken: 'for-got' },
  forgotten: { meaning: 'Bhoola hua', pos: 'Verb (V3)', spoken: 'for-go-tan' },
  find: { meaning: 'Dhoondhna / Paana', pos: 'Verb', spoken: 'faa-ind' },
  found: { meaning: 'Mila / Paya', pos: 'Verb (V2)', spoken: 'faawnd' },
  lose: { meaning: 'Khona / Haarna', pos: 'Verb', spoken: 'looz' },
  lost: { meaning: 'Kho gaya / Haara', pos: 'Verb (V2)', spoken: 'lost' },
  win: { meaning: 'Jeetna', pos: 'Verb', spoken: 'win' },
  won: { meaning: 'Jeeta', pos: 'Verb (V2)', spoken: 'wan' },
  wear: { meaning: 'Pehanna', pos: 'Verb', spoken: 'we-ar' },
  wore: { meaning: 'Pehna', pos: 'Verb (V2)', spoken: 'wor' },
  break: { meaning: 'Todna / Katna', pos: 'Verb', spoken: 'breyk' },
  broke: { meaning: 'Toda / Paise khatam', pos: 'Verb (V2)', spoken: 'brok' },
  broken: { meaning: 'Toota hua', pos: 'Verb (V3)', spoken: 'bro-kan' },
  choose: { meaning: 'Chunna / Pasand karna', pos: 'Verb', spoken: 'chooz' },
  chose: { meaning: 'Chuna', pos: 'Verb (V2)', spoken: 'choz' },
  drive: { meaning: 'Gaadi chalana', pos: 'Verb', spoken: 'draa-iv' },
  drove: { meaning: 'Gaadi chalayi', pos: 'Verb (V2)', spoken: 'drov' },
  put: { meaning: 'Rakhna', pos: 'Verb', spoken: 'put' },
  let: { meaning: 'Ijazat dena / Karne dena', pos: 'Verb', spoken: 'let' },
  get: { meaning: 'Milna / Hona / Pana', pos: 'Verb', spoken: 'get' },
  got: { meaning: 'Mila / Ho gaya', pos: 'Verb (V2)', spoken: 'got' },

  // Everyday Home, Routine & Numbers
  alarm: { meaning: 'Alarm / Jagaane wali ghanti', pos: 'Noun', spoken: 'a-laarm' },
  curtain: { meaning: 'Parda', pos: 'Noun', spoken: 'kar-tan' },
  sunlight: { meaning: 'Dhoop / Sooraj ki roshni', pos: 'Noun', spoken: 'san-laa-it' },
  towel: { meaning: 'Tauliya', pos: 'Noun', spoken: 'taa-wal' },
  soap: { meaning: 'Sabun', pos: 'Noun', spoken: 'sop' },
  tap: { meaning: 'Nal / Thapthapana', pos: 'Noun/Verb', spoken: 'tap' },
  brush: { meaning: 'Brush / Saaf karna', pos: 'Noun/Verb', spoken: 'brash' },
  tooth: { meaning: 'Daant (ek)', pos: 'Noun', spoken: 'tooth' },
  teeth: { meaning: 'Daant (ek se zyada)', pos: 'Noun', spoken: 'teeth' },
  wrinkle: { meaning: 'Shikan / Jhuri', pos: 'Noun/Verb', spoken: 'ring-kal' },
  wrinkled: { meaning: 'Shikan wala / Masla hua', pos: 'Adjective', spoken: 'ring-kald' },
  iron: { meaning: 'Istari / Loha', pos: 'Noun/Verb', spoken: 'aa-yarn' },
  shoelace: { meaning: 'Joote ka tasma', pos: 'Noun', spoken: 'shoo-leys' },
  shoelaces: { meaning: 'Jooton ke tasme', pos: 'Noun', spoken: 'shoo-ley-siz' },
  trouser: { meaning: 'Pant / Shalwar', pos: 'Noun', spoken: 'traaw-zar' },
  trousers: { meaning: 'Pant / Pajama', pos: 'Noun', spoken: 'traaw-zarz' },
  pillow: { meaning: 'Takiya', pos: 'Noun', spoken: 'pi-lo' },
  magazine: { meaning: 'Risala / Magazine', pos: 'Noun', spoken: 'ma-ga-zeen' },
  wet: { meaning: 'Geela', pos: 'Adjective', spoken: 'wet' },
  dry: { meaning: 'Sookha', pos: 'Adjective', spoken: 'draa-ee' },
  sorry: { meaning: 'Maaf kijiye / Afsos', pos: 'Adjective', spoken: 'so-ri' },
  please: { meaning: 'Meharbani se', pos: 'Polite', spoken: 'pleez' },
  thanks: { meaning: 'Shukriya', pos: 'Polite', spoken: 'thanks' },
  thank: { meaning: 'Shukriya ada karna', pos: 'Verb', spoken: 'thank' },
  welcome: { meaning: 'Khush aamdeed / Koi baat nahi', pos: 'Polite', spoken: 'wel-kam' },
  one: { meaning: 'Ek', pos: 'Number', spoken: 'wan' },
  two: { meaning: 'Do', pos: 'Number', spoken: 'too' },
  three: { meaning: 'Teen', pos: 'Number', spoken: 'three' },
  four: { meaning: 'Chaar', pos: 'Number', spoken: 'for' },
  five: { meaning: 'Paanch', pos: 'Number', spoken: 'faa-iv' },
  six: { meaning: 'Chhe', pos: 'Number', spoken: 'siks' },
  seven: { meaning: 'Saat', pos: 'Number', spoken: 'se-van' },
  eight: { meaning: 'Aath', pos: 'Number', spoken: 'eyt' },
  nine: { meaning: 'Nau', pos: 'Number', spoken: 'naa-in' },
  ten: { meaning: 'Das', pos: 'Number', spoken: 'ten' },
  twenty: { meaning: 'Bees', pos: 'Number', spoken: 'twen-ti' },
  thirty: { meaning: 'Tees', pos: 'Number', spoken: 'thar-ti' },
  hundred: { meaning: 'Sau', pos: 'Number', spoken: 'han-drad' },
  thousand: { meaning: 'Hazaar', pos: 'Number', spoken: 'thaaw-zand' },
  abbu: { meaning: 'Abbu (Walid / Father)', pos: 'Family', spoken: 'ab-boo' },
  ammi: { meaning: 'Ammi (Walida / Mother)', pos: 'Family', spoken: 'am-mee' },
  bhai: { meaning: 'Bhai (Brother)', pos: 'Family', spoken: 'bhaa-ee' },
  behan: { meaning: 'Behan (Sister)', pos: 'Family', spoken: 'be-han' },
  beta: { meaning: 'Beta / Bachay', pos: 'Family', spoken: 'bey-taa' },
  alhamdulillah: { meaning: 'Allah ka shukar hai', pos: 'Greeting', spoken: 'al-ham-du-lil-lah' },
  assalamu: { meaning: 'Salamati ho aap par', pos: 'Greeting', spoken: 'as-sa-laa-mu' },
  alaikum: { meaning: 'Aap par (Assalamu Alaikum)', pos: 'Greeting', spoken: 'a-ley-kum' },
  walaikum: { meaning: 'Aur aap par bhi', pos: 'Greeting', spoken: 'wa-ley-kum' },
  assalam: { meaning: 'Salamati', pos: 'Greeting', spoken: 'as-sa-laam' },
};

let unifiedIndex: Map<string, QuickWordEntry> | null = null;

function getUnifiedIndex(): Map<string, QuickWordEntry> {
  if (unifiedIndex) return unifiedIndex;

  const map = new Map<string, QuickWordEntry>();

  // 1. Index all 4,100+ A-Z Dictionary, Core Spoken 3000, Phrasal Verbs & Idioms
  const allDictPages = ALL_DICTIONARY_COMPACT_PAGES;
  for (const page of allDictPages) {
    for (const [word, pos, spokenAs, romanMeaning, example, exampleRoman] of page.entries) {
      const key = word.toLowerCase().trim();
      if (!key.includes(' ') && !map.has(key)) {
        map.set(key, {
          meaning: romanMeaning,
          pos,
          spoken: spokenAs,
          example,
          exampleRoman,
        });
      }
    }
  }

  // 2. Merge core function words, contractions & irregulars (giving precedence for grammar clarity)
  for (const [key, entry] of Object.entries(WORD_DICTIONARY)) {
    const existing = map.get(key);
    map.set(key, {
      ...existing,
      ...entry,
      example: entry.example || existing?.example,
      exampleRoman: entry.exampleRoman || existing?.exampleRoman,
    });
  }

  unifiedIndex = map;
  return map;
}

function lookupDirect(index: Map<string, QuickWordEntry>, candidate: string): QuickWordEntry | null {
  if (!candidate) return null;
  return index.get(candidate) || null;
}

export function lookupWordMeaning(rawWord: string): QuickWordEntry | null {
  const clean = rawWord
    .replace(/’/g, "'")
    .replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '')
    .toLowerCase();
  if (!clean) return null;

  const index = getUnifiedIndex();
  const exact = lookupDirect(index, clean);
  if (exact) return exact;

  // Strip possessive 's
  if (clean.endsWith("'s") && clean.length > 3) {
    const base = lookupDirect(index, clean.slice(0, -2));
    if (base) return base;
  }

  // Plural / 3rd-person -ies -> -y (studies -> study, stories -> story)
  if (clean.endsWith('ies') && clean.length > 4) {
    const base = lookupDirect(index, `${clean.slice(0, -3)}y`);
    if (base) return base;
  }

  // Past -ied -> -y (tried -> try, studied -> study)
  if (clean.endsWith('ied') && clean.length > 4) {
    const base = lookupDirect(index, `${clean.slice(0, -3)}y`);
    if (base) return base;
  }

  // -es / -s
  if (clean.endsWith('es') && clean.length > 3) {
    const base = lookupDirect(index, clean.slice(0, -2));
    if (base) return base;
  }
  if (clean.endsWith('s') && clean.length > 3) {
    const base = lookupDirect(index, clean.slice(0, -1));
    if (base) return base;
  }

  // -ing forms (walking -> walk, making -> make, stopping -> stop)
  if (clean.endsWith('ing') && clean.length > 4) {
    const stem = clean.slice(0, -3);
    const direct = lookupDirect(index, stem) || lookupDirect(index, `${stem}e`);
    if (direct) return direct;
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      const undoubled = lookupDirect(index, stem.slice(0, -1));
      if (undoubled) return undoubled;
    }
  }

  // -ed forms (walked -> walk, liked -> like, stopped -> stop)
  if (clean.endsWith('ed') && clean.length > 3) {
    const stem = clean.slice(0, -2);
    const direct =
      lookupDirect(index, stem) ||
      lookupDirect(index, `${stem}e`) ||
      lookupDirect(index, clean.slice(0, -1));
    if (direct) return direct;
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      const undoubled = lookupDirect(index, stem.slice(0, -1));
      if (undoubled) return undoubled;
    }
  }

  // -ly adverbs (clearly -> clear, nicely -> nice)
  if (clean.endsWith('ly') && clean.length > 4) {
    const stem = clean.slice(0, -2);
    const direct = lookupDirect(index, stem) || lookupDirect(index, `${stem}e`);
    if (direct) return direct;
    if (clean.endsWith('ily')) {
      const yBase = lookupDirect(index, `${clean.slice(0, -3)}y`);
      if (yBase) return yBase;
    }
  }

  // -er / -est comparatives (faster -> fast, bigger -> big, nicer -> nice)
  if (clean.endsWith('er') && clean.length > 4) {
    const stem = clean.slice(0, -2);
    const direct = lookupDirect(index, stem) || lookupDirect(index, `${stem}e`);
    if (direct) return direct;
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      const undoubled = lookupDirect(index, stem.slice(0, -1));
      if (undoubled) return undoubled;
    }
  }
  if (clean.endsWith('est') && clean.length > 5) {
    const stem = clean.slice(0, -3);
    const direct = lookupDirect(index, stem) || lookupDirect(index, `${stem}e`);
    if (direct) return direct;
  }

  return null;
}

