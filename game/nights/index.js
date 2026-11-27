// Every night the game can load, in the order of the course schedule. The start screen lists
// them; a link with ?night=<id> opens that night directly (one link per week for the class).
export const NIGHTS = [
  { id: 'pain', week: '01', course: '內外科護理學(1)', title: '疼痛夜', unit: '疼痛個案的護理' },
  { id: 'surgery', week: '02', course: '內外科護理學(1)', title: '手術夜', unit: '手術個案的護理' },
  { id: 'oncology', week: '03', course: '內外科護理學(1)', title: '腫瘤夜', unit: '腫瘤與護理' },
  { id: 'htn', week: '04', course: '內外科護理學(1)', title: '高血壓夜', unit: '高血壓' },
  { id: 'pvd', week: '05', course: '內外科護理學(1)', title: '周圍血管夜', unit: '周圍血管疾病' },
  { id: 'cardexam', week: '06', course: '內外科護理學(1)', title: '心臟評估夜', unit: '心臟的構造、生理與評估檢查' },
  { id: 'hf', week: '07', course: '內外科護理學(1)', title: '心衰竭夜', unit: '心衰竭' },
  { id: 'arrhythmia', week: '08', course: '內外科護理學(1)', title: '心律不整夜', unit: '心律不整' },
  { id: 'cad', week: '09', course: '內外科護理學(1)', title: '冠心病夜', unit: '冠狀動脈疾病 CAD' },
  { id: 'inflam', week: '10', course: '內外科護理學(1)', title: '發炎性心臟病夜', unit: '發炎性心臟疾病' },
  { id: 'cmp', week: '11', course: '內外科護理學(1)', title: '心肌病變夜', unit: '心肌病變與心包填塞' },
  { id: 'gi', week: '12', course: '內外科護理學(1)', title: '消化系統夜', unit: '消化系統疾病與護理' },
  { id: 'hbp', week: '13', course: '內外科護理學(1)', title: '肝膽胰夜', unit: '肝膽胰疾病與護理' },
  { id: 'infect', week: '14', course: '內外科護理學(1)', title: '傳染病夜', unit: '傳染病病人的護理' },
  { id: 'endoexam', week: '15', course: '內外科護理學(1)', title: '內分泌評估夜', unit: '內分泌系統評估、診斷與檢查' },
  { id: 'pituitary', week: '16', course: '內外科護理學(1)', title: '腦下垂體夜', unit: '腦下垂體疾病與護理' },
  { id: 'thyroid', week: '17', course: '內外科護理學(1)', title: '甲狀腺夜', unit: '甲狀腺疾患與護理' },
  { id: 'parathy', week: '18', course: '內外科護理學(1)', title: '副甲狀腺夜', unit: '副甲狀腺功能障礙疾患與護理' },
  { id: 'adrenal', week: '19', course: '內外科護理學(1)', title: '腎上腺夜', unit: '腎上腺疾病與護理' },
  { id: 'dm', week: '20', course: '內外科護理學(1)', title: '糖尿病夜', unit: '糖尿病與護理' },
  { id: 'blood', week: '21', course: '內外科護理學(1)', title: '血液夜', unit: '血液疾病之護理' },
  { id: 'skin', week: '01', course: '內外科護理學(2)', title: '皮膚夜', unit: '皮膚系統疾病病人之護理' },
  { id: 'breast', week: '02', course: '內外科護理學(2)', title: '乳癌夜', unit: '乳癌之護理（自學）' },
  { id: 'respexam', week: '03', course: '內外科護理學(2)', title: '呼吸評估夜', unit: '呼吸系統：緒論、評估與常見治療' },
  { id: 'airway', week: '04', course: '內外科護理學(2)', title: '呼吸道病變夜', unit: '呼吸系統：呼吸道病變' },
  { id: 'lung', week: '05', course: '內外科護理學(2)', title: '肺實質病變夜', unit: '呼吸系統：肺實質、胸廓與血管性病變' },
  { id: 'pleura', week: '06', course: '內外科護理學(2)', title: '肋膜病變夜', unit: '呼吸系統：肋膜病變與環境肺病' },
  { id: 'immuno', week: '07', course: '內外科護理學(2)', title: '免疫過敏夜', unit: '免疫系統：緒論與過敏反應' },
  { id: 'autoimm', week: '08', course: '內外科護理學(2)', title: '自體免疫與移植夜', unit: '免疫系統：SLE、AIDS、RA、移植免疫' },
  { id: 'fracture', week: '09', course: '內外科護理學(2)', title: '骨折創傷夜', unit: '肌肉骨骼：緒論、創傷與骨髓炎' },
  { id: 'joint', week: '10', course: '內外科護理學(2)', title: '關節骨骼病變夜', unit: '肌肉骨骼：退化性關節炎、痛風、骨質疏鬆、骨腫瘤' },
  { id: 'urology', week: '11', course: '內外科護理學(2)', title: '泌尿感染腫瘤夜', unit: '泌尿系統：緒論、評估、感染、腫瘤、尿失禁' },
  { id: 'renal', week: '12', course: '內外科護理學(2)', title: '阻塞與腎衰竭夜', unit: '泌尿系統：阻塞性疾病與腎衰竭' },
  { id: 'dialysis', week: '13', course: '內外科護理學(2)', title: '腎臟替代治療夜', unit: '泌尿系統：腎臟替代治療' },
  { id: 'eye', week: '14', course: '內外科護理學(2)', title: '眼科夜', unit: '眼部疾病與護理' },
  { id: 'ear', week: '15', course: '內外科護理學(2)', title: '耳科夜', unit: '耳部疾病與護理' },
];
export const nightFromUrl = () => {
  const want = new URLSearchParams(location.search).get('night');
  return NIGHTS.find(n => n.id === want) || NIGHTS[0];
};
