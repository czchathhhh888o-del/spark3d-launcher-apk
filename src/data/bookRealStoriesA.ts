import type { BookPageData, NovelLine, NovelStoryData } from '../types/book';

function makeStoryPage(
  chapterNumber: number,
  title: string,
  romanTitle: string,
  category: NovelStoryData['category'],
  readingMinutes: number,
  paragraphs: NovelLine[][],
  moralRoman: string
): BookPageData {
  return {
    pageNumber: 0,
    partName: 'Volume 12 · Real English Stories (Rich, Business & Skills)',
    partRoman: 'Hissa 12 · Asli Angrezi Kahaniyan (Line Par Click Karein Urdu Ke Liye)',
    chapterNumber,
    chapterTitle: title,
    chapterRomanTitle: romanTitle,
    kind: 'novel-story',
    novelStory: {
      category,
      readingMinutes,
      paragraphs,
      moralRoman,
    },
  };
}

export const BOOK_REAL_STORIES_A: BookPageData[] = [
  makeStoryPage(
    1,
    'Two Paychecks, Two Futures',
    'Do Tankhwahein, Do Mustaqbil (Rich vs Poor Mindset)',
    'Rich & Poor Mindset',
    4,
    [
      [
        {
          english: 'Tariq and Bilal started working at the same logistics company on the exact same Monday morning.',
          romanUrdu: 'Tariq aur Bilal ne bilkul ek hi Peer ki subah ek hi logistics company mein kaam shuru kiya.',
          note: 'logistics = saman bhejne ka karobar',
        },
        {
          english: 'Both young men earned forty thousand rupees a month and shared similar family responsibilities.',
          romanUrdu: 'Dono naujawan mahana chalis hazaar rupay kamate the aur dono par ghar ki milti julti zimmedariyan thin.',
        },
        {
          english: 'Yet five years later, their financial lives looked like two completely different worlds.',
          romanUrdu: 'Phir bhi paanch saal baad unki maali zindagi do bilkul mukhtalif duniyaon jaisi lagti thi.',
          note: 'financial = paise se mutalliq',
        },
      ],
      [
        {
          english: 'Every time Bilal received his salary, he immediately rewarded himself with something visible.',
          romanUrdu: 'Jab bhi Bilal ko tankhwah milti, woh fauran khud ko koi dikhaway ki cheez khareed kar inaam deta.',
        },
        {
          english: 'He financed a brand-new motorcycle on monthly installments and upgraded his smartphone every twelve months.',
          romanUrdu: 'Usne mahana qiston par nayi motorcycle li aur har barah mahine mein apna phone badal liya.',
          note: 'installments = qistein',
        },
        {
          english: 'When friends praised his lifestyle, he felt proud, even though his bank account hit zero before the twentieth of each month.',
          romanUrdu: 'Jab dost uske style ki tareef karte to use fakhr hota, halanki har mahine ki bees tareekh se pehle uska bank account khali ho jata tha.',
        },
      ],
      [
        {
          english: 'Tariq made a quiet decision that looked boring to almost everyone around him.',
          romanUrdu: 'Tariq ne ek khamosh faisla kiya jo uske aas paas taqreeban har kisi ko boring lagta tha.',
        },
        {
          english: 'Before paying a single rupee toward entertainment, he moved six thousand rupees into a separate savings account.',
          romanUrdu: 'Tafreeh par ek rupaya kharch karne se pehle woh chhe hazaar rupay ek alag bachat account mein daal deta.',
          note: 'separate = alag',
        },
        {
          english: 'He rode his father’s old bicycle for two full years and spent his evenings learning spreadsheet management and English business writing.',
          romanUrdu: 'Usne do poore saal apne walid ki purani cycle chalayi aur shaam ko spreadsheet aur karobari English likhna seekhta raha.',
        },
      ],
      [
        {
          english: 'After thirty months, Tariq had saved enough capital to partner with a cousin who supplied packaging boxes to small bakeries.',
          romanUrdu: 'Tees mahine baad Tariq ke paas itni poonji jama ho gayi ke usne apne cousin ke saath mil kar chhoti bakeriyon ko dabbe supply karne ka kaam shuru kiya.',
          note: 'capital = karobar ka sarmaya',
        },
        {
          english: 'At first the profit was tiny, barely three thousand rupees a week, so he reinvested every rupee back into cardboard stock.',
          romanUrdu: 'Shuru mein munafa bahut kam tha, mushkil se teen hazaar haftawar, isliye usne har rupaya wapas gatte ke maal mein laga diya.',
        },
        {
          english: 'Slowly, assets began paying for his life instead of his paycheck alone.',
          romanUrdu: 'Aahista aahista uski tankhwah ke bajaye uske karobari asason ne uska kharch uthana shuru kar diya.',
          note: 'assets = woh cheezein jo aapko paisa kama kar dein',
        },
      ],
      [
        {
          english: 'One evening Bilal asked Tariq how he stayed so calm whenever prices rose in the market.',
          romanUrdu: 'Ek shaam Bilal ne Tariq se poocha ke jab bazaar mein mehangai badhti hai to woh itna pur-sukoon kaise rehta hai.',
        },
        {
          english: 'Tariq smiled gently and replied, "Poor thinking buys things that lose value, while rich thinking buys things that earn money while you sleep."',
          romanUrdu: 'Tariq ne narmi se muskurate hue jawab diya, "Ghareeb soch woh cheezein khareedti hai jin ki qeemat ghatti hai, jabke ameer soch woh cheezein khareedti hai jo aapke sote waqt bhi kamai karein."',
        },
      ],
    ],
    'Ameer aur ghareeb soch ka sabse bada farq tankhwah nahi, balki tankhwah aane ke baad pehla qadam hota hai.'
  ),

  makeStoryPage(
    2,
    'The Tea Stall That Became a Brand',
    'Ek Chhota Chai Ka Dhaba Jo Brand Ban Gaya',
    'Business & Money',
    4,
    [
      [
        {
          english: 'At nineteen, Hamza opened a small wooden tea cart outside an industrial gate with borrowed chairs and a single stove.',
          romanUrdu: 'Unnees saal ki umar mein Hamza ne udhaar ki kursiyon aur ek choolhe ke saath ek factory ke gate ke bahar lakdi ka chhota chai ka thela khola.',
          note: 'borrowed = udhaar li hui',
        },
        {
          english: 'Within fifty meters of him, four other stalls were already selling tea at the exact same price.',
          romanUrdu: 'Us se pachas meter ke daayre mein chaar aur thelay pehle hi bilkul usi qeemat par chai bech rahe the.',
        },
        {
          english: 'His uncle warned him that entering a crowded market was a guaranteed waste of time.',
          romanUrdu: 'Uske chacha ne khabardar kiya ke bheed wale bazaar mein aana waqt ki pakki barbadi hai.',
        },
      ],
      [
        {
          english: 'Hamza listened respectfully, then observed his competitors carefully for three straight mornings.',
          romanUrdu: 'Hamza ne adab se baat suni aur phir lagatar teen subah apne muqablay walon ko ghaur se dekha.',
          note: 'competitors = muqablay wale karobar',
        },
        {
          english: 'He noticed that every stall used chipped plastic cups, wiped tables with dirty rags, and kept customers waiting without a greeting.',
          romanUrdu: 'Usne dekha ke har thela toote plastic ke cup istemal karta, gande kapde se mez saaf karta, aur gahakon ko salam ke baghair intezaar karwata tha.',
        },
        {
          english: 'Nobody was failing because of tea leaves; they were failing because nobody respected the customer’s experience.',
          romanUrdu: 'Koi chai ki patti ki wajah se naakam nahi ho raha tha; woh isliye haar rahe the kyunki koi gahak ki izzat aur tajurbe ka khayal nahi rakhta tha.',
        },
      ],
      [
        {
          english: 'On his fourth day, Hamza spent his small profit on clean paper cups, stainless spoons, and a crisp white apron.',
          romanUrdu: 'Chauthe din Hamza ne apna thoda sa munafa saaf paper cups, steel ke chammach aur ek saaf sufaid apron par kharch kiya.',
        },
        {
          english: 'He greeted every tired factory worker by name, remembered who liked less sugar, and always served tea piping hot in under ninety seconds.',
          romanUrdu: 'Woh har thake hue mazdoor ko naam se salam karta, yaad rakhta ke kise kam cheeni pasand hai, aur hamesha nabbe second ke andar garam chai deta.',
        },
        {
          english: 'Soon office supervisors who never drank street tea began walking down just for his cleanliness and speed.',
          romanUrdu: 'Jald hi office ke woh afsar jo kabhi bahar ki chai nahi peete the, sirf uski safai aur tezi ki wajah se neeche aane lage.',
        },
      ],
      [
        {
          english: 'Within eight months, Hamza introduced packaged cardamom biscuits and evening sandwiches wrapped in neat wax paper.',
          romanUrdu: 'Aath mahine ke andar Hamza ne elaichi wale biscuit aur shaam ke saaf paper mein lipte sandwiches shuru kar diye.',
        },
        {
          english: 'Instead of cutting prices to fight rivals, he raised his tea by five rupees and nobody complained.',
          romanUrdu: 'Muqablay ke liye qeemat kam karne ke bajaye usne chai paanch rupay mehangi ki aur kisi ne shikayat nahi ki.',
          note: 'rivals = muqablay wale',
        },
        {
          english: 'Three years later, he owned three clean corner cafes near commercial offices and employed nine polite staff members.',
          romanUrdu: 'Teen saal baad woh tijarti daftaron ke paas teen saaf corner cafes ka malik tha aur nau tameezdar mulazim uske paas kaam karte the.',
        },
      ],
    ],
    'Aam karobar ko khaas brand banane ke liye naya idea nahi, balki behtar safai, speed aur gahak ki izzat kafi hoti hai.'
  ),

  makeStoryPage(
    3,
    'Never Confuse Cash Register With Profit',
    'Galle Mein Aaya Har Rupaya Munafa Nahi Hota',
    'Business & Money',
    4,
    [
      [
        {
          english: 'Sadia started a home-based boutique selling embroidered winter shawls through social media.',
          romanUrdu: 'Sadia ne ghar se social media ke zariye kadhai wali sardiyon ki shaalein bechne ka karobar shuru kiya.',
        },
        {
          english: 'In November alone, orders poured in rapidly and nearly two hundred thousand rupees passed through her bank account.',
          romanUrdu: 'Sirf November mein hi dher saare orders aaye aur taqreeban do lakh rupay uske bank account se guzre.',
        },
        {
          english: 'Excited by the big numbers, she immediately booked a family vacation and bought expensive furniture for her living room.',
          romanUrdu: 'Badi raqam dekh kar khush ho kar usne fauran family safar book kar liya aur kamre ke liye mehanga furniture khareed liya.',
        },
      ],
      [
        {
          english: 'By January, when suppliers asked for payment for raw fabric and courier bills arrived, Sadia could not pay them.',
          romanUrdu: 'January tak jab kapde walon ne paise maange aur courier ke bill aaye to Sadia ada nahi kar saki.',
          note: 'suppliers = maal dene wale',
        },
        {
          english: 'Her sister, an accountant, sat down with a notebook and asked Sadia to list every hidden expense.',
          romanUrdu: 'Uski behan jo accountant thi, register le kar baithi aur har chhupa hua kharch likhne ko kaha.',
        },
        {
          english: 'Once cloth, tailoring, packaging bags, failed deliveries, and mobile ads were subtracted, her true net profit was only eighteen thousand rupees.',
          romanUrdu: 'Jab kapda, silai, packing, wapas aaye parcels aur ads ke paise ghataye gaye to uska asli khalis munafa sirf atharah hazaar rupay tha.',
          note: 'net profit = tamam kharch nikal kar bachne wala asli munafa',
        },
      ],
      [
        {
          english: 'Sadia felt embarrassed, yet grateful to learn the hardest lesson of commerce early.',
          romanUrdu: 'Sadia ko sharmindagi hui, magar shukr tha ke karobar ka sabse sakht sabaq waqt par mil gaya.',
        },
        {
          english: 'She opened a separate business ledger and separated her household money from shop money forever.',
          romanUrdu: 'Usne karobar ka alag khata khola aur hamesha ke liye ghar ka paisa dukaan ke paise se alag kar diya.',
          note: 'ledger = hisab kitab ki kitaab',
        },
        {
          english: 'She paid herself a modest fixed salary every month and left the remaining profit inside the business to grow.',
          romanUrdu: 'Usne har mahine apne liye ek chhoti muqarrar tankhwah rakhi aur baqi munafa karobar badhane ke liye andar hi chhod diya.',
        },
      ],
      [
        {
          english: 'A year later, her sales were double, but more importantly, her cash reserve stayed healthy even during quiet summer months.',
          romanUrdu: 'Ek saal baad uski farokht dugni ho gayi, aur sabse zaroori baat ke garmiyon ke sust mahinon mein bhi uska cash mehfooz raha.',
        },
      ],
    ],
    'Sales dekh kar khush mat hon; pehle har chhota kharch ghatayein aur apne karobar ko ghar ki jeb se alag rakhein.'
  ),

  makeStoryPage(
    4,
    'Why Cheap Choices Often Cost Twice',
    'Sasta Faisla Aksar Dugna Mehanga Kyun Padta Hai?',
    'Rich & Poor Mindset',
    4,
    [
      [
        {
          english: 'When Naveed needed a laptop for his freelance design work, two options sat on the shop counter.',
          romanUrdu: 'Jab Naveed ko apne freelance design ke kaam ke liye laptop chahiye tha to dukaan par do options rakhe the.',
        },
        {
          english: 'One used machine cost twenty-five thousand rupees, had a weak battery, and came with zero warranty.',
          romanUrdu: 'Ek purani machine pachees hazaar ki thi, battery kamzor thi aur koi warranty nahi thi.',
        },
        {
          english: 'The second refurbished business laptop cost forty-two thousand rupees, ran silently, and included a six-month service guarantee.',
          romanUrdu: 'Doosra behtar business laptop bayalis hazaar ka tha, bilkul aaram se chalta tha aur chhe mahine ki guarantee ke saath tha.',
        },
      ],
      [
        {
          english: 'Trying to save money on the spot, Naveed bought the cheaper machine and walked out feeling clever.',
          romanUrdu: 'Mauqe par paise bachane ke chakar mein Naveed ne sasta laptop khareed liya aur khud ko hoshiyar samajh kar bahar nikla.',
        },
        {
          english: 'Three weeks later, the screen flickered during a client call and the hard drive crashed with four unfinished projects inside.',
          romanUrdu: 'Teen hafte baad ek client call ke dauran screen hili aur hard drive kharab ho gayi jismein chaar adhure projects the.',
          note: 'flickered = jhilmilana / kharab hona',
        },
        {
          english: 'He lost twelve thousand rupees on repairs, missed his deadline, and lost a client who paid reliably every month.',
          romanUrdu: 'Uske barah hazaar marammat mein zaya hue, waqt par kaam na ho saka aur ek pakka mahana client hath se nikal gaya.',
        },
      ],
      [
        {
          english: 'Wise earners think about total cost over time, not just the price tag on day one.',
          romanUrdu: 'Samajhdar kamane wale sirf pehle din ki qeemat nahi dekhte, balki waqt ke saath kul kharch dekhte hain.',
        },
        {
          english: 'A tool that earns your living deserves durability, reliability, and peace of mind.',
          romanUrdu: 'Jis auzaar se aapki rozi chalti ho, woh mazboot aur bharosemand hona chahiye.',
          note: 'durability = mazbooti / der tak chalna',
        },
        {
          english: 'Saving seventeen thousand rupees at the counter ended up costing him over eighty thousand in lost income.',
          romanUrdu: 'Counter par satrah hazaar bachane ke chakkar mein usay assi hazaar se zyada ka nuqsan uthana pada.',
        },
      ],
    ],
    'Apne kaam ke auzaar, sehat aur ilm par sasta samjhauta kabhi na karein; yeh cheezein aapki kamai banati hain.'
  ),

  makeStoryPage(
    5,
    'The Tailor Who Sold Confidence',
    'Woh Darzi Jo Kapda Nahi, Etemad Bechta Tha',
    'Business & Money',
    4,
    [
      [
        {
          english: 'Master Ashraf ran a small tailoring shop on a narrow back street where rents were low and foot traffic was thin.',
          romanUrdu: 'Master Ashraf ek tang gali mein chhoti si darzi ki dukaan chalate the jahan kiraya kam tha aur log kam guzarte the.',
        },
        {
          english: 'Bigger showrooms on the main road spent fortunes on glass windows and bright neon boards.',
          romanUrdu: 'Main road ke bade showrooms sheeshon aur chamakti lights par beshumar paise kharch karte the.',
        },
        {
          english: 'Yet grooms, lawyers, and executives waited two weeks just to be measured by Ashraf.',
          romanUrdu: 'Phir bhi dulhe, wakeel aur bade afsar Ashraf se naap dilwane ke liye do hafte intezaar karte the.',
        },
      ],
      [
        {
          english: 'His secret had nothing to do with magic scissors; it was how he talked and listened during the first five minutes.',
          romanUrdu: 'Unka raaz kisi jaadui qainchi mein nahi tha; balki pehle paanch minute mein unke sunne aur baat karne ke andaaz mein tha.',
        },
        {
          english: 'He never simply asked, "What color do you want?" Instead he asked, "Where will you wear this suit, and how do you want people to feel when you walk in?"',
          romanUrdu: 'Woh sirf yeh nahi poochte the ke "Kaun sa rang chahiye?" Balki poochte, "Aap yeh suit kahan pehneinge aur andar dakhil hote waqt log aapko kaisa mehsoos karein?"',
        },
        {
          english: 'He gently advised customers which collar suited their shoulders and never pressured anyone into buying expensive cloth they did not need.',
          romanUrdu: 'Woh narmi se batate ke kaun sa collar unke kandhon par jachega aur kabhi kisi par mehanga kapda lene ka dabao nahi daalte the.',
        },
      ],
      [
        {
          english: 'Every finished jacket came inside a breathable cloth bag with a handwritten card thanking the client by name.',
          romanUrdu: 'Har tayyar jacket ek hawa-dar kapde ke cover mein aati jis par haath se likha shukriya card hota.',
        },
        {
          english: 'Customers did not feel like a number on a receipt; they felt respected and sharply dressed.',
          romanUrdu: 'Gahak khud ko raseed ka ek number nahi samajhte the; woh izzatdar aur pur-etemaad mehsoos karte the.',
        },
        {
          english: 'Because every client became a walking advertisement, Ashraf never spent a single rupee on billboards.',
          romanUrdu: 'Kyunki har gahak khud unka chalta phirta ishtehar ban jata, Ashraf ko kabhi boards par ek rupaya kharch nahi karna pada.',
        },
      ],
    ],
    'Behtareen business sirf cheez nahi bechta; woh gahak ko behtar mehsoos karwata hai.'
  ),

  makeStoryPage(
    6,
    'Good Debt vs Dangerous Debt',
    'Taraqqi Dene Wala Qarz vs Tabah Karne Wala Qarz',
    'Rich & Poor Mindset',
    4,
    [
      [
        {
          english: 'Two brothers borrowed three hundred thousand rupees each from a relative with the exact same repayment schedule.',
          romanUrdu: 'Do bhaiyon ne ek rishtedar se teen-teen lakh rupay bilkul ek hi wapsi ki shart par udhaar liye.',
        },
        {
          english: 'The younger brother used his loan to throw a lavish birthday dinner, rent a luxury car for a week, and decorate his bedroom.',
          romanUrdu: 'Chhote bhai ne us qarz se shandaar dawat ki, ek hafte ke liye mehangi gaadi kiraye par li aur kamra sajaya.',
        },
        {
          english: 'Within ten days the money vanished, leaving only photos on social media and a heavy monthly debt.',
          romanUrdu: 'Das din mein paise khatam ho gaye, peeche sirf tasweerein aur mahana qarz ka bojh reh gaya.',
        },
      ],
      [
        {
          english: 'The older brother bought two commercial sewing machines and hired one experienced operator from his neighborhood.',
          romanUrdu: 'Bade bhai ne do karobari silai machinein khareedin aur mohalle se ek tajurbekar karigar rakh liya.',
        },
        {
          english: 'He secured a steady contract stitching school uniforms for two private schools nearby.',
          romanUrdu: 'Usne paas ke do private schoolon ki uniform silne ka pakka contract hasil kar liya.',
          note: 'steady = musalsal / pakka',
        },
        {
          english: 'The machines generated sixty thousand rupees in net monthly profit, easily paying the loan back while building permanent ownership.',
          romanUrdu: 'Machinon ne har mahine saath hazaar khalis munafa diya jis se qarz aaram se utar gaya aur machinein hamesha ke liye uski ho gayin.',
        },
      ],
      [
        {
          english: 'Money borrowed for ego steals from your future self, whereas money invested into proven cash flow multiplies.',
          romanUrdu: 'Dikhaway ke liye liya gaya qarz aapke mustaqbil ko loot leta hai, jabke pakki kamai mein lagaya gaya paisa badhta hai.',
        },
        {
          english: 'Before ever signing for debt, ask one blunt question: "Will this purchase pay its own installment?"',
          romanUrdu: 'Qarz lene se pehle ek seedha sawal poochein: "Kya yeh cheez apni qist khud ada karegi?"',
        },
      ],
    ],
    'Dikhaway ke liye kabhi qarz na lein; paisa sirf tab udhaar lein jab woh naya munafa paida kare.'
  ),

  makeStoryPage(
    7,
    'The First Twenty Rejections',
    'Pehle Bees Inkaar Aur Karobar Ki Shuruat',
    'Business & Money',
    4,
    [
      [
        {
          english: 'When Farhan started selling solar cleaning services to office buildings, he thought people would immediately say yes.',
          romanUrdu: 'Jab Farhan ne daftaron ki imaraton ko solar panel safai ki service bechni shuru ki to usay laga log fauran haan kar denge.',
        },
        {
          english: 'Instead, security guards turned him away at ten gates and managers hung up his calls before he finished his second sentence.',
          romanUrdu: 'Magar das darwazon se guards ne wapas bhej diya aur managers ne doosra jumla poora hone se pehle phone kaat diya.',
        },
        {
          english: 'By Friday evening, he sat on a curb with twenty rejections and zero clients, ready to quit.',
          romanUrdu: 'Jummah ki shaam tak woh bees inkaaron aur sifar gahakon ke saath footpath par baitha haar manne ko tayyar tha.',
          note: 'rejection = inkaar',
        },
      ],
      [
        {
          english: 'Before giving up, he changed how he approached building owners.',
          romanUrdu: 'Chhodne se pehle usne malikon se baat karne ka tareeqa badal diya.',
        },
        {
          english: 'Instead of asking for a paid contract, he carried a clean meter showing how dust drops solar power by twenty-five percent.',
          romanUrdu: 'Paise wala contract maangne ke bajaye woh ek meter saath le gaya jo dikhata ke dhool se solar bijli pachees fisad kam ho jati hai.',
        },
        {
          english: 'He offered to clean three panels completely free on the spot so the owner could see the electricity output jump live.',
          romanUrdu: 'Usne mauqe par teen panel bilkul muft saaf karne ki peshkash ki taake malik bijli badhne ka nateeja apni aankhon se dekh le.',
        },
      ],
      [
        {
          english: 'The very next building manager watched the numbers climb within ten minutes and signed a six-month agreement that afternoon.',
          romanUrdu: 'Agli hi imarat ke manager ne das minute mein bijli badhte dekhi aur usi dopahar chhe mahine ka muahida sign kar diya.',
        },
        {
          english: 'Rejection was never personal; his message had simply focused on what he wanted instead of what the buyer gained.',
          romanUrdu: 'Inkaar kabhi zaati nahi hota; bas pehle uski baat apne faide par thi, gahak ke faide par nahi.',
        },
      ],
    ],
    'Shuruati inkaar se ghabrayein nahi; apni baat is tarah pesh karein ke samne wale ko apna faida saaf nazar aaye.'
  ),

  makeStoryPage(
    8,
    'Cash Flow Is Oxygen',
    'Karobar Mein Cash Flow Oxygen Ki Tarah Hai',
    'Business & Money',
    4,
    [
      [
        {
          english: 'Imran ran a wholesale spice business that looked hugely successful on paper every quarter.',
          romanUrdu: 'Imran masalon ka thok karobar chalata tha jo har teen mahine baad kaghazon par bahut kamyab dikhta tha.',
        },
        {
          english: 'Big restaurants bought sacks of spices from him every week, making his sales register look impressive.',
          romanUrdu: 'Bade restaurants har hafte us se boriyan khareedte the jis se uska sale register bahut shandaar lagta tha.',
        },
        {
          english: 'However, those restaurants always asked for sixty days of credit before paying a single invoice.',
          romanUrdu: 'Lekin woh restaurants ek bill ada karne se pehle hamesha saath din ki udhaar muhlat maangte the.',
          note: 'invoice = karobari bill',
        },
      ],
      [
        {
          english: 'Meanwhile, Imran’s farmers demanded instant cash whenever trucks arrived from the countryside.',
          romanUrdu: 'Isi dauran Imran ke kisan gaon se truck aate hi fori naqad raqam maangte the.',
        },
        {
          english: 'One month, three major restaurants delayed payment by an extra twenty days, and Imran ran out of cash to buy fresh stock.',
          romanUrdu: 'Ek mahine teen bade restaurants ne adaigi mein bees din aur der kar di, aur Imran ke paas naya maal lene ke paise khatam ho gaye.',
        },
        {
          english: 'Even with lakhs of rupees owed to him, his warehouse went quiet because paper promises cannot pay salaries.',
          romanUrdu: 'Lakho rupay udhaar phanse hone ke bawajood uska godam khamosh ho gaya kyunki kaghazi waadon se tankhwahein nahi banti.',
        },
      ],
      [
        {
          english: 'A veteran merchant advised him to offer a three-percent discount for cash within seven days and require fifty percent advance on large credit orders.',
          romanUrdu: 'Ek purane tajir ne mashwara diya ke saat din mein naqad dene par teen fisad riayat dein aur bade udhaar orders par aadhi raqam pehle lein.',
        },
        {
          english: 'Within two months, his cash reserves stabilized and he slept peacefully again.',
          romanUrdu: 'Do mahine ke andar uska naqad balance theek ho gaya aur woh dobara sukoon se sone laga.',
        },
      ],
    ],
    'Kaghaz par munafe se zyada zaroori yeh hai ke aapke haath mein naqad raqam waqt par wapas aaye.'
  ),

  makeStoryPage(
    9,
    'Put Agreements in Writing',
    'Dosti Bachane Ke Liye Har Karobari Baat Likh Lein',
    'Business & Money',
    4,
    [
      [
        {
          english: 'Zain and Omar had been college friends for seven years when they launched a small electronics repair shop together.',
          romanUrdu: 'Zain aur Omar saat saal se college ke dost the jab unhon ne mil kar electronics marammat ki chhoti dukaan kholi.',
        },
        {
          english: 'Because they trusted each other deeply, they laughed off the idea of writing down roles or profit splits.',
          romanUrdu: 'Gehre bharose ki wajah se unhon ne kaam aur munafe ki taqseem likh kar rakhne ki baat hasi mein uda di.',
        },
        {
          english: 'For three months everything ran smoothly because there was very little money to argue about.',
          romanUrdu: 'Teen mahine sab theek chala kyunki jhagdne ke liye zyada paise hi nahi the.',
        },
      ],
      [
        {
          english: 'Once the shop started earning well, silent tension crept into every conversation.',
          romanUrdu: 'Jab dukaan accha kamane lagi to har baat mein khamosh tanao ghus aaya.',
        },
        {
          english: 'Zain worked ten hours daily repairing phones while Omar mostly handled suppliers and left early in the afternoons.',
          romanUrdu: 'Zain roz das ghante phone theek karta jabke Omar zyada tar maal walo se baat karta aur dopahar mein jaldi chala jata.',
        },
        {
          english: 'Zain believed he deserved sixty percent of profits, while Omar assumed equal fifty-fifty meant forever.',
          romanUrdu: 'Zain ka khayal tha usay saath fisad milna chahiye, jabke Omar samajhta tha barabar aadha-aadha hamesha ke liye hai.',
        },
      ],
      [
        {
          english: 'They closed the shop within a year and stopped speaking for six months, all because a two-page written agreement never existed.',
          romanUrdu: 'Unhon ne ek saal mein dukaan band kar di aur chhe mahine baat band rahi, sirf isliye ke do safhon ka tehreeri muahida nahi likha gaya tha.',
        },
        {
          english: 'Written agreements do not show distrust; they protect friendships when memory fades and money grows.',
          romanUrdu: 'Likhawat be-etemaadi nahi dikhati; yeh dosti ko bachati hai jab yaddasht dhundli ho aur paisa badhe.',
        },
      ],
    ],
    'Karobar mein har hissa, zimmedari aur wapsi ki shart shuru mein hi likh lein; yeh dosti aur izzat dono bachata hai.'
  ),

  makeStoryPage(
    10,
    'Sell Value, Not the Lowest Price',
    'Sabse Sasta Bechne Ki Daud Mein Kabhi Mat Bhaago',
    'Business & Money',
    4,
    [
      [
        {
          english: 'Every printing press in the market was slashing prices to steal wedding-card orders from competitors.',
          romanUrdu: 'Bazaar ka har printing press muqablay walon se shadi card ke orders cheenne ke liye qeemat giraye ja raha tha.',
        },
        {
          english: 'Waqas saw his neighbors working fourteen hours a day for razor-thin profits and exhausted employees.',
          romanUrdu: 'Waqas ne dekha ke uske padosi chaudah ghante kaam kar rahe hain magar munafa na hone ke barabar aur karigar thake hue hain.',
        },
        {
          english: 'Cutting prices further meant working harder only to stay broke.',
          romanUrdu: 'Qeemat mazeed girane ka matlab tha zyada mehnat karke bhi khali haath rehna.',
        },
      ],
      [
        {
          english: 'Instead of joining the price war, Waqas created a premium stress-free wedding package for busy families.',
          romanUrdu: 'Qeematon ki jang mein shamil hone ke bajaye Waqas ne masroof khandanon ke liye ek behtareen aasan package banaya.',
        },
        {
          english: 'He included free spelling proofreading, digital invitation video clips for WhatsApp, and guaranteed doorstep delivery within five days.',
          romanUrdu: 'Usne muft spelling check, WhatsApp ke liye digital dawat video, aur paanch din mein ghar par pakki delivery shamil ki.',
          note: 'doorstep delivery = ghar ke darwaze tak pahunchana',
        },
        {
          english: 'Busy professionals gladly paid thirty percent more because Waqas saved them headaches and delays.',
          romanUrdu: 'Masroof log khushi se tees fisad zyada dete kyunki Waqas ne unki pareshani aur takheer khatam kar di thi.',
        },
      ],
      [
        {
          english: 'Customers rarely look for the absolute cheapest option; they look for the safest, easiest, most trustworthy outcome.',
          romanUrdu: 'Gahak aksar sabse sasti cheez nahi dhoondhte; woh sabse mehfooz, aasan aur bharosemand nateeja chahte hain.',
        },
      ],
    ],
    'Sasta banne se behtar hai ke aap sahulat, bharosa aur waqt ki pabandi bechein.'
  ),

  makeStoryPage(
    11,
    'The Power of Owning a Specific Skill',
    'Ek Khas Hunar Jo Aapki Qeemat Dugni Kar De',
    'Leadership & Career',
    4,
    [
      [
        {
          english: 'For three years, Salman applied for general office assistant jobs and earned barely enough to cover bus fares and rent.',
          romanUrdu: 'Teen saal tak Salman aam office assistant ki naukriyon ke liye apply karta raha aur kiraye aur kiraya-bhade jitna hi kama pata tha.',
        },
        {
          english: 'Every time a company advertised an opening, two hundred other applicants had the exact same basic resume.',
          romanUrdu: 'Jab bhi koi company khali jagah nikalti, do sau doosre logon ka bhi bilkul wahi aam CV hota tha.',
        },
        {
          english: 'Being "willing to do anything" ironically made him look replaceable to every employer.',
          romanUrdu: '"Kuch bhi karne ko tayyar" hone ki wajah se woh har malik ko aasani se badla ja sakne wala lagta tha.',
          note: 'replaceable = jiski jagah koi aur aasani se aa sake',
        },
      ],
      [
        {
          english: 'One weekend, he noticed how clumsily his small office tracked unpaid customer invoices.',
          romanUrdu: 'Ek weekend usne dekha ke uska chhota office gahakon ke baqaya bill kitne be-tarteeb tareeqe se likhta hai.',
        },
        {
          english: 'Over two months of late nights, Salman mastered automated invoice tracking and polite English payment-reminder emails.',
          romanUrdu: 'Do mahine raaton ko jaag kar Salman ne automated bill tracking aur shaista English reminder emails likhna seekh liya.',
        },
        {
          english: 'When he demonstrated how his system recovered overdue money thirty percent faster, another logistics firm hired him at double his old salary.',
          romanUrdu: 'Jab usne dikhaya ke uska nizam ruka hua paisa tees fisad tez wapas laata hai to ek doosri company ne dugni tankhwah par rakh liya.',
        },
      ],
      [
        {
          english: 'General workers compete on availability, while skilled specialists earn on measurable problems they solve.',
          romanUrdu: 'Aam mulazim waqt bechte hain, jabke mahir log kisi bade masle ke hal ki qeemat lete hain.',
        },
      ],
    ],
    'Koi ek aisa pakka hunar seekhein jo kisi karobar ka paisa bachaye ya kamai badhaye — aapki qeemat khud badh jayegi.'
  ),

  makeStoryPage(
    12,
    'Solve an Everyday Annoyance',
    'Rozmarra Ki Ek Chhoti Takleef Hal Karein Aur Business Banayein',
    'Business & Money',
    4,
    [
      [
        {
          english: 'Many people wait for a billion-dollar invention before starting a business, so they never start at all.',
          romanUrdu: 'Bahut se log karobar shuru karne se pehle kisi anokhi ejaad ka intezaar karte rehte hain aur kabhi shuru nahi kar pate.',
        },
        {
          english: 'Nadia simply noticed that elderly residents in her apartment building struggled to carry heavy grocery bags up three flights of stairs.',
          romanUrdu: 'Nadia ne bas itna dekha ke uski building ke buzurg logon ko bhaari sauda teen manzilon tak upar le jaane mein mushkil hoti hai.',
        },
        {
          english: 'During summer heat, several families also worried about sending children out alone for fresh milk and bread.',
          romanUrdu: 'Garmi ki dhoop mein kai khandan bachon ko akele doodh aur double roti laane bhejne se bhi darte the.',
        },
      ],
      [
        {
          english: 'She printed fifty simple flyers offering morning grocery delivery between seven and nine o’clock for a small weekly fee.',
          romanUrdu: 'Usne pachas saade parchy chhapwaye jin mein subah saat se nau baje tak thodi si haftawar fees par sauda ghar pahunchane ki peshkash thi.',
        },
        {
          english: 'Within three weeks, twenty-two apartments subscribed, and she hired two dependable college students on bicycles.',
          romanUrdu: 'Teen hafte mein baees flats ne service lagwa li aur usne cycle wale do bharosemand college students ko kaam par rakh liya.',
        },
        {
          english: 'Great businesses rarely invent new desires; they simply remove daily friction reliably.',
          romanUrdu: 'Bade karobar shayad hi koi nayi khwahish banate hain; woh bas roz ki mushkil ko bharose ke saath door karte hain.',
          note: 'friction = rozana ka jhanjhat / rukawat',
        },
      ],
    ],
    'Badi ejaad ka intezaar chhodein; apne mohalle ya shehar ki ek rozana mushkil ko aasan banana shuru karein.'
  ),

  makeStoryPage(
    13,
    'Stop Trading Every Hour Forever',
    'Hamesha Sirf Apne Ghante Bechne Se Bahar Niklein',
    'Rich & Poor Mindset',
    4,
    [
      [
        {
          english: 'Kamran was the hardest-working house painter in his district, working from dawn until dusk six days a week.',
          romanUrdu: 'Kamran apne ilaqe ka sabse mehnati rang-saz tha jo hafte mein chhe din subah se shaam tak kaam karta tha.',
        },
        {
          english: 'Whenever he caught the flu for five days, his family’s income instantly dropped to zero.',
          romanUrdu: 'Jab bhi usay paanch din ke liye bukhar hota, uske ghar ki aamdani fauran sifar ho jati thi.',
        },
        {
          english: 'He realized that no matter how fast he swung a brush, one human only has twenty-four hours in a day.',
          romanUrdu: 'Usay ehsaas hua ke woh kitni hi tezi se brush chalaye, ek insaan ke paas din mein sirf chaubis ghante hote hain.',
        },
      ],
      [
        {
          english: 'Instead of working alone forever, Kamran trained two young apprentices carefully in neat edges, clean floors, and polite behavior.',
          romanUrdu: 'Hamesha akele kaam karne ke bajaye Kamran ne do naujawan shagirdon ko saaf kaam aur tameezdari ki mukammal tarbiyat di.',
          note: 'apprentice = shagird / kaam seekhne wala',
        },
        {
          english: 'Within a year, Kamran spent half his time inspecting quality, giving clear quotes in English and Urdu, and meeting builders.',
          romanUrdu: 'Ek saal mein Kamran apna aadha waqt kaam ka mayar check karne, saaf hisab dene aur builders se milne mein lagane laga.',
        },
        {
          english: 'His income grew three times while his body stopped breaking down from nonstop climbing.',
          romanUrdu: 'Uski kamai teen guna badh gayi aur musalsal seedhiyon par chadhne se jism tootna bhi band ho gaya.',
        },
      ],
    ],
    'Asli taraqqi tab shuru hoti hai jab aap apna hunar doosron ko sikhate hain aur aik team ya nizam banate hain.'
  ),

  makeStoryPage(
    14,
    'The Quiet Power of Compounding Habits',
    'Chhoti Rozana Aadat Jo Saal Bhar Mein Kamaal Karti Hai',
    'Rich & Poor Mindset',
    4,
    [
      [
        {
          english: 'Most beginners want dramatic transformation in seven days, so they study three hours on Monday and quit by Thursday.',
          romanUrdu: 'Zyada tar naye log saat din mein bada badlao chahte hain, isliye Peer ko teen ghante padhte hain aur Jumerat tak chhod dete hain.',
        },
        {
          english: 'Asif took the opposite path when he decided to become fluent in spoken English and personal finance.',
          romanUrdu: 'Asif ne bilkul ulta rasta chuna jab usne rawan English aur maali samajh seekhne ka irada kiya.',
        },
        {
          english: 'He promised himself twenty focused minutes every single morning before checking any social media.',
          romanUrdu: 'Usne khud se waada kiya ke har subah social media dekhne se pehle sirf bees minute poori tawajjoh se seekhega.',
        },
      ],
      [
        {
          english: 'For the first three weeks, he felt almost no change at all and wondered if twenty minutes was too small.',
          romanUrdu: 'Pehle teen hafte usay taqreeban koi farq mehsoos nahi hua aur laga ke bees minute shayad bahut kam hain.',
        },
        {
          english: 'Yet after three hundred days, he had absorbed over fifteen hundred words, mastered polite business calls, and read twenty full stories.',
          romanUrdu: 'Lekin teen sau din baad usne pandrah sau se zyada lafz seekh liye the, karobari calls par maharat hasil kar li thi aur bees poori kahaniyan padh li thin.',
        },
        {
          english: 'Daily consistency looks invisible for weeks, then suddenly looks like talent to everyone else.',
          romanUrdu: 'Rozana ki pabandi kai hafton tak nazar nahi aati, phir achanak doosron ko woh khudrat ka hunar lagne lagti hai.',
        },
      ],
    ],
    'Ek din ki badi mehnat se zyada taqatwar har din ke bees paband minute hote hain.'
  ),

  makeStoryPage(
    15,
    'Grow at the Speed of Your Systems',
    'Bina Tayyari Ke Bada Karobar Phailane Ka Khatra',
    'Business & Money',
    4,
    [
      [
        {
          english: 'After one wildly busy summer selling fresh mango smoothies, Hassan rushed to open four branches at once.',
          romanUrdu: 'Taaza aam ke shake bech kar ek behad masroof garmi guzarne ke baad Hassan ne jald-bazi mein ek saath chaar shakhein khol lin.',
        },
        {
          english: 'He had never written down exact recipes, cash-closing checklists, or hygiene standards for new staff.',
          romanUrdu: 'Usne naye staff ke liye kabhi pakki recipe, shaam ka hisab likhne ka tareeqa ya safai ke usool nahi likhe the.',
        },
        {
          english: 'Within sixty days, every branch tasted different, milk spoiled silently, and angry reviews flooded online.',
          romanUrdu: 'Saath din ke andar har shakh ka zaiqa alag tha, doodh kharab hone laga aur internet par naraz tabsare bhar gaye.',
        },
      ],
      [
        {
          english: 'Hassan closed three locations, kept only his original shop, and spent four months documenting every step clearly.',
          romanUrdu: 'Hassan ne teen dukanein band kin, sirf apni pehli dukaan rakhi aur chaar mahine har qadam ko saaf likhne mein lagaye.',
          note: 'documenting = har usool ko likh kar mehfooz karna',
        },
        {
          english: 'Only when a new worker could deliver the exact same drink without Hassan standing beside him did he open branch number two.',
          romanUrdu: 'Sirf tab jab ek naya larka Hassan ki maujoodgi ke baghair bilkul wahi drink banane laga, tab usne doosri shakh kholi.',
        },
      ],
    ],
    'Pehle ek dukaan ya kaam ka mukammal nizam banayein; phir doosri shakh kholein.'
  ),

  makeStoryPage(
    16,
    'From One Laptop to a Trusted Agency',
    'Ek Laptop Se Bharosemand Digital Karobar Tak Ka Safar',
    'Business & Money',
    4,
    [
      [
        {
          english: 'Ayesha learned basic web layout and clear client communication while sitting at her family dining table.',
          romanUrdu: 'Ayesha ne apne ghar ki khane ki mez par baith kar bunyadi web design aur clients se saaf baat karna seekha.',
        },
        {
          english: 'Her first overseas project paid only fifty dollars, yet she treated that small client like a Fortune 500 company.',
          romanUrdu: 'Uske pehle bairooni project se sirf pachas dollar mile, phir bhi usne us chhote client ko kisi badi company jaisi ahmiyat di.',
        },
        {
          english: 'She sent clear progress summaries every evening in simple, polite English so the client never had to guess.',
          romanUrdu: 'Woh har shaam saadah aur shaista English mein kaam ki report bhejti taake client ko kabhi andaza na lagana pade.',
        },
      ],
      [
        {
          english: 'Impressed by her reliability, that single client referred three friends who needed websites for their clinics.',
          romanUrdu: 'Uski zimmedari se mutassir ho kar usi ek client ne apne teen dostoon ko bheja jinhein apne clinic ke liye website chahiye thi.',
          note: 'referred = doosron ko aapka naam batana',
        },
        {
          english: 'Soon Ayesha could not handle everything alone, so she teamed up with a skilled writer and a reliable developer.',
          romanUrdu: 'Jald hi Ayesha akeli sab kaam nahi sambhal saki, isliye usne ek acche likhari aur developer ko saath mila liya.',
        },
        {
          english: 'Communication skill turned technical work into recurring contracts.',
          romanUrdu: 'Baat-cheet ke hunar ne aam technical kaam ko baar-baar milne wale contracts mein badal diya.',
        },
      ],
    ],
    'Freelancing mein technical kaam sirf aadha hissa hai; baqi aadha hissa aapki saaf aur bharosemand baat-cheet hai.'
  ),

  makeStoryPage(
    17,
    'Serve When Others Disappear',
    'Mushkil Waqt Mein Sabse Zyada Bharosa Banta Hai',
    'Business & Money',
    4,
    [
      [
        {
          english: 'During a heavy monsoon week, power outages and flooded roads caused most courier riders to switch off their phones.',
          romanUrdu: 'Tez barishon ke ek hafte mein bijli band hone aur sadkon par paani bharne se zyada tar riders ne phone band kar diye.',
        },
        {
          english: 'Medical suppliers panicked because urgent clinic parcels sat undelivered across the city.',
          romanUrdu: 'Dawaiyon wale pareshan ho gaye kyunki clinics ke zaroori parcels poore shehar mein ruke pade the.',
        },
        {
          english: 'Raza bought waterproof bags, called his regular clients proactively, and delivered critical packages slightly later with full updates.',
          romanUrdu: 'Raza ne waterproof bags khareede, khud aage badh kar apne clients ko phone kiya aur thodi takheer ke bawajood tamam zaroori parcels pahuncha diye.',
          note: 'proactively = kisi ke poochne se pehle khud qadam uthana',
        },
      ],
      [
        {
          english: 'When the sun returned next week, three major clinics dropped their old delivery agencies and signed exclusively with Raza.',
          romanUrdu: 'Agle hafte jab dhoop nikli to teen bade clinics ne purani companiyan chhod kar sirf Raza ke saath contract kar liya.',
        },
        {
          english: 'Anyone looks reliable on sunny days; true reputation is forged when conditions turn difficult.',
          romanUrdu: 'Aasaan dinon mein har koi accha lagta hai; asli naam tab banta hai jab halaat mushkil hon.',
        },
      ],
    ],
    'Jab mushkil waqt mein sab ghaib ho jayein, tab aapka saath nibhana aapko sabse aage le aata hai.'
  ),

  makeStoryPage(
    18,
    'Wealth Is Built Quietly',
    'Asli Daulat Shor Machaye Baghair Banti Hai',
    'Rich & Poor Mindset',
    4,
    [
      [
        {
          english: 'In every neighborhood, there is usually someone who drives a modest car, wears simple clothes, and avoids loud bragging.',
          romanUrdu: 'Har mohalle mein aksar koi aisa shakhs hota hai jo saadi gaadi chalata hai, saade kapde pehanta hai aur badi baatein nahi karta.',
        },
        {
          english: 'Haji Jameel ran two small hardware shops for twenty-five years without ever chasing expensive status symbols.',
          romanUrdu: 'Haji Jameel ne pachees saal tak hardware ki do chhoti dukanein chalayin aur kabhi mehangay dikhaway ke peeche nahi bhaage.',
        },
        {
          english: 'When younger shopkeepers mocked his old wristwatch, he laughed warmly and offered them tea.',
          romanUrdu: 'Jab naye dukandar unki purani ghadi par haste to woh khush-ikhlaqi se hans kar unhein chai pilate.',
        },
      ],
      [
        {
          english: 'Unknown to everyone, every extra rupee from his shops bought small rental rooms and debt-free land over two decades.',
          romanUrdu: 'Sab se chhup kar unki dukaan ke har bache hue rupaye ne bees saal mein kiraye ke kamre aur qarz se paak zameen khareed li.',
        },
        {
          english: 'Real wealth is not the luxury car parked outside your house; real wealth is the quiet freedom to say no to work you hate.',
          romanUrdu: 'Asli daulat woh mehangi gaadi nahi jo ghar ke bahar khadi ho; asli daulat yeh azaadi hai ke aap na-pasand kaam ko inkaar kar sakein.',
        },
      ],
    ],
    'Logo ko dikhane ke liye ameer dikhne ki koshish mat karein; khamoshi se apni bunyad mazboot karein.'
  ),
];
