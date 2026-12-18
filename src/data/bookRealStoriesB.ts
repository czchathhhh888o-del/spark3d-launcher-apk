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

export const BOOK_REAL_STORIES_B: BookPageData[] = [
  makeStoryPage(
    19,
    'Listen First, Speak Second',
    'Bolne Se Pehle Samajhdari Se Sunne Ki Taqat',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'Saad walked into his first major corporate sales meeting armed with a thirty-slide presentation and endless talking points.',
          romanUrdu: 'Saad apni pehli badi corporate meeting mein tees slides aur beshumar baatein le kar dakhil hua.',
        },
        {
          english: 'He talked rapidly for twenty straight minutes without pausing to ask a single question about the buyer’s problem.',
          romanUrdu: 'Woh lagatar bees minute tez bolta raha aur khareedar ke masle ke baare mein ek sawal bhi nahi poocha.',
        },
        {
          english: 'The director thanked him politely, closed the folder, and never returned his follow-up messages.',
          romanUrdu: 'Director ne tameez se shukriya ada kiya, file band ki aur phir kabhi uske message ka jawab nahi diya.',
        },
      ],
      [
        {
          english: 'His senior mentor pulled him aside afterward and asked, "Why did you try to prescribe medicine before asking where it hurts?"',
          romanUrdu: 'Uske senior ustad ne baad mein alag bula kar poocha, "Dard kahan hai yeh pooche baghair tumne dawai kyun likh di?"',
          note: 'prescribe = tajweez karna / dawai likhna',
        },
        {
          english: 'At the very next client meeting, Saad left his laptop shut for the first ten minutes.',
          romanUrdu: 'Agli hi meeting mein Saad ne pehle das minute apna laptop band rakha.',
        },
        {
          english: 'He simply asked, "What is currently slowing your team down the most?" and listened while taking short notes.',
          romanUrdu: 'Usne bas itna poocha, "Is waqt aapki team ko sabse zyada kya cheez rok rahi hai?" aur chhote notes lete hue ghaur se suna.',
        },
      ],
      [
        {
          english: 'When the client finished explaining, Saad answered using the exact words the client had just used.',
          romanUrdu: 'Jab client ki baat poori hui to Saad ne bilkul wahi lafz istemal karke jawab diya jo client ne abhi bole the.',
        },
        {
          english: 'That day he signed the biggest contract of his career by talking half as much as usual.',
          romanUrdu: 'Us din usne aam dino se aadha bol kar apne career ka sabse bada contract hasil kiya.',
        },
      ],
    ],
    'Achhe communicator banne ka raaz tez bolna nahi, balki ghaur se sun kar sahi sawal poochna hai.'
  ),

  makeStoryPage(
    20,
    'Calm Voice, Strong Boundaries',
    'Naraz Client Ko Pursukoon Aawaz Se Sambhalna',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'One Tuesday morning, a frustrated customer stormed into Usman’s service desk shouting about a delayed shipment.',
          romanUrdu: 'Ek Mangal ki subah ek pareshan gahak dair se aane wale saman par chillata hua Usman ke desk par aaya.',
        },
        {
          english: 'A junior clerk started arguing back defensively, which instantly made the customer’s voice grow even louder.',
          romanUrdu: 'Ek naye clerk ne palat kar behas shuru kar di jis se gahak ki aawaz aur bhi tez ho gayi.',
        },
        {
          english: 'When both sides raise their voices, nobody hears solutions; everyone only defends their ego.',
          romanUrdu: 'Jab dono taraf se aawaz oonchi ho to hal kisi ko sunai nahi deta; har koi bas apni ana bachata hai.',
          note: 'ego = ana / zidd',
        },
      ],
      [
        {
          english: 'Usman stepped forward calmly, lowered his own volume, and said, "Sir, you are right to be upset. Please have a seat so I can fix this today."',
          romanUrdu: 'Usman sukoon se aage badha, apni aawaz dheemi rakhi aur bola, "Sir, aapka naraz hona banta hai. Meharbani karke baithein taake main aaj hi isay theek karoon."',
        },
        {
          english: 'Lowering his voice forced the angry visitor to quiet down just to hear Usman clearly.',
          romanUrdu: 'Aawaz dheemi karne se naraz mehmaan ko sirf baat sunne ke liye khud hi shant hona pada.',
        },
        {
          english: 'Within five minutes, Usman checked the tracking record, arranged same-day courier dispatch, and waived the extra fee.',
          romanUrdu: 'Paanch minute mein Usman ne record check kiya, usi din courier bhejne ka bandobast kiya aur izafi fees maaf kar di.',
        },
      ],
      [
        {
          english: 'Before leaving, the same man apologized for shouting and shook Usman’s hand warmly.',
          romanUrdu: 'Jaane se pehle usi shakhs ne chillane par maafi maangi aur Usman se garmjoshi se haath milaya.',
        },
      ],
    ],
    'Jab samne wala gusse mein ho to aapki dheemi aur madadgar aawaz poora mahaul thanda kar deti hai.'
  ),

  makeStoryPage(
    21,
    'Remembering Names Opens Doors',
    'Logon Ke Naam Aur Chhoti Baatein Yaad Rakhne Ka Jaadu',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'Whenever Yasir visited any office building, he never rushed past the reception desk or security guard without making eye contact.',
          romanUrdu: 'Yasir jab bhi kisi office ki imarat mein jata, kabhi reception ya guard ke paas se aankh milaye baghair tez nahi guzarta tha.',
        },
        {
          english: 'He asked for people’s names once, repeated them naturally during conversation, and wrote a quick memory note on his phone afterward.',
          romanUrdu: 'Woh logon ka naam ek baar poochta, baat mein pyar se dohrata aur baad mein phone par chhota sa note likh leta.',
        },
        {
          english: 'To most people, the sweetest sound in any language is their own name spoken with genuine respect.',
          romanUrdu: 'Zyada tar logon ke liye kisi bhi zabaan ki sabse meethi aawaz unka apna naam hoti hai jab izzat se liya jaye.',
        },
      ],
      [
        {
          english: 'Six months later, Yasir needed an urgent appointment with a busy procurement director who rejected cold callers every day.',
          romanUrdu: 'Chhe mahine baad Yasir ko ek masroof director se zaroori mulaqat chahiye thi jo roz anjaan callers ko mana kar deta tha.',
        },
        {
          english: 'Because Yasir greeted the front-desk coordinator by name and asked how her daughter’s school exams went, she personally walked his proposal onto the director’s desk.',
          romanUrdu: 'Kyunki Yasir ne reception wali se uske naam se salam kiya aur uski beti ke imtehanon ka poocha, woh khud uski file director ki mez par rakh aayi.',
          note: 'proposal = karobari tajweez',
        },
      ],
    ],
    'Har chhote bade insaan ko naam aur izzat se bulayein; yahi aadat aapke liye band darwaze kholti hai.'
  ),

  makeStoryPage(
    22,
    'Say No With a Smart Alternative',
    'Behtar Mutabadil Ke Saath Shaista Inkaar Kaise Karein',
    'Leadership & Career',
    4,
    [
      [
        {
          english: 'In many workplaces, people say yes to impossible deadlines out of fear, then deliver sloppy work three days late.',
          romanUrdu: 'Bahut se daftaron mein log dar ki wajah se namumkin waqt par haan keh dete hain, aur phir teen din dair se kharab kaam dete hain.',
          note: 'sloppy = be-tarteeb / laparwah',
        },
        {
          english: 'Others say a flat "No, I cannot do it," which makes them sound unhelpful and rigid.',
          romanUrdu: 'Doosre seedha bol dete hain "Nahi, main nahi kar sakta," jis se woh ziddi aur madad na karne wale lagte hain.',
        },
      ],
      [
        {
          english: 'When Hina’s manager asked at four o’clock for a full quarterly audit report before five, she smiled and offered options.',
          romanUrdu: 'Jab Hina ke manager ne chaar baje paanch baje se pehle poori seh-mahi report maangi to usne muskura kar do raste diye.',
        },
        {
          english: 'She said, "I can give you the top-five summary numbers by five o’clock today, or the complete tested report by ten tomorrow morning. Which helps your meeting more?"',
          romanUrdu: 'Usne kaha, "Main aapko aaj paanch baje tak ahem khulasa de sakti hoon, ya kal subah das baje mukammal check shuda report. Aapki meeting ke liye kya behtar hai?"',
        },
        {
          english: 'Her manager felt respected, chose the morning option, and praised her clarity.',
          romanUrdu: 'Manager ko izzat mehsoos hui, usne subah wala waqt chuna aur Hina ki saaf-goi ki tareef ki.',
        },
      ],
    ],
    'Seedha "Nahi" kehne ke bajaye hamesha aik behtar waqt ya hal ka option samne rakhein.'
  ),

  makeStoryPage(
    23,
    'Ask for a Raise With Proof, Not Emotion',
    'Bina Gidgidaye Saboot Ke Saath Tankhwah Badhwane Ka Tareeqa',
    'Leadership & Career',
    4,
    [
      [
        {
          english: 'Most employees ask for higher pay by talking about their rent, grocery bills, and personal expenses.',
          romanUrdu: 'Zyada tar mulazim tankhwah badhwane ke liye apne ghar ke kiraye, rashan aur zaati kharchon ki baat karte hain.',
        },
        {
          english: 'While bosses may feel sympathy, businesses pay more for added results, not rising household bills.',
          romanUrdu: 'Malik ko hamdardi zaroor ho sakti hai, magar companiyan ghar ke bill dekh kar nahi, balki kaam ke nateejon par paisa badhati hain.',
        },
      ],
      [
        {
          english: 'Before requesting a salary review, Daniyal spent three months tracking every measurable improvement he created.',
          romanUrdu: 'Tankhwah badhwane se pehle Daniyal ne teen mahine apni har behtari ka pakka hisab jama kiya.',
        },
        {
          english: 'He wrote a clean one-page note showing how he reduced shipping errors by forty percent and trained two junior teammates.',
          romanUrdu: 'Usne ek saaf safhe par likha ke usne delivery ki galatiyan chalis fisad kam kin aur do naye saathiyon ko kaam sikhaya.',
        },
        {
          english: 'In the meeting, he spoke calmly: "Based on the cost savings and extra responsibility I now carry, I would like to discuss adjusting my pay to fifty-five thousand."',
          romanUrdu: 'Meeting mein usne sukoon se kaha, "Jitni bachat aur izafi zimmedari ab mere paas hai, uski bunyad par main apni tankhwah pachpan hazaar karne par baat karna chahta hoon."',
        },
        {
          english: 'Within forty-eight hours, management approved the full increase.',
          romanUrdu: 'Adtalis ghante ke andar intizamiya ne poora izafa manzoor kar liya.',
        },
      ],
    ],
    'Apni zaroorat ki bheek mat maangein; apne kaam ka saboot aur munafa dikha kar haq ke saath baat karein.'
  ),

  makeStoryPage(
    24,
    'The Three-Sentence Business Message',
    'Chhoti Aur Asardaar Karobari Email Aur Message Likhna',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'Busy clients and managers rarely finish reading long paragraphs full of excuses and extra words.',
          romanUrdu: 'Masroof clients aur managers shayad hi bahano aur faltu lafzon se bhare lambe messages pooray padhte hain.',
        },
        {
          english: 'Farah learned a golden rule for professional emails and WhatsApp updates: Context, Action, and Next Step.',
          romanUrdu: 'Farah ne emails aur WhatsApp updates ke liye ek sunehri usool seekha: Mauzu, Asal Baat, aur Agla Qadam.',
        },
      ],
      [
        {
          english: 'Instead of writing twenty confusing lines, she wrote: "Hello Mr. David, we completed the product photos ahead of schedule."',
          romanUrdu: 'Bees uljhe hue jumle likhne ke bajaye usne likha: "Salam Mr. David, humne waqt se pehle tasweerein mukammal kar li hain."',
        },
        {
          english: 'Second sentence: "You can preview all twelve images in the shared folder linked below."',
          romanUrdu: 'Doosra jumla: "Aap neeche diye gaye folder link mein tamam barah tasweerein dekh sakte hain."',
        },
        {
          english: 'Third sentence: "Please let me know by Thursday if you want any color edits before final export."',
          romanUrdu: 'Teesra jumla: "Meharbani karke Jumerat tak bata dein agar aakhri file se pehle kisi rang mein badlao chahiye."',
        },
        {
          english: 'Clients loved how easy she was to work with because every message respected their time.',
          romanUrdu: 'Clients ko uske saath kaam karna behad pasand tha kyunki uska har message unke waqt ki izzat karta tha.',
        },
      ],
    ],
    'Karobari likhawat mein chhota, saaf aur seedha likhna sabse badi professional khubi hai.'
  ),

  makeStoryPage(
    25,
    'Sell Outcomes, Not Features',
    'Cheez Ki Khasosiyat Nahi, Gahak Ka Faida Bechein',
    'Business & Money',
    4,
    [
      [
        {
          english: 'When an amateur salesperson sells an air conditioner, they list technical motor numbers and copper pipe weights.',
          romanUrdu: 'Jab ek naya salesman AC bechta hai to woh motor ke number aur tambe ke pipe ka wazan ginwata rehta hai.',
        },
        {
          english: 'A master communicator talks about silent nights for tired parents and forty percent lower electricity bills in July.',
          romanUrdu: 'Ek mahir baat karne wala thake hue walidain ki pur-sukoon neend aur July mein chalis fisad kam bijli ke bill ki baat karta hai.',
        },
      ],
      [
        {
          english: 'Nobody truly wants to buy a drill bit; they want a clean hole in their wall to hang a family picture.',
          romanUrdu: 'Koi bhi asal mein drill machine nahi khareedna chahta; woh deewar mein saaf surakh chahta hai taake ghar ki tasweer laga sake.',
        },
        {
          english: 'Speak directly to the relief, speed, comfort, or profit your listener walks away with, and persuasion feels effortless.',
          romanUrdu: 'Seedha us aaram, tezi ya munafe ki baat karein jo samne wale ko milega, aur qail karna bilkul aasan ho jata hai.',
          note: 'persuasion = kisi ko pyar se apni baat par razi karna',
        },
      ],
    ],
    'Log cheezon ke purze nahi khareedte; woh apni zindagi ki aasani aur sukoon khareedte hain.'
  ),

  makeStoryPage(
    26,
    'First Ten Seconds in Any Room',
    'Kamre Mein Dakhil Hote Waqt Pehle Das Second Ka Asar',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'Before you pronounce your very first English word in a job interview, your posture has already introduced you.',
          romanUrdu: 'Interview mein pehla English lafz bolne se pehle hi aapke khade hone aur baithne ka andaaz aapka taaruf kara deta hai.',
        },
        {
          english: 'Slumped shoulders, crossed arms, and rushed breathing signal fear even when your answers are smart.',
          romanUrdu: 'Jhuke hue kandhe, bandhe hue haath aur tez saans khauf dikhate hain chahe aapke jawab kitne hi achhe hon.',
        },
      ],
      [
        {
          english: 'Coach Tariq taught his students three physical habits before entering any office: pull shoulders back, relax hands open, and pause two full seconds before speaking.',
          romanUrdu: 'Coach Tariq ne shagirdon ko kisi bhi daftar mein jaane se pehle teen aadatein sikhaayin: kandhe seedhe karein, haath khule aur narm rakhein, aur bolne se pehle do second thehrein.',
        },
        {
          english: 'Speaking twenty percent slower immediately makes your English accent clearer and gives your brain time to choose clean words.',
          romanUrdu: 'Bees fisad aahista bolne se aapki English aawaz fauran saaf ho jati hai aur dimagh ko sahi lafz chunne ka waqt mil jata hai.',
        },
      ],
    ],
    'Tez bolna rawani nahi hai; aahista, seedhe kandhon aur muskurahat ke saath saaf bolna asli etemaad hai.'
  ),

  makeStoryPage(
    27,
    'Own a Mistake Early',
    'Galati Chhupane Ke Bajaye Waqt Par Qabool Karna',
    'Leadership & Career',
    4,
    [
      [
        {
          english: 'While preparing a major print catalog, Samir accidentally approved an outdated phone number on five hundred brochures.',
          romanUrdu: 'Ek bada catalog chhapwate waqt Samir se galti se paanch sau kitabon par purana phone number manzoor ho gaya.',
        },
        {
          english: 'His first instinct was to stay quiet and hope the client might not notice until next month.',
          romanUrdu: 'Pehle uska dil chaha ke chup rahe aur umeed kare ke shayad client agle mahine tak na dekhe.',
        },
      ],
      [
        {
          english: 'Instead, Samir called the client immediately, admitted his oversight openly, and paid out of his own pocket to reprint corrected stickers that same afternoon.',
          romanUrdu: 'Magar Samir ne fauran client ko phone kiya, apni galti khule dil se maani aur apni jeb se usi dopahar sahi stickers chhapwa diye.',
          note: 'oversight = anjane mein hui bhool',
        },
        {
          english: 'Covering up small errors destroys trust forever, while owning them with a ready fix proves rare character.',
          romanUrdu: 'Chhoti galatiyan chhupane se bharosa hamesha ke liye toot jata hai, jabke hal ke saath maafi maangna aapka kirdar buland karta hai.',
        },
      ],
    ],
    'Galati ho jaye to bahana mat banayein; khud bata kar uska hal pesh karein — log aap par aur zyada bharosa karenge.'
  ),

  makeStoryPage(
    28,
    'Disagreeing With Respect',
    'Bade Afsar Ya Client Se Adab Se Ikhtilaf Kaise Karein',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'When an owner proposes a risky plan, weak employees stay silent and watch the company lose money.',
          romanUrdu: 'Jab malik koi khatarnak mansooba bataye to kamzor mulazim chup rehte hain aur company ka nuqsan hote dekhte hain.',
        },
        {
          english: 'Rude employees interrupt publicly and say, "That idea makes no sense," turning helpful feedback into a personal fight.',
          romanUrdu: 'Badtameez log sab ke samne tok kar kehte hain, "Yeh idea bekaar hai," jis se achha mashwara zaati jhagda ban jata hai.',
        },
      ],
      [
        {
          english: 'Use a respectful bridge instead: "I see why you like this approach, and may I share one concern about our delivery timeline?"',
          romanUrdu: 'Iske bajaye yeh adab wala jumla bolein: "Main samajhta hoon aapko yeh tareeqa kyun pasand hai, kya main delivery waqt par ek khadsha share kar sakta hoon?"',
        },
        {
          english: 'By honoring their intention first and speaking privately when possible, leaders actually listen to your warning.',
          romanUrdu: 'Pehle unke irade ki izzat karne aur ho sake to alag mein baat karne se bade log aapki baat dhyan se sunte hain.',
        },
      ],
    ],
    'Ikhtilaf karne ka hunar yeh hai ke aap samne wale ki izzat barqarar rakhte hue apni baat keh dein.'
  ),

  makeStoryPage(
    29,
    'Turning Small Talk Into Opportunity',
    'Ajnabi Logon Se Aasan Guftagu Se Bade Mauqe Banana',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'At trade exhibitions, most people stare at their mobile screens because starting a conversation with a stranger feels awkward.',
          romanUrdu: 'Karobari numayishon mein zyada tar log apne phone ghoorte rehte hain kyunki ajnabi se baat shuru karna ajeeb lagta hai.',
        },
        {
          english: 'Bilal simply stood near the tea counter, smiled, and asked an easy open question: "What brought you to this event today?"',
          romanUrdu: 'Bilal bas chai ke counter ke paas khada hota, muskurata aur ek aasan sawal poochta: "Aaj aap is taqreeb mein kis silsile mein aaye hain?"',
        },
      ],
      [
        {
          english: 'People love talking about their work when someone genuinely seems curious instead of trying to pitch something immediately.',
          romanUrdu: 'Logon ko apne kaam ke baare mein batana achha lagta hai jab samne wala kuch bechne ke bajaye dilchaspi se sun raha ho.',
        },
        {
          english: 'That casual five-minute chat over green tea led Bilal to a warehouse supplier who cut his shipping costs by eighteen percent.',
          romanUrdu: 'Sabz chai par hui us paanch minute ki aam guftagu ne Bilal ko aise supplier se milaya jisne uska kharch atharah fisad kam kar diya.',
        },
      ],
    ],
    'Chhoti muskurahat aur ek saadah sawal aksar aapki zindagi ke sabse bade karobari raaste khol deta hai.'
  ),

  makeStoryPage(
    30,
    'The Pause That Wins Negotiations',
    'Qeemat Tay Karte Waqt Khamosh Rehne Ka Fun',
    'Business & Money',
    4,
    [
      [
        {
          english: 'When beginners state their price to a client, nervous silence often scares them into lowering their fee before the client even responds.',
          romanUrdu: 'Jab naye log client ko apni qeemat batate hain to ghabrahat ki khamoshi se dar kar woh jawab aane se pehle hi qeemat kam kar dete hain.',
        },
        {
          english: 'A client asks, "How much do you charge?" and the nervous freelancer says, "Thirty thousand... or twenty-two if that feels too high."',
          romanUrdu: 'Client poochta hai, "Kitne paise loge?" aur ghabraya hua freelancer kehta hai, "Tees hazaar... ya agar zyada lage to baees de dein."',
        },
      ],
      [
        {
          english: 'Experienced negotiators state their fair number clearly, smile warmly, and stay completely silent until the other person speaks.',
          romanUrdu: 'Tajurbekar log apni munasib qeemat saaf batate hain, pyar se muskurate hain aur bilkul chup rehte hain jab tak samne wala na bole.',
        },
        {
          english: 'That calm five-second silence signals confidence that your work is truly worth every rupee.',
          romanUrdu: 'Paanch second ki woh pur-sukoon khamoshi dikhati hai ke aapka kaam waqai har rupaye ke qabil hai.',
        },
      ],
    ],
    'Apni jaiz qeemat batane ke baad khud hi kam mat karein; sukoon se khamosh reh kar samne wale ka jawab sunein.'
  ),

  makeStoryPage(
    31,
    'Lead by Asking Smart Questions',
    'Sab Kuch Jaanne Ka Dikhawa Kiye Baghair Leadership Karna',
    'Leadership & Career',
    4,
    [
      [
        {
          english: 'Young supervisors often think being the boss means having an instant answer for every technical question.',
          romanUrdu: 'Naye nigran aksar samajhte hain ke boss hone ka matlab har technical sawal ka fauran jawab dena hai.',
        },
        {
          english: 'Pretending to know everything makes skilled technicians lose respect quickly and hide real issues.',
          romanUrdu: 'Har cheez jaanne ka natak karne se mahir karigar izzat karna chhod dete hain aur asli masle chhupane lagte hain.',
        },
      ],
      [
        {
          english: 'Great leaders say openly, "You know this machine better than I do — what do you think caused the delay, and what tools do you need to prevent it?"',
          romanUrdu: 'Bade leader khul kar kehte hain, "Aap is machine ko mujh se behtar samajhte hain — aapke khayal mein der kyun hui aur isay rokne ke liye kya chahiye?"',
        },
        {
          english: 'People work twice as hard for a leader who respects their minds and removes obstacles for them.',
          romanUrdu: 'Log us leader ke liye dugni mehnat karte hain jo unki aqal ki izzat kare aur unke raste ki rukawatein hataye.',
        },
      ],
    ],
    'Asli leader sabse hoshiyar dikhne ki koshish nahi karta; woh apni team ke behtareen khayalat bahar laata hai.'
  ),

  makeStoryPage(
    32,
    'Follow Up Without Sounding Desperate',
    'Bina Majboori Dikhaye Client Se Dobara Raabta Kaise Karein',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'Many deals are lost not because the buyer disliked your offer, but simply because busy people forget.',
          romanUrdu: 'Bahut se saude isliye nahi toot-te ke gahak ko aapki baat na-pasand thi, balki masroof log bas bhool jate hain.',
        },
        {
          english: 'Writing "Sir please reply, I am waiting" sounds weak and puts uncomfortable guilt on the buyer.',
          romanUrdu: '"Sir jawab dein main intezaar kar raha hoon" likhna kamzor lagta hai aur samne wale par bojh daalta hai.',
        },
      ],
      [
        {
          english: 'Instead, follow up by bringing fresh usefulness: "Hi Nadia, I put together a two-minute sample idea for your Ramadan campaign — let me know if you’d like me to walk you through it Thursday."',
          romanUrdu: 'Iske bajaye kisi naye faide ke saath message karein: "Salam Nadia, maine aapki Ramadan muhim ke liye ek do minute ka sample banaya hai — batayein agar Jumerat ko dikha sakoon."',
        },
        {
          english: 'Polite, value-first follow-ups close more business than chasing ever will.',
          romanUrdu: 'Shaista aur faida dene wala follow-up peeche padne se kahin zyada karobar dilata hai.',
        },
      ],
    ],
    'Dobara message karte waqt sirf yaad mat dilayein; koi chhota naya mashwara ya sample saath bhejein.'
  ),

  makeStoryPage(
    33,
    'Say What You Mean, Clearly and Kindly',
    'Dil Mein Baat Rakhne Ke Bajaye Saaf Aur Pyar Se Kehna',
    'Communication & Talking Skills',
    4,
    [
      [
        {
          english: 'For months, Tariq grew quietly angry whenever his teammate showed up twenty minutes late to client calls.',
          romanUrdu: 'Kai mahinon tak Tariq andar hi andar gussa hota raha jab uska saathi client calls par bees minute dair se aata tha.',
        },
        {
          english: 'Because he never said anything directly, his frustration leaked out as sarcastic jokes that hurt their teamwork.',
          romanUrdu: 'Kyunki usne seedha kabhi kuch nahi kaha, uska gussa tanziya mazaq ban kar nikla jis se unki team kharab hone lagi.',
          note: 'sarcastic = tanz bhara',
        },
      ],
      [
        {
          english: 'Finally he spoke privately in plain English: "When calls start without both of us, clients worry. Could we agree to join five minutes early from Monday?"',
          romanUrdu: 'Aakhir usne alag mein saaf English mein kaha: "Jab call hum dono ke baghair shuru hoti hai to client pareshan hota hai. Kya hum Peer se paanch minute pehle join kar sakte hain?"',
        },
        {
          english: 'Clear kindness solves in two minutes what silent anger poisons for months.',
          romanUrdu: 'Saaf aur narm guftagu do minute mein woh masla hal kar deti hai jisay khamosh gussa mahinon kharab karta hai.',
        },
      ],
    ],
    'Dil mein gila paalne ke bajaye alag mein narmi aur wazahat se baat kar lena asli samajhdari hai.'
  ),

  makeStoryPage(
    34,
    'Use Feedback as Free Fuel',
    'Tanqeed Par Naraz Hone Ke Bajaye Us Se Seekh Kar Aage Badhna',
    'Leadership & Career',
    4,
    [
      [
        {
          english: 'When an editor marked up Ali’s first English business article with red corrections, Ali felt deeply discouraged.',
          romanUrdu: 'Jab ek editor ne Ali ke pehle karobari mazmoon par laal qalam se islah ki to Ali bahut mayoos ho gaya.',
        },
        {
          english: 'Defensive people treat every correction like an attack on their intelligence and stop improving.',
          romanUrdu: 'Ziddi log har islah ko apni aqal par hamla samajhte hain aur seekhna band kar dete hain.',
        },
      ],
      [
        {
          english: 'Instead, Ali thanked the editor, studied every red mark carefully, and kept a personal list of phrases to tighten.',
          romanUrdu: 'Magar Ali ne editor ka shukriya ada kiya, har laal nishan ko ghaur se dekha aur apni galti sudharne ki list bana li.',
        },
        {
          english: 'Six months later, his writing was so crisp and persuasive that international magazines paid him to write regular columns.',
          romanUrdu: 'Chhe mahine baad uski likhawat itni saaf aur asardaar ho gayi ke bairooni risale usay baqaida likhne ke paise dene lage.',
        },
      ],
    ],
    'Jo shakhs aapki galti pyar se nikal de, woh aapka dushman nahi balki aapka muft ustad hota hai.'
  ),

  makeStoryPage(
    35,
    'Keep Every Small Promise',
    'Chhote Chhote Waade Nibha Kar Bada Naam Banana',
    'Business & Money',
    4,
    [
      [
        {
          english: 'In a busy world where people casually say "I will call you in five minutes" and disappear for three days, reliability feels like magic.',
          romanUrdu: 'Is masroof duniya mein jahan log aam keh dete hain "paanch minute mein call karta hoon" aur teen din ghaib rehte hain, waada nibhana kisi jaadu se kam nahi.',
        },
        {
          english: 'If you promise to send a quotation by three o’clock, send it at two forty-five—or message at one o’clock if you need more time.',
          romanUrdu: 'Agar aapne teen baje tak rate list bhejne ka waada kiya hai to paune teen par bhej dein—ya ek baje hi bata dein agar waqt chahiye.',
        },
      ],
      [
        {
          english: 'Your reputation enters every room long before you walk through the door.',
          romanUrdu: 'Aapka bharosa aur naam kisi bhi kamre mein aapke pahunchnay se bahut pehle pahunch jata hai.',
        },
        {
          english: 'People gladly pay more, wait longer, and refer their families to someone whose word never breaks.',
          romanUrdu: 'Log us shakhs ko khushi se zyada paise dete hain aur apne ghar walon ko bhi bhejte hain jiski zuban kabhi nahi toot-ti.',
        },
      ],
    ],
    'Badi kamyabi chhote chhote waadon aur waqt ki pabandi se banti hai.'
  ),

  makeStoryPage(
    36,
    'Your Voice Is Your Freedom',
    'Aakhri Sabaq: English Aur Guftagu Ka Hunar Aapki Azaadi Hai',
    'Leadership & Career',
    5,
    [
      [
        {
          english: 'Language is never just about memorizing grammar rules inside an old notebook; it is the bridge between your mind and the wider world.',
          romanUrdu: 'Zabaan sirf kisi purani copy mein grammar ke qawaid ratne ka naam nahi hai; yeh aapke dimagh aur poori duniya ke darmiyan aik pul hai.',
        },
        {
          english: 'When you can read clearly, speak calmly, write respectfully, and manage money wisely, borders stop holding you back.',
          romanUrdu: 'Jab aap saaf padh sakte hon, sukoon se bol sakte hon, izzat se likh sakte hon aur paise ki samajh rakhte hon, to koi had aapko rok nahi sakti.',
        },
      ],
      [
        {
          english: 'You may start slowly with simple sentences today, making small mistakes and laughing gently at yourself along the way.',
          romanUrdu: 'Ho sakta hai aaj aap chhote jumlon se aahista shuru karein, chhoti galatiyan karein aur un par muskura kar aage badhein.',
        },
        {
          english: 'Every confident speaker you admire once stood right where you are standing now, holding their first page.',
          romanUrdu: 'Har woh pur-etemaad bolne wala jiski aap tareef karte hain, kabhi bilkul wahin khada tha jahan aaj aap pehla safha thame khade hain.',
        },
        {
          english: 'Keep showing up every single day, keep listening closely, and let your voice carry your ideas across the world.',
          romanUrdu: 'Har ek din haazri dete rahein, ghaur se sunte rahein, aur apni aawaz ke zariye apne khayalat poori duniya tak pahunchayein.',
        },
      ],
    ],
    'Aaj se shuru karein aur roz thoda aage badhein — English, karobar aur guftagu ka hunar mil kar aapki taqdeer badal dete hain.'
  ),
];
