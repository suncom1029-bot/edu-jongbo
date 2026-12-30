// 채점 규칙 (PLAN.md 7절). 화면과 테스트(tools/test_grade.js)가 함께 쓴다.
(function (root) {
  "use strict";

  // 줄마다 앞뒤 공백을 없애고 연속된 공백을 하나로 줄인다. 앞뒤 빈 줄은 버린다.
  function tidy(text) {
    var lines = String(text).replace(/\r\n?/g, "\n").split("\n").map(function (line) {
      return line.replace(/\s+/g, " ").trim();
    });
    while (lines.length && !lines[0]) lines.shift();
    while (lines.length && !lines[lines.length - 1]) lines.pop();
    return lines.join("\n");
  }

  // SQL은 대소문자를 구분하지 않고 쉼표를 공백으로 본다. 끝의 세미콜론은 무시한다.
  function normalize(text, isSql) {
    var s = String(text);
    if (isSql) s = s.toLowerCase().replace(/,/g, " ").replace(/;\s*$/, "");
    return tidy(s);
  }

  function squash(text) {
    return text.replace(/\s+/g, "");
  }

  /**
   * 답을 채점한다.
   * 돌려주는 값: { ok, empty, hint, selfCheck }
   *   empty      답이 비어 있음
   *   hint       오답일 때 보여 줄 안내
   *   selfCheck  SQL문 작성에서 글자가 모범 답과 달라 직접 확인이 필요함
   */
  function grade(problem, input) {
    var isSql = problem.lang === "SQL";
    // SQL문 작성은 줄을 어디서 나누든 같은 문장으로 본다.
    var prep = problem.kind === "sql"
      ? function (t) { return normalize(String(t).replace(/\s+/g, " "), true); }
      : function (t) { return normalize(t, isSql); };
    var mine = prep(input);
    if (!mine) return { ok: false, empty: true };

    var answers = problem.answer.map(prep);
    if (answers.indexOf(mine) !== -1) return { ok: true };
    if (problem.kind === "sql") return { ok: false, selfCheck: true };

    var flat = squash(mine);
    var spaceOnly = answers.some(function (a) { return squash(a) === flat; });
    if (spaceOnly) return { ok: false, hint: "글자는 맞습니다. 공백과 줄바꿈을 확인하세요." };

    var caseOnly = !isSql && answers.some(function (a) {
      return a.toLowerCase() === mine.toLowerCase();
    });
    if (caseOnly) return { ok: false, hint: "대소문자를 확인하세요." };
    return { ok: false };
  }

  var api = { grade: grade, normalize: normalize };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Grade = api;
})(typeof window !== "undefined" ? window : this);
