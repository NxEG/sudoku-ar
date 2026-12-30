#!/usr/bin/env node
/* فحص مستقل لألغاز سُدُوكو: بنتحقق من الحل، ومن إن اللغز له حل واحد بس.
   بيستخدم سولڤر مكتوب هنا (مش كود المكتبة) عشان الفحص ميبقاش بيثق فى اللى بيختبره. */
require('../vendor/sudoku-gen.js');
const { getSudoku } = globalThis.SudokuGen;

const N = Number(process.env.N || 10);
/* المدى مقيس مش مُفترض: ٣٠٠ لغز لكل مستوى (٣٠ ديسمبر ٢٠٢٦) —
   easy 36–39 · medium 30–32 · hard 23–28 · expert 22–23 معطى. */
const RANGES = { easy: [36, 39], medium: [30, 32], hard: [23, 28], expert: [22, 23] };
let fails = 0, checked = 0;
const bad = (msg) => { fails++; console.log('FAIL', msg); };

function parse(str) { return [...str].map(c => (c === '-' ? 0 : Number(c))); }

function validGrid(g) {
  for (let r = 0; r < 9; r++) {
    const row = new Set(), col = new Set(), box = new Set();
    for (let c = 0; c < 9; c++) {
      const a = g[r * 9 + c], b = g[c * 9 + r];
      if (!a || !b) return false;
      if (row.has(a) || col.has(b)) return false;
      row.add(a); col.add(b);
    }
    const br = Math.floor(r / 3) * 3, bc = (r % 3) * 3;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const v = g[(br + i) * 9 + bc + j];
      if (box.has(v)) return false;
      box.add(v);
    }
  }
  return true;
}

function countSolutions(grid, limit = 2) {
  const g = grid.slice();
  let count = 0;
  function ok(i, v) {
    const r = Math.floor(i / 9), c = i % 9;
    for (let k = 0; k < 9; k++) {
      if (g[r * 9 + k] === v || g[k * 9 + c] === v) return false;
    }
    const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (g[(br + a) * 9 + bc + b] === v) return false;
    return true;
  }
  function solve() {
    let best = -1, bestCand = null;
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const cand = [];
      for (let v = 1; v <= 9; v++) if (ok(i, v)) cand.push(v);
      if (cand.length === 0) return;
      if (!bestCand || cand.length < bestCand.length) { best = i; bestCand = cand; if (cand.length === 1) break; }
    }
    if (best === -1) { count++; return; }
    for (const v of bestCand) {
      g[best] = v; solve(); g[best] = 0;
      if (count >= limit) return;
    }
  }
  solve();
  return count;
}

for (const level of Object.keys(RANGES)) {
  for (let k = 0; k < N; k++) {
    checked++;
    const s = getSudoku(level);
    if (!s || typeof s.puzzle !== 'string' || typeof s.solution !== 'string') { bad(level + ': مفيش لغز'); continue; }
    if (s.puzzle.length !== 81 || s.solution.length !== 81) { bad(level + ': طول غلط'); continue; }
    const puz = parse(s.puzzle), sol = parse(s.solution);
    if (!validGrid(sol)) { bad(level + ': الحل نفسه مش صالح'); continue; }
    for (let i = 0; i < 81; i++) if (puz[i] && puz[i] !== sol[i]) { bad(level + ': اللغز بيخالف الحل عند الخانة ' + i); break; }
    const givens = puz.filter(v => v).length;
    const [lo, hi] = RANGES[level];
    if (givens < lo || givens > hi) bad(`${level}: عدد المعطيات ${givens} بره المدى ${lo}-${hi}`);
    const n = countSolutions(puz, 2);
    if (n !== 1) bad(`${level}: عدد الحلول ${n} (لازم ١)`);
  }
}
console.log(fails === 0 ? `ALL PASS (${checked} لغز · ٤ مستويات · حل واحد لكل لغز)` : `${fails} فشل من ${checked}`);
process.exit(fails === 0 ? 0 : 1);
