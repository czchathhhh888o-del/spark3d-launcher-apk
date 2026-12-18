export type MovieRegion = 'hollywood' | 'japanese' | 'english' | 'animation';

export interface SubtitleCue {
  start: number;
  end: number;
  hi: string;
  en: string;
}

export interface MovieItem {
  id: string;
  title: string;
  hindiTitle: string;
  originalLang: 'English' | 'Japanese' | 'Hollywood';
  region: MovieRegion;
  genres: string[];
  searchKeywords: string[];
  year: number;
  durationLabel: string;
  durationSec: number;
  quality: '1080p Full HD' | '720p HD';
  fileSizeMb: number;
  rating: string;
  director: string;
  cast: string[];
  hindiSynopsis: string;
  englishSynopsis: string;
  audioTracks: string[];
  backdropUrl: string | null;
  palette: {
    from: string;
    via: string;
    to: string;
    accent: string;
  };
  videoUrl: string;
  fallbackVideoUrl: string;
  hindiCues: SubtitleCue[];
  isDiscovered?: boolean;
  isPreviewOnly?: boolean;
  sourceLabel?: string;
}

export const MOVIE_CATALOG: MovieItem[] = [
  {
    id: 'the-jungle-book-1942',
    title: 'The Jungle Book',
    hindiTitle: 'The Jungle Book (1080p Hindi Dub)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Adventure', 'Action', 'Family'],
    searchKeywords: ['jungle book', 'mowgli', 'hollywood', 'adventure', 'action', 'hindi dubbed', 'full movie'],
    year: 1942,
    durationLabel: '1h 48m',
    durationSec: 6480,
    quality: '1080p Full HD',
    fileSizeMb: 580,
    rating: 'U',
    director: 'Zoltan Korda',
    cast: ['Sabu', 'Joseph Calleia', 'John Qualen'],
    hindiSynopsis:
      'भेड़ियों के बीच पला-बढ़ा मोगली जब इंसान के गाँव लौटता है, तो उसे जंगल के खूंखार शेर खान और लालची शिकारियों दोनों से अपनी दुनिया को बचाना पड़ता है।',
    englishSynopsis:
      'Raised by wolves in the Indian jungle, young Mowgli returns to a human village only to face greedy treasure hunters and the fierce tiger Shere Khan.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: '/src/assets/images/poster_sintel_dragon_1797096216037.jpg',
    palette: {
      from: '#271215',
      via: '#1B1114',
      to: '#0B090C',
      accent: '#E50914',
    },
    videoUrl: 'https://archive.org/download/ams-junglebook-1080p/ams-junglebook-1080p.mp4',
    fallbackVideoUrl: 'https://archive.org/download/Sintel/sintel-2048-surround.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'द जंगल बुक (1080p Full HD) — हिंदी डब में पूरी फिल्म', en: 'The Jungle Book (1080p Full HD) — Full Feature Film' },
      { start: 8, end: 16, hi: 'जंगल के बीच मोगली की अनोखी कहानी अब शुरू होती है।', en: 'Deep inside the forest, the legend of Mowgli begins.' },
      { start: 17, end: 26, hi: 'शेर खान के खतरे के बीच मोगली को अपना असली रास्ता चुनना होगा।', en: 'With Shere Khan on the prowl, Mowgli must protect the jungle.' },
    ],
  },
  {
    id: 'charade-1963',
    title: 'Charade',
    hindiTitle: 'Charade (Full Mystery Thriller)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Mystery', 'Thriller', 'Action'],
    searchKeywords: ['charade', 'mystery', 'thriller', 'hollywood', 'paris', 'cary grant', 'audrey hepburn', 'full movie'],
    year: 1963,
    durationLabel: '1h 53m',
    durationSec: 6780,
    quality: '1080p Full HD',
    fileSizeMb: 405,
    rating: 'U/A 13+',
    director: 'Stanley Donen',
    cast: ['Cary Grant', 'Audrey Hepburn', 'Walter Matthau'],
    hindiSynopsis:
      'पेरिस की धुंध भरी रातों में एक महिला के पति की रहस्यमयी मौत के बाद तीन खतरनाक जासूस चोरी हुए खजाने के पीछे पड़ जाते हैं। हॉलीवुड की अमर सस्पेंस फिल्म।',
    englishSynopsis:
      'Romance and suspense intertwine in Paris as Regina Lampert is pursued by ruthless operatives seeking a missing wartime fortune.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: '/src/assets/images/poster_hollywood_noir_1797096219445.jpg',
    palette: {
      from: '#1D1D22',
      via: '#121216',
      to: '#070709',
      accent: '#E50914',
    },
    videoUrl:
      'https://archive.org/download/charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie/Charade_READY.mp4',
    fallbackVideoUrl: 'https://archive.org/download/TheStranger720p/TheStranger720p.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'शराड (Charade) — पूरी हॉलीवुड थ्रिलर मूवी (हिंदी डब)', en: 'Charade — Full Hollywood Mystery Thriller' },
      { start: 8, end: 16, hi: 'रेजिना: पेरिस में कोई भी सच बोलने को तैयार नहीं है।', en: 'Regina: Everyone in Paris seems to have a different story.' },
      { start: 17, end: 26, hi: 'पीटर: जब तक वह सोना नहीं मिलता, तुम सुरक्षित नहीं हो।', en: 'Peter: Until we find the missing fortune, you are in danger.' },
    ],
  },
  {
    id: 'the-stranger-1946',
    title: 'The Stranger',
    hindiTitle: 'The Stranger (720p HD Thriller)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Thriller', 'Mystery', 'Crime'],
    searchKeywords: ['stranger', 'orson welles', 'thriller', 'crime', 'hollywood', 'detective', 'full movie'],
    year: 1946,
    durationLabel: '1h 35m',
    durationSec: 5700,
    quality: '720p HD',
    fileSizeMb: 555,
    rating: 'U/A 13+',
    director: 'Orson Welles',
    cast: ['Edward G. Robinson', 'Loretta Young', 'Orson Welles'],
    hindiSynopsis:
      'एक जासूस कनेक्टिकट के शांत शहर में छिपे एक खतरनाक भगोड़े अपराधी को पकड़ने के लिए समय के खिलाफ जाल बिछाता है।',
    englishSynopsis:
      'A relentless war-crimes investigator tracks a fugitive mastermind hiding as a respected college professor in a quiet Connecticut town.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: '/src/assets/images/hero_tears_of_steel_1797096216160.jpg',
    palette: {
      from: '#111827',
      via: '#1E293B',
      to: '#090D16',
      accent: '#E50914',
    },
    videoUrl: 'https://archive.org/download/TheStranger720p/TheStranger720p.mp4',
    fallbackVideoUrl: 'https://archive.org/download/doa-1949/DOA%201950.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'द स्ट्रेंजर (720p HD) — पूरी सस्पेंस थ्रिलर मूवी', en: 'The Stranger (720p HD) — Full Feature Film' },
      { start: 8, end: 16, hi: 'विल्सन: अपराधी यहीं इस छोटे से शहर में अपनी पहचान छिपाकर बैठा है।', en: 'Wilson: He is hiding right here in plain sight.' },
    ],
  },
  {
    id: 'sherlock-holmes-dressed-to-kill',
    title: 'Sherlock Holmes: Dressed to Kill',
    hindiTitle: 'Sherlock Holmes: Dressed to Kill (HD)',
    originalLang: 'English',
    region: 'english',
    genres: ['Mystery', 'Detective', 'Crime'],
    searchKeywords: ['sherlock', 'holmes', 'detective', 'mystery', 'english', 'crime', 'full movie'],
    year: 1946,
    durationLabel: '1h 12m',
    durationSec: 4320,
    quality: '720p HD',
    fileSizeMb: 397,
    rating: 'U/A 13+',
    director: 'Roy William Neill',
    cast: ['Basil Rathbone', 'Nigel Bruce', 'Patricia Morison'],
    hindiSynopsis:
      'शरलॉक होम्स और डॉ. वॉटसन तीन संगीतमय डिब्बों में छिपे बैंक ऑफ इंग्लैंड की चोरी हुई प्लेटों के कोड को सुलझाने के लिए खतरनाक गिरोह से भिड़ते हैं।',
    englishSynopsis:
      'Sherlock Holmes and Dr. Watson race against a deadly London gang to decode stolen Bank of England engraving plates hidden inside music boxes.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: null,
    palette: {
      from: '#1B1D24',
      via: '#14161C',
      to: '#090A0D',
      accent: '#F59E0B',
    },
    videoUrl:
      'https://archive.org/download/sherlock-holmes-dressed-to-kill-1946-starring-basil-rathbone-nigel-bruce-hd-efn-ahmce-zjq/Sherlock%20Holmes%20-%20Dressed%20to%20Kill%20(1946)%20%EF%BD%9C%20Starring%20Basil%20Rathbone%20%26%20Nigel%20Bruce%20%EF%BD%9C%20HD%20%5BEfnAHmceZJQ%5D.ia.mp4',
    fallbackVideoUrl: 'https://archive.org/download/house_on_haunted_hill/house_on_haunted_hill.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'शरलॉक होम्स: ड्रेस्ड टू किल — पूरी जासूसी फिल्म', en: 'Sherlock Holmes: Dressed to Kill — Full Movie' },
      { start: 8, end: 16, hi: 'होम्स: वॉटसन, हर सुराग इस म्यूज़िक बॉक्स की धुन में छिपा है।', en: 'Holmes: Watson, the secret code lies inside these music boxes.' },
    ],
  },
  {
    id: 'doa-1949',
    title: 'D.O.A. (Colorized)',
    hindiTitle: 'D.O.A. (Full Crime Thriller)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Thriller', 'Action', 'Crime'],
    searchKeywords: ['doa', 'crime', 'thriller', 'hollywood', 'mystery', 'action', 'full movie'],
    year: 1949,
    durationLabel: '1h 23m',
    durationSec: 4980,
    quality: '720p HD',
    fileSizeMb: 453,
    rating: 'U/A 13+',
    director: 'Rudolph Maté',
    cast: ["Edmond O'Brien", 'Pamela Britton', 'Luther Adler'],
    hindiSynopsis:
      'एक शख्स को धीमा ज़हर दे दिया जाता है और उसके पास सिर्फ 24 घंटे बचे हैं — वह पुलिस के साथ मिलकर अपनी ही हत्या के कातिल को ढूँढने निकलता है।',
    englishSynopsis:
      'Informed he has been fatally poisoned with no antidote, a man races through Los Angeles in his final hours to find his own killer.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: '/src/assets/images/poster_japanese_tokyo_anime_1797096219006.jpg',
    palette: {
      from: '#131D2B',
      via: '#19141C',
      to: '#090A0D',
      accent: '#E50914',
    },
    videoUrl: 'https://archive.org/download/doa-1949/DOA%201950.mp4',
    fallbackVideoUrl: 'https://archive.org/download/TheStranger720p/TheStranger720p.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'डी.ओ.ए. (Colorized) — पूरी क्राइम थ्रिलर फिल्म', en: 'D.O.A. — Full Crime Thriller' },
      { start: 8, end: 16, hi: 'फ्रैंक: मैं एक कत्ल की रिपोर्ट लिखवाने आया हूँ — मेरा अपना कत्ल।', en: 'Frank: I want to report a murder — my own.' },
    ],
  },
  {
    id: 'metropolis-1927',
    title: 'Metropolis',
    hindiTitle: 'Metropolis (Full Sci-Fi Epic)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Sci-Fi', 'Drama', 'Classic'],
    searchKeywords: ['metropolis', 'sci-fi', 'robot', 'future', 'city', 'full movie'],
    year: 1927,
    durationLabel: '1h 58m',
    durationSec: 7080,
    quality: '720p HD',
    fileSizeMb: 703,
    rating: 'U/A 13+',
    director: 'Fritz Lang',
    cast: ['Brigitte Helm', 'Alfred Abel', 'Gustav Fröhlich'],
    hindiSynopsis:
      'भविष्य के विशाल महानगर में अमीरों और भूमिगत मजदूरों के बीच बगावत भड़कती है जब एक पागल वैज्ञानिक इंसानी रूप वाला रोबोट तैयार करता है।',
    englishSynopsis:
      'In a towering futuristic city divided between wealthy rulers and underground workers, a visionary rebel fights to unite both worlds.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: '/src/assets/images/poster_hollywood_space_1797096218357.jpg',
    palette: {
      from: '#161B26',
      via: '#1E1A18',
      to: '#090A0E',
      accent: '#E50914',
    },
    videoUrl: 'https://archive.org/download/Metropolis1927EnglishVersion/Metropolis_1927_English_Version.mp4',
    fallbackVideoUrl: 'https://archive.org/download/plan-9-from-outer-space/plan-9-from-outer-space.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'मेट्रोपोलिस — पूरी साइंस-फिक्शन फिल्म (हिंदी डब)', en: 'Metropolis — Full Sci-Fi Epic' },
      { start: 8, end: 16, hi: 'फ्रेडर: दिमाग और हाथों के बीच मध्यस्थ हमेशा दिल होना चाहिए।', en: 'Freder: The mediator between head and hands must be the heart.' },
    ],
  },
  {
    id: 'night-of-the-living-dead',
    title: 'Night of the Living Dead (Colorized)',
    hindiTitle: 'Night of the Living Dead (Full Horror)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Horror', 'Thriller', 'Classic'],
    searchKeywords: ['horror', 'zombie', 'hollywood', 'english', 'thriller', 'full movie'],
    year: 1968,
    durationLabel: '1h 36m',
    durationSec: 5760,
    quality: '720p HD',
    fileSizeMb: 480,
    rating: 'U/A 16+',
    director: 'George A. Romero',
    cast: ['Duane Jones', 'Judith ODea', 'Karl Hardman'],
    hindiSynopsis:
      'पेंसिल्वेनिया के एक सुनसान फार्महाउस में फंसे सात अजनबियों को पूरी रात बाहर मंडराते खौफ़नाक खतरों से खुद को बचाना होता है।',
    englishSynopsis:
      'A desperate group of survivors barricades themselves inside an isolated farmhouse as the dead mysteriously return to life outside.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: null,
    palette: {
      from: '#1F1315',
      via: '#121318',
      to: '#08080A',
      accent: '#E50914',
    },
    videoUrl:
      'https://archive.org/download/night-of-the-living-dead-1968-colorized/Night%20of%20the%20Living%20Dead%20(1968)%20Colorized.mp4',
    fallbackVideoUrl: 'https://archive.org/download/CarnivalofSouls/CarnivalOfSouls.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'नाइट ऑफ़ द लिविंग डेड — पूरी हॉलीवुड हॉरर मूवी', en: 'Night of the Living Dead — Full Movie' },
      { start: 8, end: 16, hi: 'बेन: दरवाज़ों और खिड़कियों को तुरंत मज़बूती से बंद करो!', en: 'Ben: Board up every window and lock the cellar!' },
    ],
  },
  {
    id: 'carnival-of-souls',
    title: 'Carnival of Souls',
    hindiTitle: 'Carnival of Souls (Full Mystery)',
    originalLang: 'English',
    region: 'english',
    genres: ['Horror', 'Mystery', 'Thriller'],
    searchKeywords: ['carnival', 'horror', 'mystery', 'thriller', 'ghost', 'full movie'],
    year: 1962,
    durationLabel: '1h 18m',
    durationSec: 4680,
    quality: '720p HD',
    fileSizeMb: 494,
    rating: 'U/A 13+',
    director: 'Herk Harvey',
    cast: ['Candace Hilligoss', 'Frances Feist'],
    hindiSynopsis:
      'एक कार हादसे में चमत्कारिक ढंग से बचने के बाद एक युवा महिला रहस्यमयी आवाज़ों और एक वीरान कार्निवल की ओर खिंचती चली जाती है।',
    englishSynopsis:
      'After surviving a mysterious river crash, a church organist is haunted by eerie visions drawing her toward an abandoned lakeside pavilion.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: null,
    palette: {
      from: '#1C1624',
      via: '#121018',
      to: '#08070B',
      accent: '#E50914',
    },
    videoUrl: 'https://archive.org/download/CarnivalofSouls/CarnivalOfSouls.mp4',
    fallbackVideoUrl: 'https://archive.org/download/house_on_haunted_hill/house_on_haunted_hill.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'कार्निवल ऑफ़ सोल्स — पूरी सस्पेंस फिल्म', en: 'Carnival of Souls — Full Feature' },
      { start: 8, end: 16, hi: 'मैरी: झील के किनारे उस पुराने कार्निवल में कोई मुझे बुला रहा है।', en: 'Mary: Something at the old pavilion keeps calling me back.' },
    ],
  },
  {
    id: 'house-on-haunted-hill',
    title: 'House on Haunted Hill',
    hindiTitle: 'House on Haunted Hill (Full Horror)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Horror', 'Mystery', 'Thriller'],
    searchKeywords: ['house on haunted hill', 'vincent price', 'horror', 'mystery', 'full movie'],
    year: 1959,
    durationLabel: '1h 15m',
    durationSec: 4500,
    quality: '720p HD',
    fileSizeMb: 385,
    rating: 'U/A 13+',
    director: 'William Castle',
    cast: ['Vincent Price', 'Carol Ohmart', 'Richard Long'],
    hindiSynopsis:
      'एक करोड़पति पाँच मेहमानों को एक शापित हवेली में पूरी रात बिताने पर भारी इनाम की पेशकश करता है, लेकिन आधी रात होते ही दरवाज़े अपने आप बंद हो जाते हैं।',
    englishSynopsis:
      'An eccentric millionaire offers five strangers a fortune if they survive one locked night inside a haunted mansion.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: null,
    palette: {
      from: '#231620',
      via: '#141118',
      to: '#08070B',
      accent: '#E50914',
    },
    videoUrl: 'https://archive.org/download/house_on_haunted_hill/house_on_haunted_hill.mp4',
    fallbackVideoUrl: 'https://archive.org/download/CarnivalofSouls/CarnivalOfSouls.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'हाउस ऑन हॉन्टेड हिल — पूरी हॉरर मिस्ट्री मूवी', en: 'House on Haunted Hill — Full Movie' },
      { start: 8, end: 16, hi: 'लॉरेन: आज रात जो सुबह तक ज़िंदा बचेगा, सारा इनाम उसका होगा।', en: 'Loren: Whoever survives till dawn claims the fortune.' },
    ],
  },
  {
    id: 'his-girl-friday',
    title: 'His Girl Friday',
    hindiTitle: 'His Girl Friday (Full Comedy)',
    originalLang: 'English',
    region: 'english',
    genres: ['Comedy', 'Drama', 'Classic'],
    searchKeywords: ['his girl friday', 'cary grant', 'comedy', 'drama', 'english', 'full movie'],
    year: 1940,
    durationLabel: '1h 32m',
    durationSec: 5520,
    quality: '720p HD',
    fileSizeMb: 507,
    rating: 'U',
    director: 'Howard Hawks',
    cast: ['Cary Grant', 'Rosalind Russell', 'Ralph Bellamy'],
    hindiSynopsis:
      'एक तेज़-तर्रार अख़बार संपादक अपनी सबसे बेहतरीन रिपोर्टर को नौकरी छोड़ने से रोकने के लिए आखिरी बड़ी ख़बर का जाल बुनता है।',
    englishSynopsis:
      'A sharp-tongued newspaper editor uses every trick in the book to keep his star reporter from leaving the newsroom.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: null,
    palette: {
      from: '#1B1D24',
      via: '#14161C',
      to: '#090A0D',
      accent: '#F59E0B',
    },
    videoUrl: 'https://archive.org/download/HisGirlFriday-1940/CaryGrant-1940-HisGirlFriday.mp4',
    fallbackVideoUrl: 'https://archive.org/download/GulliversTravels1939512kb/GulliversTravels1939_512kb.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'हिज़ गर्ल फ्राइडे — पूरी क्लासिक कॉमेडी फिल्म', en: 'His Girl Friday — Full Feature' },
      { start: 8, end: 16, hi: 'वाल्टर: हिल्डी, यह स्टोरी तुम्हारे बिना कोई नहीं लिख सकता!', en: 'Walter: Hildy, nobody else can break this front-page story!' },
    ],
  },
  {
    id: 'gullivers-travels-1939',
    title: "Gulliver's Travels",
    hindiTitle: "Gulliver's Travels (Full Animated Film)",
    originalLang: 'English',
    region: 'animation',
    genres: ['Anime', 'Animation', 'Adventure'],
    searchKeywords: ['gulliver', 'animation', 'cartoon', 'anime', 'adventure', 'family', 'full movie'],
    year: 1939,
    durationLabel: '1h 16m',
    durationSec: 4560,
    quality: '720p HD',
    fileSizeMb: 333,
    rating: 'U',
    director: 'Dave Fleischer',
    cast: ['Sam Parker', 'Pinto Colvig'],
    hindiSynopsis:
      'जहाज़ डूबने के बाद गुलिवर एक ऐसे द्वीप पर पहुँचता है जहाँ रहने वाले सभी लोग उंगली के बराबर छोटे हैं और दो राज्यों के बीच युद्ध छिड़ा हुआ है।',
    englishSynopsis:
      'Shipwrecked on the shores of Lilliput, Gulliver awakens to find himself a giant among tiny people caught in a royal feud.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: null,
    palette: {
      from: '#12241C',
      via: '#0F1A15',
      to: '#070B09',
      accent: '#10B981',
    },
    videoUrl: 'https://archive.org/download/GulliversTravels1939512kb/GulliversTravels1939_512kb.mp4',
    fallbackVideoUrl: 'https://archive.org/download/Sintel/sintel-2048-surround.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'गुलिवर की यात्राएं — पूरी एनीमेटेड एडवेंचर मूवी', en: "Gulliver's Travels — Full Animated Feature" },
      { start: 8, end: 16, hi: 'लिलिपुट के तट पर एक विशाल मुसाफ़िर का आगमन हुआ।', en: 'On the shore of Lilliput, a sleeping giant arrived.' },
    ],
  },
  {
    id: 'plan-9-from-outer-space',
    title: 'Plan 9 from Outer Space',
    hindiTitle: 'Plan 9 from Outer Space (Full Sci-Fi)',
    originalLang: 'Hollywood',
    region: 'hollywood',
    genres: ['Sci-Fi', 'Action', 'Classic'],
    searchKeywords: ['plan 9', 'alien', 'ufo', 'sci-fi', 'space', 'hollywood', 'full movie'],
    year: 1957,
    durationLabel: '1h 19m',
    durationSec: 4740,
    quality: '720p HD',
    fileSizeMb: 433,
    rating: 'U/A 13+',
    director: 'Ed Wood',
    cast: ['Gregory Walcott', 'Mona McKinnon', 'Bela Lugosi'],
    hindiSynopsis:
      'जब पृथ्वीवासी अंतरिक्ष के लिए ख़तरा बन जाते हैं, तो एलियंस इंसानियत को रोकने के लिए मरे हुए लोगों को ज़िंदा करने की अनोखी योजना लागू करते हैं।',
    englishSynopsis:
      'Extraterrestrials launch an audacious scheme to resurrect the dead in order to halt humanity from building a doomsday weapon.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: null,
    palette: {
      from: '#162028',
      via: '#121820',
      to: '#090C10',
      accent: '#38BDF8',
    },
    videoUrl: 'https://archive.org/download/plan-9-from-outer-space/plan-9-from-outer-space.mp4',
    fallbackVideoUrl: 'https://archive.org/download/Metropolis1927EnglishVersion/Metropolis_1927_English_Version.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'प्लान 9 फ्रॉम आउटर स्पेस — पूरी साइंस-फिक्शन फिल्म', en: 'Plan 9 from Outer Space — Full Sci-Fi' },
      { start: 8, end: 16, hi: 'अंतरिक्ष से आई उड़नतश्तरियों ने कैलिफ़ोर्निया के आसमान को घेर लिया।', en: 'Flying saucers appeared above California skies.' },
    ],
  },
  {
    id: 'sintel-open-movie',
    title: 'Sintel',
    hindiTitle: 'Sintel (1080p Fantasy Short)',
    originalLang: 'Japanese',
    region: 'japanese',
    genres: ['Anime', 'Fantasy', 'Action'],
    searchKeywords: ['sintel', 'dragon', 'fantasy', 'anime', 'japanese', 'action'],
    year: 2010,
    durationLabel: '15m',
    durationSec: 888,
    quality: '1080p Full HD',
    fileSizeMb: 192,
    rating: 'U/A 13+',
    director: 'Colin Levy',
    cast: ['Halina Reijn', 'Thom Hoffman'],
    hindiSynopsis:
      'एक निडर अकेली योद्धा सिंटेल अपने खोए हुए नन्हे ड्रैगन दोस्त को ढूँढने के लिए बर्फीले पहाड़ों और प्राचीन किलों का सफ़र तय करती है।',
    englishSynopsis:
      'A lone young warrior embarks on a perilous journey across frozen peaks to rescue a baby dragon she once befriended.',
    audioTracks: ['Hindi Dub', 'English Original'],
    backdropUrl: '/src/assets/images/poster_japanese_samurai_1797096216779.jpg',
    palette: {
      from: '#161F2C',
      via: '#11161D',
      to: '#080A0F',
      accent: '#F59E0B',
    },
    videoUrl: 'https://archive.org/download/Sintel/sintel-2048-surround.mp4',
    fallbackVideoUrl: 'https://archive.org/download/ElephantsDream/ed_hd.mp4',
    hindiCues: [
      { start: 1, end: 7, hi: 'सिंटेल (1080p Full HD) — हिंदी डब फैंटेसी फिल्म', en: 'Sintel (1080p Full HD) — Complete Open Film' },
      { start: 8, end: 16, hi: 'सिंटेल: मैं अपने ड्रैगन को वापस लाने आई हूँ, चाहे रास्ता कितना भी कठिन हो।', en: 'Sintel: I am searching for Scales, no matter the cost.' },
    ],
  },
];

export function findMovieById(id: string): MovieItem | undefined {
  return MOVIE_CATALOG.find((m) => m.id === id);
}

export function buildVttContent(movie: MovieItem, lang: 'hi' | 'en'): string {
  const formatTimestamp = (sec: number): string => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec - Math.floor(sec)) * 1000);
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
  };

  const lines = ['WEBVTT', ''];
  for (const cue of movie.hindiCues) {
    lines.push(`${formatTimestamp(cue.start)} --> ${formatTimestamp(cue.end)}`);
    lines.push(lang === 'hi' ? cue.hi : cue.en);
    lines.push('');
  }
  return lines.join('\n');
}
