// 疼痛夜：內外科護理學(1)「疼痛個案的護理」做成的一晚（護理師視角）。
//
// The player is the night charge nurse; the aide and two nursing students ring her. Each bed turns
// one cluster of the unit's exam points into a scene, and carries its own scaffold level:
//   scaffold: 'fade'  逐步撤除：first question shows both hints, the second one, then none
//             'h1'    鷹架提示一：the student may open one hint a question
//             'h2'    鷹架提示二：the student may open two hints a question
//             'none'  無鷹架
// A question's hints live in `hints: [提示一, 提示二]`. Content follows the teacher's A4 handout
// (疼痛_A4複習講義); it is teaching material, not a clinical guideline, and is reviewed by the
// teacher before students play. The rest of the format is the template's (README.md 〈加一床病人〉).

// The unit's knowledge points, each tied to where it is taught in the handout. Every question
// carries `kp: [...]`; the summary and the teacher's page group answers by these.
export const NIGHT = {
  title: '疼痛夜', ward: '外科', unit: '疼痛個案的護理',
  kps: [
    { id: 'P01', name: '疼痛定義：病人說痛就是痛', ref: '講義第 1 節 疼痛的定義' },
    { id: 'P02', name: 'Aδ／C 纖維與致痛、止痛物質', ref: '講義第 2 節 傳導生理' },
    { id: 'P03', name: '閘門控制理論', ref: '講義第 2 節、第 7 節' },
    { id: 'P04', name: '急性痛 vs 慢性痛', ref: '講義第 3 節 疼痛的分類' },
    { id: 'P05', name: '轉移痛（牽扯痛）', ref: '講義第 3 節 依疼痛來源' },
    { id: 'P06', name: 'PQRST 與疼痛評估工具', ref: '講義第 4 節 疼痛評估' },
    { id: 'P07', name: 'WHO 三原則：口服、按時、階梯', ref: '講義第 5 節 WHO 三階梯' },
    { id: 'P08', name: 'NSAIDs 與天花板效應', ref: '講義第 5、6 節 非鴉片類' },
    { id: 'P09', name: '鴉片類副作用：便祕', ref: '講義第 6 節 鴉片類副作用' },
    { id: 'P10', name: '呼吸抑制與 Naloxone', ref: '講義第 6 節 鴉片類副作用' },
    { id: 'P11', name: 'PCA 與 Fentanyl 貼片', ref: '講義第 6 節 止痛藥物總表' },
    { id: 'P12', name: '耐藥性、依賴與成癮迷思', ref: '講義第 6 節、第 8 節第 7 點' },
    { id: 'P13', name: 'Morphine 與 Demerol 的使用', ref: '講義第 6 節 止痛藥物總表' },
    { id: 'P14', name: '非藥物處置 N1–N5', ref: '講義第 7 節 非藥物處置' },
    { id: 'P15', name: '給藥後評值與持續監測', ref: '講義第 8 節 護理處置・評值' },
    { id: 'P16', name: '通知醫師（ISBAR）與護理職權', ref: '小背包〈通知醫師：ISBAR〉' },
  ],
};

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
const ARREST = {
  ask: '病人沒有反應、沒有呼吸！你要？',
  options: [
    { id: 'cpr', text: '確認沒反應、沒呼吸、摸不到頸動脈，大聲求救、廣播急救，請人推急救車和 AED，立刻開始壓胸', grade: 'best', min: 0, cpr: true },
    { id: 'call', text: '先打電話給值班醫師，等他來再決定', grade: 'bad', min: 3,
      death: '沒有呼吸心跳時，每拖一分鐘，救回來的機會就少很多。發現的人要先叫人、立刻壓胸。' },
  ],
};
const ROSC = {
  ask: '心跳回來了，但人還沒完全醒。接下來？',
  options: [
    { id: 'icu', text: '持續監測，協助轉加護病房', grade: 'best', min: 20, next: 'done', outcome: 'icu',
      say: '加護病房的學姊推床來接。你把急救紀錄補完，窗外天快亮了。' },
    { id: 'stay', text: '留在一般病房觀察就好', grade: 'ok', min: 3,
      say: '值班醫師阿哲：「他剛剛心跳停過，要轉加護病房。」',
      why: '心跳停過的病人，要在加護病房密切監測。' },
  ],
};

