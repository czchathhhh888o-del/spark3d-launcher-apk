import type { BookPageData } from '../types/book';

export const BOOK_FAMILY_AND_FRIENDS_PAGES: BookPageData[] = [
  // 1. ABBU (FATHER) CONVERSATION CHAPTER 1
  {
    pageNumber: 0,
    partName: 'Volume 5 · Family Conversations (Abbu, Ammi, Bhai)',
    partRoman: 'Hissa 5 · Abbu (Father) Ke Saath Mukammal Guftagu',
    chapterNumber: 14,
    chapterTitle: 'Abbu Ke Saath Baat Karna: Career, Mashwara Aur Din Ka Haal',
    chapterRomanTitle: 'Father Ke Saath Izzat Aur Pyar Se Lambi Conversation',
    kind: 'conversation',
    conversationTitle: 'Full 12-Turn Conversation With Abbu (Father) Over Evening Chai',
    conversationScene:
      'Shaam ko Abbu ke saath baith kar chai peete hue apne kaam, mashware aur zindagi ke faislon par mukammal baat-cheet.',
    conversationLines: [
      {
        speaker: 'You',
        role: 'A',
        english: 'Assalamu Alaikum, Abbu! How was your day today? Are you feeling tired?',
        romanUrdu: 'Assalamu Alaikum, Abbu! Aaj aapka din kaisa guzra? Kya aap thakan mehsoos kar rahe hain?',
        howBuilt: 'Abbu se hamesha izzat aur fikar ke saath haal poochh kar baat shuru karein.',
        wordMeanings: [
          { word: 'How was your day', meaning: 'Aapka din kaisa raha' },
          { word: 'feeling tired', meaning: 'Thakan mehsoos karna' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'Walaikum Assalam, beta. It was a busy day, though I am glad to be home now.',
        romanUrdu: 'Walaikum Assalam, beta. Kaafi masroof din tha, halanki ab ghar aa kar khushi hui hai.',
        howBuilt: '"Glad to be home" = Ghar aa kar khushi hui. "Though" mein GH silent hai.',
        wordMeanings: [
          { word: 'glad', meaning: 'Khush' },
          { word: 'though', meaning: 'Halanki', silentNote: 'GH silent (do)' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Let me bring you a hot cup of tea and some biscuits. Do you want anything else?',
        romanUrdu: 'Mujhe aapke liye ek cup garam chai aur kuch biscuit laane dein. Kya aapko kuch aur chahiye?',
        howBuilt: '"Let me bring you..." = Mujhe aapke liye laane dein. "Biscuits" mein U silent hai.',
        wordMeanings: [
          { word: 'bring', meaning: 'Laana' },
          { word: 'biscuits', meaning: 'Biscuit', silentNote: 'U silent (bis-kits)' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'Just tea is enough, thank you. Sit down for a moment — how is your work going?',
        romanUrdu: 'Sirf chai kaafi hai, shukriya. Ek pal ke liye baitho — tumhara kaam kaisa chal raha hai?',
        howBuilt: '"Just [cheez] is enough" = Bas itna hi kaafi hai.',
        wordMeanings: [
          { word: 'enough', meaning: 'Kaafi' },
          { word: 'for a moment', meaning: 'Ek lamhe ke liye' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Alhamdulillah, things are going well. Actually, Abbu, I need your honest advice on something.',
        romanUrdu: 'Alhamdulillah, sab achha chal raha hai. Asal mein, Abbu, mujhe ek baat par aapke imaandar mashware ki zaroorat hai.',
        howBuilt: 'Abbu se mashwara mangne ke liye "I need your honest advice..." best sentence hai. "Honest" mein H silent hai.',
        wordMeanings: [
          { word: 'honest', meaning: 'Imaandar / Sacha', silentNote: 'H silent (aa-nest)' },
          { word: 'advice', meaning: 'Mashwara / Salah' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'Of course, son. Tell me clearly — what is on your mind?',
        romanUrdu: 'Zaroor, beta. Mujhe saaf-saaf batao — tumhare zehen mein kya chal raha hai?',
        howBuilt: '"What is on your mind?" = Tumhare dil ya dimaagh mein kya baat hai?',
        wordMeanings: [
          { word: 'clearly', meaning: 'Saaf taur par' },
          { word: 'on your mind', meaning: 'Zehen / Dimaagh mein' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'I got an offer from a bigger company. The salary is higher, though the office is slightly far.',
        romanUrdu: 'Mujhe ek badi company se offer mila hai. Tankhwah zyada hai, halanki office thoda door hai.',
        howBuilt: 'Dono pehlu (faida aur nuksan) ek saath batane ke liye "though" lagaya.',
        wordMeanings: [
          { word: 'salary', meaning: 'Tankhwah' },
          { word: 'slightly far', meaning: 'Thoda door', silentNote: 'GH silent in slightly' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'I see. Have you thought about the daily travel time and learning opportunities there?',
        romanUrdu: 'Samjha. Kya tumne wahan rozana ke safar ke waqt aur seekhne ke mawaqe ke baare mein socha hai?',
        howBuilt: '"Thought" mein GH silent hai ("thawt").',
        wordMeanings: [
          { word: 'thought about', meaning: 'Ke baare mein socha', silentNote: 'GH silent (thawt)' },
          { word: 'opportunities', meaning: 'Mawaqe / Chances' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Yes, it takes about forty minutes by bus, and I will learn many new skills from senior people.',
        romanUrdu: 'Ji haan, bus se takreeban chalees minute lagte hain, aur main senior logon se kai naye hunar seekhunga.',
        howBuilt: 'Safar ka waqt batane ke liye "It takes about [waqt] by [sawari]" bolte hain.',
        wordMeanings: [
          { word: 'takes about', meaning: 'Takreeban lagte hain' },
          { word: 'skills', meaning: 'Hunar / Kaam' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'Then you should take it! In the beginning, learning matters more than comfort.',
        romanUrdu: 'To phir tumhein yeh offer le lena chahiye! Shuruat mein seekhna aaram se zyada ahmiyat rakhta hai.',
        howBuilt: '"Matters more than..." = Se zyada ahmiyat rakhta hai. "Should" mein L silent hai.',
        wordMeanings: [
          { word: 'should', meaning: 'Chahiye', silentNote: 'L silent (shud)' },
          { word: 'matters', meaning: 'Ahmiyat rakhta hai' },
          { word: 'comfort', meaning: 'Aaram / Sahulat' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Thank you, Abbu. Your guidance always gives me confidence. Please pray for me.',
        romanUrdu: 'Shukriya, Abbu. Aapki rehnumai hamesha mujhe himmat deti hai. Mere liye dua kijiye ga.',
        howBuilt: '"Your guidance gives me confidence" aur "Please pray for me" Abbu se kehne ke liye behad pyare jumle hain.',
        wordMeanings: [
          { word: 'guidance', meaning: 'Rehnumai', silentNote: 'U silent (gaa-i-dans)' },
          { word: 'confidence', meaning: 'Aitemaad / Himmat' },
          { word: 'pray', meaning: 'Dua karna' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'My prayers are always with you, beta. Work hard and stay honest.',
        romanUrdu: 'Meri duayein hamesha tumhare saath hain, beta. Mehnat karo aur imaandar raho.',
        howBuilt: '"Stay + Adjective" = Hamesha waise hi raho (stay honest, stay calm, stay strong).',
        wordMeanings: [
          { word: 'prayers', meaning: 'Duayein' },
          { word: 'work hard', meaning: 'Sakht mehnat karna' },
        ],
      },
    ],
  },

  // 2. ABBU CONVERSATION CHAPTER 2 (Permission, Expenses, Apology & Health)
  {
    pageNumber: 0,
    partName: 'Volume 5 · Family Conversations (Abbu, Ammi, Bhai)',
    partRoman: 'Hissa 5 · Abbu Se Ijazat, Kharch Aur Sehat Par Baat',
    chapterNumber: 14,
    chapterTitle: 'Abbu Se Ijazat Lena, Maafi Mangna Aur Unki Sehat Ka Khayal',
    chapterRomanTitle: 'Abbu Se Zaroori Baatein Karne Ke Tamam Scenarios',
    kind: 'conversation',
    conversationTitle: 'Talking to Abbu: Asking Permission, Expenses & Caring for His Health',
    conversationScene:
      'Abbu se dostoon ke saath safar ki ijazat mangna, ghar ke kharch par baat karna aur Abbu ko dawai ke liye kehna.',
    conversationLines: [
      {
        speaker: 'You',
        role: 'A',
        english: 'Abbu, if you are free for two minutes, could I ask your permission for something?',
        romanUrdu: 'Abbu, agar aap do minute ke liye farigh hain, to kya main ek baat ki ijazat le sakta hoon?',
        howBuilt: '"Ask your permission" = Aapki ijazat mangna.',
        wordMeanings: [
          { word: 'permission', meaning: 'Ijazat' },
          { word: 'could I ask', meaning: 'Kya main poochh sakta hoon', silentNote: 'L silent (kud)' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'Yes, tell me. Where are you planning to go?',
        romanUrdu: 'Haan, batao. Kahan jaane ka plan bana rahe ho?',
        howBuilt: 'Abbu ne seedha "Where are you planning to go?" poochha.',
        wordMeanings: [
          { word: 'planning', meaning: 'Irada / Plan banana' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'My close friends are going to Murree this weekend, and I promise I will be back by Sunday night.',
        romanUrdu: 'Mere qareebi dost is weekend Murree ja rahe hain, aur main waada karta hoon main Itwar ki raat tak wapas aa jaunga.',
        howBuilt: '"I promise I will be back by [din/waqt]" se bharosa dilaya jata hai.',
        wordMeanings: [
          { word: 'close friends', meaning: 'Qareebi dost', silentNote: 'I silent in friends' },
          { word: 'promise', meaning: 'Waada karna' },
          { word: 'be back', meaning: 'Wapas aana' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'Alright, drive carefully, avoid night travel, and call me as soon as you reach.',
        romanUrdu: 'Theek hai, gaadi ehtiyat se chalana, raat ke safar se bachna, aur pahunchte hi mujhe call karna.',
        howBuilt: '"As soon as you reach" = Pahunchte hi (fauran).',
        wordMeanings: [
          { word: 'carefully', meaning: 'Ehtiyat se' },
          { word: 'avoid', meaning: 'Bachna / Parhez karna' },
          { word: 'as soon as', meaning: 'Jaise hi / Fauran' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Definitely, Abbu! Also, did you take your blood pressure medicine after breakfast today?',
        romanUrdu: 'Zaroor, Abbu! Aur haan, kya aapne aaj nashte ke baad apni blood pressure ki dawai li?',
        howBuilt: 'Abbu ki sehat ki fikar dikhane ke liye pyara sawal.',
        wordMeanings: [
          { word: 'Definitely', meaning: 'Yaqeenan / Bilkul' },
          { word: 'medicine', meaning: 'Dawai' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'Oh, I almost forgot! Thank you for reminding me, beta.',
        romanUrdu: 'Oh, main takreeban bhool gaya tha! Yaad dilane ka shukriya, beta.',
        howBuilt: '"Almost forgot" = Takreeban bhool hi gaya tha. "Reminding" = Yaad dilana.',
        wordMeanings: [
          { word: 'almost', meaning: 'Takreeban' },
          { word: 'reminding', meaning: 'Yaad dilana' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Here is a glass of water and your tablets. Next Wednesday, I will take you for a regular checkup.',
        romanUrdu: 'Yeh lijiye paani ka glass aur aapki goliyan. Agle Budh ko main aapko checkup ke liye le jaunga.',
        howBuilt: '"Here is..." = Yeh lijiye. "Wednesday" mein D silent hai!',
        wordMeanings: [
          { word: 'tablets', meaning: 'Goliyan' },
          { word: 'Wednesday', meaning: 'Budh', silentNote: 'D silent (venz-day)' },
        ],
      },
      {
        speaker: 'You (Apologizing)',
        role: 'A',
        english: 'And Abbu, I am sorry about yesterday — I should not have spoken in a loud voice.',
        romanUrdu: 'Aur Abbu, kal ke liye maafi chahta hoon — mujhe oonchi aawaz mein nahi bolna chahiye tha.',
        howBuilt: 'Galti par maafi mangne ka sabse bada formula: "I should not have + V3 (spoken)" = Mujhe aisa nahi karna chahiye tha.',
        wordMeanings: [
          { word: 'should not have', meaning: 'Nahi karna chahiye tha', silentNote: 'L silent (shud)' },
          { word: 'loud voice', meaning: 'Oonchi aawaz' },
        ],
      },
      {
        speaker: 'Abbu (Father)',
        role: 'B',
        english: 'It is okay, beta. Realizing your mistake is a sign of maturity. May Allah bless you.',
        romanUrdu: 'Koi baat nahi, beta. Apni galti ka ehsaas hona samajhdari ki nishani hai. Allah tumhein khush rakhe.',
        howBuilt: '"Realizing your mistake" = Apni galti samajhna. "Sign" mein G silent hai.',
        wordMeanings: [
          { word: 'Realizing', meaning: 'Ehsaas karna' },
          { word: 'sign', meaning: 'Nishani / Ishara', silentNote: 'G silent (saa-in)' },
          { word: 'maturity', meaning: 'Samajhdari / Pukhtagi' },
        ],
      },
    ],
  },

  // 3. AMMI (MOTHER) CONVERSATION CHAPTER
  {
    pageNumber: 0,
    partName: 'Volume 5 · Family Conversations (Abbu, Ammi, Bhai)',
    partRoman: 'Hissa 5 · Ammi (Mother) Ke Saath Baat-Cheet',
    chapterNumber: 15,
    chapterTitle: 'Ammi Ke Saath Ghar, Khana, Sehat Aur Pyar Ki Baatein',
    chapterRomanTitle: 'Mother Ke Saath Rozana Ki Mukammal Conversation',
    kind: 'conversation',
    conversationTitle: 'Full 10-Turn Conversation With Ammi (Mother) in the Kitchen',
    conversationScene:
      'Ammi se khane, ghar ke kaamon mein madad, unki sehat aur unki duaon ke baare mein English guftagu.',
    conversationLines: [
      {
        speaker: 'You',
        role: 'A',
        english: 'Assalamu Alaikum, Ammi! Something smells amazing in the kitchen. What are you cooking?',
        romanUrdu: 'Assalamu Alaikum, Ammi! Kitchen se bahut zabardast khushboo aa rahi hai. Aap kya paka rahi hain?',
        howBuilt: '"Something smells amazing" = Bahut achhi khushboo aa rahi hai. "Kitchen" mein T silent hai!',
        wordMeanings: [
          { word: 'smells amazing', meaning: 'Lajawab khushboo aana' },
          { word: 'kitchen', meaning: 'Bawarchi-khana', silentNote: 'T silent (ki-chan)' },
          { word: 'cooking', meaning: 'Paka rahi' },
        ],
      },
      {
        speaker: 'Ammi (Mother)',
        role: 'B',
        english: 'Walaikum Assalam! I am making your favorite biryani. Go wash your hands quickly.',
        romanUrdu: 'Walaikum Assalam! Main tumhari pasandida biryani bana rahi hoon. Jao jaldi se haath dho lo.',
        howBuilt: '"Your favorite..." = Aapki pasandida cheez.',
        wordMeanings: [
          { word: 'favorite', meaning: 'Pasandida' },
          { word: 'wash your hands', meaning: 'Haath dhona' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Wow, thank you, Ammi! You always work so hard for all of us. Let me set the table.',
        romanUrdu: 'Waah, shukriya Ammi! Aap hamesha hum sab ke liye itni mehnat karti hain. Mujhe khane ki mez lagane dein.',
        howBuilt: '"Set the table" = Khane ke liye bartan aur platein rakhna.',
        wordMeanings: [
          { word: 'all of us', meaning: 'Hum sab' },
          { word: 'set the table', meaning: 'Mez lagana' },
        ],
      },
      {
        speaker: 'Ammi (Mother)',
        role: 'B',
        english: 'That is so sweet of you! Can you also slice the salad and bring the jug of water?',
        romanUrdu: 'Kitne pyare ho tum! Kya tum salad kaat kar paani ka jug bhi le aaoge?',
        howBuilt: '"Slice" = Patle tukdon mein kaatna.',
        wordMeanings: [
          { word: 'sweet of you', meaning: 'Aapka pyara-pan' },
          { word: 'slice', meaning: 'Kaatna' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Sure! Ammi, how is your knee pain today? Did you rest in the afternoon?',
        romanUrdu: 'Zaroor! Ammi, aaj aapke ghutne ka dard kaisa hai? Kya aapne dopehar mein aaram kiya?',
        howBuilt: '"Knee" mein K silent hai ("nee")!',
        wordMeanings: [
          { word: 'knee', meaning: 'Ghutna', silentNote: 'K silent (nee)' },
          { word: 'pain', meaning: 'Dard' },
          { word: 'afternoon', meaning: 'Dopehar' },
        ],
      },
      {
        speaker: 'Ammi (Mother)',
        role: 'B',
        english: 'It is much better today, though it still hurts when I climb the stairs.',
        romanUrdu: 'Aaj kaafi behtar hai, halanki jab main seedhiyan chadhti hoon to abhi bhi dard hota hai.',
        howBuilt: '"Climb" mein B silent hai ("klaa-im").',
        wordMeanings: [
          { word: 'hurts', meaning: 'Dard hota hai' },
          { word: 'climb', meaning: 'Chadhna', silentNote: 'B silent (klaa-im)' },
          { word: 'stairs', meaning: 'Seedhiyan' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Please do not carry heavy things upstairs. Just call me or Bhai whenever you need anything.',
        romanUrdu: 'Meharbani karke bhaari cheezein upar mat le jaya karein. Jab bhi kuch chahiye ho mujhe ya Bhai ko bula liya karein.',
        howBuilt: '"Whenever you need anything" = Jab bhi aapko kisi cheez ki zaroorat ho.',
        wordMeanings: [
          { word: 'carry', meaning: 'Utha kar le jana' },
          { word: 'whenever', meaning: 'Jab bhi' },
        ],
      },
      {
        speaker: 'Ammi (Mother)',
        role: 'B',
        english: 'May Allah keep you happy, my child. Come eat while the food is hot!',
        romanUrdu: 'Allah tumhein khush rakhe, mere bachhe. Aao khana khao jab tak garam hai!',
        howBuilt: '"While the food is hot" = Jab tak khana garam hai.',
        wordMeanings: [
          { word: 'while', meaning: 'Jab tak', silentNote: 'H silent (waa-il)' },
        ],
      },
    ],
  },

  // 4. BHAI (BROTHER) CONVERSATION CHAPTER
  {
    pageNumber: 0,
    partName: 'Volume 5 · Family Conversations (Abbu, Ammi, Bhai)',
    partRoman: 'Hissa 5 · Bhai (Brother) Aur Behan Ke Saath Baat-Cheet',
    chapterNumber: 16,
    chapterTitle: 'Bhai Ke Saath Baat Karna: Mazaak, Bike Mangna Aur Madad',
    chapterRomanTitle: 'Asli Bhaiyon Ki Tarah Friendly Aur Natural Conversation',
    kind: 'conversation',
    conversationTitle: 'Full 10-Turn Conversation With Your Brother (Bhai Se Baat-Cheet)',
    conversationScene:
      'Bhai se bike ki chabi mangna, halka mazaak, cricket/gym ki baat aur ek doosre ki madad karna.',
    conversationLines: [
      {
        speaker: 'You',
        role: 'A',
        english: 'Hey Bhai, are you using the bike right now, or can I borrow it for an hour?',
        romanUrdu: 'Arre Bhai, kya tum abhi bike chala rahe ho, ya main ek ghante ke liye le sakta hoon?',
        howBuilt: 'Bhai se koi cheez kuch waqt ke liye mangne ko "borrow" kehte hain. "Hour" mein H silent hai!',
        wordMeanings: [
          { word: 'borrow', meaning: 'Kuch der ke liye lena' },
          { word: 'hour', meaning: 'Ghanta', silentNote: 'H silent (aa-war)' },
        ],
      },
      {
        speaker: 'Brother (Bhai)',
        role: 'B',
        english: 'You can take it, though the fuel is low. Fill it up on your way back!',
        romanUrdu: 'Tum le sakte ho, halanki petrol kam hai. Wapsi mein dalwa lena!',
        howBuilt: '"On your way back" = Wapas aate hue raaste mein.',
        wordMeanings: [
          { word: 'fuel', meaning: 'Petrol / Eendhan' },
          { word: 'on your way back', meaning: 'Wapsi ke raaste mein' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Deal! By the way, why is your room looking so messy today? Ammi is going to scold you.',
        romanUrdu: 'Done! Waise, tumhara kamra aaj itna bikhra hua kyun lag raha hai? Ammi tumhein daantne wali hain.',
        howBuilt: '"Messy" = Bikhra hua. "Scold" = Daantna.',
        wordMeanings: [
          { word: 'messy', meaning: 'Bikhra hua / Ganda' },
          { word: 'scold', meaning: 'Daantna' },
        ],
      },
      {
        speaker: 'Brother (Bhai)',
        role: 'B',
        english: 'Haha, do not remind me! Help me fold these clothes and I will treat you to ice cream.',
        romanUrdu: 'Haha, yaad mat dilao! Yeh kapde teh karne mein meri madad karo, main tumhein ice cream khilaunga.',
        howBuilt: '"Treat you to [cheez]" = Apni taraf se khilana!',
        wordMeanings: [
          { word: 'fold', meaning: 'Teh karna' },
          { word: 'treat you', meaning: 'Apni taraf se khilana' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Now you are talking! Also, did you finish your assignment for tomorrow?',
        romanUrdu: 'Ab ki na kaam ki baat! Aur haan, kya tumne kal ke liye apna assignment khatam kar liya?',
        howBuilt: '"Now you are talking!" ek mazedaar muhawra hai jab koi achhi offer de.',
        wordMeanings: [
          { word: 'talking', meaning: 'Baat karna', silentNote: 'L silent (taa-king)' },
          { word: 'assignment', meaning: 'School/College ka kaam', silentNote: 'G silent' },
        ],
      },
      {
        speaker: 'Brother (Bhai)',
        role: 'B',
        english: 'Almost done, just stuck on two English questions. Could you explain them tonight?',
        romanUrdu: 'Takreeban ho gaya, bas do English ke sawalon par atka hoon. Kya aaj raat samjha doge?',
        howBuilt: '"Stuck on..." = Kisi cheez par atak jana.',
        wordMeanings: [
          { word: 'stuck on', meaning: 'Par atka hua' },
          { word: 'explain', meaning: 'Samjhana' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Of course! Let us sit together at nine after dinner. Do not worry at all.',
        romanUrdu: 'Bilkul! Khane ke baad nau baje saath baithenge. Bilkul fikar mat karo.',
        howBuilt: '"Let us sit together" = Chalo saath baithte hain.',
        wordMeanings: [
          { word: 'Of course', meaning: 'Bilkul / Zaroor' },
          { word: 'after dinner', meaning: 'Raat ke khane ke baad' },
        ],
      },
      {
        speaker: 'Brother (Bhai)',
        role: 'B',
        english: 'You are the best brother ever! Take the keys from the table and ride safely.',
        romanUrdu: 'Tum duniya ke sabse achhe bhai ho! Mez se chabiyan le lo aur dhyan se chalana.',
        howBuilt: '"You are the best..." = Tum sabse behtareen ho.',
        wordMeanings: [
          { word: 'keys', meaning: 'Chabiyan' },
          { word: 'ride safely', meaning: 'Hifazat se chalana' },
        ],
      },
    ],
  },

  // 5. NORMAL FRIEND FULL LONG CONVERSATION
  {
    pageNumber: 0,
    partName: 'Volume 6 · Friends Conversations & Stories',
    partRoman: 'Hissa 6 · Normal Friend Ke Saath Lambi Baat-Cheet',
    chapterNumber: 17,
    chapterTitle: 'Dost Ke Saath Poori Lambi Conversation (Gup-Shup, Life Aur Future)',
    chapterRomanTitle: 'Do Dostoon Ke Darmiyan 12-Turn Asli Dil Ki Baat',
    kind: 'conversation',
    illustration: '/src/assets/images/conversation_cafe_scene_1797150457781.jpg',
    conversationTitle: 'Long 12-Turn Conversation Between Two Best Friends',
    conversationScene:
      'Jab aap apne pakke dost ke saath baith kar zindagi, kaam, pareshani, mazaak aur future ke plans par khul kar baat karte hain.',
    conversationLines: [
      {
        speaker: 'You',
        role: 'A',
        english: 'Hey yaar, it feels like ages since we sat down and talked properly! How is life treating you?',
        romanUrdu: 'Arre yaar, lagta hai sadiyan guzar gayin humne sukoon se baith kar baat kiye hue! Zindagi kaisi chal rahi hai?',
        howBuilt: '"It feels like ages" = Bahut lamba waqt guzar gaya lagta hai. "How is life treating you?" = Zindagi kaisi chal rahi hai?',
        wordMeanings: [
          { word: 'ages', meaning: 'Bahut lamba waqt' },
          { word: 'properly', meaning: 'Achhi tarah / Sukoon se' },
        ],
      },
      {
        speaker: 'Friend (Bilal)',
        role: 'B',
        english: 'Honestly, bro, work has been super hectic lately. I barely get time to breathe!',
        romanUrdu: 'Sach bataun bhai, aaj-kal kaam bahut zyada bhag-daud wala raha hai. Saans lene ka waqt mushkil se milta hai!',
        howBuilt: '"Super hectic" = Behad masroof. "Barely" = Mushkil se.',
        wordMeanings: [
          { word: 'hectic', meaning: 'Bahut masroof / Bhag-daud wala' },
          { word: 'barely', meaning: 'Mushkil se' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'I know that feeling. Have you been getting enough sleep at night, or staying up late?',
        romanUrdu: 'Main samajh sakta hoon. Kya raat ko neend poori ho rahi hai, ya der raat tak jaag rahe ho?',
        howBuilt: '"Staying up late" = Raat der tak jaagna.',
        wordMeanings: [
          { word: 'know', meaning: 'Janta hoon', silentNote: 'K silent (no)' },
          { word: 'staying up late', meaning: 'Der raat tak jaagna' },
        ],
      },
      {
        speaker: 'Friend (Bilal)',
        role: 'B',
        english: 'Staying up late scrolling on my phone, mostly. I know I should fix my routine.',
        romanUrdu: 'Zyada-tar phone chalate hue der raat tak jaagta hoon. Mujhe pata hai mujhe apni routine theek karni chahiye.',
        howBuilt: '"Scrolling on my phone" = Phone chalana / reels dekhna.',
        wordMeanings: [
          { word: 'scrolling', meaning: 'Phone chalana / scroll karna' },
          { word: 'should', meaning: 'Chahiye', silentNote: 'L silent (shud)' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Same problem here! By the way, remember when we used to play cricket every evening without a care?',
        romanUrdu: 'Yahan bhi wohi masla hai! Waise, yaad hai jab hum har shaam bina kisi fikar ke cricket khela karte the?',
        howBuilt: 'Purani aadat batane ke liye "used to + V1 (play)" lagta hai!',
        wordMeanings: [
          { word: 'used to', meaning: 'Kiya karte the (purani aadat)' },
          { word: 'without a care', meaning: 'Bina kisi fikar ke' },
        ],
      },
      {
        speaker: 'Friend (Bilal)',
        role: 'B',
        english: 'Oh man, those were the golden days! Why do we not start playing again on Sundays?',
        romanUrdu: 'Arre yaar, woh kya sunehre din the! Hum Itwar ko dobara khelna kyun nahi shuru karte?',
        howBuilt: 'Plan suggest karne ke liye "Why do we not + V1?" bahut achha tareeqa hai.',
        wordMeanings: [
          { word: 'golden days', meaning: 'Sunehre din' },
          { word: 'Sundays', meaning: 'Har Itwar ko' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Count me in! What else is new with you? How is your family doing?',
        romanUrdu: 'Mujhe pakka shamil samjho! Aur kya naya chal raha hai? Ghar wale sab kaise hain?',
        howBuilt: '"What else is new?" = Aur kya nayi taaza khabar hai?',
        wordMeanings: [
          { word: 'What else', meaning: 'Aur kya' },
          { word: 'family', meaning: 'Ghar wale' },
        ],
      },
      {
        speaker: 'Friend (Bilal)',
        role: 'B',
        english: 'Everyone is doing great, Alhamdulillah. My younger brother just started learning English too!',
        romanUrdu: 'Sab bilkul theek hain, Alhamdulillah. Mere chhote bhai ne bhi abhi English seekhna shuru ki hai!',
        howBuilt: '"Just started + Verb-ing" = Abhi shuru kiya hai.',
        wordMeanings: [
          { word: 'younger brother', meaning: 'Chhota bhai' },
          { word: 'learning', meaning: 'Seekhna' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'That is awesome! Tell him to focus on daily conversations instead of just memorizing grammar.',
        romanUrdu: 'Yeh to zabardast hai! Usay kehna ke sirf grammar ratne ke bajaye rozana ki guftagu par dhyan de.',
        howBuilt: '"Instead of + Verb-ing" = Ke bajaye.',
        wordMeanings: [
          { word: 'focus on', meaning: 'Par dhyan dena' },
          { word: 'memorizing', meaning: 'Ratta lagana / Yaad karna' },
        ],
      },
      {
        speaker: 'Friend (Bilal)',
        role: 'B',
        english: 'True! Hey, look at the time — it is almost ten. Let us grab one more cup of chai before we head home.',
        romanUrdu: 'Bilkul sach! Arre waqt dekho — takreeban das baj gaye. Ghar jaane se pehle ek cup chai aur pi lete hain.',
        howBuilt: '"Grab a cup of chai" = Jaldi se ek cup chai peena (casual spoken English).',
        wordMeanings: [
          { word: 'grab', meaning: 'Lena / Peena (casual)' },
          { word: 'head home', meaning: 'Ghar ke liye nikalna' },
        ],
      },
    ],
  },

  // 6. LONG STORY ON FRIENDSHIP (MULTI-PARAGRAPH)
  {
    pageNumber: 0,
    partName: 'Volume 8 · Long Reading Stories',
    partRoman: 'Hissa 8 · Dost Par Lambi Story (Silent Letters Ke Saath)',
    chapterNumber: 18,
    chapterTitle: 'Long Story: Two Friends and the Rainy Night Promise',
    chapterRomanTitle: 'Ek Lambi Dosti Ki Kahani — Padhein, Sunein Aur Har Lafz Seekhein',
    kind: 'reading-story',
    storyTitle: 'Two Friends and the Rainy Night Promise',
    storySubtitle:
      'Ek lambi 5-paragraph story jo dosti, imaandari aur himmat par hai. Har silent letter laal rang mein hai.',
    storyParagraphs: [
      {
        id: 'fs-1',
        english:
          'Hamza and Bilal had been best friends since childhood. They walked to school together every morning, shared their lunch at noon, and talked about their big dreams while sitting under an old tree near the park. Though their families did not have much money, both boys were honest, hardworking, and always ready to help each other.',
        romanUrdu:
          'Hamza aur Bilal bachpan se behtareen dost the. Woh har subah saath paidal school jate, dopehar ko apna khana baantte, aur park ke paas ek purane darakht ke neeche baith kar apne bade khwabon ke baare mein baatein karte. Halanki unke ghar walon ke paas zyada paise nahi the, dono ladke imaandar, mehnati aur hamesha ek doosre ki madad karne ko taiyar rehte the.',
        grammarTip:
          'Silent letters dekhein: friends (I), walked (L), talked (L), while (H), though (GH), honest (H).',
        keyWords: [
          { word: 'childhood', meaning: 'Bachpan' },
          { word: 'shared', meaning: 'Baanta' },
          { word: 'dreams', meaning: 'Khwab' },
          { word: 'honest', meaning: 'Imaandar', silentNote: 'H silent (aa-nest)' },
        ],
      },
      {
        id: 'fs-2',
        english:
          'Years passed quickly, and both friends grew up and started looking for jobs. One Wednesday evening, Bilal got an urgent call for a job interview in another city the very next morning. He was excited, yet he looked worried because he did not have a good suit or enough money for the train ticket.',
        romanUrdu:
          'Saal tezi se guzar gaye, aur dono dost bade ho gaye aur naukriyan dhoondhne lage. Ek Budh ki shaam ko, Bilal ko agle hi subah doosre shehar mein job interview ke liye ek zaroori call aayi. Woh khush tha, lekin pareshan dikh raha tha kyunki uske paas na achha suit tha aur na hi train ke ticket ke liye kaafi paise.',
        grammarTip:
          'Wednesday mein D silent ("venz-day") aur worried mein "ed" past haalat batata hai.',
        keyWords: [
          { word: 'grew up', meaning: 'Bade hue' },
          { word: 'urgent', meaning: 'Bahut zaroori' },
          { word: 'worried', meaning: 'Pareshan' },
          { word: 'Wednesday', meaning: 'Budh', silentNote: 'D silent (venz-day)' },
        ],
      },
      {
        id: 'fs-3',
        english:
          'When Hamza heard about this, he did not think twice. He opened his cupboard, took out his own handsome blue jacket that he had bought for Eid, and handed over all the savings he had kept in an envelope. "Do not doubt yourself, my friend," Hamza whispered calmly. "You know this work well, and you should go and win this opportunity."',
        romanUrdu:
          'Jab Hamza ne is baare mein suna, to usne ek pal bhi nahi socha. Usne apni almari kholi, apni woh khoobsurat neeli jacket nikali jo usne Eid ke liye khareedi thi, aur lifafe mein rakhi apni saari bachat usay de di. "Khud par shaq mat karo, mere dost," Hamza ne sukoon se dheemi aawaz mein kaha. "Tum yeh kaam achhi tarah jante ho, aur tumhein ja kar yeh mauqa jeetna chahiye."',
        grammarTip:
          'Silent letters: cupboard (P), handsome (D), bought (GH), doubt (B), whispered (H), calmly (L), know (K), should (L).',
        keyWords: [
          { word: 'cupboard', meaning: 'Almari', silentNote: 'P silent (ka-bard)' },
          { word: 'savings', meaning: 'Bachat' },
          { word: 'doubt', meaning: 'Shaq karna', silentNote: 'B silent (daawt)' },
          { word: 'whispered', meaning: 'Dheere se bola', silentNote: 'H silent (wis-pard)' },
        ],
      },
      {
        id: 'fs-4',
        english:
          'That night, heavy rain fell across the whole city, and cold winds blew through the streets. Hamza walked Bilal to the train station with an umbrella so his friend would stay dry. At the platform, Bilal thanked him with tears in his eyes and promised he would write back as soon as the interview ended.',
        romanUrdu:
          'Us raat poore shehar mein tez baarish hui, aur galiyon mein thandi hawa chali. Hamza chhatri lekar Bilal ko paidal station tak chhodne gaya taake uska dost sookha rahe. Platform par Bilal ne nam aankhon se uska shukriya ada kiya aur waada kiya ke interview khatam hote hi woh foran khabar dega.',
        grammarTip:
          'Silent letters: night (GH), whole (W), through (GH), walked (L), would (L), write (W).',
        keyWords: [
          { word: 'heavy rain', meaning: 'Tez baarish' },
          { word: 'umbrella', meaning: 'Chhatri' },
          { word: 'tears', meaning: 'Aansoo' },
          { word: 'promised', meaning: 'Waada kiya' },
        ],
      },
      {
        id: 'fs-5',
        english:
          'Two days later, Bilal returned home with a bright smile and a signed offer letter in his hand. He had passed the interview with flying colors! From that day onward, both friends built a successful life together and never forgot what true friendship means: standing by each other in both sunshine and storms.',
        romanUrdu:
          'Do din baad, Bilal ek chamakti muskurahat aur haath mein dastakhat shuda offer letter lekar ghar lauta. Usne shandar kamyabi ke saath interview pass kar liya tha! Us din ke baad se dono dostoon ne mil kar ek kamyab zindagi banayi aur kabhi nahi bhoole ke sachi dosti ka matlab kya hai: dhoop ho ya toofan, ek doosre ke saath khade rehna.',
        grammarTip:
          'Silent letters: Two (W), bright (GH), signed (G), built (U). "With flying colors" = Shandar kamyabi ke saath!',
        keyWords: [
          { word: 'signed', meaning: 'Dastakhat shuda', silentNote: 'G silent (saa-ind)' },
          { word: 'with flying colors', meaning: 'Shandar kamyabi ke saath' },
          { word: 'built', meaning: 'Banaya', silentNote: 'U silent (bilt)' },
          { word: 'friendship', meaning: 'Dosti' },
        ],
      },
    ],
  },

  // 7. LONG STORY ON FATHER (ABBU) & HARD WORK
  {
    pageNumber: 0,
    partName: 'Volume 8 · Long Reading Stories',
    partRoman: 'Hissa 8 · Abbu Aur Ghar Par Lambi Story',
    chapterNumber: 18,
    chapterTitle: 'Long Story: Abbu\'s Old Watch and the Lesson of Patience',
    chapterRomanTitle: 'Abbu Ki Purani Ghadi Aur Sabar Ki Ek Lambi Kahani',
    kind: 'reading-story',
    storyTitle: 'Abbu\'s Old Watch and the Lesson of Patience',
    storySubtitle:
      'Ek dil ko chhoo lene wali lambi 5-paragraph story English aur Roman Urdu mein.',
    storyParagraphs: [
      {
        id: 'fs-abbu-1',
        english:
          'Every morning before leaving for work, Tariq saw his father winding an old silver watch on his wrist. The watch was neither expensive nor new, yet Abbu treated it with great care and never went out without wearing it. One autumn evening, Tariq finally asked his father why that simple watch meant so much to him.',
        romanUrdu:
          'Har subah kaam par nikalne se pehle, Tariq apne walid ko apni kalai par ek purani chandi ki ghadi ko chabi dete dekhta tha. Ghadi na mehengi thi aur na nayi, phir bhi Abbu uska bahut khayal rakhte aur usay pehne baghair kabhi bahar nahi jate the. Khizan ki ek shaam, Tariq ne aakhirkaar apne walid se poochha ke woh saada si ghadi unke liye itni ahmiyat kyun rakhti hai.',
        grammarTip:
          'Silent letters: watch (T), wrist (W), autumn (N). "Neither ... nor" = Na yeh aur na woh.',
        keyWords: [
          { word: 'wrist', meaning: 'Kalai', silentNote: 'W silent (rist)' },
          { word: 'watch', meaning: 'Ghadi', silentNote: 'T silent (woch)' },
          { word: 'autumn', meaning: 'Khizan', silentNote: 'N silent (aa-tam)' },
        ],
      },
      {
        id: 'fs-abbu-2',
        english:
          'Abbu smiled softly, poured two cups of warm tea, and sat beside his son. "Thirty years ago," he began, "when I first moved to this city, I knew nobody and had almost nothing in my pocket. I bought this watch with my very first month\'s salary to remind myself that every single hour of my day is precious."',
        romanUrdu:
          'Abbu narmi se muskuraye, do cup garam chai daali, aur apne bete ke paas baith gaye. "Tees saal pehle," unhone shuru kiya, "jab main pehli baar is shehar mein aaya tha, main kisi ko nahi janta tha aur meri jeb mein takreeban kuch nahi tha. Maine yeh ghadi apni pehli tankhwah se khareedi thi taake khud ko yaad dila sakun ke mere din ka har ek ghanta qeemti hai."',
        grammarTip:
          'Silent letters: knew (K), bought (GH), hour (H).',
        keyWords: [
          { word: 'knew', meaning: 'Janta tha', silentNote: 'K silent (nyoo)' },
          { word: 'bought', meaning: 'Khareeda', silentNote: 'GH silent (bawt)' },
          { word: 'precious', meaning: 'Qeemti / Anmol' },
        ],
      },
      {
        id: 'fs-abbu-3',
        english:
          '"There were hard days when I felt exhausted and wanted to give up," Abbu continued. "Sometimes I walked five miles just to save bus fare, and wrote notes at night under a dim light. Yet I listened to my conscience, stayed honest with my work, and slowly built a respectable life for our family."',
        romanUrdu:
          '"Bahut mushkil din bhi aaye jab main behad thak jata tha aur haar maan lena chahta tha," Abbu ne baat jaari rakhi. "Kabhi kabhi main sirf kiraya bachane ke liye paanch meel paidal chalta tha, aur raat ko halki roshni mein notes likhta tha. Phir bhi maine apne zameer ki suni, apne kaam se imaandar raha, aur aahista aahista hamare ghar ke liye ek izzat-daar zindagi banayi."',
        grammarTip:
          'Silent letters: exhausted (H), walked (L), wrote (W), night (GH), light (GH), listened (T), honest (H), built (U).',
        keyWords: [
          { word: 'give up', meaning: 'Haar maan lena' },
          { word: 'fare', meaning: 'Kiraya' },
          { word: 'conscience', meaning: 'Zameer' },
        ],
      },
      {
        id: 'fs-abbu-4',
        english:
          'Tariq listened quietly without interrupting. For the first time, he understood the silent sacrifices behind his father\'s calm face and tired hands. That night, he promised himself that he would never waste his youth on useless worries and would always speak respectfully to his parents.',
        romanUrdu:
          'Tariq bina beech mein toke khamoshi se sunta raha. Pehli baar usay apne walid ke pur-sukoon chehre aur thake hue haathon ke peeche chhupi khamosh qurbaniyan samajh aayin. Us raat usne khud se waada kiya ke woh apni jawani bekaar fikron mein zaya nahi karega aur hamesha apne walidain se izzat se baat karega.',
        grammarTip:
          'Silent letters: listened (T), calm (L), night (GH), would (L).',
        keyWords: [
          { word: 'interrupting', meaning: 'Beech mein tokna' },
          { word: 'sacrifices', meaning: 'Qurbaniyan' },
          { word: 'parents', meaning: 'Walidain (Maa-Baap)' },
        ],
      },
    ],
  },
];
