(function () {
  "use strict";

  var CONTENT = window.CONTENT || [];
  var MAP = window.AUDIO_MAP || {};
  var PACKS = window.AUDIO_PACKS || [];
  var STORE = "englisch-app-v1";
  var CACHE = "englisch-app-v1";
  // Abstände bis zur nächsten Wiederholung: 5 min, 30 min, 12 h, 2 Tage, 5 Tage
  var INTERVALS = [5 * 60e3, 30 * 60e3, 12 * 3600e3, 2 * 86400e3, 5 * 86400e3];

  var $app = document.getElementById("app");
  var $nav = document.getElementById("nav");
  var $show = document.getElementById("show");

  // ---------- Inhalte aufbereiten ----------
  var items = {}, lessons = [], byText = {};
  CONTENT.forEach(function (sit) {
    sit.lessons.forEach(function (les) {
      les.sit = sit;
      lessons.push(les);
      les.items.forEach(function (it, i) {
        it.id = les.id + "-" + (i + 1);
        it.les = les;
        items[it.id] = it;
        if (!byText[it.en]) byText[it.en] = it;
      });
    });
  });

  // ---------- Fortschritt ----------
  var state = load();
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE));
      if (s && s.items && s.done) return s;
    } catch (e) {}
    return { items: {}, done: {} };
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
  }
  function applyResult(it, ok) {
    var st = state.items[it.id] || { box: 0 };
    var box = ok ? Math.min(st.box + 1, INTERVALS.length - 1) : 0;
    state.items[it.id] = { box: box, due: Date.now() + INTERVALS[box] };
  }
  function nextLesson() {
    for (var i = 0; i < lessons.length; i++) if (!state.done[lessons[i].id]) return lessons[i];
    return null;
  }
  function learnedItems() {
    return Object.keys(state.items).filter(function (id) { return items[id]; }).map(function (id) { return items[id]; });
  }
  function dueItems() {
    var now = Date.now();
    return learnedItems()
      .filter(function (it) { return state.items[it.id].due <= now; })
      .sort(function (a, b) { return state.items[a.id].due - state.items[b.id].due; });
  }

  // ---------- Hilfen ----------
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function short(de) { return de.replace(/\s*\(.*\)\s*$/, ""); }
  function words(it) { return it.en.split(" "); }
  function buildable(it) { var n = words(it).length; return n >= 3 && n <= 8; }
  function picClass(p) {
    try { return Array.from(new Intl.Segmenter().segment(p)).length > 1 ? " multi" : ""; } catch (e) { return ""; }
  }

  // ---------- Ton ----------
  var clips = {};
  var packsLoaded = 0;
  var player = new Audio();
  var playToken = 0;
  var unlocked = false;

  var packsReady = (function loadPacks() {
    var chain = Promise.resolve();
    PACKS.forEach(function (file) {
      chain = chain.then(function () {
        return fetch(file).then(function (r) { return r.json(); }).then(function (data) {
          for (var k in data) clips[k] = data[k];
        }).catch(function () {}).then(function () { packsLoaded++; });
      });
    });
    return chain;
  })();

  function clipKey(text, role, slow) {
    var h = MAP[text];
    return h ? h + "-" + (role === "them" ? "m" : "f") + (slow ? "s" : "") : null;
  }
  function stopAudio() {
    playToken++;
    try { player.pause(); } catch (e) {}
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
  }
  function speak(text, opts) {
    opts = opts || {};
    stopAudio();
    var token = playToken;
    var done = function () { if (token === playToken && opts.onend) opts.onend(); };
    var key = clipKey(text, opts.role, opts.slow);
    if (key && clips[key]) {
      player.onended = done;
      player.onerror = done;
      player.src = "data:audio/mpeg;base64," + clips[key];
      var p = player.play();
      if (p && p.catch) p.catch(function () {});
      return;
    }
    if (key && packsLoaded < PACKS.length) {
      packsReady.then(function () { if (token === playToken) speak(text, opts); });
      return;
    }
    // Ersatz, falls für einen neuen Satz noch kein Ton erzeugt wurde
    if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = opts.slow ? 0.6 : 0.9;
      u.onend = done;
      u.onerror = done;
      speechSynthesis.speak(u);
    } else {
      done();
    }
  }
  // iPhone: Ton einmal durch eine Berührung freischalten
  document.addEventListener("pointerdown", function () {
    if (unlocked) return;
    unlocked = true;
    if (!window.AUDIO_SILENT || !player.paused) return;
    player.src = window.AUDIO_SILENT;
    var p = player.play();
    if (p && p.catch) p.catch(function () {});
  }, { capture: true });

  // ---------- Ansichten ----------
  var view = "home";
  var openSit = null;
  var L = null;       // laufende Einheit
  var H = {};         // Aktionen der aktuellen Ansicht
  var offline = { text: "" };

  function setNav() {
    document.body.classList.toggle("in-lesson", !!L);
    Array.prototype.forEach.call($nav.querySelectorAll("button"), function (b) {
      b.classList.toggle("on", b.dataset.nav === view);
    });
  }
  function render() {
    H = {};
    setNav();
    if (L) return renderStep();
    if (view === "learned") return renderLearned();
    if (view === "sheet") return renderSheet();
    renderHome();
  }

  function rowHtml(it, mini) {
    var row = '<button class="row" data-act="say" data-arg="' + it.id + '">' +
      '<span class="pic" aria-hidden="true">' + it.pic + "</span>" +
      '<span class="txt"><span class="en" lang="en">' + esc(it.en) + "</span>" +
      '<span class="de">' + esc(short(it.de)) + "</span></span></button>";
    if (!mini) return row;
    return '<div class="rowwrap">' + row + mini + "</div>";
  }

  function renderHome() {
    var next = nextLesson();
    var due = dueItems();
    var learned = learnedItems().length;
    var anyDone = Object.keys(state.done).length > 0;
    if (openSit === null) openSit = next ? next.sit.id : "";
    var h = '<div class="stack">';
    h += "<header><h1>Englisch für unterwegs</h1>" +
      '<p class="soft">Kurze Einheiten. Hören, antippen, mitsprechen.</p></header>';
    if (next) {
      h += '<section class="card hero"><p class="soft small">' + (anyDone ? "Als Nächstes" : "Dein Einstieg") + "</p>" +
        "<h2>" + next.sit.pic + " " + esc(next.title) + "</h2>" +
        '<p class="soft">' + esc(next.scene) + "</p>" +
        '<button class="btn" data-act="start" data-arg="' + next.id + '">' + (anyDone ? "Weiter lernen" : "Los geht’s") + "</button></section>";
    } else {
      h += '<section class="card hero"><h2>Du hast alle Einheiten gemacht.</h2>' +
        '<p class="soft">Du kannst jede Einheit noch einmal machen oder Sätze auffrischen.</p></section>';
    }
    if (due.length) {
      h += '<section class="card"><h2>Auffrischen</h2><p class="soft">' +
        (due.length === 1 ? "Ein Satz wartet auf dich." : due.length + " Sätze warten auf dich.") + "</p>" +
        '<button class="btn quiet" style="margin-top:12px" data-act="review">Kurz wiederholen</button></section>';
    }
    if (learned) {
      h += '<button class="card" style="width:100%" data-act="nav" data-arg="learned">' +
        "<strong>Du kannst schon " + learned + (learned === 1 ? " Satz" : " Sätze") + " sagen.</strong>" +
        '<span class="soft small" style="display:block">Antippen zum Nachhören</span></button>';
    }
    h += '<div><h2>Alle Situationen</h2><p class="soft small">Du kannst überall einsteigen.</p></div>';
    CONTENT.forEach(function (sit) {
      var open = openSit === sit.id;
      h += '<section class="card sit"><button class="sit-head" data-act="toggle" data-arg="' + sit.id + '" aria-expanded="' + open + '">' +
        '<span class="sit-pic" aria-hidden="true">' + sit.pic + "</span>" +
        '<span class="sit-title">' + esc(sit.title) + "</span>" +
        '<span class="dots" aria-hidden="true">' + sit.lessons.map(function (l) {
          return '<span class="dot' + (state.done[l.id] ? " done" : "") + '"></span>';
        }).join("") + "</span></button>";
      if (open) {
        sit.lessons.forEach(function (l) {
          h += '<button class="les" data-act="start" data-arg="' + l.id + '"><span>' + esc(l.title) + "</span>" +
            (state.done[l.id] ? '<span class="mark" aria-label="gemacht">✓</span>' : "") + "</button>";
        });
      }
      h += "</section>";
    });
    h += '<p id="status" class="status soft small">' + esc(offline.text) + "</p>";
    if (anyDone || learned) h += '<div class="center"><button class="linkbtn" data-act="reset">Fortschritt zurücksetzen</button></div>';
    h += "</div>";
    $app.innerHTML = h;
  }

  function groupsHtml(filter, mini) {
    var h = "";
    CONTENT.forEach(function (sit) {
      var list = [];
      sit.lessons.forEach(function (l) { l.items.forEach(function (it) { if (filter(it)) list.push(it); }); });
      if (!list.length) return;
      h += '<h2 class="group-title"><span aria-hidden="true">' + sit.pic + "</span>" + esc(sit.title) + "</h2>";
      list.forEach(function (it) { h += rowHtml(it, mini(it)); });
    });
    return h;
  }

  function renderLearned() {
    var n = learnedItems().length;
    var h = "<header><h1>Das kannst du schon sagen</h1>";
    if (!n) {
      h += '</header><section class="card" style="margin-top:16px"><p>Hier sammeln sich deine Sätze. Mach die erste Einheit, dann stehen sie hier zum Nachhören.</p>' +
        '<button class="btn" style="margin-top:14px" data-act="nav" data-arg="home">Zur ersten Einheit</button></section>';
    } else {
      h += '<p class="soft">' + n + (n === 1 ? " Satz" : " Sätze") + ". Antippen zum Anhören, die Schildkröte spricht langsam.</p></header>";
      h += groupsHtml(function (it) { return !!state.items[it.id]; }, function (it) {
        return '<button class="mini" data-act="slow" data-arg="' + it.id + '" aria-label="Langsam anhören">🐢</button>';
      });
    }
    $app.innerHTML = h;
  }

  function renderSheet() {
    var h = '<header><h1>Spickzettel</h1><p class="soft">Die wichtigsten Sätze für unterwegs. Antippen zum Anhören. Die Lupe zeigt den Satz groß, zum Vorzeigen.</p></header>';
    h += groupsHtml(function (it) { return it.key; }, function (it) {
      return '<button class="mini" data-act="show" data-arg="' + it.id + '" aria-label="Groß zeigen">🔍</button>';
    });
    $app.innerHTML = h;
  }

  function openShow(id) {
    var it = items[id];
    $show.innerHTML = '<div class="showtext"><p class="phrase" lang="en">' + esc(it.en) + "</p>" +
      '<p class="meaning soft">' + esc(short(it.de)) + "</p></div>" +
      '<div class="btnrow"><button class="btn quiet" data-act="say" data-arg="' + id + '">🔊 Anhören</button>' +
      '<button class="btn quiet" data-act="slow" data-arg="' + id + '">🐢 Langsam</button></div>' +
      '<button class="btn" style="margin-top:12px" data-act="hide">Schließen</button>';
    $show.hidden = false;
  }

  // ---------- Einheit ----------
  function startLesson(id) {
    var les = lessons.filter(function (l) { return l.id === id; })[0];
    if (!les) return;
    var steps = [];
    les.items.forEach(function (it) { steps.push({ type: "intro", it: it }); });
    shuffle(les.items).forEach(function (it) { steps.push({ type: "listen", it: it }); });
    shuffle(les.items.filter(buildable)).slice(0, 3).forEach(function (it) { steps.push({ type: "build", it: it }); });
    if (les.dialog && les.dialog.length) steps.push({ type: "dialog" });
    steps.push({ type: "done" });
    L = { mode: "lesson", les: les, steps: steps, i: 0, results: {}, again: {} };
    render();
  }
  function startReview() {
    var due = dueItems().slice(0, 8);
    if (!due.length) return;
    var steps = due.map(function (it) {
      return { type: buildable(it) && Math.random() < 0.5 ? "build" : "listen", it: it };
    });
    steps.push({ type: "done" });
    L = { mode: "review", les: null, steps: steps, i: 0, results: {}, again: {}, count: due.length };
    render();
  }
  function closeLesson() {
    stopAudio();
    L = null;
    view = "home";
    openSit = null;
    render();
    window.scrollTo(0, 0);
  }
  function nextStep() {
    L.i++;
    render();
    window.scrollTo(0, 0);
  }
  // Ergebnis einer Übung merken; Unsicheres kommt in dieser Einheit noch einmal
  function record(step, ok) {
    var it = step.it;
    if (L.mode === "review") {
      if (!(it.id in L.results)) { L.results[it.id] = ok; applyResult(it, ok); save(); }
    } else if (!ok) {
      L.results[it.id] = false;
    }
    var tag = step.type + ":" + it.id;
    if (!ok && !L.again[tag]) {
      L.again[tag] = true;
      var at = L.i + 1;
      while (at < L.steps.length && L.steps[at].type !== "dialog" && L.steps[at].type !== "done") at++;
      L.steps.splice(at, 0, { type: step.type, it: it });
    }
  }
  function topHtml() {
    var pct = Math.round((L.i / (L.steps.length - 1)) * 100);
    return '<div class="topbar"><button class="close" data-act="close" aria-label="Einheit schließen">✕</button>' +
      '<div class="bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div></div>';
  }
  function listenBtns(again) {
    return '<div class="listen"><button class="btn quiet" data-act="hear">🔊 ' + (again ? "Nochmal" : "Anhören") + "</button>" +
      '<button class="btn quiet" data-act="hearSlow">🐢 Langsam</button></div>';
  }
  function renderStep() {
    var step = L.steps[L.i];
    ({ intro: stepIntro, listen: stepListen, build: stepBuild, dialog: stepDialog, done: stepDone })[step.type](step);
  }

  function stepIntro(step) {
    var it = step.it;
    $app.innerHTML = topHtml() +
      '<p class="task">Hör zu und sprich leise mit.</p>' +
      '<section class="card center"><div class="bigpic' + picClass(it.pic) + '" aria-hidden="true">' + it.pic + "</div>" +
      '<p class="phrase reveal hidden" id="ph" lang="en">' + esc(it.en) + "</p>" +
      '<p class="meaning">' + esc(it.de) + "</p></section>" +
      listenBtns(false) +
      '<div class="footer"><button class="btn" data-act="next">Weiter</button></div>';
    var reveal = function () { var p = document.getElementById("ph"); if (p) p.classList.remove("hidden"); };
    var timer = setTimeout(reveal, 3500);
    H.hear = function () { speak(it.en, { onend: reveal }); };
    H.hearSlow = function () { reveal(); speak(it.en, { slow: true }); };
    H.next = function () { clearTimeout(timer); nextStep(); };
    H.hear();
  }

  function stepListen(step) {
    var it = step.it;
    var pool = it.les.items.filter(function (o) { return o !== it; });
    var opts = shuffle([it].concat(shuffle(pool).slice(0, 2)));
    var answered = null;
    function draw() {
      var h = topHtml() + '<p class="task">Was hörst du?</p>' + listenBtns(true) + '<div class="opts">';
      opts.forEach(function (o) {
        var cls = "opt";
        if (answered) cls += o === it ? " right" : (o === answered ? " dim" : " dim");
        h += '<button class="' + cls + '" data-act="pick" data-arg="' + o.id + '"' + (answered ? " disabled" : "") + ">" +
          '<span class="pic" aria-hidden="true">' + o.pic + '</span><span class="en">' + esc(short(o.de)) + "</span></button>";
      });
      h += "</div>";
      if (answered) {
        h += answered === it
          ? '<div class="fb good"><strong>Genau.</strong><p class="phrase" lang="en">' + esc(it.en) + "</p></div>"
          : '<div class="fb hint">Das war:<p class="phrase" lang="en">' + esc(it.en) + "</p><p>" + esc(short(it.de)) + "</p></div>";
        h += '<div class="footer"><button class="btn" data-act="next">Weiter</button></div>';
      }
      $app.innerHTML = h;
    }
    H.hear = function () { speak(it.en); };
    H.hearSlow = function () { speak(it.en, { slow: true }); };
    H.pick = function (id) {
      if (answered) return;
      answered = items[id];
      var ok = answered === it;
      record(step, ok);
      if (!ok) speak(it.en);
      draw();
    };
    H.next = nextStep;
    draw();
    speak(it.en);
  }

  function stepBuild(step) {
    var it = step.it;
    var toks = words(it);
    var order = shuffle(toks.map(function (_, i) { return i; }));
    if (order.every(function (v, i) { return v === i; })) order.reverse();
    var placed = [];
    var result = null;
    function draw() {
      var h = topHtml() + '<p class="task">Setz den Satz zusammen.</p>' +
        '<section class="card"><span aria-hidden="true">' + it.pic + "</span> " + esc(short(it.de)) + "</section>" +
        listenBtns(false) + '<div class="slots" aria-label="Dein Satz">';
      placed.forEach(function (ti, pos) {
        h += '<button class="chip" lang="en" data-act="take" data-arg="' + pos + '"' + (result !== null ? " disabled" : "") + ">" + esc(toks[ti]) + "</button>";
      });
      h += '</div><div class="bank">';
      order.forEach(function (ti) {
        var used = placed.indexOf(ti) >= 0;
        h += '<button class="chip' + (used ? " ghost" : "") + '" lang="en" data-act="put" data-arg="' + ti + '"' + (used || result !== null ? " disabled" : "") + ">" + esc(toks[ti]) + "</button>";
      });
      h += "</div>";
      if (result !== null) {
        h += result
          ? '<div class="fb good"><strong>Genau.</strong><p class="phrase" lang="en">' + esc(it.en) + "</p></div>"
          : '<div class="fb hint">Fast. So ist es richtig:<p class="phrase" lang="en">' + esc(it.en) + "</p></div>";
        h += '<div class="footer"><button class="btn" data-act="next">Weiter</button></div>';
      }
      $app.innerHTML = h;
    }
    H.hear = function () { speak(it.en); };
    H.hearSlow = function () { speak(it.en, { slow: true }); };
    H.put = function (ti) {
      if (result !== null) return;
      placed.push(+ti);
      if (placed.length === toks.length) {
        result = placed.map(function (i) { return toks[i]; }).join(" ") === it.en;
        record(step, result);
        speak(it.en);
      }
      draw();
    };
    H.take = function (pos) {
      if (result !== null) return;
      placed.splice(+pos, 1);
      draw();
    };
    H.next = nextStep;
    draw();
  }

  function stepDialog() {
    var les = L.les, turns = les.dialog;
    var st = { t: 0, log: [], opts: null, sel: null, wrong: null, ended: false };
    function advance() {
      var last = null;
      while (st.t < turns.length && turns[st.t].them) {
        st.log.push({ who: "them", en: turns[st.t].them, de: turns[st.t].de });
        last = turns[st.t].them;
        st.t++;
      }
      st.sel = null;
      if (st.t >= turns.length) { st.ended = true; st.opts = null; }
      else st.opts = shuffle([turns[st.t].you].concat(turns[st.t].wrong || []));
      if (last) speak(last, { role: "them" });
    }
    function draw(toEnd) {
      var h = topHtml() + '<p class="task">Kleines Gespräch</p><div class="scene">' + esc(les.scene) + '</div><div class="chat">';
      st.log.forEach(function (b, i) {
        h += '<button class="bubble ' + b.who + '" data-act="replay" data-arg="' + i + '">' +
          '<span class="who">' + (b.who === "you" ? "Du" : "🔊") + "</span>" +
          '<span class="en" lang="en">' + esc(b.en) + "</span>" +
          (b.de ? '<span class="de">' + esc(b.de) + "</span>" : "") + "</button>";
      });
      h += "</div>";
      if (st.ended) {
        h += '<div class="fb good"><strong>Gespräch geschafft.</strong></div>' +
          '<div class="footer"><button class="btn" data-act="next">Weiter</button></div>';
      } else if (st.wrong) {
        var w = byText[st.wrong];
        h += '<div class="fb hint">Hier passt besser:<p class="phrase" lang="en">' + esc(st.wrong) + "</p>" +
          (w ? "<p>" + esc(short(w.de)) + "</p>" : "") + "</div>" +
          '<div class="footer"><button class="btn" data-act="go">Weiter</button></div>';
      } else {
        h += '<p class="task" style="margin-top:20px">Was sagst du? Tipp eine Antwort an, um sie zu hören.</p><div class="opts">';
        st.opts.forEach(function (text, i) {
          var o = byText[text] || { pic: "💬", de: "" };
          h += '<button class="opt' + (st.sel === i ? " sel" : "") + '" data-act="sel" data-arg="' + i + '">' +
            '<span class="pic" aria-hidden="true">' + o.pic + "</span><span><span class=\"en\" lang=\"en\">" + esc(text) + "</span>" +
            '<span class="de">' + esc(short(o.de)) + "</span></span></button>";
        });
        h += '</div><div class="footer"><button class="btn" data-act="confirm"' + (st.sel === null ? " disabled" : "") + ">Das sage ich</button></div>";
      }
      $app.innerHTML = h;
      if (toEnd) window.scrollTo(0, document.documentElement.scrollHeight);
    }
    H.replay = function (i) { var b = st.log[+i]; speak(b.en, { role: b.who === "them" ? "them" : "you" }); };
    H.sel = function (i) { st.sel = +i; speak(st.opts[st.sel]); draw(false); };
    H.confirm = function () {
      if (st.sel === null) return;
      var turn = turns[st.t];
      if (st.opts[st.sel] === turn.you) {
        st.log.push({ who: "you", en: turn.you });
        st.t++;
        advance();
      } else {
        var it = byText[turn.you];
        if (it && it.les === les) L.results[it.id] = false;
        st.wrong = turn.you;
        speak(turn.you);
      }
      draw(true);
    };
    H.go = function () {
      st.log.push({ who: "you", en: st.wrong });
      st.wrong = null;
      st.t++;
      advance();
      draw(true);
    };
    H.next = nextStep;
    advance();
    draw(false);
  }

  function stepDone() {
    var h = topHtml();
    if (L.mode === "review") {
      h += '<section class="center"><div class="bigpic" aria-hidden="true">🌿</div><h1>Aufgefrischt.</h1>' +
        '<p class="soft">' + (L.count === 1 ? "Ein Satz" : L.count + " Sätze") + " wiederholt.</p></section>" +
        '<div class="footer"><button class="btn" data-act="close">Zur Übersicht</button></div>';
      $app.innerHTML = h;
      return;
    }
    var les = L.les;
    if (!L.saved) {
      les.items.forEach(function (it) { applyResult(it, L.results[it.id] !== false); });
      state.done[les.id] = true;
      save();
      L.saved = true;
    }
    var idx = lessons.indexOf(les);
    var nxt = lessons[idx + 1];
    h += '<section class="center"><div class="bigpic" aria-hidden="true">🌿</div><h1>Geschafft.</h1>' +
      '<p class="soft">Das kannst du jetzt sagen:</p></section>';
    les.items.forEach(function (it) { h += rowHtml(it); });
    h += '<div class="footer stack">';
    if (nxt) h += '<button class="btn" data-act="start" data-arg="' + nxt.id + '">Nächste Einheit: ' + esc(nxt.title) + "</button>";
    h += '<button class="btn ' + (nxt ? "plain" : "") + '" data-act="close">Zur Übersicht</button></div>';
    $app.innerHTML = h;
  }

  // ---------- Aktionen ----------
  var G = {
    nav: function (v) { view = v; openSit = null; render(); window.scrollTo(0, 0); },
    toggle: function (id) { openSit = openSit === id ? "" : id; render(); },
    start: function (id) { stopAudio(); startLesson(id); window.scrollTo(0, 0); },
    review: function () { startReview(); window.scrollTo(0, 0); },
    close: closeLesson,
    say: function (id, el) {
      var it = items[id];
      if (!it) return;
      Array.prototype.forEach.call(document.querySelectorAll(".row.playing"), function (r) { r.classList.remove("playing"); });
      if (el.classList.contains("row")) el.classList.add("playing");
      speak(it.en, { onend: function () { el.classList.remove("playing"); } });
    },
    slow: function (id) { if (items[id]) speak(items[id].en, { slow: true }); },
    show: function (id) { openShow(id); },
    hide: function () { stopAudio(); $show.hidden = true; $show.innerHTML = ""; },
    reset: function () {
      if (!window.confirm("Wirklich den ganzen Fortschritt löschen?")) return;
      state = { items: {}, done: {} };
      save();
      openSit = null;
      render();
    }
  };
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-act],[data-nav]") : null;
    if (!el || el.disabled) return;
    if (el.dataset.nav) return G.nav(el.dataset.nav);
    var fn = H[el.dataset.act] || G[el.dataset.act];
    if (fn) fn(el.dataset.arg, el);
  });

  // ---------- Ohne Netz ----------
  function setStatus(text) {
    offline.text = text;
    var el = document.getElementById("status");
    if (el) el.textContent = text;
  }
  function prepareOffline() {
    if (!("serviceWorker" in navigator) || !window.caches || location.protocol.indexOf("http") !== 0) return;
    navigator.serviceWorker.register("sw.js").catch(function () {});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    setStatus("Speichert für den Flugmodus …");
    Promise.all([navigator.serviceWorker.ready, packsReady]).then(function () {
      return fetch("precache.json").then(function (r) { return r.json(); });
    }).then(function (list) {
      return caches.open(CACHE).then(function (cache) {
        var have = 0;
        var chain = Promise.resolve();
        list.forEach(function (file) {
          chain = chain.then(function () {
            var url = new URL(file, location.href).href;
            return cache.match(url).then(function (hit) {
              if (hit) return true;
              return cache.add(url).then(function () { return true; }, function () { return false; });
            }).then(function (ok) {
              if (ok) have++;
              setStatus("Speichert für den Flugmodus … (" + have + " von " + list.length + ")");
            });
          });
        });
        return chain.then(function () {
          setStatus(have === list.length
            ? "✓ Bereit für den Flugmodus. Alles ist auf dem Handy gespeichert."
            : "Noch nicht alles gespeichert. Bitte einmal mit Internet öffnen.");
        });
      });
    }).catch(function () {
      setStatus("Noch nicht alles gespeichert. Bitte einmal mit Internet öffnen.");
    });
  }

  render();
  prepareOffline();
})();