// 04C · 逐步撤除鷹架：術後急性痛、PQRST、PCA、閘門控制、給藥後再評估
export const POSTOP = {
  id: 'ppostop', bed: '04C', nurse: '怡君', name: '陳先生', who: '陳先生 · 45 歲 · 今天剖腹大腸切除術後',
  scaffold: 'fade',
  short: '傷口好痛，太太一直幫他按止痛按鈕', late: 'worse', extra: 'pain', extraOk: ['3 分'], extraWarn: ['5 分'],
  results: { stable: '陳先生的疼痛降到 3 分，可以睡了' },
  labs: {
    rows: [['血色素 Hb', 11.8, 'g/dL', '13–17', 'L'], ['白血球 WBC', 11.2, '×10³/µL', '4–10', 'H'],
      ['鉀 K', 3.8, 'mmol/L', '3.5–5.1'], ['肌酸酐 Cr', 0.9, 'mg/dL', '0.7–1.3']],
    note: '術後血色素稍低、白血球稍高，在剛開完刀可以接受的範圍。疼痛不會出現在抽血報告上：痛幾分要問病人。',
  },
  call: '學姊，{bed} 的陳先生說傷口好痛，他太太一直幫他按止痛的按鈕。',
  again: '學姊！{bed} 的陳先生痛到發抖，呼吸好淺好快！',
  phone: '叫他忍耐一下，PCA 讓太太繼續幫忙按',
  callWhy: '術後急性痛要到床邊評估；家屬代按 PCA 更是安全問題，可能造成過度鎮靜和呼吸抑制。',
  intro: '學姊，這是陳先生，45 歲，今天早上剖腹大腸切除，接著靜脈 PCA。他說傷口好痛，太太一直幫他按按鈕。',
  introLate: '學姊你終於來了！陳先生痛到一直發抖，呼吸好淺！',
  states: {
    start: { hr: 112, bp: [148, 92], spo2: 97, pain: null, mind: '清醒，但皺眉呻吟，抱著肚子不敢動' },
    scored: { hr: 112, bp: [148, 92], spo2: 97, pain: '8 分', mind: '清醒，但說傷口像刀割，咳嗽翻身更痛' },
    sleepy: { hr: 84, bp: [122, 74], spo2: 92, pain: undefined, mind: '昏昏欲睡，叫才會醒，呼吸 10 次/分' },
    worse: { hr: 120, bp: [156, 96], spo2: 96, pain: '9 分', mind: '痛到一直呻吟、冒汗，不敢深呼吸' },
    eased: { hr: 98, bp: [136, 84], spo2: 97, pain: '5 分', mind: '清醒，比較能放鬆' },
    relief: { hr: 86, bp: [128, 80], spo2: 98, pain: '3 分', mind: '清醒，表情放鬆，可以慢慢翻身', calm: true },
    warned: { hr: 128, bp: [160, 98], spo2: 95, pain: '10 分', mind: '痛到發抖，呼吸淺快' },
  },
  steps: {
    first: {
      ask: '陳先生抱著肚子呻吟。你先做什麼？',
      kp: ['P06', 'P01', 'P04'],
      askWarn: '陳先生痛到發抖。你先做什麼？',
      hints: ['疼痛處置的第一步一定是「評估」，而且要用工具。',
        '用數字量表（0–10）問痛幾分，再用 PQRST 問：誘發／緩解、性質、部位、程度、時間。'],
      options: [
        { id: 'nrs', text: '請他用 0–10 分說有多痛，再用 PQRST 問清楚', grade: 'best', min: 3, state: 'scored', next: 'pca',
          say: '陳先生：「8 分……像刀割，咳嗽、翻身最痛，躺著不動好一點。」心跳 112、血壓 148/92、一直冒汗：急性痛的交感神經反應。' },
        { id: 'tough', text: '跟他說手術完本來就會痛，忍一下就過去了', grade: 'bad', min: 2, state: 'worse',
          say: '陳先生咬著牙不再說話，冷汗一直冒。',
          why: '病人說痛就是痛，要相信並重視病人的主訴；沒評估就叫病人忍，違反疼痛護理第一原則。' },
        { id: 'look', text: '看他的表情和生命徵象判斷就好，不用一直問痛幾分', grade: 'ok', min: 2,
          say: '你看了一眼監視器，還是不知道他有多痛。',
          why: '疼痛是主觀感受，以病人自述為準。表情、生命徵象是輔助的客觀資料，不能取代量表。' },
      ],
    },
    pca: {
      ask: '陳太太說：「他睡著時看起來也很痛，所以我一直幫他按。」你怎麼做？',
      kp: ['P11', 'P10'],
      hints: ['PCA 的「P」是誰？', 'PCA 有鎖定時間和劑量上限，安全的前提是「只有病人本人清醒時自己按」。'],
      options: [
        { id: 'teach', text: '先數呼吸、看意識，再跟太太說明 PCA 只能病人自己按，請她改用陪伴、按摩', grade: 'best', min: 4, next: 'nonpharm',
          say: '呼吸 16 次/分、叫得醒，還好。你跟陳太太說：「PCA 是病人自己控制的，睡著就不會按，這是保護他不要藥打太多。」陳太太點點頭。' },
        { id: 'praise', text: '稱讚太太很細心，請她繼續幫忙按', grade: 'bad', min: 10, state: 'sleepy',
          say: '十分鐘後，陳先生叫不太醒了，呼吸變得很慢。',
          why: '家屬代按會在病人睡著、已經夠量時仍持續給藥，造成過度鎮靜和呼吸抑制。PCA 只能病人本人按。' },
        { id: 'takeaway', text: '把 PCA 按鈕收到護理站，要用再來找護理師', grade: 'ok', min: 2, state: 'worse',
          say: '沒了按鈕，陳先生痛起來只能按叫人鈴等你。',
          why: 'PCA 的好處是病人能及時自己給藥、血中濃度穩定。收走按鈕會讓疼痛控制變差；正確做法是教導正確使用。' },
      ],
    },
    nonpharm: {
      ask: '陳先生想翻身、咳痰，但不敢動。除了藥物，你還可以？',
      kp: ['P03', 'P14'],
      hints: ['想想「粗的關門、細的開門」。', '刺激較粗的觸覺纖維能在脊髓後角把閘門關小：按摩、冷熱敷、TENS；翻身咳嗽時用枕頭固定傷口。'],
      options: [
        { id: 'gate', text: '教他用枕頭壓住傷口再翻身、咳嗽，輕輕按摩傷口周圍，配合深慢呼吸', grade: 'best', min: 6, state: 'eased', next: 'reassess',
          say: '陳先生抱著枕頭，跟著你慢慢翻身：「這樣好多了。」按摩刺激較粗的神經纖維，把痛的「閘門」關小。' },
        { id: 'heat', text: '在剛縫合的傷口上直接熱敷', grade: 'bad', min: 5, state: 'worse',
          say: '陳先生：「好燙……傷口更脹了。」',
          why: '剛縫合的手術傷口不要直接熱敷，可能增加腫脹、出血。冷熱敷要避開新鮮傷口，依醫囑和單位規範使用。' },
        { id: 'still', text: '叫他整晚都不要動，比較不會痛', grade: 'ok', min: 2,
          say: '陳先生僵著不動，呼吸也越來越淺。',
          why: '術後要翻身、深呼吸、咳嗽，預防肺擴張不全和血栓。用枕頭固定傷口能減輕翻身時的痛。' },
      ],
    },
    reassess: {
      ask: '你依醫囑從靜脈追加了一次止痛藥。什麼時候要再評估？',
      kp: ['P15'],
      hints: ['給藥之後要「評值」：藥效高峰在什麼時候？', '靜脈約 15–30 分鐘、口服約 1 小時後再評估疼痛分數與副作用。'],
      options: [
        { id: 'iv30', text: '15–30 分鐘後再評估疼痛分數，也看呼吸和意識', grade: 'best', min: 30, state: 'relief', next: 'done', outcome: 'stable',
          say: '30 分鐘後：「3 分，可以睡了。」呼吸 16 次/分、叫得醒。你把分數記進護理紀錄。' },
        { id: 'morning', text: '打完就好了，明天早上交班前再問', grade: 'bad', min: 5, state: 'worse',
          say: '凌晨陳先生又痛醒，按了叫人鈴。',
          why: '給藥後要評值效果與副作用：靜脈約 15–30 分鐘、口服約 1 小時後再評估。' },
        { id: 'two', text: '兩個小時後再來看', grade: 'ok', min: 3,
          say: '你走回護理站，心裡有點不踏實。',
          why: '靜脈給藥 15–30 分鐘就達作用高峰，這時評估最看得出效果和呼吸抑制等副作用；兩小時太晚。' },
      ],
    },
  },
  warn: { state: 'warned', line: '怡君：「學姊！陳先生痛到發抖，呼吸好淺好快！」', log: '陳先生痛到發抖、呼吸淺快' },
  fail: {
    title: '陳先生的疼痛整晚沒有控制好',
    text: '術後急性痛沒控制好，病人不敢咳嗽、深呼吸和翻身，肺擴張不全、肺炎、延遲下床的風險都會上升，也可能變成慢性痛。',
  },
  card: {
    title: '術後急性痛與 PCA：國考重點',
    points: [
      '病人說痛就是痛：先用 NRS（0–10）＋PQRST 評估。P 是加重／緩解因子，部位是 R。',
      '急性痛「看得到」：交感興奮，心跳、血壓、呼吸上升，冒汗、皺眉、呻吟。',
      'PCA 只能病人本人按，家屬不可代按；監測呼吸次數與意識。',
      '非藥物要搭配藥物：按摩、冷熱敷、TENS 都是閘門控制理論。給藥後 IV 15–30 分鐘、PO 約 1 小時再評估。',
    ],
  },
};

