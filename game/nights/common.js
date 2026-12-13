// Shared by every night: the small calls (things an aide or a student can do once told), the
// arrest and return-of-circulation questions, the CPR beat, and the ISBAR page of the backpack.
// A night file re-exports what it does not replace.

// The small calls: things an aide or a student can do once told, or that need nothing at all.
export const PUBLIC_CALLS = [
  { id: 'new', short: '新病人報到', need: 'none', bed: '03B', visit: 'v-new',
    text: '學姊，{bed} 剛從急診上來的新病人，生命徵象我都量好了，都正常，跟你報告一下。',
    phone: '好，謝謝，有變化再叫我', phoneReply: '怡君：「好，學姊！」',
    sleepNote: '其實不回也沒事，她只是照規定跟你報告。' },
  { id: 'ins', short: '臥床病人要翻身', need: 'phone', bed: '08A', visit: 'v-ins', night: true,
    text: '學姊，{bed} 臥床的阿伯躺兩個小時了，要幫他翻身嗎？',
    phone: '好，翻身後看一下薦骨的皮膚，有發紅跟我說', phoneReply: '小雯：「好，我翻完跟你回報。」',
    sleepNote: '沒等到你回，小雯不敢自己決定，阿伯多躺了一小時，薦骨有點發紅。' },
  { id: 'iv', short: '阿嬤說會冷', need: 'phone', bed: '03A', visit: 'v-iv',
    text: '學姊，{bed} 的阿嬤說會冷，想多要一條被子。',
    phone: '好，幫她拿一條被子，順便量一下體溫', phoneReply: '怡君：「好，我拿給她。」',
    sleepNote: '等不到你回，怡君先拿了被子給阿嬤，沒事。' },
  { id: 'fam', short: '家屬問出院時間', need: 'phone', bed: '11A', visit: 'v-fam',
    text: '學姊，{bed} 的家屬想問，明天早上幾點可以辦出院？',
    phone: '明天主治醫師查房時會說明，請他們先休息', phoneReply: '佳穎：「好，我跟家屬說。」',
    sleepNote: '家屬在護理站等了半小時，佳穎只好自己先安撫。' },
];
export const DAWN_CALLS = [
  { id: 'stool', short: '三天沒大便', need: 'phone', bed: '08A', visit: 'v-stool',
    text: '學姊，{bed} 的阿伯說三天沒大便，想要軟便藥。',
    phone: '先記在交班單，白班請醫師評估開軟便劑；先鼓勵他多喝溫水', phoneReply: '小雯：「好，我記下來。」',
    sleepNote: '沒回，阿伯又按了兩次叫人鈴，小雯只好跟他說等白班。' },
  { id: 'bp', short: '早上血壓有點高', need: 'none', bed: '03B', visit: 'v-bp',
    text: '學姊，跟你報告一下，{bed} 昨天新來的病人，早上六點量血壓 148/86，他說沒有不舒服。',
    phone: '好，沒有不舒服就先觀察，交班時我會說', phoneReply: '怡君：「好～」',
    sleepNote: '其實不回也沒事：血壓有一點高、人沒有不舒服，可以交給白班追蹤。' },
];
export const DEEP_CALLS = [
  { id: 'temp', short: '體溫 37.8 度', need: 'phone', bed: '11A', visit: 'v-temp',
    text: '學姊，跟你報告一下，{bed} 明天要出院的病人體溫 37.8 度，沒有發抖、沒有不舒服，睡得還不錯。',
    phone: '先多喝水、少蓋一點，一小時後再量，超過 38 度或發抖再叫我', phoneReply: '佳穎：「好，我一小時後再量。」',
    sleepNote: '沒回，佳穎一小時後再量一次：37.4，沒事。' },
];
export const AFTER_PHONE = ['掛上電話，腦袋還在想剛剛那床。', '你在護理紀錄上補了一筆，伸個懶腰。'];

// The CPR question every bed with an arrest shares.
export const ARREST = {
  ask: '病人沒有反應、沒有呼吸！你要？',
  options: [
    { id: 'cpr', text: '確認沒反應、沒呼吸、摸不到頸動脈，大聲求救並立刻壓胸，請人推急救車和 AED', grade: 'best', min: 0, cpr: true },
    { id: 'call', text: '先打電話向值班醫師報告，請他來床邊判斷要不要急救，同時請人推急救車備用', grade: 'bad', min: 3,
      death: '沒有呼吸心跳時，每拖一分鐘，救回來的機會就少很多。發現的人要先叫人、立刻壓胸。' },
  ],
};
export const ROSC = {
  ask: '心跳回來了，但人還沒完全醒。接下來？',
  options: [
    { id: 'icu', text: '持續監測，協助轉加護病房', grade: 'best', min: 20, next: 'done', outcome: 'icu',
      say: '加護病房的學姊推床來接。你把急救紀錄補完，窗外天快亮了。' },
    { id: 'stay', text: '留在一般病房，接上監視器，每 15 分鐘量一次生命徵象', grade: 'ok', min: 3,
      say: '值班醫師阿哲：「他剛剛心跳停過，要轉加護病房。」',
      why: '心跳停過的病人，要在加護病房密切監測。' },
  ],
};

// CPR: chest compressions to a beat (template default).
export const CPR = { presses: 30, slowest: 100, fastest: 120, maxGap: 2.5 };

export const ISBAR_PACK =
{ h: '通知醫師：ISBAR', items: [
      'I 介紹：你是誰、哪一床病人。S 狀況：現在發生什麼事。B 背景：診斷、相關用藥。',
      'A 評估：生命徵象與你的判斷。R 建議：你希望醫師做什麼。',
    ] };
