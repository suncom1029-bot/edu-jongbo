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
  var LANGS = ["C", "Java", "Python", "SQL"];
  var LEVEL = { 1: "기초", 2: "표준", 3: "기출" };
  var KIND = { output: "출력 쓰기", blank: "빈칸 채우기", sql: "SQL문 작성" };
  var WEEK1 = new Date(2027, 0, 4); // 1주차 시작일

  var app = document.getElementById("app");
  var summary = document.getElementById("summary");
  var storageOk = true;

  // 주소(#/...)에서 받은 값으로 찾을 때는 배열을 훑는다.
  // 객체의 키로 바로 찾으면 "__proto__" 같은 이름이 엉뚱한 값을 돌려줄 수 있다.
  function findBy(list, key, value) {
    for (var i = 0; i < list.length; i++) if (list[i][key] === value) return list[i];
    return null;
  }
  function topicOf(id) { return findBy(TOPICS, "id", id); }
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
  var ui = load(UI_KEY, { view: "topic", lang: "C" });
  var lessonState = load(LESSON_KEY, {});
  if (LANGS.indexOf(ui.lang) === -1) ui.lang = "C";
  if (ui.view !== "week") ui.view = "topic";

  function record(id, ok) {
    var r = has(records, id) && isPlain(records[id]) ? records[id] : { tries: 0, last: null, streak: 0, date: null };
    r.tries = (Number(r.tries) || 0) + 1;
    r.last = ok ? "ok" : "ng";
    r.streak = ok ? (Number(r.streak) || 0) + 1 : 0;
    r.date = new Date().toISOString().slice(0, 10);
    records[id] = r;
    save(RECORDS_KEY, records);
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
    back: '<path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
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

  function renderSummary() {
    summary.textContent = PROBLEMS.length + "문제 중 " + countOk(PROBLEMS) + "문제 정답";
  }

  function show(title, nodes) {
    document.title = title ? title + " · 정처기 실기 코딩" : "정처기 실기 코딩";
    app.replaceChildren.apply(app, nodes);
    renderSummary();
  }

  function seg(label, items, current, onPick) {
    return h("div", { class: "seg", role: "group", "aria-label": label }, items.map(function (it) {
      return h("button", {
        type: "button",
        "aria-pressed": it.value === current ? "true" : "false",
        onclick: function () { onPick(it.value); }
      }, [it.label, it.count !== undefined ? h("span", { class: "n", text: String(it.count) }) : null]);
    }));
  }

  function langSeg(rerender, count) {
    return seg("언어", LANGS.map(function (l) {
      return { value: l, label: l, count: count(l) };
    }), ui.lang, function (v) { ui.lang = v; save(UI_KEY, ui); rerender(); });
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

  // ---------------------------------------------------------------- 목록 화면
  function topicBlock(t, showLang) {
    var list = problemsOf(t.id);
    var meta = (showLang ? t.lang + " · " : t.week + "주차 · ") + "목표 " + t.target + "문제";
    var rows = list.map(problemRow);
    return h("section", { class: "topic" }, [
      h("div", { class: "topic-h" }, [
        h("h3", { class: "topic-n", text: t.name }),
        h("span", { class: "topic-m", text: meta }),
        h("a", { class: "topic-l", href: "#/lesson/" + t.id, text: "개념 수업" }),
        h("span", { class: "topic-p", text: countOk(list) + "/" + list.length + " 정답" })
      ]),
      list.length
        ? h("ul", { class: "rows" }, rows)
        : h("p", { class: "empty", text: "이 항목의 문제는 해당 주차가 시작되기 전에 추가됩니다." })
    ]);
  }

  function problemRow(p, mark) {
    var st = typeof mark === "string" ? mark : statusOf(p.id);
    return h("li", {}, h("a", { class: "row", href: "#/p/" + p.id }, [
      icon(st, "st st-" + st, STATUS_LABEL[st]),
      h("span", { class: "row-t", text: p.title }),
      h("span", { class: "row-tags" }, [
        p.kind !== "output" ? h("span", { class: "tag", text: KIND[p.kind] }) : null,
        h("span", { class: "lv-" + p.level, text: LEVEL[p.level] })
      ])
    ]));
  }

  function resumeBlock() {
    var next = PROBLEMS.filter(function (p) { return statusOf(p.id) !== "ok"; })[0];
    if (!next) {
      return h("div", { class: "resume" }, h("div", {}, [
        h("p", { class: "resume-t", text: "지금 있는 문제를 모두 맞혔습니다." }),
        h("p", { class: "resume-s", text: "다음 문제는 해당 주차가 시작되기 전에 추가됩니다." })
      ]));
    }
    var t = topicOf(next.topic);
    var started = Object.keys(records).length > 0;
    return h("div", { class: "resume" }, [
      h("div", {}, [
        h("p", { class: "resume-t", text: started ? "이어서 풀 문제: " + next.title : "첫 문제부터 시작하세요: " + next.title }),
        h("p", { class: "resume-s", text: t.lang + " · " + t.name + " · " + LEVEL[next.level] })
      ]),
      h("a", { class: "btn btn-primary", href: "#/p/" + next.id, text: started ? "이어서 풀기" : "시작하기" })
    ]);
  }

  function renderHome() {
    var nodes = [];
    if (!storageOk) {
      nodes.push(h("p", { class: "notice", text: "이 브라우저에서는 학습 기록을 저장할 수 없습니다. 사생활 보호 모드를 끄고 다시 열어 주세요." }));
    }
    if (!PROBLEMS.length) {
      nodes.push(h("p", { class: "notice", text: "문제 데이터가 없습니다. python3 tools/build.py 를 실행해 data.js를 만들어 주세요." }));
    }

    var viewSeg = seg("보기 방식", [
      { value: "topic", label: "항목별" },
      { value: "week", label: "주차별" }
    ], ui.view, function (v) { ui.view = v; save(UI_KEY, ui); renderHome(); });

    var controls = [viewSeg];
    if (ui.view === "topic") {
      controls.push(langSeg(renderHome, function (l) {
        return PROBLEMS.filter(function (p) { return p.lang === l; }).length;
      }));
    }
    nodes.push(h("div", { class: "controls" }, controls));
    nodes.push(resumeBlock());

    if (ui.view === "topic") {
      var topics = TOPICS.filter(function (t) { return t.lang === ui.lang; });
      var all = PROBLEMS.filter(function (p) { return p.lang === ui.lang; });
      nodes.push(h("section", { class: "group" }, [
        h("h2", { class: "group-h", text: ui.lang + " 빈출 항목" }),
        h("p", { class: "group-s", text: "많이 출제된 순서가 아니라 배우는 순서로 놓았습니다. 항목 안에서는 기초, 표준, 기출 수준 순입니다. " + all.length + "문제 중 " + countOk(all) + "문제 정답." })
      ].concat(topics.map(function (t) { return topicBlock(t, false); }))));
    } else {
      var weeks = [];
      TOPICS.forEach(function (t) { if (weeks.indexOf(t.week) === -1) weeks.push(t.week); });
      weeks.sort(function (a, b) { return a - b; }).forEach(function (w) {
        var ts = TOPICS.filter(function (t) { return t.week === w; });
        nodes.push(h("section", { class: "group" }, [
          h("h2", { class: "group-h", text: w + "주차" }),
          h("p", { class: "group-s", text: weekDate(w) + " 시작" })
        ].concat(ts.map(function (t) { return topicBlock(t, true); }))));
      });
    }
    show("", nodes);
  }

  // ---------------------------------------------------------------- 문제 화면
  function codeBlock(code) {
    var inner = h("div", { class: "code-in" });
    code.split("\n").forEach(function (line, i) {
      inner.appendChild(h("span", { class: "ln", text: String(i + 1), "aria-hidden": "true" }));
      var cell = h("span", { class: "lc" });
      var parts = line.split("____");
      parts.forEach(function (part, j) {
        if (j > 0) cell.appendChild(h("span", { class: "blank", text: "(  빈칸  )" }));
        cell.appendChild(document.createTextNode(part));
      });
      if (!line) cell.appendChild(document.createTextNode(" "));
      inner.appendChild(cell);
    });
    return h("div", { class: "code", role: "region", "aria-label": "코드", tabindex: "0" }, inner);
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
    var index = PROBLEMS.indexOf(p);
    var t = topicOf(p.topic);
    var siblings = problemsOf(p.topic);
    var pos = siblings.indexOf(p) + 1;
    var prev = PROBLEMS[index - 1];
    var next = PROBLEMS[index + 1];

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

    function finish(ok, hint) {
      record(p.id, ok);
      renderSummary();
      if (quiz && !has(quiz.state.res, p.id)) {
        // 퀴즈 점수에는 처음 낸 답만 센다.
        quiz.state.res[p.id] = ok ? "ok" : "ng";
        saveQuiz(quiz.state);
        nextBtn.removeAttribute("disabled");
      }
      if (ok) {
        var r = records[p.id];
        paint(result, "ok", "정답입니다", [r.streak > 1 ? r.streak + "번 연속으로 맞혔습니다." : null]);
        showExplain();
      } else {
        paint(result, "ng", "오답입니다", [hint || "코드를 한 줄씩 다시 따라가 보세요."], [
          h("button", { type: "button", class: "btn", text: "정답과 해설 보기", onclick: showExplain }),
          h("a", { class: "btn", href: "#/lesson/" + t.id, text: "이 항목 개념 수업" })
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
    if (p.code) left.push(codeBlock(p.code));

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
      head = crumb("#/", "목록", t.lang + " · " + t.name + " " + pos + "/" + siblings.length);
      foot = h("nav", { class: "pager", "aria-label": "문제 이동" }, [
        prev ? h("a", { class: "btn", href: "#/p/" + prev.id, text: "이전 문제" })
             : h("span", { class: "btn", "aria-disabled": "true", text: "이전 문제" }),
        next ? h("a", { class: "btn", href: "#/p/" + next.id, text: "다음 문제" })
             : h("span", { class: "btn", "aria-disabled": "true", text: "다음 문제" })
      ]);
    }

    show(p.title, [
      head,
      h("h1", { class: "p-title", text: p.title }),
      h("p", { class: "p-meta" }, [
        LEVEL[p.level] + " · " + KIND[p.kind] + " · " + t.week + "주차 · ",
        h("a", { href: "#/lesson/" + t.id, text: t.name + " 개념 수업" })
      ]),
      h("div", { class: "p-grid" }, [
        h("div", {}, left),
        h("div", { class: "p-side" }, [form, result, extra])
      ]),
      foot
    ]);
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
  }

  function renderLessons() {
    var topics = TOPICS.filter(function (t) { return t.lang === ui.lang; });
    var rows = topics.map(function (t) {
      var lesson = lessonOf(t.id);
      var st = "none", note = "개념 요약";
      if (lesson) {
        var pr = lessonProgress(lesson);
        st = pr.done === pr.total ? "ok" : pr.done ? "part" : "none";
        note = "확인 문제 " + pr.done + "/" + pr.total;
      }
      var label = st === "ok" ? "수업 완료" : st === "part" ? "수업 진행 중" : "아직 듣지 않음";
      return h("li", {}, h("a", { class: "row", href: "#/lesson/" + t.id }, [
        icon(st, "st st-" + (st === "part" ? "part" : st), label),
        h("span", { class: "row-t", text: t.name }),
        h("span", { class: "row-tags" }, [
          h("span", { text: t.week + "주차" }),
          h("span", { class: lesson ? "tag" : null, text: note })
        ])
      ]));
    });
    show("개념 수업", [
      h("div", { class: "controls" }, [
        h("h1", { class: "group-h", text: "개념 수업" }),
        langSeg(renderLessons, function (l) {
          return TOPICS.filter(function (t) { return t.lang === l; }).length;
        })
      ]),
      h("p", { class: "group-s", text: "항목마다 개념을 하나씩 설명하고, 예제를 한 줄씩 따라간 뒤 확인 문제를 풉니다. 확인 문제를 모두 맞히면 그 항목의 수업이 완료로 표시됩니다." }),
      h("ul", { class: "rows rows-top" }, rows)
    ]);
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

  function checkBlock(t, i, part, onDone) {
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
        paint(result, "ok", "맞았습니다");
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

    return h("form", { class: "check answer", onsubmit: submit }, [
      h("p", { class: "check-h", text: "확인 문제" }),
      h("label", { for: inputId, text: c.question }),
      codeBlock(c.code)
    ].concat(c.after ? afterBlock(c.after) : [], [
      input,
      h("div", { class: "answer-foot" }, [h("button", { type: "submit", class: "btn btn-primary", text: "확인" })]),
      result, extra
    ]));
  }

  function renderLesson(topicId) {
    var t = topicOf(topicId);
    if (!t) {
      show("", [
        h("p", { class: "notice", text: "항목 " + topicId + "을(를) 찾을 수 없습니다." }),
        h("a", { class: "btn", href: "#/lessons", text: "수업 목록으로" })
      ]);
      return;
    }
    var lesson = lessonOf(t.id);
    var list = problemsOf(t.id);
    var progress = h("span", {});
    var nodes = [
      crumb("#/lessons", "수업 목록", t.lang + " · " + t.week + "주차"),
      h("h1", { class: "p-title", text: t.name }),
      h("p", { class: "p-meta" }, [progress])
    ];

    function paintProgress() {
      if (!lesson) { progress.textContent = "문제 " + list.length + "개"; return; }
      var pr = lessonProgress(lesson);
      progress.textContent = "개념 " + pr.total + "개 · 확인 문제 " + pr.done + "/" + pr.total +
        (pr.done === pr.total ? " · 수업 완료" : "");
    }
    paintProgress();

    if (lesson) {
      nodes.push(h("section", { class: "lesson-exam" }, [
        h("h2", { text: "시험에는 이렇게 나옵니다" }),
        rich("p", {}, lesson.exam)
      ]));
      lesson.parts.forEach(function (part, i) {
        var body = [h("h2", { text: (i + 1) + ". " + part.title })];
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
        body.push(checkBlock(t, i, part, paintProgress));
        nodes.push(h("section", { class: "lesson-part" }, body));
      });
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
      list.length ? h("a", { class: "btn btn-primary", href: "#/quiz/start/" + t.id, text: "퀴즈 시작" }) : null
    ]));
    show(t.name + " 수업", nodes);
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
      if (scope !== "all" && p.lang !== scope && p.topic !== scope) return false;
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
          return h("li", {}, h("a", { class: "row", href: "#/lesson/" + t.id }, [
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
  function setNav(name) {
    [].forEach.call(document.querySelectorAll(".top-nav a"), function (a) {
      if (a.getAttribute("data-nav") === name) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function route() {
    var hash = location.hash;
    var m;
    var nav = "home";
    if ((m = hash.match(/^#\/p\/([\w-]+)$/))) renderProblem(m[1]);
    else if (hash === "#/lessons") { nav = "lessons"; renderLessons(); }
    else if ((m = hash.match(/^#\/lesson\/([\w-]+)$/))) { nav = "lessons"; renderLesson(m[1]); }
    else if (hash === "#/quiz") { nav = "quiz"; renderQuizSetup(); }
    else if ((m = hash.match(/^#\/quiz\/start\/([\w-]+)$/))) { startTopicQuiz(m[1]); return; }
    else if (hash === "#/quiz/run") { nav = "quiz"; renderQuizRun(); }
    else if (hash === "#/quiz/result") { nav = "quiz"; renderQuizResult(); }
    else renderHome();
    setNav(nav);
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();