// 06B · 鷹架提示二：鴉片類呼吸抑制、Naloxone vs Flumazenil、拮抗後再監測
export const OPIOID = {
  id: 'popioid', bed: '06B', nurse: '小雯', name: '黃阿嬤', who: '黃阿嬤 · 70 歲 · 肺癌骨轉移，今天嗎啡加量',
  scaffold: 'h2', night: true,
  short: '半夜叫不太醒，呼吸好慢', late: 'worse', extra: 'rr', extraOk: ['16 次/分', '18 次/分'], extraWarn: ['10 次/分'],
  results: { stable: '黃阿嬤的呼吸抑制解除了，疼痛也重新控制', icu: '黃阿嬤救回來了，轉進加護病房' },
  labs: {
    rows: [['酸鹼值 pH', '7.29', '', '7.35–7.45', 'L'], ['二氧化碳分壓 PaCO₂', 58, 'mmHg', '35–45', 'H'],
      ['肌酸酐 Cr', 1.8, 'mg/dL', '0.6–1.2', 'H'], ['鈉 Na', 136, 'mmol/L', '135–145']],
    note: '呼吸太慢，二氧化碳排不出去，血液偏酸（嗎啡降低呼吸中樞對 CO₂ 的敏感度）。腎功能偏差，嗎啡代謝物排得慢，更容易過量。',
  },
  call: '學姊，{bed} 的黃阿嬤半夜叫不太醒，呼吸好像很慢。',
  again: '學姊！{bed} 的阿嬤嘴唇發紫，好久才吸一口氣！',
  phone: '她今天嗎啡加量，應該只是睡比較熟，讓她睡',
  callWhy: '用鴉片類後叫不太醒、呼吸變慢，是呼吸抑制的警訊，也是最危險的副作用。要有人馬上到床邊數呼吸、叫醒她。',
  intro: '學姊，這是黃阿嬤，70 歲，肺癌骨轉移。今天下午嗎啡加量，九點又打了一次。我剛剛量生命徵象，她叫不太醒。',
  introLate: '學姊！阿嬤嘴唇發紫了，好久才吸一口氣！',
  states: {
    start: { hr: 62, bp: [102, 60], spo2: 89, rr: null, mind: '叫不太醒，大聲叫才哼一聲；瞳孔很小' },
    counted: { hr: 62, bp: [102, 60], spo2: 88, rr: '8 次/分', mind: '叫不太醒，拍肩才哼一聲；瞳孔很小' },
    roused: { hr: 70, bp: [106, 62], spo2: 93, rr: '10 次/分', mind: '大聲叫、拍肩會睜眼，又睡回去' },
    worse: { hr: 54, bp: [92, 54], spo2: 82, rr: '6 次/分', mind: '叫不醒，嘴唇發紫' },
    reversed: { hr: 88, bp: [128, 74], spo2: 96, rr: '16 次/分', mind: '清醒，會回答' },
    pain: { hr: 96, bp: [136, 80], spo2: 96, rr: '18 次/分', mind: '清醒，說骨頭又開始痛', calm: true },
    warned: { hr: 48, bp: [86, 50], spo2: 78, rr: '4 次/分', mind: '沒有反應，呼吸很慢很淺' },
    arrest: { hr: 0, bp: null, spo2: null, rr: '0', mind: '沒有反應、沒有呼吸' },
    rosc: { hr: 96, bp: [98, 58], spo2: 92, rr: '14 次/分', mind: '心跳回來了，慢慢睜眼' },
  },
  steps: {
    first: {
      ask: '黃阿嬤叫不太醒、瞳孔很小。你先做什麼？',
      kp: ['P10'],
      askWarn: '阿嬤嘴唇發紫、呼吸很慢。你先做什麼？',
      hints: ['鴉片類「最危險」的副作用是什麼？要先評估哪一項生命徵象？',
        '完整數一分鐘的呼吸次數和深度，同時大聲叫她、拍肩；呼吸少於 10 次/分就是呼吸抑制。'],
      options: [
        { id: 'count', text: '大聲叫她、拍肩，同時數一分鐘的呼吸次數和深度', grade: 'best', min: 2, state: 'counted', next: 'act',
          say: '小雯盯著錶：「一分鐘……8 次，好淺。」血氧 88%。' },
        { id: 'sleep', text: '加量後本來就比較好睡，讓她休息', grade: 'bad', min: 15, state: 'worse',
          say: '十五分鐘後，小雯又跑來：「學姊，阿嬤嘴唇好紫！」',
          why: '嗜睡、叫不醒加上呼吸慢，是嗎啡過量造成的呼吸抑制，不是睡得熟。' },
        { id: 'more', text: '她白天說很痛，再給一次止痛藥讓她睡安穩一點', grade: 'bad', min: 3, state: 'worse',
          say: '藥推下去沒多久，阿嬤的呼吸更慢了。',
          why: '已經過度鎮靜還追加鴉片類，會讓呼吸抑制更嚴重，甚至呼吸停止。' },
      ],
    },
    act: {
      ask: '呼吸 8 次/分、血氧 88%。接下來？',
      kp: ['P10', 'P16'],
      hints: ['先處理「現在」的危險：停什麼、給什麼、叫誰？',
        '停止鴉片類、給氧、持續叫醒並鼓勵深呼吸，同時用 ISBAR 通知醫師、備好拮抗劑和急救車。'],
      options: [
        { id: 'stop', text: '停掉嗎啡、給氧、持續叫醒她，請護生推急救車，你用 ISBAR 通知醫師', grade: 'best', min: 4, state: 'roused', next: 'drug',
          say: '「（I）我是外科護理師，06B 黃阿嬤。（S）叫不太醒、呼吸 8 次/分、血氧 88%、瞳孔縮小。（B）肺癌骨轉移，今天嗎啡加量。（A）疑似鴉片類呼吸抑制，已停藥、給氧。（R）請馬上來看，是否給拮抗劑。」值班醫師阿哲：「我馬上到。」' },
        { id: 'self', text: '先從急救車拿拮抗劑整支推下去，醫師之後再補醫囑', grade: 'bad', min: 3, state: 'worse',
          say: '你拿著藥猶豫：沒有醫囑，這支能推嗎？',
          why: '拮抗劑也是藥，要有醫囑才能給；而且要稀釋後慢慢給，一次整支推，疼痛和戒斷症狀會一下子全回來。' },
        { id: 'record', text: '先把生命徵象寫進紀錄，等早上醫師查房再報告', grade: 'ok', min: 10, state: 'worse',
          say: '你打完紀錄回來，阿嬤的呼吸更慢了。',
          why: '呼吸抑制會進展成呼吸停止，要馬上處理、立刻通知醫師，不能等早上。' },
      ],
    },
    drug: {
      ask: '醫師來了：「準備拮抗劑。」要準備哪一個？',
      kp: ['P10'],
      hints: ['拮抗劑要對應「哪一類藥」。', '嗎啡是鴉片類 → 鴉片類拮抗劑。Flumazenil 拮抗的是 Benzodiazepine。'],
      options: [
        { id: 'naloxone', text: 'Naloxone（Narcan®），依醫囑稀釋後慢慢給', grade: 'best', min: 5, state: 'reversed', next: 'after',
          say: '稀釋的 Naloxone 慢慢推進去，兩分鐘後阿嬤睜開眼：「我……睡好久喔。」呼吸 16 次/分。' },
        { id: 'flumazenil', text: 'Flumazenil（Anexate®）', grade: 'bad', min: 3, state: 'worse',
          say: '藥打了，阿嬤一點反應都沒有。',
          why: 'Flumazenil 是 Benzodiazepine（如 Valium）的拮抗劑，對嗎啡無效。鴉片類拮抗劑是 Naloxone。' },
        { id: 'atropine', text: 'Atropine', grade: 'bad', min: 3, state: 'worse',
          say: '心跳快了一點，呼吸還是很慢。',
          why: 'Atropine 用於心搏過緩、有機磷中毒，不能拮抗鴉片類。' },
      ],
    },
    after: {
      ask: '阿嬤醒了，呼吸 16 次/分。接下來？',
      kp: ['P10', 'P15', 'P07'],
      hints: ['Naloxone 和嗎啡，誰的作用時間比較長？', 'Naloxone 作用比嗎啡短，呼吸抑制可能再出現；也要重新評估疼痛，拮抗後痛會回來。'],
      options: [
        { id: 'monitor', text: '持續監測呼吸、意識和血氧，重新評估疼痛，報告醫師調整止痛計畫', grade: 'best', min: 20, state: 'pain', next: 'done', outcome: 'stable',
          say: '半小時後阿嬤說：「骨頭又開始痛了。」你評估 6 分並報告醫師。醫師調整嗎啡劑量、改成定時給，請你每小時看一次呼吸。' },
        { id: 'leave', text: '醒了就沒事了，回護理站', grade: 'bad', min: 30, state: 'roused',
          say: '半小時後，小雯又來：「學姊，阿嬤又叫不太醒了……」',
          why: 'Naloxone 的作用時間比嗎啡短，藥效退了呼吸抑制可能再出現，要持續監測。' },
        { id: 'never', text: '以後都不要再給她嗎啡了', grade: 'ok', min: 2, state: 'pain',
          say: '阿嬤皺著眉：「那我的骨頭痛怎麼辦……」',
          why: '癌末重度痛仍需要強效鴉片類。正確做法是請醫師調整劑量、監測副作用，不是停用。' },
      ],
    },
    arrest: ARREST,
    rosc: ROSC,
  },
  warn: { state: 'warned', line: '小雯：「學姊！阿嬤好久才吸一口氣，嘴唇發紫了！」', log: '黃阿嬤呼吸 4 次/分、發紺' },
  arrestLine: '小雯：「學姊！阿嬤沒有呼吸了！摸不到脈搏！」',
  cprNext: 'rosc', cprState: 'rosc',
  cprLine: '壓了兩分鐘，急救小組接手，醫師給了 Naloxone。「學姊！摸得到脈搏了！」',
  card: {
    title: '鴉片類呼吸抑制：國考重點',
    points: [
      '鴉片類最常見的副作用是便祕，最危險的是呼吸抑制。',
      '叫不太醒＋呼吸變慢（< 10 次/分）＋瞳孔縮小 → 停藥、給氧、叫醒、立刻通知醫師。',
      '拮抗劑是 Naloxone（Narcan®），稀釋後慢慢給；Flumazenil 是 BZD 的拮抗劑。',
      'Naloxone 作用比嗎啡短，給完要持續監測呼吸，並重新評估疼痛。',
    ],
  },
};

