export type PuzzleCategory =
  | 'Daily Talk'
  | 'Questions & Travel'
  | 'Office & Polite'
  | 'Movies & Natural'
  | 'Grammar Mix';

export type PuzzleLevel = 'Easy' | 'Medium' | 'Pro';

export interface PuzzleSentence {
  id: string;
  english: string;
  roman: string;
  category: PuzzleCategory;
  level: PuzzleLevel;
  distractors: string[];
}

type CompactPuzzleRow = [
  id: string,
  category: PuzzleCategory,
  level: PuzzleLevel,
  english: string,
  roman: string,
  distractorsCsv: string
];

const RAW_PUZZLE_ROWS: CompactPuzzleRow[] = [
  // 1-25: Daily Talk
  ['pz-1', 'Daily Talk', 'Easy', 'Could you please help me?', 'Kya aap meri madad kar sakte hain?', 'can,helping,to,for'],
  ['pz-2', 'Daily Talk', 'Easy', 'I am learning English daily.', 'Main rozana English seekh raha hoon.', 'learn,was,to,very'],
  ['pz-3', 'Daily Talk', 'Easy', 'I will call you tomorrow.', 'Main aapko kal phone karoonga.', 'calling,am,to,yesterday'],
  ['pz-4', 'Daily Talk', 'Easy', 'Nice to meet you my friend.', 'Mere dost aapse mil kar khushi hui.', 'meeting,for,from,very'],
  ['pz-5', 'Daily Talk', 'Easy', 'Thank you for your kind reply.', 'Aapke achhe jawab ka shukriya.', 'to,me,very,with'],
  ['pz-6', 'Daily Talk', 'Easy', 'Let us have tea together.', 'Chalein mil kar chai peete hain.', 'take,with,drinks,for'],
  ['pz-7', 'Daily Talk', 'Easy', 'I wake up early every morning.', 'Main har subah jaldi uthta hoon.', 'am,waking,fast,at'],
  ['pz-8', 'Daily Talk', 'Easy', 'Please turn off the lights now.', 'Meharbani karke ab lights band kar dein.', 'close,open,at,for'],
  ['pz-9', 'Daily Talk', 'Easy', 'She cooks delicious food at home.', 'Woh ghar par lazeez khana pakati hai.', 'cook,in,very,making'],
  ['pz-10', 'Daily Talk', 'Easy', 'Do not worry about small mistakes.', 'Chhoti galtiyon ki fikr mat karein.', 'no,for,worrying,is'],
  ['pz-11', 'Daily Talk', 'Medium', 'We usually eat dinner around eight.', 'Hum aam taur par aath baje raat ka khana khate hain.', 'eating,at,on,are'],
  ['pz-12', 'Daily Talk', 'Medium', 'I forgot my keys on the table.', 'Main apni chaabiyan mez par bhool gaya.', 'forget,in,at,was'],
  ['pz-13', 'Daily Talk', 'Medium', 'Please speak a little slower for me.', 'Meharbani karke mere liye thoda aahista bolein.', 'slow,to,talking,very'],
  ['pz-14', 'Daily Talk', 'Medium', 'My phone battery is running low.', 'Mere phone ki battery kam ho rahi hai.', 'going,very,has,down'],
  ['pz-15', 'Daily Talk', 'Medium', 'Take an umbrella before going outside.', 'Bahar jaane se pehle chhatri le lein.', 'to,go,for,taking'],
  ['pz-16', 'Daily Talk', 'Medium', 'I need to charge my laptop first.', 'Mujhe pehle apna laptop charge karna hai.', 'charging,for,am,must'],
  ['pz-17', 'Daily Talk', 'Medium', 'It looks like it might rain today.', 'Lagta hai aaj barish ho sakti hai.', 'is,raining,will,seem'],
  ['pz-18', 'Daily Talk', 'Medium', 'Open the window for some fresh air.', 'Taaza hawa ke liye khidki khol dein.', 'to,give,opening,much'],
  ['pz-19', 'Daily Talk', 'Medium', 'I always brush my teeth twice daily.', 'Main hamesha din mein do baar daant saaf karta hoon.', 'am,brushing,every,time'],
  ['pz-20', 'Daily Talk', 'Medium', 'He is waiting outside the main gate.', 'Woh main gate ke bahar intezar kar raha hai.', 'wait,at,on,are'],
  ['pz-21', 'Daily Talk', 'Pro', 'I have been practicing English for months.', 'Main mahinon se English ki mashq kar raha hoon.', 'since,am,practice,to'],
  ['pz-22', 'Daily Talk', 'Pro', 'Make sure you lock the front door.', 'Yaqeeni banayein ke aap samne wala darwaza band karein.', 'locked,to,locking,for'],
  ['pz-23', 'Daily Talk', 'Pro', 'I will text you once I reach home.', 'Ghar pahunchte hi main aapko message karoonga.', 'when,reaching,am,to'],
  ['pz-24', 'Daily Talk', 'Pro', 'Everything happens for a good reason.', 'Har cheez kisi achhi wajah se hoti hai.', 'happen,with,are,because'],
  ['pz-25', 'Daily Talk', 'Pro', 'Consistency matters more than pure speed.', 'Lagatar mehnat sirf tezi se zyada maayne rakhti hai.', 'matter,most,is,than'],

  // 26-50: Questions & Travel
  ['pz-26', 'Questions & Travel', 'Easy', 'Where is the nearest hospital?', 'Sab se qareeb haspataal kahan hai?', 'are,near,there,to'],
  ['pz-27', 'Questions & Travel', 'Easy', 'What time does the bus leave?', 'Bus kitne baje nikalti hai?', 'is,leaving,do,when'],
  ['pz-28', 'Questions & Travel', 'Easy', 'Please lower the price a little.', 'Meharbani karke qeemat thodi kam karein.', 'less,small,to,give'],
  ['pz-29', 'Questions & Travel', 'Easy', 'How much does this ticket cost?', 'Is ticket ki qeemat kitni hai?', 'many,is,costs,for'],
  ['pz-30', 'Questions & Travel', 'Easy', 'Is there an ATM near here?', 'Kya yahan qareeb koi ATM hai?', 'are,where,at,on'],
  ['pz-31', 'Questions & Travel', 'Easy', 'Excuse me, where is the exit?', 'Maaf kijiye, bahar nikalne ka rasta kahan hai?', 'for,are,to,door'],
  ['pz-32', 'Questions & Travel', 'Easy', 'Can I pay by card here?', 'Kya main yahan card se adaigi kar sakta hoon?', 'with,in,am,paying'],
  ['pz-33', 'Questions & Travel', 'Easy', 'Which platform goes to the airport?', 'Kaun sa platform airport jaata hai?', 'go,are,for,where'],
  ['pz-34', 'Questions & Travel', 'Medium', 'How long does the journey take?', 'Safar mein kitna waqt lagta hai?', 'much,is,takes,for'],
  ['pz-35', 'Questions & Travel', 'Medium', 'Could you show me on the map?', 'Kya aap mujhe naqshe par dikha sakte hain?', 'in,showing,can,to'],
  ['pz-36', 'Questions & Travel', 'Medium', 'I would like a window seat please.', 'Mujhe khidki wali seat chahiye, meharbani.', 'want,to,for,am'],
  ['pz-37', 'Questions & Travel', 'Medium', 'What is the Wi-Fi password here?', 'Yahan ka Wi-Fi password kya hai?', 'are,how,in,for'],
  ['pz-38', 'Questions & Travel', 'Medium', 'Do you have change for a hundred?', 'Kya aapke paas sau ka khulla hai?', 'are,having,of,is'],
  ['pz-39', 'Questions & Travel', 'Medium', 'Please drop me at the next corner.', 'Meharbani karke mujhe agle mod par utaar dein.', 'in,on,dropping,to'],
  ['pz-40', 'Questions & Travel', 'Medium', 'Is breakfast included in the room rate?', 'Kya kamre ke kiraye mein nashta shamil hai?', 'include,are,with,on'],
  ['pz-41', 'Questions & Travel', 'Medium', 'When does the last train depart?', 'Aakhri train kab rawana hoti hai?', 'do,is,departs,at'],
  ['pz-42', 'Questions & Travel', 'Medium', 'Keep walking straight for two blocks.', 'Do blocks tak seedha chalte rahein.', 'to,go,in,walked'],
  ['pz-43', 'Questions & Travel', 'Medium', 'Turn left right after the traffic light.', 'Traffic light ke bilkul baad baayein mudein.', 'in,at,turning,to'],
  ['pz-44', 'Questions & Travel', 'Pro', 'Could you tell me where baggage claim is?', 'Kya aap bata sakte hain ke saman lene ki jagah kahan hai?', 'are,is,that,telling'],
  ['pz-45', 'Questions & Travel', 'Pro', 'I missed my flight because of heavy traffic.', 'Bhaari traffic ki wajah se meri flight chhoot gayi.', 'miss,for,due,was'],
  ['pz-46', 'Questions & Travel', 'Pro', 'How far is the hotel from the station?', 'Station se hotel kitni door hai?', 'long,to,in,are'],
  ['pz-47', 'Questions & Travel', 'Pro', 'May I borrow a pen to fill this form?', 'Kya main yeh form bharne ke liye qalam udhaar le sakta hoon?', 'for,filling,give,can'],
  ['pz-48', 'Questions & Travel', 'Pro', 'Are there any extra luggage charges?', 'Kya saman ke koi izafi charges hain?', 'is,much,for,charging'],
  ['pz-49', 'Questions & Travel', 'Pro', 'My suitcase did not arrive on the belt.', 'Mera suitcase belt par nahi aaya.', 'was,arrived,in,for'],
  ['pz-50', 'Questions & Travel', 'Pro', 'Let me know when we reach the stop.', 'Jab hum stop par pahunchein to mujhe bata dena.', 'tell,reaching,at,will'],

  // 51-75: Office & Polite
  ['pz-51', 'Office & Polite', 'Easy', 'I have a slight headache today.', 'Aaj mere sar mein halka dard hai.', 'am,having,pain,on'],
  ['pz-52', 'Office & Polite', 'Easy', 'I will send the email soon.', 'Main jald hi email bhej doonga.', 'sending,am,to,fast'],
  ['pz-53', 'Office & Polite', 'Easy', 'May I take a day off tomorrow?', 'Kya main kal ek din ki chhutti le sakta hoon?', 'can,taking,leave,for'],
  ['pz-54', 'Office & Polite', 'Easy', 'Sorry, I am running five minutes late.', 'Maaf kijiye, main paanch minute late ho raha hoon.', 'was,go,for,very'],
  ['pz-55', 'Office & Polite', 'Easy', 'Please share the file with me.', 'Meharbani karke yeh file mere saath share karein.', 'to,for,sharing,give'],
  ['pz-56', 'Office & Polite', 'Easy', 'Let us schedule a quick meeting.', 'Chalein ek chhoti meeting tay karte hain.', 'make,for,to,scheduling'],
  ['pz-57', 'Office & Polite', 'Medium', 'I really appreciate your quick response.', 'Main aapke foran jawab ki bahut qadr karta hoon.', 'am,appreciating,for,very'],
  ['pz-58', 'Office & Polite', 'Medium', 'Could you please clarify that point?', 'Kya aap us baat ko thoda wazeh kar sakte hain?', 'clear,to,can,clarifying'],
  ['pz-59', 'Office & Polite', 'Medium', 'I am currently working on the report.', 'Main is waqt report par kaam kar raha hoon.', 'work,in,for,at'],
  ['pz-60', 'Office & Polite', 'Medium', 'Please review the attached document carefully.', 'Meharbani karke saath lagi file ko gaur se dekhein.', 'careful,to,for,looking'],
  ['pz-61', 'Office & Polite', 'Medium', 'Let me double check the final numbers.', 'Mujhe aakhri hisaab dobara check karne dein.', 'for,checking,to,am'],
  ['pz-62', 'Office & Polite', 'Medium', 'We need to meet Friday’s deadline.', 'Humein Jummay ki aakhri tareekh poori karni hai.', 'for,meeting,on,must'],
  ['pz-63', 'Office & Polite', 'Medium', 'Could we move the call to four?', 'Kya hum call chaar baje kar sakte hain?', 'at,for,moving,on'],
  ['pz-64', 'Office & Polite', 'Medium', 'Thanks in advance for your support.', 'Aapki madad ke liye pehle se shukriya.', 'before,to,with,thank'],
  ['pz-65', 'Office & Polite', 'Medium', 'Please keep me updated on progress.', 'Meharbani karke mujhe kaam ki khabar dete rahein.', 'for,in,updating,to'],
  ['pz-66', 'Office & Polite', 'Medium', 'Your voice is breaking up slightly.', 'Aapki aawaz thodi kat rahi hai.', 'cut,in,out,are'],
  ['pz-67', 'Office & Polite', 'Pro', 'Would you mind repeating that last sentence?', 'Kya aap woh aakhri jumla dobara bolenge?', 'to,repeat,could,for'],
  ['pz-68', 'Office & Polite', 'Pro', 'I apologize for the delay in replying.', 'Jawab dene mein takheer ke liye maafi chahta hoon.', 'sorry,to,for,reply'],
  ['pz-69', 'Office & Polite', 'Pro', 'Let us wrap up the meeting early.', 'Chalein meeting ko jaldi samet-te hain.', 'close,to,in,wrapping'],
  ['pz-70', 'Office & Polite', 'Pro', 'That sounds like a solid business plan.', 'Yeh ek mazboot karobari plan lagta hai.', 'sound,is,as,to'],
  ['pz-71', 'Office & Polite', 'Pro', 'We should prioritize the urgent client tasks.', 'Humein client ke zaroori kaamon ko tarjeeh deni chahiye.', 'must,to,for,prioritizing'],
  ['pz-72', 'Office & Polite', 'Pro', 'Could you walk me through these slides?', 'Kya aap mujhe yeh slides samjha sakte hain?', 'in,explain,to,walking'],
  ['pz-73', 'Office & Polite', 'Pro', 'I will follow up with them tomorrow.', 'Main kal unse dobara raabta karoonga.', 'to,am,following,on'],
  ['pz-74', 'Office & Polite', 'Pro', 'Please confirm once you receive the payment.', 'Raqam milte hi meharbani karke tasdeeq kar dein.', 'when,receiving,to,after'],
  ['pz-75', 'Office & Polite', 'Pro', 'It was a pleasure working with you.', 'Aapke saath kaam karke bahut khushi hui.', 'is,for,to,work'],

  // 76-100: Movies & Natural
  ['pz-76', 'Movies & Natural', 'Easy', 'No worries, take all the time you need.', 'Koi fikr nahi, jitna waqt chahiye lein.', 'tension,for,all,taking'],
  ['pz-77', 'Movies & Natural', 'Easy', 'I am on my way right now.', 'Main bilkul abhi raaste mein hoon.', 'in,the,going,at'],
  ['pz-78', 'Movies & Natural', 'Easy', 'Sorry, I did not catch that part.', 'Maaf kijiye, main woh hissa samjha nahi.', 'was,caught,no,understand'],
  ['pz-79', 'Movies & Natural', 'Easy', 'That makes complete sense to me now.', 'Ab mujhe yeh baat bilkul samajh aa gayi.', 'make,for,is,in'],
  ['pz-80', 'Movies & Natural', 'Easy', 'Long time no see, how are you?', 'Bahut arse baad mile, aap kaise hain?', 'saw,seen,is,very'],
  ['pz-81', 'Movies & Natural', 'Easy', 'You totally nailed the presentation today.', 'Aaj aapne presentation mein kamal kar dikhaya.', 'nail,were,very,making'],
  ['pz-82', 'Movies & Natural', 'Medium', 'To be honest, I changed my mind.', 'Sach kahoon to maine apna irada badal liya.', 'honestly,changing,have,for'],
  ['pz-83', 'Movies & Natural', 'Medium', 'Hang on a second, let me check.', 'Ek second ruko, mujhe check karne do.', 'wait,for,in,checking'],
  ['pz-84', 'Movies & Natural', 'Medium', 'I am starving, let us grab lunch.', 'Mujhe sakht bhook lagi hai, chalo dopahar ka khana khate hain.', 'hungry,very,take,for'],
  ['pz-85', 'Movies & Natural', 'Medium', 'It slipped my mind completely yesterday.', 'Kal yeh baat mere dimagh se bilkul nikal gayi.', 'slip,was,in,from'],
  ['pz-86', 'Movies & Natural', 'Medium', 'Let us call it a day now.', 'Chalein ab aaj ka kaam yahin khatam karte hain.', 'say,to,for,making'],
  ['pz-87', 'Movies & Natural', 'Medium', 'You read my mind, I wanted coffee.', 'Aapne mere dil ki baat padh li, mujhe coffee chahiye thi.', 'want,reading,for,in'],
  ['pz-88', 'Movies & Natural', 'Medium', 'Keep your chin up, things get better.', 'Himmat mat haaro, haalat behtar ho jaate hain.', 'face,to,getting,are'],
  ['pz-89', 'Movies & Natural', 'Medium', 'By the way, did you watch that movie?', 'Waise, kya aapne woh film dekhi?', 'was,watched,in,for'],
  ['pz-90', 'Movies & Natural', 'Medium', 'I cannot wait to see you guys!', 'Mujhse aap sab se milne ka intezar nahi ho raha!', 'waiting,for,am,see'],
  ['pz-91', 'Movies & Natural', 'Medium', 'Better late than never, welcome aboard!', 'Der aaye durust aaye, khush aamdeed!', 'then,always,to,for'],
  ['pz-92', 'Movies & Natural', 'Pro', 'Let us figure this out together step by step.', 'Chalein qadam ba qadam mil kar iska hal nikalte hain.', 'find,to,solving,in'],
  ['pz-93', 'Movies & Natural', 'Pro', 'Believe it or not, I learned it myself.', 'Maanein ya na maanein, maine yeh khud seekha.', 'and,was,learning,for'],
  ['pz-94', 'Movies & Natural', 'Pro', 'I had a blast at the wedding last night.', 'Kal raat shaadi mein mujhe bahut maza aaya.', 'was,enjoyed,in,for'],
  ['pz-95', 'Movies & Natural', 'Pro', 'Do not jump to conclusions too fast.', 'Bahut jaldi kisi nateeje par mat pahunchein.', 'on,in,jumping,conclusion'],
  ['pz-96', 'Movies & Natural', 'Pro', 'It is totally up to you whatever you choose.', 'Yeh bilkul aap par hai ke aap jo chunein.', 'on,for,choosing,are'],
  ['pz-97', 'Movies & Natural', 'Pro', 'I am not quite in the mood tonight.', 'Aaj raat mera bilkul mood nahi hai.', 'very,on,for,no'],
  ['pz-98', 'Movies & Natural', 'Pro', 'Cut me some slack, I am still learning.', 'Thodi narmi rakhein, main abhi seekh raha hoon.', 'give,to,learn,for'],
  ['pz-99', 'Movies & Natural', 'Pro', 'That movie kept me on edge all night.', 'Us film ne mujhe poori raat bechain rakha.', 'keep,in,at,to'],
  ['pz-100', 'Movies & Natural', 'Pro', 'At the end of the day, family comes first.', 'Aakhir mein sab se pehle ghar wale aate hain.', 'in,come,are,for'],

  // 101-125: Grammar Mix (Tenses, Conditionals, Prepositions, Passive & Modals)
  ['pz-101', 'Grammar Mix', 'Easy', 'She goes to the office every weekday.', 'Woh haftay ke har kaam wale din daftar jaati hai.', 'go,going,in,are'],
  ['pz-102', 'Grammar Mix', 'Easy', 'They were playing cricket in the park.', 'Woh park mein cricket khel rahe the.', 'was,play,at,on'],
  ['pz-103', 'Grammar Mix', 'Easy', 'He does not drink sweet tea anymore.', 'Woh ab meethi chai nahi peeta.', 'do,drinks,is,no'],
  ['pz-104', 'Grammar Mix', 'Easy', 'Did you finish your homework before dinner?', 'Kya aapne khane se pehle apna kaam khatam kiya?', 'do,finished,were,to'],
  ['pz-105', 'Grammar Mix', 'Easy', 'We have lived here since twenty eighteen.', 'Hum yahan do hazaar athara se reh rahe hain.', 'for,are,living,from'],
  ['pz-106', 'Grammar Mix', 'Medium', 'If it rains tomorrow, we will stay inside.', 'Agar kal barish hui to hum andar rahenge.', 'rained,are,staying,to'],
  ['pz-107', 'Grammar Mix', 'Medium', 'You should drink more water during summer.', 'Garmiyon mein aapko zyada paani peena chahiye.', 'must,to,drinking,in'],
  ['pz-108', 'Grammar Mix', 'Medium', 'The book was written by a young teacher.', 'Yeh kitab ek jawan ustad ne likhi thi.', 'is,wrote,from,for'],
  ['pz-109', 'Grammar Mix', 'Medium', 'Although he was tired, he kept smiling.', 'Agarche woh thaka hua tha, phir bhi muskurata raha.', 'but,because,smile,is'],
  ['pz-110', 'Grammar Mix', 'Medium', 'Neither Ali nor Bilal attended the class.', 'Na Ali aur na hi Bilal ne class li.', 'or,not,attending,was'],
  ['pz-111', 'Grammar Mix', 'Medium', 'I used to live near the old market.', 'Main pehle purani market ke paas rehta tha.', 'use,living,am,for'],
  ['pz-112', 'Grammar Mix', 'Medium', 'She has already left for the station.', 'Woh pehle hi station ke liye nikal chuki hai.', 'is,leaving,to,yet'],
  ['pz-113', 'Grammar Mix', 'Medium', 'Someone left their umbrella behind the door.', 'Kisi ne apni chhatri darwaze ke peeche chhod di.', 'leave,his,in,was'],
  ['pz-114', 'Grammar Mix', 'Medium', 'This coffee tastes much better than yesterday.', 'Yeh coffee kal se kahin zyada behtar lagti hai.', 'taste,more,good,is'],
  ['pz-115', 'Grammar Mix', 'Medium', 'Make sure you arrive on time today.', 'Yaqeeni banayein ke aap aaj waqt par pahunchein.', 'in,at,arriving,to'],
  ['pz-116', 'Grammar Mix', 'Pro', 'If I had more time, I would travel.', 'Agar mere paas zyada waqt hota to main safar karta.', 'have,will,traveling,to'],
  ['pz-117', 'Grammar Mix', 'Pro', 'By next year, I will speak fluently.', 'Agle saal tak main rawani se English boloonga.', 'on,am,speaking,fluent'],
  ['pz-118', 'Grammar Mix', 'Pro', 'The report must be submitted before five.', 'Report paanch baje se pehle jama honi zaroori hai.', 'submit,is,to,for'],
  ['pz-119', 'Grammar Mix', 'Pro', 'Having finished work, he went home early.', 'Kaam khatam karke woh jaldi ghar chala gaya.', 'has,finishing,go,to'],
  ['pz-120', 'Grammar Mix', 'Pro', 'Not only is she smart, she is kind.', 'Woh na sirf zahin hai balki meharban bhi hai.', 'are,she,was,very'],
  ['pz-121', 'Grammar Mix', 'Pro', 'I wish I knew how to swim well.', 'Kaash mujhe achhe se tairna aata hota.', 'know,knowing,am,for'],
  ['pz-122', 'Grammar Mix', 'Pro', 'You had better leave now before rush hour.', 'Behtar hai aap rush se pehle abhi nikal jayein.', 'have,to,leaving,for'],
  ['pz-123', 'Grammar Mix', 'Pro', 'She asked me where I had learned English.', 'Usne mujhse poocha ke maine English kahan se seekhi thi.', 'did,learn,was,to'],
  ['pz-124', 'Grammar Mix', 'Pro', 'Despite the cold weather, we walked outside.', 'Thande mausam ke bawajood hum bahar chale.', 'although,in,walking,for'],
  ['pz-125', 'Grammar Mix', 'Pro', 'The more you listen, the faster you speak.', 'Jitna zyada aap sunenge, utni tezi se bolenge.', 'most,fastest,listening,are'],
];

function normalizeTokenKey(word: string): string {
  return word.toLowerCase().replace(/[^a-z']/g, '');
}

export const EXPANDED_PUZZLE_SENTENCES: PuzzleSentence[] = RAW_PUZZLE_ROWS.map(
  ([id, category, level, english, roman, distractorsCsv]) => {
    const answerKeys = new Set(
      english
        .split(/\s+/)
        .filter(Boolean)
        .map(normalizeTokenKey)
    );
    const distractors = distractorsCsv
      .split(',')
      .map((d) => d.trim())
      .filter((d) => d.length > 0 && !answerKeys.has(normalizeTokenKey(d)));

    return {
      id,
      category,
      level,
      english,
      roman,
      distractors,
    };
  }
);
