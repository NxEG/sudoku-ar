/* سُدُوكو — منطق اللعبة. بلا مكتبات غير مولّد الألغاز المرفق (sudoku-gen, MIT). */
(function () {
  'use strict';

  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  var LEVELS = { easy: 'سهل', medium: 'متوسط', hard: 'صعب', expert: 'خبير' };
  var KEY = 'sdk-v1';

  var el = {
    board: document.getElementById('board'),
    nums: document.getElementById('nums'),
    clock: document.getElementById('clock'),
    mistakes: document.getElementById('mistakes'),
    levelLabel: document.getElementById('levelLabel'),
    level: document.getElementById('level'),
    pencil: document.getElementById('pencil'),
    erase: document.getElementById('erase'),
    undo: document.getElementById('undo'),
    newgame: document.getElementById('newgame'),
    print: document.getElementById('print'),
    banner: document.getElementById('banner'),
    bannerSub: document.getElementById('bannerSub'),
    bannerBtn: document.getElementById('bannerBtn')
  };

  var state = null;
  var cells = [];
  var timer = null;

  function ar(n) { return AR[n] || ''; }
  function arNum(n) { return String(n).split('').map(function (d) { return AR[Number(d)]; }).join(''); }
  function pad2(n) { var s = String(n); return s.length < 2 ? '0' + s : s; }
  function fmtTime(sec) { return arNum(pad2(Math.floor(sec / 60))) + ':' + arNum(pad2(sec % 60)); }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || typeof s.puzzle !== 'string' || s.puzzle.length !== 81) return null;
      if (!Array.isArray(s.board) || s.board.length !== 81) return null;
      s.marks = s.marks.map(function (m) { return Array.isArray(m) ? m : []; });
      return s;
    } catch (e) { console.warn('تعذّر قراءة اللعبة المحفوظة:', e); return null; }
  }
  function save() {
    if (!state) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({
        puzzle: state.puzzle, solution: state.solution, board: state.board,
        marks: state.marks, mistakes: state.mistakes, seconds: state.seconds,
        difficulty: state.difficulty, done: state.done
      }));
    } catch (e) { console.warn('تعذّر الحفظ المحلى:', e); }
  }

  function newGame(difficulty) {
    var gen = window.SudokuGen && window.SudokuGen.getSudoku;
    if (!gen) { console.warn('مولّد الألغاز مش محمّل'); return; }
    var g = gen(difficulty);
    state = {
      puzzle: g.puzzle, solution: g.solution, difficulty: g.difficulty || difficulty,
      board: [], marks: [], mistakes: 0, seconds: 0, done: false, sel: -1, pencil: false, history: []
    };
    for (var i = 0; i < 81; i++) {
      state.board.push(g.puzzle[i] === '-' ? 0 : Number(g.puzzle[i]));
      state.marks.push([]);
    }
    el.level.value = state.difficulty;
    el.levelLabel.textContent = LEVELS[state.difficulty] || state.difficulty;
    el.banner.hidden = true;
    buildBoard();
    render();
    save();
    startTimer();
  }

  function buildBoard() {
    el.board.innerHTML = '';
    cells = [];
    for (var i = 0; i < 81; i++) {
      var c = document.createElement('div');
      c.className = 'cell';
      c.setAttribute('role', 'gridcell');
      c.tabIndex = i === 0 ? 0 : -1;
      c.dataset.i = String(i);
      var row = Math.floor(i / 9), col = i % 9;
      c.dataset.box = String(Math.floor(row / 3) * 3 + Math.floor(col / 3));
      c.setAttribute('aria-label', 'صف ' + ar(row + 1) + ' عمود ' + ar(col + 1));
      el.board.appendChild(c);
      cells.push(c);
    }
  }

  function isGiven(i) { return state.puzzle[i] !== '-'; }
  function conflicts(i, v) {
    var row = Math.floor(i / 9), col = i % 9, r, c, j;
    for (c = 0; c < 9; c++) { j = row * 9 + c; if (j !== i && state.board[j] === v) return true; }
    for (r = 0; r < 9; r++) { j = r * 9 + col; if (j !== i && state.board[j] === v) return true; }
    var br = Math.floor(row / 3) * 3, bc = Math.floor(col / 3) * 3;
    for (r = br; r < br + 3; r++) for (c = bc; c < bc + 3; c++) { j = r * 9 + c; if (j !== i && state.board[j] === v) return true; }
    return false;
  }

  function render() {
    var sel = state.sel;
    var selVal = sel >= 0 ? state.board[sel] : 0;
    for (var i = 0; i < 81; i++) {
      var c = cells[i], v = state.board[i];
      c.className = 'cell' + (isGiven(i) ? ' given' : '');
      if (v) {
        c.textContent = ar(v);
      } else {
        c.innerHTML = '';
        if (state.marks[i] && state.marks[i].length) {
          var m = document.createElement('div');
          m.className = 'marks';
          for (var k = 1; k <= 9; k++) {
            var s = document.createElement('span');
            s.textContent = state.marks[i].indexOf(k) >= 0 ? ar(k) : '';
            m.appendChild(s);
          }
          c.appendChild(m);
        }
      }
      if (sel >= 0 && sel !== i) {
        var sameRow = Math.floor(sel / 9) === Math.floor(i / 9);
        var sameCol = sel % 9 === i % 9;
        var sameBox = cells[sel].dataset.box === cells[i].dataset.box;
        if (sameRow || sameCol || sameBox) c.classList.add('peer');
        if (selVal && v === selVal) c.classList.add('peer');
      }
      if (i === sel) c.classList.add('sel');
      if (v && !isGiven(i) && v !== Number(state.solution[i])) c.classList.add('bad');
      c.tabIndex = i === sel ? 0 : (sel < 0 && i === 0 ? 0 : -1);
    }
    el.clock.textContent = fmtTime(state.seconds);
    el.mistakes.textContent = arNum(state.mistakes);
    var counts = {};
    for (var q = 0; q < 81; q++) if (state.board[q]) counts[state.board[q]] = (counts[state.board[q]] || 0) + 1;
    Array.prototype.forEach.call(el.nums.children, function (b) {
      var n = Number(b.dataset.n);
      b.classList.toggle('done', counts[n] === 9);
    });
    el.pencil.setAttribute('aria-pressed', state.pencil ? 'true' : 'false');
  }

  function select(i) {
    state.sel = i;
    render();
  }

  function pushHistory(entry) {
    state.history.push(entry);
    if (state.history.length > 200) state.history.shift();
  }

  function place(v) {
    var i = state.sel;
    if (i < 0 || isGiven(i) || state.done) return;
    if (state.pencil) {
      pushHistory({ i: i, value: state.board[i], marks: state.marks[i].slice() });
      var at = state.marks[i].indexOf(v);
      if (at >= 0) state.marks[i].splice(at, 1); else state.marks[i].push(v);
      state.marks[i].sort();
      state.board[i] = 0;
    } else {
      pushHistory({ i: i, value: state.board[i], marks: state.marks[i].slice() });
      if (state.board[i] === v) { state.board[i] = 0; }
      else {
        state.board[i] = v;
        state.marks[i] = [];
        if (Number(state.solution[i]) !== v) state.mistakes++;
      }
    }
    render(); save(); checkWin();
  }

  function erase() {
    var i = state.sel;
    if (i < 0 || isGiven(i) || state.done) return;
    pushHistory({ i: i, value: state.board[i], marks: state.marks[i].slice() });
    state.board[i] = 0; state.marks[i] = [];
    render(); save();
  }

  function undo() {
    var h = state.history.pop();
    if (!h) return;
    state.board[h.i] = h.value;
    state.marks[h.i] = h.marks.slice();
    state.sel = h.i;
    render(); save();
  }

  function checkWin() {
    for (var i = 0; i < 81; i++) if (state.board[i] !== Number(state.solution[i])) return false;
    state.done = true;
    el.bannerSub.textContent = 'الوقت ' + fmtTime(state.seconds) + ' · أخطاء ' + arNum(state.mistakes);
    el.banner.hidden = false;
    stopTimer();
    save();
    return true;
  }

  function startTimer() {
    stopTimer();
    timer = setInterval(function () {
      if (state.done) return;
      state.seconds++;
      el.clock.textContent = fmtTime(state.seconds);
      if (state.seconds % 10 === 0) save();
    }, 1000);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  function buildPad() {
    el.nums.innerHTML = '';
    for (var n = 1; n <= 9; n++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'num';
      b.dataset.n = String(n);
      b.textContent = ar(n);
      b.setAttribute('aria-label', 'حط ' + ar(n));
      el.nums.appendChild(b);
    }
    el.nums.addEventListener('click', function (e) {
      var b = e.target.closest('.num');
      if (b) place(Number(b.dataset.n));
    });
  }

  el.board.addEventListener('click', function (e) {
    var c = e.target.closest('.cell');
    if (c) select(Number(c.dataset.i));
  });
  el.pencil.addEventListener('click', function () { state.pencil = !state.pencil; render(); });
  el.erase.addEventListener('click', erase);
  el.undo.addEventListener('click', undo);
  el.newgame.addEventListener('click', function () { newGame(el.level.value); });
  el.level.addEventListener('change', function () { newGame(el.level.value); });
  el.print.addEventListener('click', function () { window.print(); });
  el.bannerBtn.addEventListener('click', function () { newGame(el.level.value); });

  document.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '9') { place(Number(e.key)); return; }
    if (/^[٠-٩]$/.test(e.key)) { place('٠١٢٣٤٥٦٧٨٩'.indexOf(e.key)); return; }
    if (e.key === 'Backspace' || e.key === 'Delete') { erase(); return; }
    if (e.key === 'p' || e.key === 'P') { state.pencil = !state.pencil; render(); return; }
    var i = state.sel < 0 ? 0 : state.sel, row = Math.floor(i / 9), col = i % 9;
    if (e.key === 'ArrowRight') { col = (col + 8) % 9; }
    else if (e.key === 'ArrowLeft') { col = (col + 1) % 9; }
    else if (e.key === 'ArrowUp') { row = (row + 8) % 9; }
    else if (e.key === 'ArrowDown') { row = (row + 1) % 9; }
    else return;
    e.preventDefault();
    select(row * 9 + col);
    if (cells[state.sel]) cells[state.sel].focus();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { save(); stopTimer(); }
    else if (state && !state.done) startTimer();
  });

  buildPad();
  var saved = load();
  if (saved) {
    state = saved;
    state.sel = -1; state.pencil = false; state.history = [];
    el.level.value = state.difficulty;
    el.levelLabel.textContent = LEVELS[state.difficulty] || state.difficulty;
    buildBoard(); render();
    if (state.done) { el.banner.hidden = false; el.bannerSub.textContent = 'الوقت ' + fmtTime(state.seconds) + ' · أخطاء ' + arNum(state.mistakes); }
    else startTimer();
  } else {
    newGame('easy');
  }

  /* التسجيل نفسه فى index.html (بـ?v=). هنا بس: إعادة تحميل واحدة لما نسخة جديدة تاخد السيطرة */
  if ('serviceWorker' in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    var reloadedOnce = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || reloadedOnce) return;
      reloadedOnce = true;
      location.reload();
    });
  }
})();

/* الوضع الليلي: الاختيار بيتحفظ، وبيتحترم بعد الـreload؛ ولو مفيش اختيار بنمشى ورا تفضيل النظام. */
(function () {
  var btn = document.getElementById('themeBtn');
  if (!btn) return;
  var root = document.documentElement;
  function isDark() {
    if (root.dataset.theme === 'dark') return true;
    if (root.dataset.theme === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function sync() {
    btn.textContent = isDark() ? 'نهاري' : 'ليلي';
    btn.setAttribute('aria-pressed', String(isDark()));
  }
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('sudoku-ar-theme', next); } catch (e) {}
    /* لو ?theme= موجود، نحدّثه عشان الـreload مايرجعش للقيمة القديمة */
    try {
      if (new URLSearchParams(location.search).has('theme')) {
        var u = new URL(location.href); u.searchParams.set('theme', next); history.replaceState(null, '', u);
      }
    } catch (e) {}
    sync();
  });
  if (window.matchMedia) {
    try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync); } catch (e) {}
  }
  sync();
})();