// 07C · 鷹架提示一：慢性癌痛的表現、WHO 三原則、成癮迷思、便祕
export const CANCER = {
  id: 'pcancer', bed: '07C', nurse: '小雯', name: '林先生', who: '林先生 · 58 歲 · 胰臟癌，慢性癌痛',
  scaffold: 'h1',
  short: '說不痛，可是整晚閉著眼不講話', late: 'worse', extra: 'pain', extraOk: ['3 分'], extraWarn: ['5 分'],
  results: { stable: '林先生按時吃藥後降到 3 分，終於睡著了' },
  labs: {
    rows: [['白蛋白 Albumin', 2.8, 'g/dL', '3.5–5.0', 'L'], ['血色素 Hb', 10.2, 'g/dL', '13–17', 'L'],
      ['鈣 Ca', 9.0, 'mg/dL', '8.5–10.5'], ['肌酸酐 Cr', 0.8, 'mg/dL', '0.7–1.3']],
    note: '白蛋白和血色素偏低，和癌症、營養不良有關。疼痛分數不會出現在報告上：要問病人。',
  },
  call: '學姊，{bed} 林先生的太太說他整晚閉著眼不講話，問他都說不痛，她很擔心。',
  again: '學姊！{bed} 的林先生痛到縮成一團，太太在哭！',
  phone: '他說不痛就好，請太太讓他休息',
  callWhy: '慢性癌痛的人身體會適應，表現沉默、退縮、閉目靜臥，生命徵象可能正常。「看起來不痛」不等於不痛，要到床邊用量表問。',
  intro: '學姊，這是林先生，58 歲，胰臟癌。醫師開了口服嗎啡，可是他說痛才吃。太太說他今晚都不講話。',
  introLate: '學姊……林先生痛到縮成一團，太太一直哭。',
  states: {
    start: { hr: 84, bp: [122, 76], spo2: 97, pain: null, mind: '清醒，閉著眼、不太說話' },
    asked: { hr: 84, bp: [122, 76], spo2: 97, pain: '7 分', mind: '清醒，但說「其實很痛，想忍到受不了再吃藥」' },
    worse: { hr: 102, bp: [140, 88], spo2: 97, pain: '9 分', mind: '痛到縮成一團，呻吟' },
    eased: { hr: 80, bp: [120, 74], spo2: 97, pain: '3 分', mind: '清醒，表情放鬆，願意和太太聊天', calm: true },
    constip: { hr: 86, bp: [124, 78], spo2: 97, pain: undefined, mind: '清醒，但說肚子脹、四天沒解大便' },
    warned: { hr: 108, bp: [146, 90], spo2: 96, pain: '10 分', mind: '痛到哭，整夜睡不著' },
  },
  steps: {
    first: {
      ask: '林先生閉著眼、安靜躺著，生命徵象都正常。你怎麼判斷他痛不痛？',
      kp: ['P04', 'P06', 'P01'],
      hints: ['慢性痛和急性痛的表現一樣嗎？「急性看得到、慢性藏起來」。'],
      options: [
        { id: 'ask', text: '坐下來，用 0–10 分量表問他，也問他怎麼看止痛藥', grade: 'best', min: 5, state: 'asked', next: 'clock',
          say: '林先生睜開眼：「7 分……其實很痛。我怕吃藥會上癮，想說忍到受不了再吃。」' },
        { id: 'vital', text: '生命徵象正常又很安靜，表示疼痛控制得很好', grade: 'bad', min: 2, state: 'worse',
          say: '凌晨一點，太太跑出來：「他痛到縮成一團了！」',
          why: '慢性痛（> 6 個月）身體已適應，交感反應不明顯，常沉默、退縮、閉目靜臥。要用量表問，不能用「看起來不痛」判斷。' },
        { id: 'face', text: '看他沒有皺眉，應該不痛', grade: 'ok', min: 1,
          say: '太太在旁邊欲言又止。',
          why: '表情只是輔助，慢性痛病人常不表現出來；以病人自述為準。' },
      ],
    },
    clock: {
      ask: '林先生說「痛到受不了才吃」。醫師開的是口服嗎啡，你怎麼說明？',
      kp: ['P07'],
      hints: ['WHO 給藥三原則之一，和「時鐘」有關。'],
      options: [
        { id: 'clock', text: '說明要按時吃，在疼痛變嚴重之前吃，血中濃度才穩定', grade: 'best', min: 4, next: 'myth',
          say: '「止痛藥就像固定時間吃的降血壓藥，按時吃，痛就不會一波一波衝上來。」林先生：「原來不用等痛才吃。」' },
        { id: 'prn', text: '對，痛的時候再吃，可以少吃一點', grade: 'bad', min: 2, state: 'worse',
          say: '林先生點點頭，繼續忍著。',
          why: 'WHO 原則 By the clock：按時給藥，在疼痛加劇前給。痛到受不了才吃，要更大劑量才壓得下來。' },
        { id: 'inject', text: '請醫師改成打針，比較快、比較有效', grade: 'ok', min: 3,
          say: '醫師在電話裡說：「他吞得下去，先按時口服。」',
          why: 'WHO 原則 By the mouth：能口服就口服，是癌痛首選途徑（96 專普一考過）。' },
      ],
    },
    myth: {
      ask: '林先生還是擔心：「吃嗎啡會不會上癮？」你怎麼回答？',
      kp: ['P12', 'P14'],
      hints: ['分清楚耐藥性、生理依賴、心理依賴和成癮。'],
      options: [
        { id: 'explain', text: '說明依醫囑控制癌痛很少造成成癮；需要調劑量是耐藥性，不是上癮，醫師會評估', grade: 'best', min: 5, state: 'eased', next: 'side',
          say: '林先生和太太對看一眼：「那我今晚就按時吃。」一小時後再評估：3 分，他第一次願意和太太聊天。' },
        { id: 'endure', text: '會喔，所以能忍就盡量忍', grade: 'bad', min: 2, state: 'worse',
          say: '林先生把藥杯推開。',
          why: '這是錯誤觀念。澄清成癮的擔心、指導正確用藥，是疼痛護理措施之一；忍痛會影響睡眠、情緒和生活品質。' },
        { id: 'music', text: '那就不吃藥，改聽音樂、按摩就好', grade: 'ok', min: 5,
          say: '音樂放了，林先生的眉頭還是皺著。',
          why: '非藥物處置是「搭配」藥物，不是取代；重度癌痛仍需依三階梯給藥。' },
      ],
    },
    side: {
      ask: '開始按時吃嗎啡，最常見、而且要預防性處理的副作用是？',
      kp: ['P09'],
      hints: ['這個副作用不會因為耐藥而消失。'],
      options: [
        { id: 'stool', text: '便祕：依醫囑預防性給軟便劑，多喝水、高纖飲食、適度活動', grade: 'best', min: 3, next: 'done', outcome: 'stable',
          say: '你和醫師確認了軟便劑的醫囑，也教太太準備高纖的木瓜和溫開水。林先生：「謝謝學姊，今晚應該睡得著了。」' },
        { id: 'resp', text: '呼吸抑制：所以劑量要盡量少', grade: 'ok', min: 2,
          say: '太太緊張地問：「那要不要少吃一點？」',
          why: '呼吸抑制是「最危險」的，「最常見」的是便祕。按時用藥、規律監測呼吸即可，不需要為此讓病人痛。' },
        { id: 'later', text: '等便祕了再處理就好', grade: 'bad', min: 2, state: 'constip',
          say: '四天後，林先生肚子脹得吃不下飯。',
          why: '鴉片類造成的便祕不會因耐藥而消失，要預防性給軟便劑或緩瀉劑。' },
      ],
    },
  },
  warn: { state: 'warned', line: '小雯：「學姊！林先生痛到哭，太太也在哭……」', log: '林先生疼痛 10 分' },
  fail: {
    title: '林先生的癌痛整晚沒有控制好',
    text: '慢性癌痛沒被看見，病人忍著痛、睡不著、越來越退縮。用量表問、按時給藥、澄清成癮迷思，是癌痛護理的三件事。',
  },
  card: {
    title: '慢性癌痛：國考重點',
    points: [
      '慢性痛「藏起來」：沉默、退縮、閉目靜臥，生命徵象可能正常，要用量表問。',
      'WHO 三原則「嘴巴、時鐘、梯子」：口服優先、按時給藥、依三階梯；癌末首選口服嗎啡。',
      '澄清成癮迷思：需要調劑量是耐藥性；成癮＝生理依賴＋心理依賴。',
      '鴉片類最常見副作用是便祕，要預防性給軟便劑。Fentanyl 貼片 12–24 小時起效、每 72 小時換。',
    ],
  },
};

