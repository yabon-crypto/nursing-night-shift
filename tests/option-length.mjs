// Answer-length bias: if the best choice is nearly always the longest one, a student can score
// by picking the longest line without reading the scene. check-data.mjs fails a question whose
// best choice is clearly longer than every other choice, and check-all.mjs prints, over all
// nights, how often the best choice is simply the longest (by chance that is about 1 in 3 for
// bedside questions and 1 in 4 for the pre/post tests).
//
// Length counts characters without spaces, so a Chinese character and a Latin letter weigh the
// same; that is close to how long a line looks on screen.
export const textLen = s => [...String(s).replace(/\s+/g, '')].length;

// "Clearly longer": more than 20% longer than the longest other choice, and by at least 3
// characters, so '口服' against 'IM' never trips it.
export const clearlyLonger = (best, other) => best > other * 1.2 && best - other >= 3;

// Within one night, the best choice may be the single longest one in at most this share of the
// bedside questions, and separately of the test items. Chance is about 1 in 3 (bedside) and
// 1 in 4 (tests); 40% leaves room for a night with few questions without letting a pattern form.
export const MAX_LONGEST_SHARE = 0.4;

// Every bedside question with a best choice and at least one other, once each (the shared CPR
// and ROSC questions appear under many beds but count once), plus every pre/post test item,
// whose first choice is the answer (game.js shuffles both on screen).
export function lengthReport(data) {
  const out = { bed: [], test: [] };
  const seen = new Set();
  for (const c of data.PUBLIC_CASES || []) {
    for (const [key, step] of Object.entries(c.steps || {})) {
      if (!step?.options || seen.has(step)) continue;
      seen.add(step);
      const best = step.options.filter(o => o.grade === 'best').map(o => textLen(o.text));
      const other = step.options.filter(o => o.grade !== 'best').map(o => textLen(o.text));
      if (!best.length || !other.length) continue;
      out.bed.push({ where: `${c.id}.${key}`, best: Math.max(...best), other: Math.max(...other) });
    }
  }
  for (const form of Object.keys(data.TESTS || {})) {
    data.TESTS[form].forEach((it, i) => {
      if (!it?.o?.length) return;
      out.test.push({ where: `TESTS.${form}[${i}]`, best: textLen(it.o[0]), other: Math.max(...it.o.slice(1).map(textLen)) });
    });
  }
  return out;
}
