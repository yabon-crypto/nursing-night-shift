/**
 * 護理夜班闖關 · 回傳到 Google 試算表
 *
 * 用法：在試算表裡按「擴充功能 → Apps Script」，把這整份貼上、儲存，
 * 再「部署 → 新增部署作業 → 網頁應用程式」（執行身分：我；誰可以存取：所有人），
 * 把網址交給製作遊戲的人填進 game/config.js。
 *
 * 每位學生玩完一晚，遊戲會送來一筆資料，這裡把它寫進五張工作表，
 * 「知識點彙整」用公式即時算出全班每個知識點的前測、後測、進步和遊戲表現。
 */

var SHEETS = {
  '學生總表': ['上傳時間', '場次', '學生', '關卡', '班別', '前測分數', '後測分數', '滿分', '進步', '遊戲作答題數', '遊戲首答最佳', '遊戲首答正確率', '看提示次數', '翻背包次數', '翻背包秒數', '從床邊重來'],
  '知識點結果': ['上傳時間', '場次', '學生', '關卡', '知識點', '名稱', '前測(1對0錯)', '後測(1對0錯)', '遊戲題數', '遊戲首答答對', '遊戲狀態'],
  '前後測': ['上傳時間', '場次', '學生', '關卡', '卷別', '知識點', '題目', '學生選擇', '對錯'],
  '遊戲首答': ['上傳時間', '場次', '學生', '關卡', '床號', '題目代號', '題目', '知識點', '首次判定', '首次選擇', '看提示數', '作答次數'],
  '作答紀錄': ['上傳時間', '場次', '學生', '序號', '真實時間', '遊戲時間', '床號', '病人', '鷹架', '事件', '題目代號', '題目', '知識點', '選擇', '判定', '首次作答', '已看提示數', '說明'],
  '知識點彙整': ['知識點', '名稱', '人次', '前測正確率', '後測正確率', '進步（後－前）', '遊戲首答正確率', '需加強／待補強人次'],
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureSheets(ss);
    var now = new Date(), id = d.session || '', who = d.student || '', night = d.night || '', s = d.summary || {};
    var delta = (s.pre === '' || s.pre == null) ? '' : s.post - s.pre;
    append(ss, '學生總表', [[now, id, who, night, d.shift || '', s.pre, s.post, s.items, delta, s.questions, s.firstBest,
      s.questions ? s.firstBest / s.questions : '', s.hints, s.packs, s.packSec, s.retries]]);
    append(ss, '知識點結果', (d.kps || []).map(function (k) {
      return [now, id, who, night, k.id, k.name, k.pre, k.post, k.n, k.ok, k.status]; }));
    append(ss, '前後測', (d.tests || []).map(function (t) {
      return [now, id, who, night, t.form, t.kp, t.q, t.choice, t.correct ? '對' : '錯']; }));
    append(ss, '遊戲首答', (d.questions || []).map(function (q) {
      return [now, id, who, night, q.bed, q.step, q.question, q.kp, q.first, q.choice, q.hints, q.tries]; }));
    append(ss, '作答紀錄', (d.trace || []).map(function (t) {
      return [now, id, who, t.seq, t.real, t.game, t.bed, t.patient, t.scaffold, t.event, t.step, t.question, t.kp, t.choice, t.grade_zh, t.first, t.hints, t.note]; }));
    addSummaryRows(ss, d.kps || []);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app address in a browser shows this, so the teacher can tell it is deployed.
function doGet() {
  return ContentService.createTextOutput('護理夜班闖關回傳程式已啟用。');
}

function ensureSheets(ss) {
  Object.keys(SHEETS).forEach(function (name) {
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(SHEETS[name]);
      sh.getRange(1, 1, 1, SHEETS[name].length).setFontWeight('bold').setBackground('#e0f2f1');
      sh.setFrozenRows(1);
    }
  });
}

function append(ss, name, rows) {
  if (!rows.length) return;
  var sh = ss.getSheetByName(name);
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
}

// One row per knowledge point, added the first time it shows up; the numbers are formulas over
// 知識點結果, so they stay current as more students send their nights.
function addSummaryRows(ss, kps) {
  var sh = ss.getSheetByName('知識點彙整');
  var have = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(function (r) { return r[0]; }) : [];
  kps.forEach(function (k) {
    if (have.indexOf(k.id) >= 0) return;
    var r = sh.getLastRow() + 1, id = 'A' + r, src = "'知識點結果'!";
    sh.getRange(r, 1, 1, 8).setValues([[k.id, k.name,
      '=COUNTIF(' + src + 'E:E,' + id + ')',
      '=IFERROR(AVERAGEIFS(' + src + 'G:G,' + src + 'E:E,' + id + ',' + src + 'G:G,"<>"),"")',
      '=IFERROR(AVERAGEIFS(' + src + 'H:H,' + src + 'E:E,' + id + ',' + src + 'H:H,"<>"),"")',
      '=IFERROR(E' + r + '-D' + r + ',"")',
      '=IFERROR(SUMIFS(' + src + 'J:J,' + src + 'E:E,' + id + ')/SUMIFS(' + src + 'I:I,' + src + 'E:E,' + id + '),"")',
      '=COUNTIFS(' + src + 'E:E,' + id + ',' + src + 'K:K,"需加強")+COUNTIFS(' + src + 'E:E,' + id + ',' + src + 'K:K,"待補強")']]);
    sh.getRange(r, 4, 1, 4).setNumberFormat('0%');
    have.push(k.id);
  });
}