// 11C · 無鷹架：轉移痛（MI 放射到左手臂、下頷）、PQRST 的 R、Morphine 與 Demerol
export const REFERRED = {
  id: 'preferred', bed: '11C', nurse: '佳穎', name: '吳伯伯', who: '吳伯伯 · 66 歲 · 糖尿病、高血壓，因膝關節炎住院',
  scaffold: 'none',
  short: '左手臂和下巴痠痛，想要痠痛貼布', late: 'worse', extra: 'ekg', extraOk: ['竇性心律'], extraWarn: [],
  results: { cath: '吳伯伯及時送進心導管室，打通了血管', icu: '吳伯伯救回來了，轉進加護病房' },
  labs: {
    rows: [['心肌旋轉蛋白 Troponin I', 2.6, 'ng/mL', '< 0.04', 'H'], ['CK-MB', 28, 'ng/mL', '< 5', 'H'],
      ['血糖 Glucose', 212, 'mg/dL', '70–140', 'H'], ['鉀 K', 4.0, 'mmol/L', '3.5–5.1']],
    note: '心肌旋轉蛋白和 CK-MB 都升高，證實心肌受損。不過心電圖 ST 上升時，不用等報告就要啟動再灌流。',
  },
  call: '學姊，{bed} 的吳伯伯說左手臂和下巴痠痠痛痛的，想要一片痠痛貼布。',
  again: '學姊！{bed} 的吳伯伯冒冷汗、胸口好悶，臉色好白！',
  phone: '請他先休息，等一下我拿痠痛貼布過去',
  callWhy: '左手臂、下頷痠痛可能是心肌缺氧的轉移痛，糖尿病人的心臟痛常常不典型。要到床邊評估、做心電圖。',
  intro: '學姊，這是吳伯伯，66 歲，有糖尿病、高血壓，因為膝關節炎住院。他說左手臂和下巴痠痛，想要貼布。',
  introLate: '學姊！吳伯伯一直冒冷汗，說胸口好悶！',
  states: {
    start: { hr: 96, bp: [152, 90], spo2: 96, ekg: null, mind: '清醒，揉著左手臂，有點冒汗' },
    pqrst: { hr: 96, bp: [152, 90], spo2: 96, ekg: null, mind: '清醒，但說胸口悶悶的，痛到左手和下巴' },
    ekgdone: { hr: 98, bp: [150, 88], spo2: 95, ekg: 'ST 段上升', mind: '清醒，但冒冷汗、胸悶' },
    worse: { hr: 112, bp: [138, 84], spo2: 93, ekg: undefined, mind: '冒冷汗、胸口很悶、噁心' },
    treated: { hr: 84, bp: [132, 80], spo2: 97, ekg: undefined, mind: '清醒，胸悶減輕', calm: true },
    warned: { hr: 124, bp: [96, 60], spo2: 90, ekg: undefined, mind: '臉色蒼白、冒冷汗、很喘' },
    arrest: { hr: 0, bp: null, spo2: null, ekg: '心室顫動', mind: '沒有反應、沒有呼吸' },
    rosc: { hr: 102, bp: [102, 62], spo2: 93, ekg: 'ST 段上升', mind: '心跳回來了，還沒完全醒' },
  },
  steps: {
    first: {
      ask: '吳伯伯揉著左手臂，說痠痛想要貼布。你先做什麼？',
      kp: ['P05', 'P06'],
      askWarn: '吳伯伯冒冷汗、胸悶。你先做什麼？',
      options: [
        { id: 'pqrst', text: '用 PQRST 問清楚：什麼時候開始、什麼情況會痛、哪裡痛、有沒有痛到別處', grade: 'best', min: 3, state: 'pqrst', next: 'ekg',
          say: '吳伯伯：「剛剛走去廁所回來就開始，胸口悶悶的，痛到左手跟下巴，5 分。」MI 的痛會從胸骨放射到左手臂和下頷：這是轉移痛。' },
        { id: 'patch', text: '他是膝關節炎住院，應該是肌肉痠痛，先貼痠痛貼布', grade: 'bad', min: 3, state: 'worse',
          say: '貼布貼上了，吳伯伯的冷汗卻越來越多。',
          why: '左手臂、下頷痛可能是心肌梗塞的轉移痛（牽扯痛）；糖尿病人的心臟痛常不典型。沒評估就當肌肉痛，會延誤治療。' },
        { id: 'nsaid', text: '給他一顆平常吃的消炎止痛藥（NSAID）', grade: 'bad', min: 3, state: 'worse',
          say: '藥吞下去，胸口還是悶。',
          why: '沒有評估就給藥；止痛藥可能掩蓋心肌缺氧的症狀。要先評估、找出原因。' },
      ],
    },
    ekg: {
      ask: '胸口悶，痛到左手和下巴。接下來？',
      kp: ['P05', 'P16'],
      options: [
        { id: 'ecg', text: '讓他臥床休息、給氧，馬上做 12 導程心電圖，並用 ISBAR 通知醫師', grade: 'best', min: 8, state: 'ekgdone', next: 'drug', draw: true,
          say: '心電圖跑出來：II、III、aVF 的 ST 段上升。「（I）11C 吳伯伯。（S）胸悶放射到左手和下巴。（B）糖尿病、高血壓。（A）血壓 150/88、心跳 98，心電圖下壁 ST 上升。（R）請馬上來看，是否啟動心導管室。」阿哲：「馬上到，先抽心肌酵素。」' },
        { id: 'walk', text: '扶他去走廊走一走，看看會不會好一點', grade: 'bad', min: 5, state: 'worse',
          say: '走不到十步，吳伯伯就扶著牆喘。',
          why: '疑似心肌缺氧要立刻臥床休息、減少耗氧，不可活動。' },
        { id: 'wait', text: '先觀察半小時，沒好再通知醫師', grade: 'ok', min: 30, state: 'worse',
          say: '半小時過去，胸悶沒有好，冷汗更多了。',
          why: '疑似急性冠心症要搶時間（時間就是心肌），應立刻做心電圖並通知醫師。' },
      ],
    },
    drug: {
      ask: '醫師開了舌下 NTG，胸痛沒緩解可給 Morphine。給 Morphine 你要注意？',
      kp: ['P13', 'P10'],
      options: [
        { id: 'watch', text: '給藥前後監測血壓、呼吸次數和意識：它能止痛、減輕心臟負荷，但會呼吸抑制、低血壓', grade: 'best', min: 10, state: 'treated', next: 'done', outcome: 'cath',
          say: 'NTG 含了一顆，胸悶從 5 分降到 2 分。心導管室打來說準備好了，你和傳送員阿凱一起推吳伯伯下樓。' },
        { id: 'demerol', text: '改用 Demerol，比較不會上癮', grade: 'ok', min: 3,
          say: '阿哲：「不用，照醫囑用 Morphine，你注意呼吸跟血壓就好。」',
          why: 'Demerol 短效、代謝物蓄積易抽搐，不適合長期止痛；急性心肌梗塞止痛常用 Morphine，重點是監測呼吸與血壓。' },
        { id: 'loo', text: '給完藥讓他自己去上廁所', grade: 'bad', min: 5, state: 'worse',
          say: '吳伯伯站起來一陣頭暈，差點跌倒。',
          why: '急性期要臥床休息、用床旁便盆或尿壺；NTG、Morphine 也容易造成姿勢性低血壓而跌倒。' },
      ],
    },
    arrest: ARREST,
    rosc: ROSC,
  },
  warn: { state: 'warned', line: '佳穎：「學姊！吳伯伯臉色好白，一直冒冷汗！」', log: '吳伯伯血壓下降、冒冷汗' },
  arrestLine: '佳穎：「學姊！吳伯伯沒有反應了！監視器上是心室顫動！」',
  cprNext: 'rosc', cprState: 'rosc',
  cprLine: '壓了兩分鐘，AED 分析後電擊一次，再壓。「學姊！摸得到脈搏了！」',
  card: {
    title: '轉移痛：國考重點',
    points: [
      '痛的位置不一定是病灶：MI 的痛從胸骨放射到左肩、左手臂內側、下頷，屬於轉移痛（牽扯痛）。',
      '其他轉移痛：膽囊炎 → 右肩胛；胰臟炎 → 背部；闌尾炎早期在肚臍周圍，之後轉到右下腹。',
      '用 PQRST 的 R（Region／Radiation）問「痛到哪裡」，才抓得到轉移痛。',
      'Morphine 能止痛、減輕心臟負荷，注意呼吸抑制、低血壓；Demerol 短效，不適合長期止痛。',
    ],
  },
};


