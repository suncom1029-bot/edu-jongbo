// 정처기 실기 코딩: 문제 풀이, 개념 수업, 퀴즈 화면.
// 데이터는 data.js(window.TOPICS, window.PROBLEMS, window.LESSONS)에서 온다.
// 보안: 이 파일은 외부로 아무것도 보내지 않는다. 화면의 글자는 모두 textContent로 넣는다.
(function () {
  "use strict";

  var TOPICS = window.TOPICS || [];
  var PROBLEMS = window.PROBLEMS || [];
  var LESSONS = window.LESSONS || [];
  var RECORDS_KEY = "jcg.records.v1";
  var UI_KEY = "jcg.ui.v1";
  var LESSON_KEY = "jcg.lessons.v1";
  var QUIZ_KEY = "jcg.quiz.v1";
  var CHECK_KEY = "jcg.checks.v1";
  var LANGS = ["C", "Java", "Python", "SQL"];
  var LEVEL = { 1: "기초", 2: "표준", 3: "기출" };
  var KIND = { output: "출력 쓰기", blank: "빈칸 채우기", sql: "SQL문 작성" };
  var WEEK1 = new Date(2027, 0, 4); // 1주차 시작일

  var app = document.getElementById("app");
  var summary = document.getElementById("summary");
  var summaryBar = document.getElementById("summary-bar");
  var nowEl = document.getElementById("now");
  var side = document.getElementById("side");
  var menuBtn = document.getElementById("menu-btn");
  var themeBtn = document.getElementById("theme-btn");
  var scrim = document.getElementById("scrim");
  var storageOk = true;

  // 주소(#/...)에서 받은 값으로 찾을 때는 배열을 훑는다.
  // 객체의 키로 바로 찾으면 "__proto__" 같은 이름이 엉뚱한 값을 돌려줄 수 있다.
  function findBy(list, key, value) {
    for (var i = 0; i < list.length; i++) if (list[i][key] === value) return list[i];
    return null;
  }
  function topicOf(id) { return findBy(TOPICS, "id", id); }

  // 기출 유형: 문제의 exam("2026-1")은 그 문제가 따온 회차다. 최근 회차부터 놓는다.
  var EXAMS = [];
  PROBLEMS.forEach(function (p) {
    if (typeof p.exam === "string" && /^20\d\d-[1-3]$/.test(p.exam) && EXAMS.indexOf(p.exam) === -1) EXAMS.push(p.exam);
  });
  EXAMS.sort().reverse();
  function examLabel(x) { return x.slice(0, 4) + "년 " + x.slice(5) + "회"; }
  function examProblems(x) { return PROBLEMS.filter(function (p) { return p.exam === x; }); }
  function problemOf(id) { return findBy(PROBLEMS, "id", id); }
  function lessonOf(topicId) { return findBy(LESSONS, "topic", topicId); }
  function has(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }

  // ---------------------------------------------------------------- 저장
  function isPlain(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }

  // session이 참이면 탭을 닫을 때 사라지는 sessionStorage를 쓴다.
  function load(key, fallback, session) {
    try {
      var raw = (session ? sessionStorage : localStorage).getItem(key);
      var value = raw ? JSON.parse(raw) : fallback;
      return isPlain(value) ? value : fallback;
    } catch (e) {
      if (!session) storageOk = false;
      return fallback;
    }
  }

  function save(key, value, session) {
    try {
      (session ? sessionStorage : localStorage).setItem(key, JSON.stringify(value));
    } catch (e) {
      if (!session) storageOk = false;
    }
  }

  var records = load(RECORDS_KEY, {});
  // ui.open: 목차에서 펼친 묶음, ui.theme: 상단 버튼으로 고른 밝게/어둡게(없으면 기기 설정)
  var ui = load(UI_KEY, {});
  var lessonState = load(LESSON_KEY, {});
  var checks = load(CHECK_KEY, {}); // { 항목 id: true }  직접 체크한 "확인 완료"
  if (!isPlain(ui.open)) ui.open = {};
  if (ui.theme !== "light" && ui.theme !== "dark") ui.theme = null;

  function record(id, ok) {
    var r = has(records, id) && isPlain(records[id]) ? records[id] : { tries: 0, last: null, streak: 0, date: null };
    r.tries = (Number(r.tries) || 0) + 1;
    r.last = ok ? "ok" : "ng";
    r.streak = ok ? (Number(r.streak) || 0) + 1 : 0;
    r.date = new Date().toISOString().slice(0, 10);
    records[id] = r;
    save(RECORDS_KEY, records);
    refresh();
  }

  function statusOf(id) {
    var last = has(records, id) && isPlain(records[id]) ? records[id].last : null;
    return last === "ok" || last === "ng" ? last : "none";
  }

  // ---------------------------------------------------------------- DOM 도우미
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    [].concat(children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }

  // `코드`로 감싼 부분만 code 요소로 바꾼다. HTML로 해석하지 않는다.
  function rich(tag, attrs, text) {
    var el = h(tag, attrs);
    String(text).split("`").forEach(function (piece, i) {
      if (!piece) return;
      el.appendChild(i % 2 ? h("code", { text: piece }) : document.createTextNode(piece));
    });
    return el;
  }

  // 아이콘은 이 파일에 적어 둔 고정 문자열만 쓴다.
  var ICONS = {
    none: '<circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"/>',
    ok: '<circle cx="10" cy="10" r="8" fill="currentColor"/><path d="M6.2 10.3l2.6 2.6 5-5.6" fill="none" stroke="var(--surface)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    ng: '<circle cx="10" cy="10" r="8" fill="currentColor"/><path d="M7 7l6 6M13 7l-6 6" fill="none" stroke="var(--surface)" stroke-width="1.8" stroke-linecap="round"/>',
    part: '<circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor"/>',
    back: '<path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    chev: '<path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    home: '<path d="M3.5 9.2L10 3.5l6.5 5.7V16a.8.8 0 0 1-.8.8h-3.4v-4.6H7.7v4.6H4.3a.8.8 0 0 1-.8-.8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    quiz: '<rect x="3.5" y="3.5" width="13" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6.8 10.2l2.2 2.2 4.2-4.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  var STATUS_LABEL = { none: "아직 풀지 않음", ok: "정답", ng: "오답" };

  function icon(name, cls, label) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    if (cls) svg.setAttribute("class", cls);
    if (label) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", label);
    } else {
      svg.setAttribute("aria-hidden", "true");
    }
    svg.innerHTML = ICONS[name];
    return svg;
  }

  function weekDate(week) {
    var d = new Date(WEEK1.getTime());
    d.setDate(d.getDate() + (week - 1) * 7);
    return (d.getMonth() + 1) + "/" + d.getDate();
  }

  function problemsOf(topicId) {
    return PROBLEMS.filter(function (p) { return p.topic === topicId; });
  }

  function countOk(list) {
    return list.filter(function (p) { return statusOf(p.id) === "ok"; }).length;
  }

  // ---------------------------------------------------------------- 진도
  // 항목 완료(done)는 사용자가 직접 체크한다. solved는 확인 문제와 문제를 모두 맞혔는지다.
  function topicState(t) {
    var lesson = lessonOf(t.id);
    var list = problemsOf(t.id);
    var lp = lesson ? lessonProgress(lesson) : { done: 0, total: 0 };
    var ok = countOk(list);
    var total = lp.total + list.length;
    var tried = list.some(function (p) { return statusOf(p.id) !== "none"; });
    return {
      done: has(checks, t.id) && checks[t.id] === true,
      solved: total > 0 && lp.done + ok === total,
      started: lp.done + ok > 0 || tried,
      lesson: lp, ok: ok, problems: list.length
    };
  }

  var onCheck = null; // 체크가 바뀌었을 때 지금 화면이 다시 그릴 것

  function isChecked(id) { return has(checks, id) && checks[id] === true; }
  // 회차도 항목처럼 체크한다. 저장 키는 "exam:2026-1" 꼴이다.
  function examItem(x) { return { id: "exam:" + x, name: examLabel(x) }; }

  function toggleCheck(t) {
    if (isChecked(t.id)) delete checks[t.id];
    else checks[t.id] = true;
    save(CHECK_KEY, checks);
    refresh();
    if (onCheck) onCheck();
  }

  // 항목의 "확인 완료" 체크 버튼. small이면 아이콘만 보인다.
  function checkBtn(t, small) {
    var done = isChecked(t.id);
    return h("button", {
      type: "button", class: "chk" + (small ? " chk-s" : "") + (done ? " chk-on" : ""),
      "aria-pressed": done ? "true" : "false",
      "aria-label": small ? t.name + " 확인 완료" : null,
      title: small ? (done ? "확인 완료를 취소" : "확인 완료로 표시") : null,
      onclick: function (ev) { ev.preventDefault(); ev.stopPropagation(); toggleCheck(t); }
    }, [icon(done ? "ok" : "none"), small ? null : (done ? "확인 완료" : "확인 완료로 표시")]);
  }

  function doneCount(topics) {
    return topics.filter(function (t) { return topicState(t).done; }).length;
  }

  function bar(value, max, label) {
    return h("progress", { max: String(max || 1), value: String(value), "aria-label": label });
  }

  function renderSummary() {
    var done = doneCount(TOPICS);
    summary.textContent = done + " / " + TOPICS.length + " 항목 완료";
    summaryBar.max = TOPICS.length || 1;
    summaryBar.value = done;
  }

  // ---------------------------------------------------------------- 목차(사이드바)
  var here = "home";      // 지금 화면: 항목 id, "quiz", "home"
  var routeHere = "home"; // 주소에서 정한 기본값
  var sideList = h("div", {});
  var sideHome = h("a", { class: "side-link", href: "#/" }, [icon("home"), "과정 소개"]);
  var sideQuiz = h("a", { class: "side-link", href: "#/quiz" }, [icon("quiz"), "퀴즈"]);
  var sideQ = h("input", {
    class: "side-q", type: "search", id: "side-q", autocomplete: "off",
    placeholder: "항목, 문제 검색", "aria-label": "항목, 문제 검색", oninput: paintSide
  });
  side.replaceChildren(sideHome, sideQ, sideList, h("hr", { class: "side-sep" }), sideQuiz);

  function setCurrent(el, on) {
    if (on) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  }

  function lecLink(t) {
    var st = topicState(t);
    var n = TOPICS.indexOf(t) + 1;
    return h("li", { class: "lec-li" }, [h("a", {
      class: "lec" + (st.done ? " lec-done" : st.started ? " lec-part" : ""),
      href: "#/topic/" + t.id, "aria-current": here === t.id ? "page" : null
    }, [
      h("span", { class: "lec-no", "aria-hidden": "true", text: (n < 10 ? "0" : "") + n }),
      h("span", { class: "lec-t" }, [
        h("span", { class: "lec-n", text: t.name }),
        // 묶음마다 줄이 꺾이지 않게 나눠 둔다. 좁으면 묶음 사이에서만 줄이 바뀐다.
        h("span", { class: "lec-m" }, [
          h("span", { text: t.week + "주차 · " }),
          st.lesson.total ? h("span", { text: "수업 " + st.lesson.done + "/" + st.lesson.total + " · " }) : null,
          h("span", { text: "문제 " + st.ok + "/" + st.problems })
        ])
      ])
    ]), checkBtn(t, true)]);
  }

  function examSection() {
    if (!EXAMS.length) return null;
    var all = PROBLEMS.filter(function (p) { return EXAMS.indexOf(p.exam) !== -1; });
    var open = has(ui.open, "exam") ? ui.open.exam === true : here.indexOf("exam:") === 0;
    return h("section", { class: "ch" }, [
      h("button", {
        type: "button", class: "ch-h", "aria-expanded": open ? "true" : "false",
        onclick: function () { ui.open.exam = !open; save(UI_KEY, ui); paintSide(); }
      }, [
        h("span", { class: "ch-k", text: "Chapter " + (LANGS.length + 1) }),
        h("span", { class: "ch-n", text: "기출 유형" }),
        icon("chev")
      ]),
      h("div", { class: "ch-p" }, [h("span", { text: countOk(all) + "/" + all.length + " 문제" }), bar(countOk(all), all.length, "기출 유형 진도")]),
      open ? h("ul", { class: "lecs" }, EXAMS.map(function (x) {
        var list = examProblems(x);
        var ok = countOk(list);
        return h("li", { class: "lec-li" }, [h("a", {
          class: "lec" + (isChecked("exam:" + x) ? " lec-done" : ok ? " lec-part" : ""),
          href: "#/exam/" + x, "aria-current": here === "exam:" + x ? "page" : null
        }, [
          h("span", { class: "lec-no", "aria-hidden": "true", text: x.slice(2, 4) + "." + x.slice(5) }),
          h("span", { class: "lec-t" }, [
            h("span", { class: "lec-n", text: examLabel(x) }),
            h("span", { class: "lec-m", text: "문제 " + ok + "/" + list.length })
          ])
        ]), checkBtn(examItem(x), true)]);
      })) : null
    ]);
  }

  function paintSide() {
    setCurrent(sideHome, here === "home");
    setCurrent(sideQuiz, here === "quiz");
    var q = sideQ.value.trim().toLowerCase();
    var nodes;
    if (q) {
      var ts = TOPICS.filter(function (t) { return (t.name + " " + t.lang).toLowerCase().indexOf(q) !== -1; });
      var ps = PROBLEMS.filter(function (p) { return p.title.toLowerCase().indexOf(q) !== -1; }).slice(0, 12);
      nodes = [
        ts.length ? h("ul", { class: "lecs" }, ts.map(lecLink)) : null,
        ps.length ? h("ul", { class: "lecs" }, ps.map(function (p) {
          return h("li", {}, h("a", { class: "side-link", href: "#/p/" + p.id, text: p.title }));
        })) : null,
        !ts.length && !ps.length ? h("p", { class: "side-empty", text: "찾는 항목이나 문제가 없습니다." }) : null
      ];
    } else {
      var cur = topicOf(here);
      var first = TOPICS.filter(function (t) { return !topicState(t).done; })[0];
      var auto = cur ? cur.lang : first ? first.lang : LANGS[0];
      nodes = LANGS.map(function (lang, i) {
        var ts = TOPICS.filter(function (t) { return t.lang === lang; });
        if (!ts.length) return null;
        var open = has(ui.open, lang) ? ui.open[lang] === true : lang === auto;
        var done = doneCount(ts);
        return h("section", { class: "ch" }, [
          h("button", {
            type: "button", class: "ch-h", "aria-expanded": open ? "true" : "false",
            onclick: function () { ui.open[lang] = !open; save(UI_KEY, ui); paintSide(); }
          }, [
            h("span", { class: "ch-k", text: "Chapter " + (i + 1) }),
            h("span", { class: "ch-n", text: lang }),
            icon("chev")
          ]),
          h("div", { class: "ch-p" }, [h("span", { text: done + "/" + ts.length + " 완료" }), bar(done, ts.length, lang + " 진도")]),
          open ? h("ul", { class: "lecs" }, ts.map(lecLink)) : null
        ]);
      });
      nodes.push(examSection());
    }
    sideList.replaceChildren.apply(sideList, nodes.filter(Boolean));
  }

  function refresh() {
    renderSummary();
    paintSide();
  }

  // 휴대폰 너비에서는 목차가 서랍으로 열린다.
  function setDrawer(open) {
    document.body.classList.toggle("side-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "목차 닫기" : "목차 열기");
  }
  menuBtn.addEventListener("click", function () { setDrawer(!document.body.classList.contains("side-open")); });
  scrim.addEventListener("click", function () { setDrawer(false); });
  side.addEventListener("click", function (ev) { if (ev.target.closest("a")) setDrawer(false); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") setDrawer(false); });

  function applyTheme() {
    if (ui.theme) document.documentElement.setAttribute("data-theme", ui.theme);
    else document.documentElement.removeAttribute("data-theme");
  }
  themeBtn.addEventListener("click", function () {
    var dark = ui.theme ? ui.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    ui.theme = dark ? "light" : "dark";
    save(UI_KEY, ui);
    applyTheme();
  });
  applyTheme();

  function show(title, nodes, where) {
    here = where || routeHere;
    onCheck = null;
    var t = topicOf(here);
    if (t && !has(ui.open, t.lang)) ui.open[t.lang] = true;
    document.title = title ? title + " · 정처기 실기 코딩" : "정처기 실기 코딩";
    if (here.indexOf("exam:") === 0 && !has(ui.open, "exam")) ui.open.exam = true;
    nowEl.textContent = t ? t.lang + " · " + t.name
      : here.indexOf("exam:") === 0 ? "기출 유형 · " + examLabel(here.slice(5))
      : here === "quiz" ? "퀴즈" : "과정 소개";
    app.className = "main";
    app.replaceChildren.apply(app, nodes);
    refresh();
    markScrollable(app);
  }

  // 가로로 넘쳐 스크롤되는 코드만 키보드로 초점을 받게 한다. 넘치지 않는 코드는 Tab으로 건너뛴다.
  function markScrollable(rootEl) {
    [].forEach.call(rootEl.querySelectorAll(".code"), function (el) {
      if (el.scrollWidth > el.clientWidth + 1) el.setAttribute("tabindex", "0");
      else el.removeAttribute("tabindex");
    });
  }

  // 수업 안에서 한 곳으로 내려간다. 주소(#)는 화면 이동에 쓰므로 직접 스크롤한다.
  function jumpTo(el) {
    el.scrollIntoView({ block: "start" });
    el.focus({ preventScroll: true });
  }

  function crumb(href, label, right) {
    return h("nav", { class: "crumb", "aria-label": "위치" }, [
      h("a", { href: href }, [icon("back"), label]),
      right ? h("span", { text: right }) : null
    ]);
  }

  // 채점 결과 상자를 채운다.
  function paint(box, kind, title, lines, actions) {
    box.className = "result result-" + kind;
    var head = h("p", { class: "result-h" }, [
      kind === "ok" ? icon("ok") : kind === "ng" ? icon("ng") : null, title
    ]);
    var body = (lines || []).filter(Boolean).map(function (line) { return h("p", { text: line }); });
    box.replaceChildren.apply(box, [head].concat(body, actions ? [h("div", { class: "answer-foot" }, actions)] : []));
  }

  // ---------------------------------------------------------------- 과정 소개
  // noExam: 회차 화면처럼 모든 줄이 같은 회차일 때 회차 태그를 뺀다.
  function problemRow(p, mark, noExam) {
    var st = typeof mark === "string" ? mark : statusOf(p.id);
    return h("li", {}, h("a", { class: "row", href: "#/p/" + p.id }, [
      icon(st, "st st-" + st, STATUS_LABEL[st]),
      h("span", { class: "row-t", text: p.title }),
      h("span", { class: "row-tags" }, [
        p.exam && noExam !== true ? h("span", { class: "tag tag-exam", text: p.exam.slice(2, 4) + "년 " + p.exam.slice(5) + "회" }) : null,
        p.kind !== "output" ? h("span", { class: "tag", text: KIND[p.kind] }) : null,
        h("span", { class: "lv-" + p.level, text: LEVEL[p.level] })
      ])
    ]));
  }

  function resumeBlock() {
    var t = TOPICS.filter(function (x) { return !topicState(x).done; })[0];
    if (!t) {
      return h("div", { class: "resume" }, h("div", {}, [
        h("p", { class: "resume-t", text: "모든 항목을 끝냈습니다." }),
        h("p", { class: "resume-s", text: "퀴즈로 틀리기 쉬운 문제를 다시 풀어 보세요." })
      ]));
    }
    var st = topicState(t);
    var inLesson = st.lesson.done < st.lesson.total;
    var nextP = problemsOf(t.id).filter(function (p) { return statusOf(p.id) !== "ok"; })[0];
    var started = Object.keys(records).length > 0 || Object.keys(lessonState).length > 0;
    return h("div", { class: "resume" }, [
      h("div", {}, [
        h("p", { class: "resume-t", text: (started ? "이어서 하기: " : "첫 항목부터 시작하세요: ") + t.name }),
        h("p", { class: "resume-s", text: t.lang + " · " + t.week + "주차 · " +
          (inLesson ? "개념 수업 확인 문제 " + st.lesson.done + "/" + st.lesson.total : "문제 " + st.ok + "/" + st.problems) })
      ]),
      h("a", {
        class: "btn btn-primary",
        href: inLesson || !nextP ? "#/topic/" + t.id : "#/p/" + nextP.id,
        text: started ? "이어서 하기" : "시작하기"
      })
    ]);
  }

  function topicRow(t) {
    var st = topicState(t);
    var mark = st.done ? "ok" : st.started ? "part" : "none";
    var label = st.done ? "완료" : st.started ? "진행 중" : "아직 시작하지 않음";
    return h("li", {}, h("a", { class: "row", href: "#/topic/" + t.id }, [
      icon(mark, "st st-" + mark, label),
      h("span", { class: "row-t", text: t.name }),
      h("span", { class: "row-tags" }, [
        h("span", { text: t.lang }),
        h("span", { class: "tag", text: "문제 " + st.ok + "/" + st.problems })
      ])
    ]));
  }

  function renderHome() {
    var nodes = [];
    if (!storageOk) {
      nodes.push(h("p", { class: "notice", text: "이 브라우저에서는 학습 기록을 저장할 수 없습니다. 사생활 보호 모드를 끄고 다시 열어 주세요." }));
    }
    if (!PROBLEMS.length) {
      nodes.push(h("p", { class: "notice", text: "문제 데이터가 없습니다. python3 tools/build.py 를 실행해 data.js를 만들어 주세요." }));
    }
    nodes.push(
      h("p", { class: "kicker", text: "정보처리기사 실기 · 2027년 1회" }),
      h("h1", { class: "t-title", text: "코드 읽기 과정" }),
      h("p", { class: "t-meta", text: "항목 " + TOPICS.length + "개 · 문제 " + PROBLEMS.length + "개 중 " + countOk(PROBLEMS) + "개 정답 · 항목마다 개념 수업을 듣고 문제를 풉니다." }),
      resumeBlock()
    );
    LANGS.forEach(function (lang, i) {
      var ts = TOPICS.filter(function (t) { return t.lang === lang; });
      if (!ts.length) return;
      var done = doneCount(ts);
      nodes.push(h("section", { class: "group" }, [
        h("div", { class: "lang-h" }, [
          h("div", {}, [h("p", { class: "ch-k", text: "Chapter " + (i + 1) }), h("h2", { class: "group-h", text: lang })]),
          h("div", { class: "lang-p" }, [h("span", { text: done + "/" + ts.length + " 완료" }), bar(done, ts.length, lang + " 진도")])
        ]),
        h("ul", { class: "cards" }, ts.map(topicCard))
      ]));
    });
    if (EXAMS.length) {
      nodes.push(h("section", { class: "group" }, [
        h("div", { class: "lang-h" }, [
          h("div", {}, [h("p", { class: "ch-k", text: "Chapter " + (LANGS.length + 1) }), h("h2", { class: "group-h", text: "기출 유형" })])
        ]),
        h("ul", { class: "cards" }, EXAMS.map(function (x) {
          var list = examProblems(x);
          var ok = countOk(list);
          return h("li", { class: "card" + (isChecked("exam:" + x) ? " card-done" : "") }, [h("a", { class: "card-a", href: "#/exam/" + x }, [
            h("span", { class: "lec-no", "aria-hidden": "true", text: x.slice(2, 4) + "." + x.slice(5) }),
            h("b", { text: examLabel(x) }),
            h("span", { class: "card-m", text: "기출 수준 " + list.length + "문제" }),
            h("span", { class: "card-s" }, [h("span", { text: "문제 " + ok + "/" + list.length }), bar(ok, list.length, examLabel(x) + " 진도")])
          ]), checkBtn(examItem(x), true)]);
        }))
      ]));
    }
    show("", nodes, "home");
    onCheck = renderHome;
  }

  function topicCard(t) {
    var st = topicState(t);
    var n = TOPICS.indexOf(t) + 1;
    var total = st.lesson.total + st.problems;
    return h("li", { class: "card" + (st.done ? " card-done" : "") }, [
      h("a", { class: "card-a", href: "#/topic/" + t.id }, [
        h("span", { class: "lec-no", "aria-hidden": "true", text: (n < 10 ? "0" : "") + n }),
        h("b", { text: t.name }),
        h("span", { class: "card-m", text: t.week + "주차 · " + weekDate(t.week) + " 시작" }),
        h("span", { class: "card-s" }, [
          h("span", { text: "수업 " + st.lesson.done + "/" + st.lesson.total + " · 문제 " + st.ok + "/" + st.problems }),
          bar(st.lesson.done + st.ok, total, t.name + " 풀이 진도")
        ])
      ]),
      checkBtn(t, true)
    ]);
  }

  // ---------------------------------------------------------------- 문제 화면
  // focus: 강조할 줄 번호 배열(1부터). 없으면 강조하지 않는다.
  function codeBlock(code, focus) {
    var inner = h("div", { class: "code-in" });
    var marks = Array.isArray(focus) ? focus : [];
    code.split("\n").forEach(function (line, i) {
      var on = marks.indexOf(i + 1) >= 0;
      inner.appendChild(h("span", { class: on ? "ln hl" : "ln", text: String(i + 1), "aria-hidden": "true" }));
      var cell = h("span", { class: on ? "lc hl" : "lc" });
      var parts = line.split("____");
      parts.forEach(function (part, j) {
        if (j > 0) cell.appendChild(h("span", { class: "blank", text: "(  빈칸  )" }));
        cell.appendChild(document.createTextNode(part));
      });
      if (!line) cell.appendChild(document.createTextNode(" "));
      inner.appendChild(cell);
    });
    var label = marks.length ? "코드, 핵심 줄 " + marks.join(", ") + "번" : "코드";
    return h("div", { class: "code", role: "region", "aria-label": label }, inner);
  }

  function tableBlock(t) {
    return h("div", { class: "tbl-wrap" }, [
      h("p", { class: "tbl-name", text: t.name }),
      h("table", {}, [
        h("thead", {}, h("tr", {}, t.columns.map(function (c) { return h("th", { scope: "col", text: c }); }))),
        h("tbody", {}, t.rows.map(function (row) {
          return h("tr", {}, row.map(function (v) {
            return h("td", { class: v === "NULL" ? "null" : null, text: String(v) });
          }));
        }))
      ])
    ]);
  }

  function explainBlock(p) {
    var nodes = [h("h3", { text: p.kind === "sql" ? "모범 답" : "정답" }), h("pre", { text: p.answer[0] })];
    if (p.answer.length > 1) {
      nodes.push(h("p", { class: "help", text: "이렇게 써도 정답입니다: " + p.answer.slice(1).join("  /  ").replace(/\n/g, " ") }));
    }
    if (p.kind !== "output" && p.expected && !p.check) {
      nodes.push(h("h3", { text: "실행 결과" }), h("pre", { text: p.expected }));
    }
    nodes.push(h("h3", { text: "개념" }), h("p", { text: p.concept }));
    nodes.push(h("h3", { text: "실수하기 쉬운 점" }), h("p", { text: p.trap }));
    return h("div", { class: "explain" }, nodes);
  }

  // quiz가 있으면 퀴즈 진행 중인 화면으로 그린다: { state, onNext }
  function renderProblem(id, quiz) {
    var p = problemOf(id);
    if (!p) {
      show("", [
        h("p", { class: "notice", text: "문제 " + id + "을(를) 찾을 수 없습니다." }),
        h("a", { class: "btn", href: "#/", text: "목록으로" })
      ]);
      return;
    }
    var t = topicOf(p.topic);
    var siblings = problemsOf(p.topic);
    var pos = siblings.indexOf(p) + 1;
    // 이전·다음은 같은 항목 안에서만 움직인다. 마지막 문제 다음은 문제 목록이다.
    var prev = siblings[pos - 2];
    var next = siblings[pos];
    var listHref = "#/topic/" + p.topic + "/problems";

    var input = h("textarea", {
      id: "answer", rows: p.kind === "sql" ? "5" : "3", spellcheck: "false",
      autocomplete: "off", autocapitalize: "off", autocorrect: "off",
      placeholder: p.kind === "blank" ? "빈칸에 들어갈 내용" : p.kind === "sql" ? "SELECT ..." : "출력 결과"
    });
    var result = h("div", { class: "result", role: "status", "aria-live": "polite" });
    var extra = h("div", {});
    var nextBtn = null;

    function showExplain() {
      extra.replaceChildren(explainBlock(p));
    }

    // 핵심 줄: 기본은 꺼 두고, 버튼을 누르거나 채점하면 코드에 표시한다.
    var focus = p.code && Array.isArray(p.focus) && p.focus.length ? p.focus : null;
    var codeEl = p.code ? codeBlock(p.code) : null;
    var focusBtn = null;
    var codeBar = focus ? h("div", { class: "code-bar" }) : null;

    function setFocus(on) {
      if (!focus) return;
      if (!focusBtn) {
        focusBtn = h("button", {
          type: "button", class: "btn btn-s", "aria-pressed": "false", text: "핵심 줄 보기",
          onclick: function () { setFocus(focusBtn.getAttribute("aria-pressed") !== "true"); }
        });
        codeBar.appendChild(focusBtn);
      }
      focusBtn.setAttribute("aria-pressed", on ? "true" : "false");
      var fresh = codeBlock(p.code, on ? focus : null);
      codeEl.replaceWith(fresh);
      codeEl = fresh;
      if (fresh.parentNode) markScrollable(fresh.parentNode);
    }
    // 퀴즈에서는 채점하기 전에 버튼을 만들지 않는다.
    if (focus && !quiz) setFocus(false);

    function finish(ok, hint) {
      record(p.id, ok);
      renderSummary();
      setFocus(true);
      if (quiz && !has(quiz.state.res, p.id)) {
        // 퀴즈 점수에는 처음 낸 답만 센다.
        quiz.state.res[p.id] = ok ? "ok" : "ng";
        saveQuiz(quiz.state);
        nextBtn.removeAttribute("disabled");
      }
      if (ok) {
        var r = records[p.id];
        paint(result, "ok", "정답입니다", [r.streak > 1 ? r.streak + "번 연속으로 맞혔습니다." : null], quiz ? null : [
          next ? h("a", { class: "btn btn-primary", href: "#/p/" + next.id, text: "다음 문제" })
               : h("a", { class: "btn btn-primary", href: listHref, text: "문제 목록으로" }),
          next ? null : h("span", { class: "help", text: "이 항목의 마지막 문제입니다." })
        ]);
        showExplain();
      } else {
        paint(result, "ng", "오답입니다", [hint || "코드를 한 줄씩 다시 따라가 보세요."], [
          h("button", { type: "button", class: "btn", text: "정답과 해설 보기", onclick: showExplain }),
          h("a", { class: "btn", href: "#/topic/" + t.id, text: "이 항목 개념 수업" })
        ]);
        extra.replaceChildren();
      }
    }

    function submit(ev) {
      if (ev) ev.preventDefault();
      var g = window.Grade.grade(p, input.value);
      if (g.empty) {
        paint(result, "note", "답을 입력한 뒤 채점하세요.");
        input.focus();
        return;
      }
      if (g.selfCheck) {
        paint(result, "note", "모범 답과 글자가 달라 자동으로 채점하지 못했습니다.", [
          "같은 결과를 내는 SQL문은 여러 가지입니다. 모범 답과 실행 결과를 보고 직접 판단해 주세요."
        ], [
          h("button", { type: "button", class: "btn", text: "맞았음", onclick: function () { finish(true); } }),
          h("button", { type: "button", class: "btn", text: "틀렸음", onclick: function () { finish(false, "모범 답과 비교해 다른 부분을 확인하세요."); showExplain(); } })
        ]);
        showExplain();
        setFocus(true);
        return;
      }
      finish(g.ok, g.hint);
    }

    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) submit(ev);
    });

    var last = has(records, p.id) ? records[p.id] : null;
    var form = h("form", { class: "answer", onsubmit: submit }, [
      h("label", { for: "answer", text: p.kind === "blank" ? "빈칸의 답" : p.kind === "sql" ? "SQL문" : "출력 결과" }),
      input,
      h("div", { class: "answer-foot" }, [
        h("button", { type: "submit", class: "btn btn-primary", text: "채점" }),
        h("span", { class: "help", text: p.kind === "output" ? "출력이 여러 줄이면 줄을 바꿔 쓰세요." : "" }),
        last && !quiz ? h("span", { class: "help", text: "지난 결과: " + STATUS_LABEL[statusOf(p.id)] + " · " + (Number(last.tries) || 0) + "번 시도" }) : null
      ])
    ]);

    var left = [h("p", { class: "question", text: p.question })];
    (p.tables || []).forEach(function (tb) { left.push(tableBlock(tb)); });
    if (codeBar) left.push(codeBar);
    if (codeEl) left.push(codeEl);

    var head, foot;
    if (quiz) {
      var n = quiz.state.pos + 1, total = quiz.state.ids.length;
      var isLast = n === total;
      nextBtn = h("button", {
        type: "button", class: "btn btn-primary", text: isLast ? "결과 보기" : "다음 문제",
        disabled: !has(quiz.state.res, p.id), onclick: quiz.onNext
      });
      head = crumb("#/quiz/result", "퀴즈 끝내기", "퀴즈 " + n + "/" + total);
      foot = h("nav", { class: "pager", "aria-label": "퀴즈 이동" }, [
        h("span", { class: "help", text: "채점한 뒤에 넘어갈 수 있습니다. 점수에는 처음 낸 답만 셉니다." }),
        nextBtn
      ]);
    } else {
      head = crumb(listHref, t.name + " 문제", t.lang + " · " + pos + "/" + siblings.length);
      foot = h("nav", { class: "pager", "aria-label": "문제 이동" }, [
        prev ? h("a", { class: "btn", href: "#/p/" + prev.id, text: "이전 문제" })
             : h("span", { class: "btn", "aria-disabled": "true", text: "이전 문제" }),
        next ? h("a", { class: "btn", href: "#/p/" + next.id, text: "다음 문제" })
             : h("a", { class: "btn", href: listHref, text: "문제 목록으로" })
      ]);
    }

    show(p.title, [
      head,
      h("h1", { class: "p-title", text: p.title }),
      h("p", { class: "p-meta p-meta-l" }, [
        h("span", { text: LEVEL[p.level] + " · " + KIND[p.kind] + " · " + t.week + "주차" }),
        h("span", { class: "p-meta-sep p-meta-sep1", "aria-hidden": "true", text: "·" }),
        p.exam ? h("a", { href: "#/exam/" + p.exam, text: examLabel(p.exam) + " 유형" }) : null,
        p.exam ? h("span", { class: "p-meta-sep", "aria-hidden": "true", text: "·" }) : null,
        h("a", { href: "#/topic/" + t.id, text: t.name + " 개념 수업" })
      ]),
      h("div", { class: "p-grid" }, [
        h("div", { class: "p-body" }, left),
        h("div", { class: "p-side" }, [form, result, extra])
      ]),
      foot
    ], quiz ? "quiz" : t.id);
  }

  // ---------------------------------------------------------------- 개념 수업
  // lessonState[항목 id] = { ok: { "0": true, ... } }  확인 문제를 맞힌 개념의 번호
  function lessonOk(topicId) {
    var s = has(lessonState, topicId) && isPlain(lessonState[topicId]) ? lessonState[topicId] : null;
    return s && isPlain(s.ok) ? s.ok : {};
  }

  function lessonProgress(lesson) {
    var ok = lessonOk(lesson.topic);
    var done = lesson.parts.filter(function (_, i) { return ok[i] === true; }).length;
    return { done: done, total: lesson.parts.length };
  }

  function markPart(topicId, i) {
    var ok = lessonOk(topicId);
    ok[i] = true;
    lessonState[topicId] = { ok: ok, date: new Date().toISOString().slice(0, 10) };
    save(LESSON_KEY, lessonState);
    refresh();
  }

  function walkBlock(walk) {
    return h("ol", { class: "walk" }, walk.map(function (w) {
      return h("li", {}, [
        h("span", { class: "walk-l", text: w.line + "행" }),
        rich("span", { class: "walk-t" }, w.text)
      ]);
    }));
  }

  // SQL에서 UPDATE처럼 결과가 없는 문장 뒤에 실행하는 조회문
  function afterBlock(query) {
    return [h("p", { class: "lesson-label", text: "실행한 뒤 확인하는 조회문" }), codeBlock(query)];
  }

  // nextAction: 맞힌 뒤 결과 상자에 넣을 "다음 개념" 버튼을 만들어 돌려주는 함수
  function checkBlock(t, i, part, onDone, nextAction) {
    var c = part.check;
    var inputId = "check-" + i;
    var input = h("textarea", {
      id: inputId, rows: "2", spellcheck: "false", autocomplete: "off",
      autocapitalize: "off", autocorrect: "off",
      placeholder: t.lang === "SQL" ? "조회 결과 (한 행에 한 줄, 값 사이는 빈칸)" : "출력 결과"
    });
    var result = h("div", { class: "result", role: "status", "aria-live": "polite" });
    var extra = h("div", {});
    var tries = 0;
    var headEl = h("p", { class: "check-h", text: "확인 문제" });

    function reveal() {
      extra.replaceChildren(h("div", { class: "explain" }, [
        h("h4", { text: "정답" }), h("pre", { text: c.answer[0] }),
        h("h4", { text: "풀이" }), rich("p", {}, c.explain)
      ]));
    }

    function submit(ev) {
      ev.preventDefault();
      var g = window.Grade.grade({ lang: t.lang, kind: "output", answer: c.answer }, input.value);
      if (g.empty) {
        paint(result, "note", "답을 입력한 뒤 확인하세요.");
        input.focus();
        return;
      }
      if (g.ok) {
        markPart(t.id, i);
        paint(result, "ok", "맞았습니다", null, [nextAction()]);
        headEl.textContent = "확인 문제 · 맞힘";
        reveal();
        onDone();
        return;
      }
      tries += 1;
      paint(result, "ng", "다시 해 보세요", [
        g.hint || "위 예제처럼 한 회차씩 변수 값을 적어 가며 따라가 보세요."
      ], [h("button", { type: "button", class: "btn", text: "정답과 풀이 보기", onclick: reveal })]);
      if (tries < 2) extra.replaceChildren();
    }

    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) submit(ev);
    });

    if (lessonOk(t.id)[i] === true) {
      // 전에 맞힌 문제: 정답은 다시 답을 낼 때까지 보이지 않는다.
      headEl.textContent = "확인 문제 · 맞힘";
      paint(result, "note", "전에 맞힌 문제입니다", ["다시 풀어 봐도 기록은 그대로입니다."]);
    }

    return h("form", { class: "check answer", onsubmit: submit }, [
      headEl,
      h("label", { for: inputId, text: c.question }),
      codeBlock(c.code)
    ].concat(c.after ? afterBlock(c.after) : [], [
      input,
      h("div", { class: "answer-foot" }, [h("button", { type: "submit", class: "btn btn-primary", text: "확인" })]),
      result, extra
    ]));
  }

  // 항목(강의) 화면: 머리말, 탭(개념 수업 | 문제 풀기), 본문
  function renderTopic(topicId, tab) {
    var t = topicOf(topicId);
    if (!t) {
      show("", [
        h("p", { class: "notice", text: "항목 " + topicId + "을(를) 찾을 수 없습니다." }),
        h("a", { class: "btn", href: "#/", text: "과정 소개로" })
      ], "home");
      return;
    }
    var lesson = lessonOf(t.id);
    var list = problemsOf(t.id);
    var index = TOPICS.indexOf(t);
    var meta = h("p", { class: "t-meta" });
    var count = h("span", { class: "n" });
    var chkTop = h("div", { class: "t-check" });
    var chkEnd = h("div", {});
    var prev = TOPICS[index - 1];
    var next = TOPICS[index + 1];
    var endT = h("p", { class: "resume-t" });
    var endS = h("p", { class: "resume-s" });
    var nextLink = next ? h("a", { href: "#/topic/" + next.id, text: "다음: " + next.name })
                        : h("span", { class: "btn", "aria-disabled": "true", text: "다음 항목" });

    function paintProgress() {
      var st = topicState(t);
      meta.textContent = t.week + "주차 · " +
        (lesson ? "개념 " + st.lesson.total + "개 · 확인 문제 " + st.lesson.done + "/" + st.lesson.total + " · " : "") +
        "문제 " + st.ok + "/" + st.problems;
      count.textContent = st.ok + "/" + st.problems;
      chkTop.replaceChildren(checkBtn(t, false));
      chkEnd.replaceChildren(checkBtn(t, false));
      // 체크한 뒤에는 다음 항목으로 가는 버튼을 강조한다.
      endT.textContent = st.done ? "확인 완료한 항목입니다" : "이 항목을 확인했나요?";
      endS.textContent = !st.done ? "수업과 문제를 다 봤으면 직접 체크하세요. 목차와 전체 진도에 반영되고, 다시 누르면 취소됩니다."
        : next ? "다음 항목은 " + next.name + "입니다. 체크는 다시 누르면 취소됩니다."
        : "마지막 항목까지 끝냈습니다. 퀴즈로 틀리기 쉬운 문제를 다시 풀어 보세요.";
      if (next) nextLink.className = st.done ? "btn btn-primary" : "btn";
    }
    paintProgress();

    var nodes = [
      h("nav", { class: "path", "aria-label": "위치" }, [
        h("a", { href: "#/", text: "과정 홈" }), icon("chev"),
        h("span", { text: "Chapter " + (LANGS.indexOf(t.lang) + 1) + " · " + t.lang })
      ]),
      h("p", { class: "kicker", text: "Lesson " + (index + 1) + " / " + TOPICS.length }),
      h("div", { class: "t-head" }, [
        h("div", {}, [h("h1", { class: "t-title", text: t.name }), meta]),
        chkTop
      ]),
      h("nav", { class: "tabs", "aria-label": "보기" }, [
        h("a", { href: "#/topic/" + t.id, "aria-current": tab === "lesson" ? "page" : null, text: "개념 수업" }),
        h("a", { href: "#/topic/" + t.id + "/problems", "aria-current": tab === "problems" ? "page" : null }, ["문제 풀기", count])
      ])
    ];

    if (tab === "problems") {
      nodes.push(list.length
        ? h("ul", { class: "rows rows-top" }, list.map(problemRow))
        : h("p", { class: "empty", text: "이 항목의 문제는 해당 주차가 시작되기 전에 추가됩니다." }));
      if (list.length) {
        nodes.push(h("div", { class: "resume lesson-next" }, [
          h("div", {}, [
            h("p", { class: "resume-t", text: "이 항목 퀴즈" }),
            h("p", { class: "resume-s", text: "이 항목의 문제를 순서대로 풀고 점수를 봅니다." })
          ]),
          h("a", { class: "btn btn-primary", href: "#/quiz/start/" + t.id, text: "퀴즈 시작" })
        ]));
      }
    } else {
      nodes = nodes.concat(lessonNodes(t, lesson, list, paintProgress));
    }

    nodes.push(h("div", { class: "resume lesson-next" }, [
      h("div", {}, [endT, endS]),
      chkEnd
    ]));
    nodes.push(h("nav", { class: "pager", "aria-label": "항목 이동" }, [
      prev ? h("a", { class: "btn", href: "#/topic/" + prev.id, text: "이전: " + prev.name })
           : h("span", { class: "btn", "aria-disabled": "true", text: "이전 항목" }),
      nextLink
    ]));
    show(t.name + (tab === "problems" ? " 문제" : " 수업"), nodes, t.id);
    app.classList.add("narrow");
    onCheck = paintProgress;
  }

  function lessonNodes(t, lesson, list, paintProgress) {
    var nodes = [];
    if (lesson) {
      nodes.push(h("section", { class: "lesson-exam" }, [
        h("h2", { text: "시험에는 이렇게 나옵니다" }),
        rich("p", {}, lesson.exam)
      ]));
      // 수업 순서: 개념마다 확인 문제를 맞혔는지와 다음에 볼 곳을 보여 준다.
      var sections = [];
      var stepList = h("ol", { class: "steps-l" });
      var paintSteps = function () {
        var ok = lessonOk(t.id);
        var nextI = -1;
        lesson.parts.forEach(function (_, i) { if (nextI === -1 && ok[i] !== true) nextI = i; });
        var okP = countOk(list);
        var items = lesson.parts.map(function (part, i) {
          var done = ok[i] === true;
          if (sections[i]) sections[i].classList.toggle("part-done", done);
          return h("li", {}, h("button", {
            type: "button", class: "row step", onclick: function () { jumpTo(sections[i]); }
          }, [
            icon(done ? "ok" : "none", "st st-" + (done ? "ok" : "none"), done ? "확인 문제 맞힘" : "아직 안 함"),
            h("span", { class: "row-t", text: (i + 1) + ". " + part.title }),
            h("span", { class: "row-tags" }, i === nextI ? h("span", { class: "tag tag-next", text: "다음" }) : null)
          ]));
        });
        if (list.length) {
          var all = okP === list.length;
          items.push(h("li", {}, h("a", { class: "row step", href: "#/topic/" + t.id + "/problems" }, [
            icon(all ? "ok" : okP ? "part" : "none", "st st-" + (all ? "ok" : okP ? "part" : "none"), all ? "모두 정답" : "남은 문제 있음"),
            h("span", { class: "row-t", text: "문제 풀기" }),
            h("span", { class: "row-tags" }, [
              nextI === -1 && !all ? h("span", { class: "tag tag-next", text: "다음" }) : null,
              h("span", { text: okP + "/" + list.length })
            ])
          ])));
        }
        stepList.replaceChildren.apply(stepList, items);
      };
      nodes.push(h("nav", { class: "steps", "aria-label": "수업 순서" }, [
        h("p", { class: "lesson-label", text: "수업 순서" }), stepList
      ]));
      var afterCheck = function () { paintProgress(); paintSteps(); };
      lesson.parts.forEach(function (part, i) {
        var nextAction = function () {
          var nx = lesson.parts[i + 1];
          if (nx) {
            return h("button", {
              type: "button", class: "btn", text: "다음 개념: " + nx.title,
              onclick: function () { jumpTo(sections[i + 1]); }
            });
          }
          return list.length
            ? h("a", { class: "btn btn-primary", href: "#/topic/" + t.id + "/problems", text: "이 항목 문제 풀기" })
            : h("span", { class: "help", text: "개념을 모두 봤습니다." });
        };
        var body = [h("h2", {}, [h("span", { class: "part-no", "aria-hidden": "true", text: String(i + 1) }), part.title])];
        part.text.forEach(function (para) { body.push(rich("p", {}, para)); });
        (part.tables || []).forEach(function (tb) { body.push(tableBlock(tb)); });
        if (part.code) {
          body.push(codeBlock(part.code));
          if (part.after) body = body.concat(afterBlock(part.after));
          body.push(h("p", { class: "lesson-label", text: t.lang === "SQL" ? "조회 결과" : "실행 결과" }), h("pre", { class: "out", text: part.output }));
          if (part.walk && part.walk.length) {
            body.push(h("p", { class: "lesson-label", text: "한 줄씩 따라가기" }), walkBlock(part.walk));
          }
        }
        body.push(checkBlock(t, i, part, afterCheck, nextAction));
        sections[i] = h("section", { class: "lesson-part", tabindex: "-1", "aria-label": (i + 1) + ". " + part.title }, body);
        nodes.push(sections[i]);
      });
      paintSteps();
    } else {
      // 수업이 아직 없는 항목: 이 항목 문제들의 개념 설명을 모아 보여 준다. 정답은 넣지 않는다.
      var seen = [];
      list.forEach(function (p) { if (p.concept && seen.indexOf(p.concept) === -1) seen.push(p.concept); });
      nodes.push(h("p", { class: "notice", text: "이 항목의 수업은 " + t.week + "주차(" + weekDate(t.week) + " 시작) 전에 추가됩니다. 아래는 이 항목의 문제에 쓰인 개념을 모은 요약입니다." }));
      nodes.push(h("section", { class: "lesson-part" }, [h("h2", { text: "개념 요약" })].concat(
        seen.length ? [h("ul", { class: "concepts" }, seen.map(function (c) { return h("li", { text: c }); }))]
                    : [h("p", { text: "아직 등록된 개념이 없습니다." })]
      )));
    }

    nodes.push(h("div", { class: "resume lesson-next" }, [
      h("div", {}, [
        h("p", { class: "resume-t", text: "이 항목 문제 풀기" }),
        h("p", { class: "resume-s", text: list.length + "문제 중 " + countOk(list) + "문제 정답" })
      ]),
      list.length ? h("a", { class: "btn btn-primary", href: "#/topic/" + t.id + "/problems", text: "문제 풀기" }) : null
    ]));
    return nodes;
  }

  // ---------------------------------------------------------------- 기출 유형
  // 복원된 기출의 개념·난이도·함정을 따라 새로 쓴 문제를 회차별로 모아 보여 준다.
  function renderExam(round) {
    if (EXAMS.indexOf(round) === -1) {
      show("", [
        h("p", { class: "notice", text: "회차 " + round + "을(를) 찾을 수 없습니다." }),
        h("a", { class: "btn", href: "#/", text: "과정 소개로" })
      ], "home");
      return;
    }
    var list = examProblems(round);
    var nodes = [
      h("nav", { class: "path", "aria-label": "위치" }, [
        h("a", { href: "#/", text: "과정 홈" }), icon("chev"),
        h("span", { text: "Chapter " + (LANGS.length + 1) + " · 기출 유형" })
      ]),
      h("p", { class: "kicker", text: "Exam " + (EXAMS.length - EXAMS.indexOf(round)) + " / " + EXAMS.length }),
      h("div", { class: "t-head" }, [
        h("div", {}, [
          h("h1", { class: "t-title", text: examLabel(round) + " 기출 유형" }),
          h("p", { class: "t-meta", text: "문제 " + countOk(list) + "/" + list.length + " 정답 · 모두 기출 수준" })
        ]),
        h("div", { class: "t-check" }, checkBtn(examItem(round), false))
      ]),
      h("p", { class: "notice", text: "실제 시험 문제가 아닙니다. 수험생이 복원한 이 회차 문제의 개념, 난이도, 함정을 따라 코드를 새로 쓴 문제입니다." })
    ];
    LANGS.forEach(function (lang) {
      var ps = list.filter(function (p) { return p.lang === lang; });
      if (!ps.length) return;
      nodes.push(h("section", { class: "topic" }, [
        h("div", { class: "topic-h" }, [
          h("h2", { class: "topic-n", text: lang }),
          h("span", { class: "topic-p", text: countOk(ps) + "/" + ps.length + " 정답" })
        ]),
        h("ul", { class: "rows" }, ps.map(function (p) { return problemRow(p, null, true); }))
      ]));
    });
    nodes.push(h("div", { class: "resume lesson-next" }, [
      h("div", {}, [
        h("p", { class: "resume-t", text: "이 회차 퀴즈" }),
        h("p", { class: "resume-s", text: list.length + "문제를 순서대로 풀고 점수를 봅니다." })
      ]),
      h("button", {
        type: "button", class: "btn btn-primary", text: "퀴즈 시작",
        onclick: function () { startQuiz(list, examLabel(round) + " 유형"); }
      })
    ]));
    var ix = EXAMS.indexOf(round);
    var older = EXAMS[ix + 1], newer = EXAMS[ix - 1];
    nodes.push(h("nav", { class: "pager", "aria-label": "회차 이동" }, [
      older ? h("a", { class: "btn", href: "#/exam/" + older, text: "이전: " + examLabel(older) })
            : h("span", { class: "btn", "aria-disabled": "true", text: "이전 회차" }),
      newer ? h("a", { class: "btn", href: "#/exam/" + newer, text: "다음: " + examLabel(newer) })
            : h("span", { class: "btn", "aria-disabled": "true", text: "다음 회차" })
    ]));
    show(examLabel(round) + " 기출 유형", nodes, "exam:" + round);
    app.classList.add("narrow");
    onCheck = function () { renderExam(round); };
  }

  // ---------------------------------------------------------------- 퀴즈
  // 진행 중인 퀴즈는 탭을 닫으면 사라지는 sessionStorage에 둔다: { ids, pos, res, label }
  function loadQuiz() {
    var q = load(QUIZ_KEY, null, true);
    if (!q || !Array.isArray(q.ids) || !isPlain(q.res)) return null;
    q.ids = q.ids.filter(function (id) { return typeof id === "string" && problemOf(id); });
    q.pos = Math.max(0, Math.min(Number(q.pos) || 0, q.ids.length));
    q.label = typeof q.label === "string" ? q.label : "";
    return q.ids.length ? q : null;
  }

  function saveQuiz(q) { save(QUIZ_KEY, q, true); }

  function startQuiz(list, label) {
    saveQuiz({ ids: list.map(function (p) { return p.id; }), pos: 0, res: {}, label: label });
    if (location.hash === "#/quiz/run") route();
    else location.hash = "#/quiz/run";
  }

  var TARGETS = [
    { value: "todo", label: "아직 못 맞힌 문제" },
    { value: "ng", label: "틀린 문제만" },
    { value: "all", label: "모든 문제" }
  ];

  function pickProblems(scope, level, target) {
    return PROBLEMS.filter(function (p) {
      if (scope !== "all" && p.lang !== scope && p.topic !== scope && "exam:" + p.exam !== scope) return false;
      if (level !== "all" && String(p.level) !== level) return false;
      var st = statusOf(p.id);
      if (target === "todo") return st !== "ok";
      if (target === "ng") return st === "ng";
      return true;
    });
  }

  function field(label, id, options, value) {
    var select = h("select", { id: id }, options.map(function (o) {
      if (o.group) {
        return h("optgroup", { label: o.group }, o.items.map(function (it) {
          return h("option", { value: it.value, text: it.label });
        }));
      }
      return h("option", { value: o.value, text: o.label });
    }));
    select.value = value;
    return { node: h("div", { class: "field" }, [h("label", { for: id, text: label }), select]), select: select };
  }

  function renderQuizSetup() {
    var active = loadQuiz();
    var scopeOptions = [{ value: "all", label: "전체" }].concat(LANGS.map(function (l) {
      return { value: l, label: l + " 전체" };
    }), LANGS.map(function (l) {
      return { group: l + " 항목", items: TOPICS.filter(function (t) { return t.lang === l; }).map(function (t) {
        return { value: t.id, label: t.name };
      }) };
    }));
    if (EXAMS.length) {
      scopeOptions.push({ group: "기출 유형", items: EXAMS.map(function (x) {
        return { value: "exam:" + x, label: examLabel(x) };
      }) });
    }
    var scope = field("범위", "quiz-scope", scopeOptions, "all");
    var level = field("난이도", "quiz-level", [
      { value: "all", label: "전체" }, { value: "1", label: "기초" },
      { value: "2", label: "표준" }, { value: "3", label: "기출 수준" }
    ], "all");
    var target = field("대상", "quiz-target", TARGETS, "todo");
    var size = field("문제 수", "quiz-size", [
      { value: "5", label: "5문제" }, { value: "10", label: "10문제" }, { value: "all", label: "전부" }
    ], "5");
    var count = h("p", { class: "help", role: "status", "aria-live": "polite" });
    var startBtn = h("button", { type: "submit", class: "btn btn-primary", text: "퀴즈 시작" });

    function chosen() {
      var list = pickProblems(scope.select.value, level.select.value, target.select.value);
      return size.select.value === "all" ? list : list.slice(0, Number(size.select.value));
    }

    function refresh() {
      var all = pickProblems(scope.select.value, level.select.value, target.select.value);
      var n = chosen().length;
      count.textContent = all.length
        ? "조건에 맞는 문제 " + all.length + "개 중 " + n + "개를 배우는 순서대로 냅니다."
        : "조건에 맞는 문제가 없습니다. 범위나 대상을 바꿔 보세요.";
      if (n) startBtn.removeAttribute("disabled"); else startBtn.setAttribute("disabled", "");
    }
    [scope, level, target, size].forEach(function (f) { f.select.addEventListener("change", refresh); });
    refresh();

    var nodes = [
      h("h1", { class: "group-h", text: "퀴즈" }),
      h("p", { class: "group-s", text: "한 문제씩 풀고 바로 채점합니다. 답을 내기 전에는 정답이 보이지 않습니다. 끝나면 점수와 틀린 문제를 모아 보여 줍니다." })
    ];
    if (active && active.pos < active.ids.length) {
      nodes.push(h("div", { class: "resume" }, [
        h("div", {}, [
          h("p", { class: "resume-t", text: "진행 중인 퀴즈가 있습니다" }),
          h("p", { class: "resume-s", text: (active.label ? active.label + " · " : "") + (active.pos + 1) + "/" + active.ids.length + "번째 문제" })
        ]),
        h("a", { class: "btn btn-primary", href: "#/quiz/run", text: "이어서 풀기" })
      ]));
    }
    nodes.push(h("form", {
      class: "quiz-form",
      onsubmit: function (ev) {
        ev.preventDefault();
        var list = chosen();
        if (!list.length) return;
        var opt = scope.select.options[scope.select.selectedIndex];
        startQuiz(list, opt ? opt.textContent : "");
      }
    }, [
      h("div", { class: "fields" }, [scope.node, level.node, target.node, size.node]),
      h("div", { class: "answer-foot" }, [startBtn, count])
    ]));
    show("퀴즈", nodes);
  }

  // 수업 화면의 "퀴즈 시작": 그 항목에서 아직 못 맞힌 문제, 다 맞혔으면 전체.
  function startTopicQuiz(topicId) {
    var t = topicOf(topicId);
    var list = t ? pickProblems(t.id, "all", "todo") : [];
    if (t && !list.length) list = pickProblems(t.id, "all", "all");
    if (!list.length) { location.replace("#/quiz"); return; }
    saveQuiz({ ids: list.map(function (p) { return p.id; }), pos: 0, res: {}, label: t.name });
    location.replace("#/quiz/run");
  }

  function renderQuizRun() {
    var q = loadQuiz();
    if (!q) { renderQuizSetup(); return; }
    if (q.pos >= q.ids.length) { renderQuizResult(); return; }
    renderProblem(q.ids[q.pos], {
      state: q,
      onNext: function () {
        q.pos += 1;
        saveQuiz(q);
        if (q.pos >= q.ids.length) location.hash = "#/quiz/result";
        else { renderQuizRun(); window.scrollTo(0, 0); app.focus(); }
      }
    });
  }

  function renderQuizResult() {
    var q = loadQuiz();
    if (!q) { renderQuizSetup(); return; }
    var list = q.ids.map(problemOf);
    var marks = list.map(function (p) { return has(q.res, p.id) ? (q.res[p.id] === "ok" ? "ok" : "ng") : "none"; });
    var right = marks.filter(function (m) { return m === "ok"; }).length;
    var wrong = list.filter(function (_, i) { return marks[i] === "ng"; });
    var skipped = marks.filter(function (m) { return m === "none"; }).length;

    var weak = [];
    wrong.forEach(function (p) { if (weak.indexOf(p.topic) === -1) weak.push(p.topic); });

    var actions = [];
    if (skipped && q.pos < q.ids.length) {
      actions.push(h("a", { class: "btn btn-primary", href: "#/quiz/run", text: "남은 문제 이어서 풀기" }));
    }
    if (wrong.length) {
      actions.push(h("button", {
        type: "button", class: skipped ? "btn" : "btn btn-primary", text: "틀린 문제 다시 풀기",
        onclick: function () { startQuiz(wrong, "틀린 문제 다시 풀기"); }
      }));
    }
    actions.push(h("a", { class: "btn", href: "#/quiz", text: "새 퀴즈" }));

    var nodes = [
      crumb("#/quiz", "퀴즈", q.label),
      h("h1", { class: "p-title", text: list.length + "문제 중 " + right + "문제 정답" }),
      h("p", { class: "p-meta", text: "오답 " + wrong.length + "문제" + (skipped ? " · 풀지 않은 문제 " + skipped + "개" : "") + " · 처음 낸 답 기준" }),
      h("div", { class: "answer-foot quiz-actions" }, actions)
    ];
    if (weak.length) {
      nodes.push(h("section", { class: "topic" }, [
        h("div", { class: "topic-h" }, h("h2", { class: "topic-n", text: "다시 볼 수업" })),
        h("ul", { class: "rows" }, weak.map(function (id) {
          var t = topicOf(id);
          return h("li", {}, h("a", { class: "row", href: "#/topic/" + t.id }, [
            icon("ng", "st st-ng"),
            h("span", { class: "row-t", text: t.name }),
            h("span", { class: "row-tags", text: t.lang + " · " + t.week + "주차" })
          ]));
        }))
      ]));
    }
    nodes.push(h("section", { class: "topic" }, [
      h("div", { class: "topic-h" }, h("h2", { class: "topic-n", text: "문제별 결과" })),
      h("ul", { class: "rows" }, list.map(function (p, i) { return problemRow(p, marks[i]); }))
    ]));
    show("퀴즈 결과", nodes);
  }

  // ---------------------------------------------------------------- 주소
  function route() {
    var hash = location.hash;
    var m;
    routeHere = hash.indexOf("#/quiz") === 0 ? "quiz" : "home";
    setDrawer(false);
    // 예전 주소는 새 주소로 넘긴다.
    if (hash === "#/lessons") { location.replace("#/"); return; }
    if ((m = hash.match(/^#\/lesson\/([\w-]+)$/))) { location.replace("#/topic/" + m[1]); return; }

    if ((m = hash.match(/^#\/p\/([\w-]+)$/))) renderProblem(m[1]);
    else if ((m = hash.match(/^#\/topic\/([\w-]+)$/))) renderTopic(m[1], "lesson");
    else if ((m = hash.match(/^#\/topic\/([\w-]+)\/problems$/))) renderTopic(m[1], "problems");
    else if ((m = hash.match(/^#\/exam\/([\w-]+)$/))) renderExam(m[1]);
    else if (hash === "#/quiz") renderQuizSetup();
    else if ((m = hash.match(/^#\/quiz\/start\/([\w-]+)$/))) { startTopicQuiz(m[1]); return; }
    else if (hash === "#/quiz/run") renderQuizRun();
    else if (hash === "#/quiz/result") renderQuizResult();
    else renderHome();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();