// 03C · 鷹架提示一：Fentanyl 貼片、熱敷禁忌、NSAIDs 天花板效應、Aδ／C 纖維
export const PATCH = {
  id: 'ppatch', bed: '03C', nurse: '怡君', name: '劉女士', who: '劉女士 · 52 歲 · 乳癌骨轉移，今天開始用 Fentanyl 貼片',
  scaffold: 'h1',
  short: '貼片貼了還是痛，想多貼一片', late: 'worse', extra: 'pain', extraOk: ['3 分'], extraWarn: ['5 分'],
  results: { stable: '劉女士的痛降到 3 分，也弄懂了貼片和止痛藥怎麼用' },
  labs: {
    rows: [['血色素 Hb', 11.0, 'g/dL', '12–16', 'L'], ['血小板 Platelet', 168, '×10³/µL', '150–400'],
      ['鈣 Ca', 10.9, 'mg/dL', '8.5–10.5', 'H'], ['肌酸酐 Cr', 0.9, 'mg/dL', '0.6–1.2']],
    note: '血鈣偏高，和骨轉移有關，要留意便祕、意識改變。血小板還在正常範圍，但吃 NSAIDs 仍要注意出血和黑便。',
  },
  call: '學姊，{bed} 的劉女士說貼片貼了還是很痛，想要再多貼一片。',
  again: '學姊！{bed} 的劉女士女兒把熱敷袋壓在貼片上，她現在好想睡、叫比較不醒！',
  phone: '好，她痛的話就再多貼一片',
  callWhy: 'Fentanyl 貼片起效要 12–24 小時，不能因為還沒效就自己加貼；要到床邊評估疼痛、確認醫囑的突破痛用藥。',
  intro: '學姊，這是劉女士，52 歲，乳癌骨轉移。白班十點幫她換成 Fentanyl 貼片，她說貼了還是很痛。',
  introLate: '學姊！劉女士好想睡，她女兒剛剛把熱敷袋放在貼片上……',
  states: {
    start: { hr: 98, bp: [134, 82], spo2: 97, pain: null, mind: '清醒，皺眉，扶著腰' },
    scored: { hr: 98, bp: [134, 82], spo2: 97, pain: '7 分', mind: '清醒，說骨頭深處悶悶灼灼的' },
    worse: { hr: 106, bp: [142, 88], spo2: 97, pain: '8 分', mind: '痛到翻來覆去' },
    sleepy: { hr: 70, bp: [108, 64], spo2: 92, pain: undefined, mind: '昏昏欲睡，呼吸變慢' },
    gi: { hr: 100, bp: [130, 80], spo2: 97, pain: undefined, mind: '清醒，說胃悶痛、想吐' },
    eased: { hr: 84, bp: [124, 76], spo2: 98, pain: '3 分', mind: '清醒，表情放鬆', calm: true },
    warned: { hr: 64, bp: [100, 60], spo2: 89, pain: undefined, mind: '叫不太醒，呼吸 9 次/分' },
  },
  steps: {
    first: {
      ask: '劉女士說貼片貼了 12 小時還是痛，想再多貼一片。你怎麼做？',
      kp: ['P11', 'P06', 'P15'],
      hints: ['Fentanyl 貼片從貼上到有效，要多久？', '貼片 12–24 小時才起效；這段時間的疼痛要評估，並依醫囑給短效止痛藥（突破痛用藥）。'],
      options: [
        { id: 'explain', text: '先評估疼痛分數，說明貼片要 12–24 小時才完全起效，依醫囑先給突破痛用藥', grade: 'best', min: 5, state: 'scored', next: 'heat',
          say: '劉女士：「7 分。原來還沒到時間。」你依醫囑給了短效止痛藥，一小時後再來評估。' },
        { id: 'more', text: '她說很痛，就再多貼一片', grade: 'bad', min: 3, state: 'sleepy',
          say: '幾個小時後，劉女士昏昏沉沉，呼吸變慢了。',
          why: '沒有醫囑不能自己加貼；貼片起效慢，等藥效出來就會過量，造成過度鎮靜、呼吸抑制。' },
        { id: 'swap', text: '可能這片沒黏好，撕掉換一片新的', grade: 'ok', min: 3, state: 'worse',
          say: '新的貼片又要重新等十幾個小時才有效。',
          why: '貼片 12–24 小時才起效、約 72 小時更換；提早撕掉重貼只會讓起效時間重新計算。' },
      ],
    },
    heat: {
      ask: '劉女士的女兒拿出熱敷袋：「我幫媽媽敷在貼片上，藥會吸收比較快吧？」',
      kp: ['P11'],
      hints: ['熱會讓皮膚血流增加，貼片的藥會怎麼樣？'],
      options: [
        { id: 'noheat', text: '請她不要熱敷貼片處：熱會讓藥一下子吸收太多，可能過量', grade: 'best', min: 3, next: 'nsaid',
          say: '女兒把熱敷袋收起來：「還好有問妳。」你提醒她洗澡、電毯、發燒時也要注意貼片處。' },
        { id: 'yesheat', text: '好主意，熱敷可以讓藥效快一點', grade: 'bad', min: 20, state: 'sleepy',
          say: '二十分鐘後，劉女士叫不太醒了。',
          why: 'Fentanyl 貼片處要避免熱敷，熱會加速吸收而過量，造成呼吸抑制。' },
        { id: 'short', text: '熱敷十分鐘就好，不要太久', grade: 'ok', min: 10,
          say: '女兒照做了，你心裡有點不安。',
          why: '貼片處不論時間長短都應避免熱敷；要減輕骨痛，可以熱敷在別的部位或用其他非藥物方法。' },
      ],
    },
    nsaid: {
      ask: '劉女士說：「醫生開的消炎止痛藥（NSAIDs），我一次吃兩顆比較有效吧？」',
      kp: ['P08'],
      hints: ['非鴉片類和鴉片類，哪一種有「天花板效應」？'],
      options: [
        { id: 'ceiling', text: '說明 NSAIDs 有天花板效應，超過劑量止痛不會更強、副作用更多；照醫囑飯後吃，觀察黑便', grade: 'best', min: 4, next: 'fiber',
          say: '劉女士點點頭：「那我照時間吃，飯後吃。」你也請她解大便時看一下顏色。' },
        { id: 'double', text: '可以，吃越多越有效', grade: 'bad', min: 3, state: 'gi',
          say: '半夜劉女士說胃悶痛、想吐。',
          why: 'NSAIDs 有天花板效應（有效界限），加量不加效，反而增加胃潰瘍、出血的風險。沒有天花板效應的是鴉片類。' },
        { id: 'empty', text: '照醫囑一顆就好，空腹吃吸收比較快', grade: 'ok', min: 2, state: 'gi',
          say: '空腹吃藥後，劉女士說胃有點不舒服。',
          why: '劑量對了，但 NSAIDs 會傷胃，要飯後或配牛奶吃。' },
      ],
    },
    fiber: {
      ask: '劉女士問：「骨頭深處那種悶悶灼灼、說不出哪裡的痛，跟剛剛撞到床欄那種刺一下的痛，怎麼不一樣？」',
      kp: ['P02'],
      hints: ['想想「A 快準、C 慢鈍」。'],
      options: [
        { id: 'cfiber', text: '悶灼、定位模糊的慢速痛走 C 纖維；撞到那種銳利、定位清楚的快速痛走 Aδ 纖維', grade: 'best', min: 3, state: 'eased', next: 'done', outcome: 'stable',
          say: '你補充：「組織受傷會釋放前列腺素等致痛物質，NSAIDs 就是抑制前列腺素。」一小時後再評估：3 分。劉女士：「懂了以後，比較不怕了。」' },
        { id: 'adelta', text: '悶灼痛走 Aδ 纖維，刺痛走 C 纖維', grade: 'bad', min: 2,
          say: '劉女士聽得一頭霧水。',
          why: '說反了。Aδ 有髓鞘、快速銳痛、定位清楚；C 無髓鞘、慢速灼痛痠痛、定位模糊。' },
        { id: 'abeta', text: '兩種都是 Aβ 纖維傳的，只是強度不同', grade: 'bad', min: 2,
          say: '劉女士：「所以都一樣嗎？」',
          why: 'Aβ 粗纖維傳觸覺、壓覺，是閘門控制理論裡「關門」的那一條；痛覺由 Aδ 和 C 纖維傳導。' },
      ],
    },
  },
  warn: { state: 'warned', line: '怡君：「學姊！劉女士叫不太醒，呼吸好慢！」', log: '劉女士過度鎮靜、呼吸 9 次/分' },
  fail: {
    title: '劉女士整晚沒有得到正確的止痛照護',
    text: '貼片加貼、熱敷、NSAIDs 加量，都可能讓止痛藥變成危險。癌痛病人和家屬需要護理師清楚說明每一種藥怎麼用。',
  },
  card: {
    title: 'Fentanyl 貼片、NSAIDs 與痛覺纖維：國考重點',
    points: [
      'Fentanyl 貼片 12–24 小時起效、每 72 小時更換；貼平坦完整少毛處，可貼多片但要依醫囑，貼片處避免熱敷。',
      'NSAIDs 抑制前列腺素：有天花板效應，加量不加效；飯後或配牛奶，注意黑便、出血。',
      'Aδ 纖維：快速、銳痛、定位清楚；C 纖維：慢速、灼痛痠痛、定位模糊。口訣「A 快準、C 慢鈍」。',
      '突破痛：長效止痛藥起效前或之間的痛，依醫囑給短效止痛藥，並在給藥後再評估。',
    ],
  },
};

export const PUBLIC_CASES = [POSTOP, PATCH, OPIOID, CANCER, REFERRED];

// The backpack: what the student may read before answering. From the teacher's 疼痛 A4 handout.
export const BACKPACK = {
  title: '小背包 · 疼痛重點題本',
  source: '內容整理自 內外科護理學(1)〈疼痛個案的護理〉A4 複習講義（授課：趙佑宸）。',
  sections: [
    { h: '疼痛評估：PQRST', items: [
      'P（Provocative／Palliative）：什麼讓它更痛、什麼會緩解。注意：P 不是部位！',
      'Q（Quality）：性質，刺痛、灼痛、悶痛、絞痛？',
      'R（Region／Radiation）：部位與放射到哪裡。',
      'S（Severity）：嚴重度 0–10 分（1–3 輕、4–6 中、7–10 重）。',
      'T（Time）：何時開始、持續多久、多常發生。',
      '工具：NRS 最常用；臉譜量表用於兒童、溝通困難者；BPI 常用於癌痛。病人說痛就是痛。',
    ] },
    { h: '急性痛 vs 慢性痛', items: [
      '急性（< 6 個月）：突然、劇烈，交感興奮，RR、HR、BP 上升，瞳孔放大、盜汗、皺眉呻吟。',
      '慢性（> 6 個月）：身體適應，生命徵象可能正常；沉默、退縮、閉目靜臥。安靜 ≠ 不痛。',
      '口訣：「急性看得到、慢性藏起來」。',
    ] },
    { h: 'WHO 三原則與三階梯', items: [
      'By the mouth 口服優先、By the clock 按時給藥（在疼痛加劇前）、By the ladder 依階梯。',
      '第一階輕度：非鴉片類（NSAIDs、Acetaminophen）；第二階中度：弱效鴉片類（Codeine、Tramadol）；第三階重度：強效鴉片類（Morphine、Fentanyl）。',
      '非鴉片類有天花板效應；鴉片類沒有，以副作用決定上限。',
    ] },
    { h: '鴉片類副作用', items: [
      '便祕最常見：預防性給軟便劑，多喝水、高纖、活動（不會因耐藥消失）。',
      '呼吸抑制最危險：監測呼吸次數、深度與意識；拮抗劑 Naloxone（Narcan®），稀釋慢慢給。',
      'Flumazenil 是 BZD 的拮抗劑，不是嗎啡的。',
      '其他：噁心嘔吐、嗜睡（防跌）、尿滯留、皮膚癢。',
      '耐藥性：同劑量效果變短；成癮＝生理依賴＋心理依賴。',
    ] },
    { h: '常用止痛藥與途徑', items: [
      'NSAIDs：抑制前列腺素，飯後或配牛奶，注意黑便、出血。Acetaminophen 不消炎，過量傷肝。',
      'Demerol：短效，只適合短期；代謝物蓄積易抽搐，不適合癌痛。',
      'Morphine：癌末首選，口服優先；監測呼吸，預防性軟便劑。',
      'Fentanyl 貼片：12–24 小時起效、每 72 小時換，貼平坦完整少毛處，避免熱敷。',
      'PCA：只能病人本人按；監測呼吸與意識。',
    ] },
    { h: '非藥物處置與閘門控制', items: [
      '閘門控制：刺激粗纖維（Aβ）關閉脊髓後角閘門 → 按摩、冷熱敷、TENS、針灸。口訣「粗的關門、細的開門」。',
      '放鬆技巧、音樂、想像、分散注意力；衛教澄清「止痛藥會上癮所以要忍」。',
      '非藥物是「搭配」藥物，不是取代。',
      '評值：IV 給藥後約 15–30 分鐘、PO 約 1 小時再評估。',
    ] },
    { h: '轉移痛（牽扯痛）', items: [
      'MI／心絞痛：胸骨後 → 左肩、左手臂內側、下頷。',
      '膽囊炎：右上腹 → 右肩胛；急性胰臟炎：上腹 → 背部；闌尾炎：肚臍周圍 → 右下腹麥氏點。',
    ] },
    { h: '通知醫師：ISBAR', items: [
      'I 介紹：你是誰、哪一床病人。S 狀況：現在發生什麼事。B 背景：診斷、相關用藥。',
      'A 評估：生命徵象與你的判斷。R 建議：你希望醫師做什麼。',
    ] },
  ],
};

// CPR: chest compressions to a beat (template default).
export const CPR = { presses: 30, slowest: 100, fastest: 120, maxGap: 2.5 };

// Pre-test (A) before the shift and post-test (B) after it: parallel forms, one question per
// knowledge point, all written for this game (自編). The first option is the answer; the game
// shuffles them on screen.
export const TESTS = {
  A: [
    { kp: 'P01', q: '下列有關疼痛的敘述，何者正確？', o: ['病人主訴疼痛，就表示疼痛存在', '疼痛一定會伴隨生命徵象改變', '找不到病因的疼痛多為心因性，可以不處理', '病人睡得著就表示不痛'] },
    { kp: 'P02', q: '被針扎到後立即出現、位置清楚的銳痛，主要由哪一種纖維傳導？', o: ['Aδ 纖維', 'Aα 纖維', 'Aβ 纖維', 'C 纖維'] },
    { kp: 'P03', q: '護理師使用 TENS（經皮電神經刺激）協助病人減輕疼痛，其理論依據為何？', o: ['閘門控制理論', '特異性理論', '型態理論', '內生性鴉片理論'] },
    { kp: 'P04', q: '下列何者最符合慢性疼痛病人的表現？', o: ['沉默、退縮、閉目靜臥', '心跳加快、血壓上升', '瞳孔放大、盜汗', '疼痛持續少於 3 個月'] },
    { kp: 'P05', q: '膽囊炎病人常出現的轉移痛位置為何？', o: ['右肩胛', '左肩', '下頷', '左手臂內側'] },
    { kp: 'P06', q: 'PQRST 疼痛評估中，「什麼情況會讓疼痛加劇或緩解」屬於哪一項？', o: ['P', 'Q', 'R', 'T'] },
    { kp: 'P07', q: '癌症病人使用止痛藥，最優先考慮的給藥途徑為何？', o: ['口服', '肌肉注射', '靜脈注射', '肛門栓劑'] },
    { kp: 'P08', q: '有關 NSAIDs 的敘述，下列何者錯誤？', o: ['沒有天花板效應，劑量越高止痛越強', '作用為抑制前列腺素合成', '宜飯後或配牛奶服用', '需注意出血與黑便'] },
    { kp: 'P09', q: '鴉片類止痛藥最常見、且不會因耐藥性而消失的副作用為何？', o: ['便祕', '呼吸抑制', '皮膚搔癢', '尿液滯留'] },
    { kp: 'P10', q: '病人使用嗎啡後呼吸 7 次/分、叫不易醒，應優先準備哪一種藥物？', o: ['Naloxone', 'Flumazenil', 'Atropine', 'Epinephrine'] },
    { kp: 'P11', q: '有關 Fentanyl 止痛貼片，下列何者正確？', o: ['貼上後約 12～24 小時才達止痛效果', '貼上後立即產生止痛效果', '應每天更換一次', '可在貼片處熱敷以加速吸收'] },
    { kp: 'P12', q: '突然停用鴉片類藥物後出現禁斷症狀，屬於下列何者？', o: ['生理依賴', '耐藥性', '心理依賴', '藥物過敏'] },
    { kp: 'P13', q: 'Demerol（Meperidine）不適合用於癌症長期止痛，主要原因為何？', o: ['作用時間短，代謝物蓄積易引起抽搐', '止痛效果太強', '只能口服給藥', '沒有止痛效果'] },
    { kp: 'P14', q: '引導病人聽音樂、想像愉快的場景以減輕疼痛，屬於哪一類非藥物處置？', o: ['改變病人對疼痛的認知（分散注意力）', '減少或去除致痛因素', '皮膚刺激', '針灸'] },
    { kp: 'P15', q: '靜脈注射止痛藥後，評值止痛效果最適當的時機為何？', o: ['給藥後 15～30 分鐘', '給藥後 5 分鐘', '給藥後 2 小時', '下一個班別交班時'] },
    { kp: 'P16', q: 'ISBAR 交班溝通模式中，「R」代表什麼？', o: ['建議或請求', '病人背景', '護理評估', '自我介紹'] },
  ],
  B: [
    { kp: 'P01', q: '病人表示疼痛 6 分，但正和家人說笑。護理師最適當的判斷為何？', o: ['以病人主訴為準，持續評估並處理', '病人誇大，應減少止痛藥', '以行為表現為準，記錄為輕度疼痛', '先給安慰劑測試是否真的痛'] },
    { kp: 'P02', q: '下列哪一種物質具有抑制疼痛傳導的作用？', o: ['Enkephalin（腦啡）', 'Substance P', 'Bradykinin', 'Prostaglandin E'] },
    { kp: 'P03', q: '依閘門控制理論，下列哪一項措施可以「關小閘門」減輕疼痛？', o: ['按摩以刺激較粗的觸覺纖維', '增加 C 纖維的傳導', '讓病人完全不動', '增加 Substance P 的釋放'] },
    { kp: 'P04', q: '術後第一天的病人疼痛時，最可能出現下列哪一種表現？', o: ['血壓、心跳、呼吸上升', '生命徵象完全不變', '長期憂鬱、退縮', '疼痛已持續超過 6 個月'] },
    { kp: 'P05', q: '病人主訴左手臂內側及下頷疼痛，護理師首先應懷疑下列何者？', o: ['心肌缺氧', '頸椎退化', '顳顎關節炎', '肌肉拉傷'] },
    { kp: 'P06', q: '評估 4 歲兒童或溝通困難者的疼痛，最適合使用哪一種工具？', o: ['臉譜量表', '數字疼痛量表（NRS）', '視覺類比量表（VAS）', '麥吉爾疼痛問卷'] },
    { kp: 'P07', q: '依 WHO 原則，癌痛病人的止痛藥應該如何給？', o: ['固定時間按時給，在疼痛加劇前給', '痛到受不了時再給', '只在夜間給', '盡量延後開始使用'] },
    { kp: 'P08', q: '下列哪一種藥物具有「天花板效應」？', o: ['Ibuprofen', 'Morphine', 'Fentanyl', 'Oxycodone'] },
    { kp: 'P09', q: '長期服用口服嗎啡的病人，下列護理措施何者最適當？', o: ['預防性給予軟便劑，並鼓勵多喝水、高纖飲食', '出現便祕後再給軟便劑', '限制水分攝取', '減少下床活動'] },
    { kp: 'P10', q: '給予 Naloxone 後病人清醒了，護理師仍需持續監測呼吸，主要原因為何？', o: ['Naloxone 的作用時間比嗎啡短', 'Naloxone 本身會造成呼吸抑制', 'Naloxone 會使血壓下降', 'Naloxone 容易成癮'] },
    { kp: 'P11', q: '有關病人自控式止痛（PCA）的衛教，下列何者正確？', o: ['只能由病人本人按壓追加劑量', '病人睡著時家屬可以代按', '機器沒有劑量上限', '按越多次越安全'] },
    { kp: 'P12', q: '癌痛病人擔心「吃嗎啡會上癮」而忍痛，護理師最適當的回應為何？', o: ['依醫囑控制癌痛很少造成成癮，按時服藥能提升生活品質', '會上癮，所以盡量忍耐', '改吃安眠藥幫助入睡就好', '只在痛到受不了時才吃'] },
    { kp: 'P13', q: '癌末病人重度疼痛，首選的止痛藥物為何？', o: ['口服 Morphine', 'Acetaminophen', 'Demerol', 'Aspirin'] },
    { kp: 'P14', q: '有關非藥物止痛處置，下列敘述何者正確？', o: ['應搭配藥物一起使用', '可以完全取代止痛藥', '只適用於急性疼痛', '只能由醫師執行'] },
    { kp: 'P15', q: '口服止痛藥後，大約多久要再評估疼痛？', o: ['約 1 小時', '5 分鐘', '15 分鐘', '4 小時'] },
    { kp: 'P16', q: '病人疑似嗎啡過量，下列哪一項護理行為超出護理職權？', o: ['沒有醫囑就自行給予 Naloxone', '停止嗎啡輸注並給氧', '持續叫醒病人、鼓勵深呼吸', '立即通知醫師'] },
  ],
};
