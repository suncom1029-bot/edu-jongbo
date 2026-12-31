// 자동 생성 파일. 직접 수정하지 말고 python3 tools/build.py를 실행하세요.
window.TOPICS = [
 {
  "id": "c-loop",
  "lang": "C",
  "name": "반복문 계산",
  "freq": 6,
  "week": 1,
  "target": 3
 },
 {
  "id": "c-array",
  "lang": "C",
  "name": "배열·정렬",
  "freq": 8,
  "week": 1,
  "target": 5
 },
 {
  "id": "c-misc",
  "lang": "C",
  "name": "비트 연산·static·재귀",
  "freq": 7,
  "week": 2,
  "target": 3
 },
 {
  "id": "c-struct",
  "lang": "C",
  "name": "구조체",
  "freq": 7,
  "week": 2,
  "target": 4
 },
 {
  "id": "c-pointer",
  "lang": "C",
  "name": "포인터·문자열",
  "freq": 14,
  "week": 3,
  "target": 9
 },
 {
  "id": "c-ds",
  "lang": "C",
  "name": "자료구조(연결 리스트·스택·큐·트리)",
  "freq": 9,
  "week": 4,
  "target": 6
 },
 {
  "id": "java-basic",
  "lang": "Java",
  "name": "반복·조건",
  "freq": 5,
  "week": 5,
  "target": 3
 },
 {
  "id": "java-static",
  "lang": "Java",
  "name": "static·오버로딩·재귀",
  "freq": 13,
  "week": 5,
  "target": 5
 },
 {
  "id": "java-ref",
  "lang": "Java",
  "name": "배열·참조·문자열 비교",
  "freq": 10,
  "week": 6,
  "target": 6
 },
 {
  "id": "java-exception",
  "lang": "Java",
  "name": "예외 처리",
  "freq": 4,
  "week": 6,
  "target": 3
 },
 {
  "id": "java-inherit",
  "lang": "Java",
  "name": "상속·오버라이딩·생성자",
  "freq": 14,
  "week": 7,
  "target": 9
 },
 {
  "id": "py-slice",
  "lang": "Python",
  "name": "슬라이싱·문자열",
  "freq": 9,
  "week": 8,
  "target": 7
 },
 {
  "id": "py-list",
  "lang": "Python",
  "name": "리스트·복사",
  "freq": 3,
  "week": 9,
  "target": 3
 },
 {
  "id": "py-dict",
  "lang": "Python",
  "name": "딕셔너리·집합",
  "freq": 4,
  "week": 9,
  "target": 3
 },
 {
  "id": "py-func",
  "lang": "Python",
  "name": "함수·lambda·클래스",
  "freq": 4,
  "week": 9,
  "target": 3
 },
 {
  "id": "sql-agg",
  "lang": "SQL",
  "name": "집계·NULL",
  "freq": 8,
  "week": 10,
  "target": 5
 },
 {
  "id": "sql-order",
  "lang": "SQL",
  "name": "정렬·LIKE·UNION",
  "freq": 4,
  "week": 10,
  "target": 2
 },
 {
  "id": "sql-join",
  "lang": "SQL",
  "name": "조인",
  "freq": 4,
  "week": 11,
  "target": 2
 },
 {
  "id": "sql-sub",
  "lang": "SQL",
  "name": "서브쿼리",
  "freq": 5,
  "week": 11,
  "target": 3
 },
 {
  "id": "sql-ddl",
  "lang": "SQL",
  "name": "DDL·DML·DCL",
  "freq": 6,
  "week": 11,
  "target": 4
 }
];
window.PROBLEMS = [
 {
  "id": "C1",
  "topic": "c-loop",
  "lang": "C",
  "level": 1,
  "kind": "output",
  "title": "3의 배수만 더하기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 10; i++) {\n        if (i % 3 == 0)\n            sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
  "answer": [
   "18"
  ],
  "concept": "for문은 괄호 안의 시작값, 계속할 조건, 한 번 돌 때마다 할 일을 차례로 적는 반복문이다. % 는 나눗셈의 나머지를 구하는 연산자여서, i % 3 == 0 은 'i가 3으로 나누어떨어진다'는 뜻이다.",
  "steps": [
   {
    "line": 4,
    "state": "sum=0",
    "explain": "합계를 담을 변수 sum을 0으로 만든다."
   },
   {
    "line": 5,
    "state": "i=1, sum=0",
    "explain": "i는 1에서 시작해 10까지 1씩 커진다."
   },
   {
    "line": 6,
    "state": "i=3, sum=0",
    "explain": "i가 1, 2일 때는 나머지가 0이 아니어서 건너뛴다. i=3에서 처음 조건이 참이 된다."
   },
   {
    "line": 7,
    "state": "i=3, sum=3",
    "explain": "sum에 3을 더한다."
   },
   {
    "line": 7,
    "state": "i=6, sum=9",
    "explain": "i=6에서 다시 참이 되어 6을 더한다."
   },
   {
    "line": 7,
    "state": "i=9, sum=18",
    "explain": "i=9에서 9를 더한다. i=10은 3의 배수가 아니다."
   },
   {
    "line": 9,
    "state": "출력: 18",
    "explain": "반복이 끝난 뒤 sum을 출력한다."
   }
  ],
  "focus": [
   5,
   6
  ],
  "trap": "i <= 10 이므로 10까지 검사한다. 10은 3의 배수가 아니어서 더하지 않는다. 범위의 끝 값을 포함하는지 먼저 확인한다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C2",
  "topic": "c-loop",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "숫자 뒤집기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int n = 5274, r = 0;\n    while (n > 0) {\n        r = r * 10 + n % 10;\n        n /= 10;\n    }\n    printf(\"%d\", r);\n    return 0;\n}",
  "answer": [
   "4725"
  ],
  "concept": "n % 10 은 n의 마지막 자릿수이고, n /= 10 은 n을 10으로 나눈 몫으로 바꾼다. 정수끼리 나누면 소수점 아래는 버려지므로 마지막 자릿수가 떨어져 나간다.",
  "steps": [
   {
    "line": 4,
    "state": "n=5274, r=0",
    "explain": "n은 원래 수, r은 뒤집은 결과를 모을 변수다."
   },
   {
    "line": 6,
    "state": "n=5274, r=4",
    "explain": "r*10은 0, n%10은 4이므로 r=4."
   },
   {
    "line": 7,
    "state": "n=527, r=4",
    "explain": "5274를 10으로 나눈 몫 527이 n이 된다."
   },
   {
    "line": 6,
    "state": "n=527, r=47",
    "explain": "4*10 + 7 = 47."
   },
   {
    "line": 6,
    "state": "n=52, r=472",
    "explain": "n이 52가 된 뒤 47*10 + 2 = 472."
   },
   {
    "line": 6,
    "state": "n=5, r=4725",
    "explain": "n이 5가 된 뒤 472*10 + 5 = 4725."
   },
   {
    "line": 7,
    "state": "n=0, r=4725",
    "explain": "5를 10으로 나눈 몫은 0이다. n > 0 이 거짓이 되어 반복이 끝난다."
   },
   {
    "line": 9,
    "state": "출력: 4725",
    "explain": "r을 출력한다."
   }
  ],
  "focus": [
   6,
   7
  ],
  "trap": "r = r * 10 + n % 10 에서 곱셈과 나머지 연산이 덧셈보다 먼저 계산된다. 6행과 7행의 순서를 바꿔 읽지 않는다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C3",
  "topic": "c-loop",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "continue와 break",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int i, cnt = 0;\n    for (i = 1; i <= 20; i++) {\n        if (i % 2 == 0)\n            continue;\n        if (i > 11)\n            break;\n        cnt += i;\n    }\n    printf(\"%d %d\", i, cnt);\n    return 0;\n}",
  "answer": [
   "13 36"
  ],
  "concept": "continue는 이번 회차의 남은 줄을 건너뛰고 다음 회차로 넘어간다. break는 반복문 자체를 끝낸다. 반복문 밖에서 선언한 변수 i는 반복이 끝난 뒤에도 마지막 값을 그대로 가지고 있다.",
  "steps": [
   {
    "line": 4,
    "state": "cnt=0",
    "explain": "i는 main 안에서 선언되어 반복문이 끝난 뒤에도 쓸 수 있다."
   },
   {
    "line": 7,
    "state": "i=2, cnt=1",
    "explain": "i=1은 홀수라 10행에서 더해졌다(cnt=1). i=2는 짝수라 continue로 건너뛴다."
   },
   {
    "line": 10,
    "state": "i=9, cnt=25",
    "explain": "홀수 1, 3, 5, 7, 9가 더해져 25가 된다."
   },
   {
    "line": 10,
    "state": "i=11, cnt=36",
    "explain": "11 > 11 은 거짓이므로 break하지 않고 11을 더한다."
   },
   {
    "line": 9,
    "state": "i=13, cnt=36",
    "explain": "i=12는 건너뛰고, i=13에서 13 > 11 이 참이 되어 반복을 끝낸다."
   },
   {
    "line": 12,
    "state": "출력: 13 36",
    "explain": "break로 나왔으므로 i는 13이다."
   }
  ],
  "focus": [
   8,
   9
  ],
  "trap": "i > 11 은 11을 포함하지 않는다. 그래서 11까지 더한다. 또 break로 나온 뒤의 i는 21이 아니라 break가 일어난 13이다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C4",
  "topic": "c-array",
  "lang": "C",
  "level": 1,
  "kind": "output",
  "title": "짝수 번째 칸만 더하기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {4, 9, 2, 7, 6};\n    int s = 0;\n    for (int i = 0; i < 5; i += 2)\n        s += a[i];\n    printf(\"%d %d\", s, a[4] - a[1]);\n    return 0;\n}",
  "answer": [
   "12 -3"
  ],
  "concept": "배열은 같은 종류의 값을 줄지어 담는 변수다. 칸 번호(인덱스)는 0부터 시작하므로 a[5]의 칸은 a[0]부터 a[4]까지다.",
  "steps": [
   {
    "line": 4,
    "state": "a=[4,9,2,7,6]",
    "explain": "a[0]=4, a[1]=9, a[2]=2, a[3]=7, a[4]=6."
   },
   {
    "line": 7,
    "state": "i=0, s=4",
    "explain": "a[0]인 4를 더한다."
   },
   {
    "line": 7,
    "state": "i=2, s=6",
    "explain": "i += 2 이므로 다음은 a[2]인 2다."
   },
   {
    "line": 7,
    "state": "i=4, s=12",
    "explain": "a[4]인 6을 더한다. 다음 i=6은 조건 i < 5 에 맞지 않는다."
   },
   {
    "line": 8,
    "state": "출력: 12 -3",
    "explain": "a[4] - a[1] 은 6 - 9 = -3."
   }
  ],
  "focus": [
   6,
   8
  ],
  "trap": "인덱스는 0부터다. a[1]은 첫 번째 값 4가 아니라 두 번째 값 9다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C5",
  "topic": "c-array",
  "lang": "C",
  "level": 1,
  "kind": "output",
  "title": "최댓값과 위치",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a[6] = {12, 45, 7, 45, 30, 9};\n    int max = a[0], pos = 0;\n    for (int i = 1; i < 6; i++) {\n        if (a[i] >= max) {\n            max = a[i];\n            pos = i;\n        }\n    }\n    printf(\"%d %d\", max, pos);\n    return 0;\n}",
  "answer": [
   "45 3"
  ],
  "concept": "최댓값을 찾을 때는 첫 칸을 임시 최댓값으로 두고, 나머지 칸과 차례로 비교해 더 큰 값이 나오면 바꾼다.",
  "steps": [
   {
    "line": 5,
    "state": "max=12, pos=0",
    "explain": "첫 칸을 임시 최댓값으로 둔다."
   },
   {
    "line": 8,
    "state": "i=1, max=45, pos=1",
    "explain": "45 >= 12 가 참이라 최댓값과 위치를 바꾼다."
   },
   {
    "line": 7,
    "state": "i=2, max=45, pos=1",
    "explain": "7 >= 45 는 거짓이라 그대로 둔다."
   },
   {
    "line": 8,
    "state": "i=3, max=45, pos=3",
    "explain": "45 >= 45 는 참이다. 값은 같지만 위치가 3으로 바뀐다."
   },
   {
    "line": 7,
    "state": "i=5, max=45, pos=3",
    "explain": "30과 9는 45보다 작아 바뀌지 않는다."
   },
   {
    "line": 12,
    "state": "출력: 45 3",
    "explain": "최댓값과 마지막으로 바뀐 위치를 출력한다."
   }
  ],
  "focus": [
   7,
   9
  ],
  "trap": "비교가 > 가 아니라 >= 다. 같은 값이 다시 나와도 위치가 바뀌므로 1이 아니라 3이 출력된다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C6",
  "topic": "c-array",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "2차원 배열의 대각선",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    int s = 0;\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (i == j || i + j == 2)\n                s += a[i][j];\n        }\n    }\n    printf(\"%d\", s);\n    return 0;\n}",
  "answer": [
   "25"
  ],
  "concept": "2차원 배열 a[i][j]에서 i는 행(가로줄), j는 열(세로줄) 번호다. || 는 '또는'이라는 뜻으로, 두 조건 중 하나만 참이어도 참이 된다.",
  "steps": [
   {
    "line": 4,
    "state": "a = 1 2 3 / 4 5 6 / 7 8 9",
    "explain": "3행 3열 표로 생각한다."
   },
   {
    "line": 9,
    "state": "i=0: s=4",
    "explain": "j=0은 i==j 라서 1을, j=2는 i+j==2 라서 3을 더한다."
   },
   {
    "line": 9,
    "state": "i=1: s=9",
    "explain": "j=1에서 두 조건이 모두 참이지만 5는 한 번만 더한다."
   },
   {
    "line": 9,
    "state": "i=2: s=25",
    "explain": "j=0은 i+j==2 라서 7을, j=2는 i==j 라서 9를 더한다."
   },
   {
    "line": 12,
    "state": "출력: 25",
    "explain": "1 + 3 + 5 + 7 + 9 = 25."
   }
  ],
  "focus": [
   8
  ],
  "trap": "가운데 칸 a[1][1]은 두 대각선에 모두 속하지만, if문은 한 번만 실행되므로 5를 두 번 더하지 않는다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C7",
  "topic": "c-array",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "버블 정렬 2회전",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {5, 2, 8, 1, 4};\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 4 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int t = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = t;\n            }\n        }\n    }\n    for (int i = 0; i < 5; i++)\n        printf(\"%d \", a[i]);\n    return 0;\n}",
  "answer": [
   "2 1 4 5 8"
  ],
  "concept": "버블 정렬은 이웃한 두 칸을 비교해 앞이 더 크면 서로 바꾸는 일을 되풀이한다. 한 회전이 끝나면 가장 큰 값이 맨 뒤로 간다.",
  "steps": [
   {
    "line": 4,
    "state": "a=[5,2,8,1,4]",
    "explain": "바깥 반복은 i=0, 1 두 번만 돈다. 정렬을 끝까지 하지 않는다."
   },
   {
    "line": 7,
    "state": "i=0, j=0: a=[2,5,8,1,4]",
    "explain": "5 > 2 이므로 바꾼다."
   },
   {
    "line": 7,
    "state": "i=0, j=2: a=[2,5,1,8,4]",
    "explain": "j=1의 5 > 8 은 거짓. j=2의 8 > 1 은 참이라 바꾼다."
   },
   {
    "line": 7,
    "state": "i=0, j=3: a=[2,5,1,4,8]",
    "explain": "8 > 4 이므로 바꾼다. 가장 큰 8이 맨 뒤로 갔다."
   },
   {
    "line": 7,
    "state": "i=1, j=1: a=[2,1,5,4,8]",
    "explain": "j=0의 2 > 5 는 거짓. j=1의 5 > 1 은 참이라 바꾼다."
   },
   {
    "line": 7,
    "state": "i=1, j=2: a=[2,1,4,5,8]",
    "explain": "5 > 4 이므로 바꾼다. 2회전은 j < 3 까지만 돈다."
   },
   {
    "line": 15,
    "state": "출력: 2 1 4 5 8",
    "explain": "2회전만 했으므로 2와 1은 아직 정렬되지 않았다."
   }
  ],
  "focus": [
   5
  ],
  "trap": "바깥 반복이 i < 2 라서 2회전에서 멈춘다. 완전히 정렬된 1 2 4 5 8 을 쓰면 틀린다.",
  "order": 4,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C8",
  "topic": "c-array",
  "lang": "C",
  "level": 3,
  "kind": "blank",
  "title": "선택 정렬 빈칸",
  "question": "다음 C 프로그램의 출력 결과가 9 7 4 3 1 이 되도록 빈칸에 들어갈 연산자를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {3, 9, 4, 7, 1};\n    for (int i = 0; i < 4; i++) {\n        int m = i;\n        for (int j = i + 1; j < 5; j++) {\n            if (a[j] ____ a[m])\n                m = j;\n        }\n        int t = a[i];\n        a[i] = a[m];\n        a[m] = t;\n    }\n    for (int i = 0; i < 5; i++)\n        printf(\"%d \", a[i]);\n    return 0;\n}",
  "answer": [
   ">",
   ">="
  ],
  "concept": "선택 정렬은 남은 칸 중에서 가장 큰(또는 작은) 값의 위치를 찾아 맨 앞 칸과 바꾸는 일을 되풀이한다. m은 지금까지 찾은 값의 위치를 기억한다.",
  "steps": [
   {
    "line": 4,
    "state": "a=[3,9,4,7,1]",
    "explain": "출력이 9 7 4 3 1 이므로 큰 값부터 앞에 놓는 내림차순이다."
   },
   {
    "line": 8,
    "state": "i=0, m=1",
    "explain": "더 큰 값을 찾을 때마다 m을 바꿔야 하므로 빈칸은 > 이다. 가장 큰 9의 위치 1이 m이 된다."
   },
   {
    "line": 12,
    "state": "a=[9,3,4,7,1]",
    "explain": "a[0]과 a[1]을 바꾼다."
   },
   {
    "line": 12,
    "state": "i=1: a=[9,7,4,3,1]",
    "explain": "남은 3, 4, 7, 1 중 가장 큰 7(위치 3)과 a[1]을 바꾼다."
   },
   {
    "line": 12,
    "state": "i=2, i=3: a=[9,7,4,3,1]",
    "explain": "이미 제자리에 있어 m이 i와 같고, 바꿔도 변화가 없다."
   },
   {
    "line": 16,
    "state": "출력: 9 7 4 3 1",
    "explain": "내림차순으로 정렬되었다."
   }
  ],
  "focus": [
   8
  ],
  "trap": "< 를 넣으면 작은 값부터 놓는 오름차순(1 3 4 7 9)이 된다. 출력 결과를 보고 방향을 정한다.",
  "expected": "9 7 4 3 1",
  "order": 5,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C29",
  "topic": "c-array",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "문자 배열에 글자 끼워 넣기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nchar seq[6] = {'F', 'B', 'H', 'K', 'M'};\n\nint main() {\n    char key = 'J';\n    int i, hold, next;\n    printf(\"%d\\n\", seq[4] - seq[1]);\n    for (i = 0; i < 6; i++) {\n        if (seq[i] > key)\n            break;\n    }\n    hold = seq[i];\n    seq[i] = key;\n    i++;\n    for (; i < 6; i++) {\n        next = seq[i];\n        seq[i] = hold;\n        hold = next;\n    }\n    for (i = 0; i < 6; i++)\n        printf(\"%c\", seq[i]);\n    return 0;\n}",
  "answer": [
   "11\nFBHJKM"
  ],
  "concept": "문자는 컴퓨터 안에서 번호(아스키 코드)로 저장된다. 알파벳 대문자는 A부터 차례로 1씩 커지는 번호를 가진다. 그래서 문자끼리 빼면 알파벳에서 몇 칸 떨어져 있는지가 나오고, 문자끼리 크기를 비교하면 알파벳 순서를 비교하는 것이 된다. 배열 중간에 값을 끼워 넣으려면 그 자리부터 뒤의 값들을 한 칸씩 뒤로 밀어야 한다. 이 코드는 밀려날 값을 hold에 잠깐 담아 두고 다음 칸으로 옮기는 일을 반복한다.",
  "steps": [
   {
    "line": 3,
    "state": "seq = {F, B, H, K, M, (빈 칸)}",
    "explain": "여섯 칸 가운데 다섯 칸만 채웠다. 남은 마지막 칸은 0으로 채워진다."
   },
   {
    "line": 8,
    "state": "'M' - 'B' = 11 → 출력: 11",
    "explain": "B에서 M까지는 알파벳으로 11칸이다. %d 라서 숫자로 출력하고 줄을 바꾼다."
   },
   {
    "line": 10,
    "state": "F > J 거짓, B > J 거짓, H > J 거짓, K > J 참 → i = 3",
    "explain": "앞에서부터 보다가 J보다 뒤에 오는 글자를 처음 만나면 멈춘다."
   },
   {
    "line": 13,
    "state": "hold = 'K'",
    "explain": "밀려날 글자 K를 담아 둔다."
   },
   {
    "line": 14,
    "state": "seq = {F, B, H, J, M, (빈 칸)}, 다음 i = 4",
    "explain": "3번 칸에 J를 넣는다."
   },
   {
    "line": 18,
    "state": "i = 4: seq[4] = K, hold = M",
    "explain": "원래 있던 M을 next에 옮겨 두고 K를 넣는다."
   },
   {
    "line": 18,
    "state": "i = 5: seq[5] = M, hold = 0",
    "explain": "마지막 칸에 M을 넣는다. 배열은 {F, B, H, J, K, M} 이 된다."
   },
   {
    "line": 22,
    "state": "출력: 11 / FBHJKM",
    "explain": "%c 는 글자 하나를 출력한다. 여섯 글자가 붙어서 나온다."
   }
  ],
  "focus": [
   8,
   10
  ],
  "trap": "배열 전체를 알파벳 순서로 정렬하는 코드가 아니다. J보다 큰 글자가 처음 나오는 자리에 끼워 넣을 뿐이므로 앞쪽의 F, B는 순서가 그대로다. BFHJKM이라고 쓰면 틀린다. 첫 줄은 글자가 아니라 두 글자의 번호 차이인 11이다.",
  "order": 100,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "C9",
  "topic": "c-misc",
  "lang": "C",
  "level": 1,
  "kind": "output",
  "title": "비트 연산",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a = 12, b = 10;\n    printf(\"%d %d %d \", a & b, a | b, a ^ b);\n    printf(\"%d %d\", a << 2, a >> 1);\n    return 0;\n}",
  "answer": [
   "8 14 6 48 6"
  ],
  "concept": "비트 연산은 수를 2진수로 바꿔 자리별로 계산한다. & 는 둘 다 1일 때 1, | 는 하나라도 1이면 1, ^ 는 서로 다를 때 1이다. << 는 왼쪽으로 밀어 2배씩 커지고, >> 는 오른쪽으로 밀어 반씩 줄어든다.",
  "steps": [
   {
    "line": 4,
    "state": "a=1100, b=1010 (2진수)",
    "explain": "12는 8+4, 10은 8+2다."
   },
   {
    "line": 5,
    "state": "a&b=1000(8), a|b=1110(14), a^b=0110(6)",
    "explain": "자리별로 비교한다."
   },
   {
    "line": 6,
    "state": "a<<2=110000(48), a>>1=110(6)",
    "explain": "왼쪽으로 2칸 밀면 4배, 오른쪽으로 1칸 밀면 절반이다."
   },
   {
    "line": 6,
    "state": "출력: 8 14 6 48 6",
    "explain": "첫 printf 끝의 공백 뒤에 이어서 출력된다."
   }
  ],
  "focus": [
   5
  ],
  "trap": "^ 는 거듭제곱이 아니다. 12 ^ 10 을 12의 10제곱으로 읽지 않는다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C10",
  "topic": "c-misc",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "static 변수",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint count() {\n    static int c = 0;\n    int d = 0;\n    c += 2;\n    d += 2;\n    return c + d;\n}\n\nint main() {\n    int r = 0;\n    for (int i = 0; i < 3; i++)\n        r += count();\n    printf(\"%d\", r);\n    return 0;\n}",
  "answer": [
   "18"
  ],
  "concept": "함수 안의 보통 변수는 함수가 불릴 때마다 새로 만들어진다. static을 붙인 변수는 처음 한 번만 만들어지고, 함수가 끝나도 값이 남아 다음 호출에서 이어 쓴다.",
  "steps": [
   {
    "line": 4,
    "state": "c=0",
    "explain": "static 변수 c는 첫 호출 때 한 번만 0이 된다."
   },
   {
    "line": 8,
    "state": "1번째 호출: c=2, d=2, 반환 4",
    "explain": "r=4."
   },
   {
    "line": 8,
    "state": "2번째 호출: c=4, d=2, 반환 6",
    "explain": "c는 2에서 이어지고 d는 다시 0에서 시작한다. r=10."
   },
   {
    "line": 8,
    "state": "3번째 호출: c=6, d=2, 반환 8",
    "explain": "r=18."
   },
   {
    "line": 15,
    "state": "출력: 18",
    "explain": "4 + 6 + 8 = 18."
   }
  ],
  "focus": [
   4
  ],
  "trap": "static int c = 0; 은 호출할 때마다 실행되는 것이 아니다. 매번 0으로 돌아간다고 보면 12가 나와 틀린다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C11",
  "topic": "c-misc",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "재귀 함수",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint f(int n) {\n    if (n <= 1)\n        return 1;\n    return n + f(n - 2);\n}\n\nint main() {\n    printf(\"%d %d\", f(7), f(6));\n    return 0;\n}",
  "answer": [
   "16 13"
  ],
  "concept": "재귀 함수는 자기 자신을 다시 부르는 함수다. 더 부르지 않고 값을 바로 돌려주는 조건(종료 조건)에 닿을 때까지 내려갔다가, 거꾸로 올라오며 계산한다.",
  "steps": [
   {
    "line": 6,
    "state": "f(7) = 7 + f(5)",
    "explain": "7은 1보다 크므로 f(5)를 부른다."
   },
   {
    "line": 6,
    "state": "f(5) = 5 + f(3), f(3) = 3 + f(1)",
    "explain": "2씩 줄어든다."
   },
   {
    "line": 5,
    "state": "f(1) = 1",
    "explain": "종료 조건이다."
   },
   {
    "line": 6,
    "state": "f(7) = 7 + 5 + 3 + 1 = 16",
    "explain": "거꾸로 올라오며 더한다."
   },
   {
    "line": 5,
    "state": "f(6) = 6 + 4 + 2 + f(0), f(0) = 1",
    "explain": "0도 n <= 1 이므로 1을 돌려준다."
   },
   {
    "line": 10,
    "state": "출력: 16 13",
    "explain": "f(6) = 6 + 4 + 2 + 1 = 13."
   }
  ],
  "focus": [
   4,
   5
  ],
  "trap": "f(0)은 0이 아니라 1을 돌려준다. 종료 조건이 돌려주는 값을 꼭 확인한다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C25",
  "topic": "c-misc",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "두 갈래로 갈라지는 재귀",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint g(int n) {\n    if (n <= 1)\n        return n;\n    return g(n - 2) + g(n - 3);\n}\n\nint main() {\n    printf(\"%d\", g(6));\n    return 0;\n}",
  "answer": [
   "1"
  ],
  "concept": "재귀 함수는 자기 자신을 다시 부르는 함수다. 더 부르지 않고 값을 돌려주는 조건을 종료 조건이라고 한다. 이 함수는 한 번에 자기를 두 번 부르므로 호출이 나무 모양으로 갈라진다. 종료 조건은 정해진 수가 아니라 받은 n을 그대로 돌려주므로, n이 0이면 0, -1이면 -1을 돌려준다.",
  "steps": [
   {
    "line": 10,
    "state": "g(6) = g(4) + g(3)",
    "explain": "6은 1보다 크므로 두 갈래로 갈라진다."
   },
   {
    "line": 6,
    "state": "g(4) = g(2) + g(1), g(3) = g(1) + g(0)",
    "explain": "각 갈래를 다시 편다."
   },
   {
    "line": 6,
    "state": "g(2) = g(0) + g(-1)",
    "explain": "2에서 3을 빼면 -1이다. 넘기는 값이 음수까지 내려간다."
   },
   {
    "line": 5,
    "state": "g(1)=1, g(0)=0, g(-1)=-1",
    "explain": "모두 1 이하이므로 받은 값을 그대로 돌려준다."
   },
   {
    "line": 6,
    "state": "g(2) = 0 + (-1) = -1",
    "explain": "아래에서부터 값을 채운다."
   },
   {
    "line": 6,
    "state": "g(4) = -1 + 1 = 0, g(3) = 1 + 0 = 1",
    "explain": "g(2)와 g(1), g(1)과 g(0)을 더한다."
   },
   {
    "line": 10,
    "state": "g(6) = 0 + 1 → 출력: 1",
    "explain": "두 갈래의 값을 더해 출력한다."
   }
  ],
  "focus": [
   4,
   5
  ],
  "trap": "g(-1)은 0이 아니라 -1을 돌려준다. 종료 조건이 return 0 이 아니라 return n 이기 때문이다. 음수를 0으로 보면 g(2)가 0이 되어 답을 2로 틀린다. 호출을 나무 모양으로 모두 적어 빠뜨린 갈래가 없는지 확인한다.",
  "order": 22,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-2",
  "verified": "auto"
 },
 {
  "id": "C42",
  "topic": "c-misc",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "삼항 연산자와 비트 연산의 우선순위",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a = 9, b = 14, c;\n    c = (b % 4 < 3) ? 6 : 1;\n    c = c ^ c >> 1;\n    printf(\"%d\", (a > 8 && c < 5) ? c + a : c * a);\n    return 0;\n}",
  "answer": [
   "45"
  ],
  "concept": "삼항 연산자 '조건 ? 값1 : 값2' 는 조건이 참이면 값1, 거짓이면 값2가 된다. >> 는 비트(2진수의 각 자리)를 오른쪽으로 미는 연산자로, 한 칸 밀면 2로 나눈 몫이 된다. ^ 는 XOR 연산자로, 2진수의 같은 자리 비트가 서로 다르면 1, 같으면 0이다. 한 식에 둘이 같이 있으면 >> 를 ^ 보다 먼저 계산한다. && 는 양쪽이 모두 참일 때만 참이다.",
  "steps": [
   {
    "line": 4,
    "state": "a = 9, b = 14",
    "explain": "c는 아직 값이 없다."
   },
   {
    "line": 5,
    "state": "b % 4 = 2, 2 < 3 은 참 → c = 6",
    "explain": "% 는 나머지다. 조건이 참이므로 ? 바로 뒤의 6이 된다."
   },
   {
    "line": 6,
    "state": "c >> 1 = 6 >> 1 = 3",
    "explain": ">> 를 ^ 보다 먼저 계산한다. 6은 2진수로 110, 한 칸 밀면 011이다."
   },
   {
    "line": 6,
    "state": "c = 6 ^ 3 = 110 ^ 011 = 101 = 5",
    "explain": "같은 자리의 비트가 다르면 1이다."
   },
   {
    "line": 7,
    "state": "a > 8 은 참, c < 5 는 거짓 → && 결과는 거짓",
    "explain": "5 < 5 는 거짓이다. 한쪽이라도 거짓이면 && 는 거짓이다."
   },
   {
    "line": 7,
    "state": "c * a = 5 * 9 = 45",
    "explain": "조건이 거짓이므로 : 뒤의 식을 계산한다."
   },
   {
    "line": 7,
    "state": "출력: 45",
    "explain": "정수 하나가 출력된다."
   }
  ],
  "focus": [
   6,
   7
  ],
  "trap": "c ^ c >> 1 을 왼쪽부터 (c ^ c) >> 1 로 계산하면 0이 되어 틀린다. >> 가 먼저다. 또 c는 5이므로 c < 5 는 거짓이다. 같은 값은 작다고 하지 않는다. 그래서 c + a = 14가 아니라 c * a = 45가 출력된다.",
  "order": 143,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "C44",
  "topic": "c-misc",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "조건 연산자를 if의 조건으로 쓰기와 시프트",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a = 12, b = 0, c = 21;\n\n    if (a < b ? a : b) {\n        a = a << 3;\n    } else {\n        c = c << 2;\n    }\n    if (a > c ? b : c) {\n        b = c >> 1;\n    }\n    printf(\"%d\", a + b + c);\n    return 0;\n}",
  "answer": [
   "138"
  ],
  "concept": "조건 연산자 '조건 ? 값1 : 값2' 는 조건이 참이면 값1, 거짓이면 값2가 되는 식이다. 이 식을 if의 괄호에 넣으면, 골라진 값이 0이면 거짓, 0이 아니면 참으로 본다. << 는 비트(2진수의 각 자리)를 왼쪽으로 미는 시프트 연산자다. 한 칸 밀 때마다 값이 2배가 된다. >> 는 오른쪽으로 밀어 한 칸마다 2로 나눈 몫이 된다.",
  "steps": [
   {
    "line": 4,
    "state": "a = 12, b = 0, c = 21",
    "explain": "세 변수를 만든다."
   },
   {
    "line": 6,
    "state": "a < b 는 12 < 0 → 거짓 → 골라진 값은 b = 0",
    "explain": "조건이 거짓이므로 콜론 뒤의 b가 골라진다."
   },
   {
    "line": 6,
    "state": "if (0) → 거짓",
    "explain": "골라진 값 0은 거짓이므로 else 쪽으로 간다."
   },
   {
    "line": 9,
    "state": "c = 21 << 2 = 21 × 4 = 84",
    "explain": "두 칸 밀면 4배가 된다. a는 그대로 12다."
   },
   {
    "line": 11,
    "state": "a > c 는 12 > 84 → 거짓 → 골라진 값은 c = 84 → 참",
    "explain": "84는 0이 아니므로 참이다."
   },
   {
    "line": 12,
    "state": "b = 84 >> 1 = 42",
    "explain": "오른쪽으로 한 칸 밀면 2로 나눈 몫이다."
   },
   {
    "line": 14,
    "state": "a + b + c = 12 + 42 + 84 → 출력: 138",
    "explain": "세 값을 더해 출력한다."
   }
  ],
  "focus": [
   6,
   11
  ],
  "trap": "if 안에서 참·거짓을 정하는 것은 a < b 의 결과가 아니라 조건 연산자가 골라 준 값이다. 첫 if는 a < b 가 거짓이라 b(0)가 골라지고, 0이라서 else가 실행된다. 둘째 if도 a > c 는 거짓이지만 골라진 c(84)가 0이 아니라서 안쪽 문장이 실행된다. << 2 를 2배로 계산하는 실수도 많다. 4배다.",
  "order": 160,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "C54",
  "topic": "c-misc",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "static 지역 변수와 이름이 같은 main의 변수",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint step() {\n    static int n = 1;\n    n *= 3;\n    return n;\n}\n\nint main() {\n    int n = 5;\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        n--;\n        total += step();\n    }\n    printf(\"%d %d\", total, n);\n    return 0;\n}",
  "answer": [
   "39 2"
  ],
  "concept": "함수 안에서 만든 변수를 지역 변수라고 한다. 보통의 지역 변수는 함수가 끝나면 사라지고, 다시 부르면 처음 값으로 새로 만들어진다. 앞에 static 을 붙인 지역 변수는 프로그램이 시작할 때 한 번만 처음 값이 들어가고, 함수가 끝나도 값이 남아 다음 호출에서 이어서 쓴다. 또 서로 다른 함수 안의 변수는 이름이 같아도 다른 변수다.",
  "steps": [
   {
    "line": 10,
    "state": "main의 n = 5, total = 0",
    "explain": "main의 n은 step 안의 n과 이름만 같은 다른 변수다."
   },
   {
    "line": 4,
    "state": "step의 n = 1 (한 번만)",
    "explain": "static 변수는 처음 값이 한 번만 들어간다. 다시 호출해도 1로 돌아가지 않는다."
   },
   {
    "line": 14,
    "state": "1번째: main n = 4, step n = 3, total = 3",
    "explain": "step의 n이 1 × 3 = 3이 되고 그 값을 돌려준다."
   },
   {
    "line": 14,
    "state": "2번째: main n = 3, step n = 9, total = 12",
    "explain": "남아 있던 3에 3을 곱한다."
   },
   {
    "line": 14,
    "state": "3번째: main n = 2, step n = 27, total = 39",
    "explain": "남아 있던 9에 3을 곱한다."
   },
   {
    "line": 16,
    "state": "출력: 39 2",
    "explain": "total과 main의 n을 공백 하나를 두고 출력한다."
   }
  ],
  "focus": [
   4,
   13
  ],
  "trap": "step을 부를 때마다 n이 1에서 다시 시작한다고 보면 3 + 3 + 3 = 9가 되어 틀린다. static 변수는 값이 남는다. 그리고 main의 n-- 는 step의 n에 아무 영향이 없다. 두 n은 다른 변수다.",
  "order": 200,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "C12",
  "topic": "c-struct",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "구조체 배열과 포인터",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Item {\n    char name[8];\n    int price;\n    int qty;\n};\n\nint main() {\n    struct Item list[3] = {{\"pen\", 500, 4}, {\"cup\", 3000, 2}, {\"bag\", 9000, 1}};\n    struct Item *p = list;\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        total += p->price * p->qty;\n        p++;\n    }\n    p = &list[1];\n    printf(\"%s %d %d\", p->name, (p + 1)->price, total);\n    return 0;\n}",
  "answer": [
   "cup 9000 17000"
  ],
  "concept": "구조체는 여러 값을 하나로 묶은 자료형이다. 포인터는 값이 있는 위치를 가리키는 변수이고, 구조체를 가리키는 포인터로 안쪽 값을 꺼낼 때는 -> 를 쓴다. 포인터에 1을 더하면 다음 칸을 가리킨다.",
  "steps": [
   {
    "line": 11,
    "state": "p → list[0]",
    "explain": "배열 이름은 첫 칸의 위치다."
   },
   {
    "line": 14,
    "state": "i=0: total=2000",
    "explain": "500 * 4."
   },
   {
    "line": 14,
    "state": "i=1: total=8000",
    "explain": "p++ 로 list[1]을 가리킨다. 3000 * 2 = 6000을 더한다."
   },
   {
    "line": 14,
    "state": "i=2: total=17000",
    "explain": "9000 * 1 을 더한다. 그 뒤 p는 배열 밖을 가리킨다."
   },
   {
    "line": 17,
    "state": "p → list[1]",
    "explain": "p를 다시 두 번째 칸으로 옮긴다."
   },
   {
    "line": 18,
    "state": "출력: cup 9000 17000",
    "explain": "p->name 은 cup, (p + 1) 은 list[2]이므로 9000."
   }
  ],
  "focus": [
   17,
   18
  ],
  "trap": "반복문이 끝난 뒤 p는 배열 끝을 지나 있다. 17행에서 다시 옮겼으므로 p->name 은 pen이 아니라 cup이다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C22",
  "topic": "c-struct",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "구조체 안의 함수 포인터와 16진수 출력",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Tool {\n    int *(*move)(int *);\n    int base;\n};\n\nint *next(int *p) {\n    return p + 1;\n}\n\nint main() {\n    int v[4] = {12, 26, 171, 64};\n    struct Tool t = {next, 1};\n    int *q = t.move(v + t.base);\n    printf(\"%x %x\", *q, *(q + 1) + t.base);\n    return 0;\n}",
  "answer": [
   "ab 41"
  ],
  "concept": "구조체는 여러 값을 하나로 묶은 자료형이고, 묶인 값 하나하나를 멤버라고 한다. 함수 포인터는 함수의 위치를 담는 변수로, 이름 뒤에 괄호를 붙이면 그 함수가 호출된다. int *(*move)(int *) 는 'int 포인터를 받아 int 포인터를 돌려주는 함수'를 가리키는 멤버다. 포인터에 1을 더하면 다음 칸을 가리킨다. %x 는 정수를 16진수로 출력하는 서식이다. 16진수는 한 자리에 0~15를 쓰는 방법으로, 10~15는 a~f로 적는다.",
  "steps": [
   {
    "line": 13,
    "state": "v = {12, 26, 171, 64}",
    "explain": "네 칸짜리 배열이다."
   },
   {
    "line": 14,
    "state": "t.move → next, t.base = 1",
    "explain": "멤버 move에 함수 next의 위치를 넣는다."
   },
   {
    "line": 15,
    "state": "v + t.base → v[1]",
    "explain": "v + 1 은 두 번째 칸의 위치다. 이것을 t.move 에 넘긴다."
   },
   {
    "line": 9,
    "state": "반환값: v[1]의 다음 칸 → v[2]",
    "explain": "t.move 는 next 이므로 next가 실행되어 한 칸 뒤의 위치를 돌려준다."
   },
   {
    "line": 15,
    "state": "q → v[2], *q = 171",
    "explain": "q는 세 번째 칸을 가리킨다."
   },
   {
    "line": 16,
    "state": "*(q + 1) + t.base = 64 + 1 = 65",
    "explain": "q + 1 은 v[3]이다. 그 값 64에 1을 더한다."
   },
   {
    "line": 16,
    "state": "171 = 16×10 + 11 → ab, 65 = 16×4 + 1 → 41",
    "explain": "16으로 나눈 몫과 나머지를 적는다. 10은 a, 11은 b다."
   },
   {
    "line": 16,
    "state": "출력: ab 41",
    "explain": "%x 는 0x를 붙이지 않고 소문자로 출력한다."
   }
  ],
  "focus": [
   15,
   16
  ],
  "trap": "10진수 그대로 171 65 라고 쓰면 틀린다. %x 는 16진수로 출력한다. 앞에 0x도 붙지 않으므로 0xab 가 아니라 ab 다. 또 한 칸은 v + t.base 에서, 또 한 칸은 next 안에서 움직이므로 q는 v[1]이 아니라 v[2]를 가리킨다.",
  "order": 11,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-1",
  "verified": "auto"
 },
 {
  "id": "C26",
  "topic": "c-struct",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "구조체 배열과 포인터 복사",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Item {\n    int qty;\n    int (*calc)(int);\n};\n\nint twice(int x) { return x * 2; }\nint plus3(int x) { return x + 3; }\n\nint main() {\n    struct Item box[3] = {{4, twice}, {7, plus3}, {5, twice}};\n    struct Item *p = box;\n    struct Item *q;\n    p++;\n    p++;\n    q = p;\n    p--;\n    p->qty = p->calc(p->qty);\n    q->qty = q->calc(p->qty);\n    printf(\"%d %d %d\\n\", box[0].qty, box[1].qty, box[2].qty);\n    printf(\"%d\", q->calc(q->qty) - p->qty);\n    return 0;\n}",
  "answer": [
   "4 10 20\n30"
  ],
  "concept": "구조체는 여러 값을 하나로 묶은 자료형이다. 여기서는 숫자 qty와 함수 포인터 calc를 묶었다. 함수 포인터는 함수의 위치를 담는 변수로, p->calc(값) 처럼 쓰면 담겨 있는 함수가 불린다. 포인터에 ++ 를 하면 배열의 다음 칸을, -- 를 하면 앞 칸을 가리킨다. q = p 는 p가 그때 가리키던 위치를 q에 복사할 뿐이라, 그 뒤에 p를 옮겨도 q는 움직이지 않는다.",
  "steps": [
   {
    "line": 13,
    "state": "p → box[0]",
    "explain": "배열 이름은 첫 칸의 위치다."
   },
   {
    "line": 16,
    "state": "p → box[2]",
    "explain": "++ 를 두 번 해서 두 칸 뒤로 갔다."
   },
   {
    "line": 17,
    "state": "p → box[2], q → box[2]",
    "explain": "p가 지금 가리키는 위치를 q에 복사한다."
   },
   {
    "line": 18,
    "state": "p → box[1], q → box[2]",
    "explain": "p만 한 칸 앞으로 돌아간다. q는 그대로다."
   },
   {
    "line": 19,
    "state": "box[1].qty = plus3(7) = 10",
    "explain": "box[1]에 담긴 함수는 plus3이다."
   },
   {
    "line": 20,
    "state": "box[2].qty = twice(10) = 20",
    "explain": "함수는 q쪽(box[2])의 twice, 넣는 값은 p쪽(box[1])의 qty인 10이다. box[2]에 있던 5는 쓰이지 않는다."
   },
   {
    "line": 21,
    "state": "출력: 4 10 20",
    "explain": "box[0]은 한 번도 바뀌지 않았다."
   },
   {
    "line": 22,
    "state": "twice(20) - 10 = 30 / 출력: 4 10 20 / 30",
    "explain": "q->calc(q->qty)는 40이고 p->qty는 10이다. 계산만 하고 저장하지 않으므로 box[2].qty는 20 그대로다."
   }
  ],
  "focus": [
   17,
   18,
   20
  ],
  "trap": "q = p 뒤에 p-- 를 해도 q는 따라 움직이지 않는다. q도 box[1]을 가리킨다고 보면 20행에서 box[1]을 다시 고치게 되어 답이 달라진다. 또 20행에서 부르는 함수는 q쪽 것이고 넣는 값은 p쪽 것이다.",
  "order": 30,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "C32",
  "topic": "c-struct",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "구조체 배열과 16진수 비트 AND",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\ntypedef struct {\n    char *id;\n    int code[2];\n} Box;\n\nint mask(int v) {\n    return v & 0x3C;\n}\n\nint total(Box *b) {\n    int t = 0;\n    for (int i = 0; i < 2; i++)\n        t += mask(b->code[i]);\n    return t;\n}\n\nint main() {\n    Box list[2] = {{\"A1\", {0x5A, 0x27}}, {\"B2\", {0xFF, 0x13}}};\n    int r = 0;\n    for (int i = 0; i < 2; i++)\n        r += total(&list[i]);\n    printf(\"%d\", r);\n    return 0;\n}",
  "answer": [
   "136"
  ],
  "concept": "구조체는 여러 값을 하나로 묶은 자료형이다. typedef 는 자료형에 새 이름을 붙이는 말로, 여기서는 struct { } 로 묶은 자료형을 Box 라는 이름으로 쓸 수 있게 한다. &list[i] 는 i번째 구조체의 위치이고, 그 위치를 받은 포인터 b로 b->code[i] 처럼 안의 값을 읽는다. 0x 로 시작하는 수는 16진수다. 16진수 한 자리는 2진수 네 자리와 같다(예: 0x3C = 0011 1100). & 는 두 수를 2진수로 놓고 같은 자리가 둘 다 1일 때만 1을 남기는 비트 AND 연산이다. 한쪽 수의 1인 자리만 통과시키는 거름망처럼 쓰인다.",
  "steps": [
   {
    "line": 9,
    "state": "0x3C = 0011 1100",
    "explain": "가운데 네 자리(32, 16, 8, 4의 자리)만 통과시킨다."
   },
   {
    "line": 15,
    "state": "0x5A = 0101 1010 → 0001 1000 = 24",
    "explain": "16과 8의 자리만 남는다."
   },
   {
    "line": 15,
    "state": "0x27 = 0010 0111 → 0010 0100 = 36",
    "explain": "32와 4의 자리만 남는다. A1의 합은 24 + 36 = 60."
   },
   {
    "line": 15,
    "state": "0xFF = 1111 1111 → 0011 1100 = 60",
    "explain": "모든 자리가 1이므로 0x3C가 그대로 남는다."
   },
   {
    "line": 15,
    "state": "0x13 = 0001 0011 → 0001 0000 = 16",
    "explain": "16의 자리만 남는다. B2의 합은 60 + 16 = 76."
   },
   {
    "line": 23,
    "state": "r = 60 + 76 = 136",
    "explain": "두 구조체의 합을 더한다."
   },
   {
    "line": 24,
    "state": "출력: 136",
    "explain": "%d 이므로 10진수로 출력한다."
   }
  ],
  "focus": [
   9,
   24
  ],
  "trap": "16진수를 그대로 더하거나 10진수로만 바꿔서 더하면 틀린다. 값마다 2진수로 바꿔 0x3C와 자리별로 AND를 한 뒤에 더해야 한다. 출력은 %d 이므로 16진수 88이 아니라 10진수 136이다.",
  "order": 103,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "C36",
  "topic": "c-struct",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "연결을 다시 쓴 연결 리스트",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Stop {\n    int no;\n    struct Stop *next;\n};\n\nint main() {\n    struct Stop x = {4, NULL};\n    struct Stop y = {7, NULL};\n    struct Stop z = {9, NULL};\n\n    x.next = &y; y.next = &z; z.next = NULL;\n    y.next = &x; x.next = &z;\n\n    struct Stop *cur = &y;\n    printf(\"%d %d %d\", cur->no, cur->next->no, cur->next->next->no);\n    return 0;\n}",
  "answer": [
   "7 4 9"
  ],
  "concept": "연결 리스트는 각 칸(노드)이 값과 '다음 칸의 위치'를 함께 가지고 줄줄이 이어진 자료 구조다. 여기서 next가 다음 칸의 위치를 담는 포인터다. &y 는 y가 있는 위치다. next에 새 위치를 대입하면 전에 있던 연결은 지워지고 새 연결만 남는다. cur->next->no 는 cur이 가리키는 칸의 다음 칸에 있는 no 값이다. NULL은 '가리키는 곳이 없음'을 뜻하며 리스트의 끝을 나타낸다.",
  "steps": [
   {
    "line": 11,
    "state": "x(4), y(7), z(9) / next는 모두 NULL",
    "explain": "서로 이어지지 않은 칸 세 개를 만든다."
   },
   {
    "line": 13,
    "state": "x → y → z → NULL",
    "explain": "첫 번째 연결이다."
   },
   {
    "line": 14,
    "state": "y.next = x, x.next = z",
    "explain": "두 칸의 next를 새 값으로 덮어쓴다. z.next는 손대지 않아 NULL 그대로다."
   },
   {
    "line": 14,
    "state": "y → x → z → NULL",
    "explain": "덮어쓴 뒤의 연결이다. 13번째 줄의 연결은 남아 있지 않다."
   },
   {
    "line": 16,
    "state": "cur → y",
    "explain": "y에서 출발한다."
   },
   {
    "line": 17,
    "state": "cur->no = 7, cur->next->no = 4, cur->next->next->no = 9",
    "explain": "y, y의 다음인 x, x의 다음인 z의 값이다."
   },
   {
    "line": 17,
    "state": "출력: 7 4 9",
    "explain": "공백으로 띄워 출력한다."
   }
  ],
  "focus": [
   14,
   16
  ],
  "trap": "변수를 만든 순서(x, y, z)나 13번째 줄의 첫 연결대로 4 7 9 라고 쓰면 틀린다. 14번째 줄이 next를 덮어썼으므로 마지막 연결 y → x → z 를 따라가야 한다. 출발점도 x가 아니라 cur이 가리키는 y다. 답은 공백으로 띄워 쓴다.",
  "order": 122,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "C39",
  "topic": "c-struct",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "구조체 배열과 문자열의 중간부터 출력하기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Tag {\n    int n;\n    const char *s;\n};\n\nint main() {\n    struct Tag box[] = {{2, \"MOON\"}, {3, \"STAR\"}, {1, \"SUN\"}};\n    struct Tag *p = box + 2;\n    p--;\n    printf(\"%s\", p->s + (p->n - 1));\n    return 0;\n}",
  "answer": [
   "AR"
  ],
  "concept": "구조체는 여러 값을 한 묶음으로 다루는 자료형이다. 포인터는 값이 있는 위치를 담는 변수다. 구조체 배열의 이름 box는 첫 칸의 위치이고, box + 2 는 두 칸 뒤인 box[2]의 위치다. p-- 는 포인터를 한 칸 앞으로 옮긴다. p->n 은 p가 가리키는 구조체의 n이다. 문자열을 가리키는 포인터에 정수를 더하면 그만큼 뒤의 글자를 가리킨다. %s 는 가리키는 글자부터 문자열 끝까지 출력한다.",
  "steps": [
   {
    "line": 9,
    "state": "box[0] = {2, \"MOON\"}, box[1] = {3, \"STAR\"}, box[2] = {1, \"SUN\"}",
    "explain": "구조체 세 개짜리 배열을 만든다."
   },
   {
    "line": 10,
    "state": "p → box[2]",
    "explain": "box + 2 는 box[2]의 위치다."
   },
   {
    "line": 11,
    "state": "p → box[1]",
    "explain": "한 칸 앞으로 옮겼다. 이제 p->n 은 3, p->s 는 \"STAR\"다."
   },
   {
    "line": 12,
    "state": "p->n - 1 = 2",
    "explain": "괄호 안을 먼저 계산한다."
   },
   {
    "line": 12,
    "state": "p->s + 2 → \"STAR\"의 2번 글자 'A'",
    "explain": "글자 번호는 0부터 센다. S(0), T(1), A(2), R(3)."
   },
   {
    "line": 12,
    "state": "출력: AR",
    "explain": "%s 는 A부터 문자열 끝까지 출력한다."
   }
  ],
  "focus": [
   11,
   12
  ],
  "trap": "p는 box[2]에서 한 칸 앞으로 옮겨져 box[1]을 가리킨다. SUN으로 계산하면 틀린다. 그리고 %s 는 한 글자가 아니라 그 위치부터 끝까지 출력하므로 A가 아니라 AR이다. p->s + 2 는 문자열에 숫자를 이어 붙이는 것이 아니라 시작 위치를 두 글자 뒤로 옮기는 것이다.",
  "order": 140,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "C46",
  "topic": "c-struct",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "구조체 포인터로 값 바꾸기와 %.2f",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\ntypedef struct {\n    int id;\n    double point;\n} Card;\ndouble grow(double rate, int times) {\n    double r = 1.0;\n    for (int i = 0; i < times; i++)\n        r *= rate;\n    return r;\n}\n\nvoid use(Card *c, double *amt) {\n    if (*amt > 0 && *amt < c->point)\n        c->point = c->point - *amt;\n    else\n        c->point = c->point + *amt;\n}\n\nvoid bonus(Card *c) {\n    c->point = c->point * grow(1.5, 2);\n}\n\nint main() {\n    Card my = {3104, 800.0};\n    double amt = 900.0;\n    use(&my, &amt);\n    bonus(&my);\n    printf(\"%d and %.2f\", my.id, my.point);\n}",
  "answer": [
   "3104 and 3825.00"
  ],
  "concept": "구조체는 여러 값을 한 묶음으로 다루는 자료형이다. typedef 는 자료형에 새 이름을 붙이는 말로, 여기서는 struct { } 로 묶은 자료형을 Card 라는 이름으로 쓸 수 있게 한다. 함수에 &my 처럼 위치를 넘기면 함수 안에서 원래 구조체를 직접 바꿀 수 있다. 포인터(위치를 담는 변수) c로 구조체 안의 값을 쓸 때는 c->point 처럼 화살표를 쓴다. *amt 는 amt가 가리키는 곳의 값이다. && 는 양쪽 조건이 모두 참일 때만 참이다. %.2f 는 실수를 소수 둘째 자리까지 출력하는 서식이다.",
  "steps": [
   {
    "line": 25,
    "state": "my.id = 3104, my.point = 800.0",
    "explain": "구조체의 값을 순서대로 넣는다."
   },
   {
    "line": 14,
    "state": "*amt = 900.0 → 900 > 0 참, 900 < 800 거짓 → 전체 거짓",
    "explain": "두 조건 중 하나가 거짓이므로 else로 간다."
   },
   {
    "line": 17,
    "state": "my.point = 800.0 + 900.0 = 1700.0",
    "explain": "빼지 않고 더한다. c가 my의 위치이므로 my가 바뀐다."
   },
   {
    "line": 9,
    "state": "grow(1.5, 2): r = 1.0 → 1.5 → 2.25",
    "explain": "1.5를 두 번 곱한다."
   },
   {
    "line": 21,
    "state": "my.point = 1700.0 × 2.25 = 3825.0",
    "explain": "바뀐 point에 2.25를 곱한다."
   },
   {
    "line": 29,
    "state": "출력: 3104 and 3825.00",
    "explain": "%d 자리에 id, %.2f 자리에 point가 소수 둘째 자리까지 들어간다."
   }
  ],
  "focus": [
   14,
   21,
   29
  ],
  "trap": "쓰려는 값 900이 가진 값 800보다 커서 if 조건이 거짓이다. 그래서 800 - 900이 아니라 800 + 900 = 1700이 된다. grow(1.5, 2)는 1.5 × 2 = 3이 아니라 1.5 × 1.5 = 2.25다. 마지막에 %.2f 이므로 3825가 아니라 3825.00으로 적고, 가운데 and와 공백도 그대로 써야 한다.",
  "order": 162,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "C13",
  "topic": "c-pointer",
  "lang": "C",
  "level": 1,
  "kind": "output",
  "title": "값 전달과 주소 전달",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nvoid f(int a, int *b) {\n    a = a + 10;\n    *b = *b + a;\n}\n\nint main() {\n    int x = 3, y = 4;\n    f(x, &y);\n    f(y, &x);\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
  "answer": [
   "30 17"
  ],
  "concept": "함수에 값을 넘기면 복사본이 전달되어 원래 변수는 바뀌지 않는다. &y 처럼 위치(주소)를 넘기면 함수 안에서 *b 로 원래 변수를 직접 바꿀 수 있다. * 는 '그 위치에 있는 값'이라는 뜻이다.",
  "steps": [
   {
    "line": 9,
    "state": "x=3, y=4",
    "explain": "두 변수를 만든다."
   },
   {
    "line": 4,
    "state": "f(x, &y): a=13",
    "explain": "a는 x의 복사본이다. x는 3 그대로다."
   },
   {
    "line": 5,
    "state": "y=17",
    "explain": "b는 y의 위치이므로 *b 는 y다. 4 + 13 = 17."
   },
   {
    "line": 4,
    "state": "f(y, &x): a=27",
    "explain": "이번에는 y의 값 17이 복사되어 a가 27이 된다."
   },
   {
    "line": 5,
    "state": "x=30",
    "explain": "b는 x의 위치다. 3 + 27 = 30."
   },
   {
    "line": 12,
    "state": "출력: 30 17",
    "explain": "x와 y를 출력한다."
   }
  ],
  "focus": [
   4,
   11
  ],
  "trap": "두 번째 호출에서는 인수의 순서가 바뀐다. a에는 이미 17로 바뀐 y가 들어간다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C14",
  "topic": "c-pointer",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "포인터와 배열",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {10, 20, 30, 40, 50};\n    int *p = a + 1;\n    int x = *p++;\n    int y = *(p + 2);\n    *p += 5;\n    printf(\"%d %d %d %d\", x, y, a[1], a[2]);\n    return 0;\n}",
  "answer": [
   "20 50 20 35"
  ],
  "concept": "배열 이름에 숫자를 더하면 그만큼 뒤 칸의 위치가 된다. *p++ 는 p가 가리키는 값을 먼저 꺼낸 다음 p를 한 칸 뒤로 옮긴다.",
  "steps": [
   {
    "line": 5,
    "state": "p → a[1]",
    "explain": "a + 1 은 두 번째 칸의 위치다."
   },
   {
    "line": 6,
    "state": "x=20, p → a[2]",
    "explain": "지금 가리키는 값 20을 x에 넣고, 그 다음 p가 한 칸 뒤로 간다."
   },
   {
    "line": 7,
    "state": "y=50",
    "explain": "p + 2 는 a[4]다. p 자체는 움직이지 않는다."
   },
   {
    "line": 8,
    "state": "a[2]=35",
    "explain": "p가 가리키는 a[2]에 5를 더한다."
   },
   {
    "line": 9,
    "state": "출력: 20 50 20 35",
    "explain": "a[1]은 바뀐 적이 없어 20이다."
   }
  ],
  "focus": [
   6,
   8
  ],
  "trap": "*p++ 는 값을 1 늘리는 것이 아니라 포인터를 옮긴다. 그래서 a[1]은 21이 되지 않는다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C15",
  "topic": "c-pointer",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "문자열과 널 문자",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[] = \"information\";\n    char *p = s + 2;\n    int n = 0;\n    for (int i = 0; s[i] != '\\0'; i++) {\n        if (s[i] == 'n' || s[i] == 'o')\n            n++;\n    }\n    p[3] = '\\0';\n    printf(\"%d %s %d\", n, p, (int)strlen(s));\n    return 0;\n}",
  "answer": [
   "4 for 5"
  ],
  "concept": "C의 문자열은 글자 배열이고, 끝에는 '\\0'(널 문자)이 들어 있다. 문자열을 출력하거나 길이를 잴 때는 처음 만나는 널 문자에서 멈춘다.",
  "steps": [
   {
    "line": 5,
    "state": "s = i n f o r m a t i o n",
    "explain": "s[0]='i', s[1]='n', s[2]='f' ... 모두 11글자다."
   },
   {
    "line": 6,
    "state": "p → s[2]",
    "explain": "p에서 보면 문자열은 formation 이다."
   },
   {
    "line": 10,
    "state": "n=4",
    "explain": "n은 s[1], s[10]에, o는 s[3], s[9]에 있다."
   },
   {
    "line": 12,
    "state": "s = i n f o r \\0 ...",
    "explain": "p[3]은 s[5]다. m 자리에 널 문자를 넣어 문자열을 끊는다."
   },
   {
    "line": 13,
    "state": "출력: 4 for 5",
    "explain": "p부터 읽으면 for, s의 길이는 infor 5글자다."
   }
  ],
  "focus": [
   6,
   12
  ],
  "trap": "p[3]은 s[3]이 아니라 s[5]다. p가 이미 2칸 뒤에서 시작하기 때문이다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C18",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "구조체 안의 함수 포인터",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\n\nstruct Op {\n    int (*fn)(int, int);\n    int k;\n};\n\nint main() {\n    struct Op ops[3] = {{add, 2}, {mul, 3}, {add, 4}};\n    struct Op *p = ops, *q = ops + 2;\n    int r = 1;\n    while (p <= q) {\n        r = p->fn(r, q->k);\n        p++;\n        if (r > 10)\n            q--;\n    }\n    printf(\"%d %d\", r, (int)(q - ops));\n    return 0;\n}",
  "answer": [
   "20 1"
  ],
  "concept": "함수 포인터는 함수의 위치를 담는 변수다. int (*fn)(int, int) 는 'int 두 개를 받아 int를 돌려주는 함수'를 가리킨다. p->fn(...) 은 p가 가리키는 칸에 들어 있는 함수를 부른다. 같은 배열을 가리키는 두 포인터를 빼면 칸 수 차이가 나온다.",
  "steps": [
   {
    "line": 12,
    "state": "ops[0]={add,2}, ops[1]={mul,3}, ops[2]={add,4}",
    "explain": "칸마다 함수 하나와 숫자 하나가 들어 있다."
   },
   {
    "line": 13,
    "state": "p → ops[0], q → ops[2]",
    "explain": "p는 앞에서, q는 뒤에서 시작한다."
   },
   {
    "line": 16,
    "state": "r=5",
    "explain": "p의 함수는 add, q의 숫자는 4다. add(1, 4) = 5."
   },
   {
    "line": 17,
    "state": "p → ops[1]",
    "explain": "5 > 10 은 거짓이라 q는 그대로다."
   },
   {
    "line": 16,
    "state": "r=20",
    "explain": "p의 함수는 mul, q의 숫자는 여전히 4다. mul(5, 4) = 20."
   },
   {
    "line": 19,
    "state": "p → ops[2], q → ops[1]",
    "explain": "20 > 10 이 참이라 q가 한 칸 앞으로 간다. 이제 p <= q 가 거짓이다."
   },
   {
    "line": 21,
    "state": "출력: 20 1",
    "explain": "q - ops 는 q가 가리키는 칸 번호 1이다."
   }
  ],
  "focus": [
   16
  ],
  "trap": "함수는 p 쪽에서, 숫자는 q 쪽에서 가져온다. 같은 칸의 fn과 k를 짝지어 add(1, 2)로 계산하면 틀린다.",
  "order": 4,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C19",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "이중 포인터",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nvoid move(int **pp, int n) {\n    *pp = *pp + n;\n    **pp += 10;\n}\n\nvoid fake(int *p, int n) {\n    p = p + n;\n    *p += 100;\n}\n\nint main() {\n    int a[5] = {1, 2, 3, 4, 5};\n    int *p = a;\n    move(&p, 2);\n    fake(p, 1);\n    move(&p, 1);\n    printf(\"%d %d %d %d\", *p, a[2], a[3], (int)(p - a));\n    return 0;\n}",
  "answer": [
   "114 13 114 3"
  ],
  "concept": "이중 포인터(int **)는 포인터 변수의 위치를 가리킨다. 포인터의 위치 &p 를 넘기면 함수가 main의 p 자체를 옮길 수 있다. 포인터를 그냥 넘기면 복사본만 옮겨져 main의 p는 그대로다. 다만 복사본이 가리키는 배열 칸의 값은 바꿀 수 있다.",
  "steps": [
   {
    "line": 15,
    "state": "p → a[0]",
    "explain": "p는 배열의 첫 칸을 가리킨다."
   },
   {
    "line": 4,
    "state": "move(&p, 2): p → a[2]",
    "explain": "*pp 는 main의 p다. p가 두 칸 뒤로 간다."
   },
   {
    "line": 5,
    "state": "a[2]=13",
    "explain": "**pp 는 p가 가리키는 값이다. 3 + 10."
   },
   {
    "line": 10,
    "state": "fake(p, 1): a[3]=104",
    "explain": "복사본 포인터가 a[3]으로 가서 100을 더한다. main의 p는 여전히 a[2]다."
   },
   {
    "line": 5,
    "state": "move(&p, 1): p → a[3], a[3]=114",
    "explain": "main의 p가 a[3]으로 가고, 104에 10을 더한다."
   },
   {
    "line": 19,
    "state": "출력: 114 13 114 3",
    "explain": "*p 와 a[3]은 같은 칸이고, p - a 는 칸 번호 3이다."
   }
  ],
  "focus": [
   9,
   10
  ],
  "trap": "fake는 p를 옮기지 못하지만 a[3]의 값은 바꾼다. '값 전달이니 아무것도 안 바뀐다'고 보면 a[3]을 14로 잘못 계산한다.",
  "order": 5,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C21",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "배열 표기와 포인터 표기로 구한 평균",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\ndouble avg_arr(int a[], int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[i];\n    return (double)s / n;\n}\n\ndouble avg_ptr(int *p, int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += *(p + i);\n    return (double)s / n;\n}\n\nint main() {\n    int d[4] = {7, 2, 9, 5};\n    double r = avg_arr(d, 4) + avg_ptr(d, 4);\n    printf(\"%.2f\", r);\n    return 0;\n}",
  "answer": [
   "11.50"
  ],
  "concept": "포인터는 값이 있는 위치를 담는 변수다. 배열을 함수에 넘기면 첫 칸의 위치가 넘어간다. 그래서 매개변수를 int a[] 로 쓰든 int *p 로 쓰든 같은 배열을 본다. a[i] 와 *(p + i) 는 둘 다 'i번째 칸의 값'이다. (double)s 는 정수 s를 실수로 바꿔 나눗셈에서 소수점 아래가 버려지지 않게 한다. %.2f 는 실수를 소수 둘째 자리까지 출력하는 서식이다.",
  "steps": [
   {
    "line": 18,
    "state": "d = {7, 2, 9, 5}",
    "explain": "네 칸짜리 배열을 만든다."
   },
   {
    "line": 6,
    "state": "avg_arr: s = 7 + 2 + 9 + 5 = 23",
    "explain": "a[i] 로 네 칸을 차례로 더한다."
   },
   {
    "line": 7,
    "state": "avg_arr 반환값: 23.0 / 4 = 5.75",
    "explain": "s를 실수로 바꾼 뒤 나누므로 소수점 아래가 남는다."
   },
   {
    "line": 13,
    "state": "avg_ptr: s = 23",
    "explain": "*(p + i) 는 p에서 i칸 뒤의 값이다. a[i] 와 같은 값을 더한다."
   },
   {
    "line": 14,
    "state": "avg_ptr 반환값: 5.75",
    "explain": "같은 배열, 같은 계산이므로 결과도 같다."
   },
   {
    "line": 19,
    "state": "r = 5.75 + 5.75 = 11.5",
    "explain": "두 평균을 더한다."
   },
   {
    "line": 20,
    "state": "출력: 11.50",
    "explain": "%.2f 이므로 소수 둘째 자리까지 채워 쓴다."
   }
  ],
  "focus": [
   19,
   20
  ],
  "trap": "두 함수는 쓰는 방법만 다르고 같은 평균 5.75를 돌려준다. 그래서 답은 5.75가 아니라 두 배인 11.5다. 또 %.2f 는 둘째 자리까지 꼭 쓰므로 11.5가 아니라 11.50으로 적어야 한다.",
  "order": 10,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-1",
  "verified": "auto"
 },
 {
  "id": "C24",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "값 전달과 주소 전달",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nvoid addTen(int v) {\n    v = v + 10;\n}\n\nvoid doubleIt(int *p) {\n    *p = *p * 2;\n}\n\nvoid shift(int *arr, int n) {\n    *(arr + n) = *arr + *(arr + n);\n}\n\nint main() {\n    int x = 7, y = 7;\n    int d[4] = {3, 5, 8, 2};\n    addTen(x);\n    doubleIt(&y);\n    shift(d, 2);\n    shift(d + 1, 2);\n    printf(\"1: %d\\n\", x);\n    printf(\"2: %d\\n\", y);\n    printf(\"3: %d\\n\", *(d + 2));\n    printf(\"4: %d\\n\", d[3] + *d);\n    return 0;\n}",
  "answer": [
   "1: 7\n2: 14\n3: 11\n4: 10"
  ],
  "concept": "함수에 변수의 값을 넘기면(값 전달) 함수는 복사본을 받는다. 복사본을 바꿔도 원래 변수는 그대로다. 변수의 주소를 넘기면(주소 전달) 함수가 *p 로 원래 변수를 직접 바꾼다. 포인터는 주소를 담는 변수이고, *p 는 그 주소에 있는 값이다. 배열 이름을 넘기면 첫 칸의 주소가 넘어간다. *(arr + n) 은 arr이 가리키는 칸에서 n칸 뒤의 값이다.",
  "steps": [
   {
    "line": 18,
    "state": "x=7 (함수 안의 v만 17)",
    "explain": "v는 x의 복사본이다. v가 17이 되어도 함수가 끝나면 사라지고 x는 7이다."
   },
   {
    "line": 19,
    "state": "y=14",
    "explain": "y의 주소를 넘겼다. *p 는 y 자체이므로 y가 두 배가 된다."
   },
   {
    "line": 20,
    "state": "arr → d[0], d = {3, 5, 11, 2}",
    "explain": "*arr 은 d[0]=3, *(arr + 2) 는 d[2]=8 이다. d[2]에 3 + 8 = 11을 넣는다."
   },
   {
    "line": 21,
    "state": "arr → d[1], d = {3, 5, 11, 7}",
    "explain": "d + 1 은 d[1]의 주소다. *arr 은 d[1]=5, *(arr + 2) 는 d[3]=2 이다. d[3]에 5 + 2 = 7을 넣는다."
   },
   {
    "line": 24,
    "state": "*(d + 2) = d[2] = 11",
    "explain": "d에서 2칸 뒤의 값이다."
   },
   {
    "line": 25,
    "state": "출력: 1: 7 / 2: 14 / 3: 11 / 4: 10",
    "explain": "d[3] + *d 는 7 + 3 = 10 이다. 네 줄이 출력된다."
   }
  ],
  "focus": [
   3,
   18,
   21
  ],
  "trap": "addTen은 값을 받았으므로 x를 바꾸지 못한다. 1번을 17로 쓰면 틀린다. 함수 이름이나 하는 일이 아니라 매개변수에 * 가 있는지, 호출할 때 & 를 붙였는지를 본다. 두 번째 shift는 d + 1 에서 시작하므로 2칸 뒤가 d[2]가 아니라 d[3]이다.",
  "order": 21,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-2",
  "verified": "auto"
 },
 {
  "id": "C28",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "이중 포인터와 누적",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Acc {\n    int sum;\n    int times;\n};\n\nint put(struct Acc **pp, int n) {\n    (*pp)->sum += n;\n    (*pp)->times++;\n    return (*pp)->sum * (*pp)->times;\n}\n\nint main() {\n    struct Acc box = {10, 0};\n    struct Acc *p = &box;\n    struct Acc **pp = &p;\n    int (*fp)(struct Acc **, int) = put;\n    int r;\n    r = fp(pp, 5);\n    r = fp(pp, 7);\n    printf(\"%d %d\", r, box.sum);\n    return 0;\n}",
  "answer": [
   "44 22"
  ],
  "concept": "포인터는 변수의 위치를 담는 변수다. 이중 포인터는 '포인터 변수의 위치'를 담는 변수다. pp가 p를 가리키고 p가 box를 가리키면 *pp 는 p이고, (*pp)->sum 은 box.sum 이다. 함수 포인터는 함수의 위치를 담는 변수로, fp(…) 라고 쓰면 담겨 있는 함수 put이 불린다. 위치를 넘겨받은 함수가 값을 고치면 원본 box가 바뀐다.",
  "steps": [
   {
    "line": 17,
    "state": "pp → p → box{sum=10, times=0}",
    "explain": "두 번 따라가면 box에 닿는다."
   },
   {
    "line": 18,
    "state": "fp → put",
    "explain": "fp를 부르면 put이 실행된다."
   },
   {
    "line": 20,
    "state": "box{sum=15, times=1}, r=15",
    "explain": "10+5=15, 15*1=15. 원본 box가 바뀌었다."
   },
   {
    "line": 9,
    "state": "두 번째 호출: sum = 15 + 7 = 22",
    "explain": "처음 값 10이 아니라 바뀐 15에 더한다."
   },
   {
    "line": 11,
    "state": "times=2, 돌려주는 값 22 * 2 = 44",
    "explain": "times도 원본에 쌓여 2가 된다."
   },
   {
    "line": 21,
    "state": "r=44",
    "explain": "앞에서 넣은 15는 덮어써진다."
   },
   {
    "line": 22,
    "state": "출력: 44 22",
    "explain": "r과 box.sum을 출력한다."
   }
  ],
  "focus": [
   20,
   21
  ],
  "trap": "함수를 두 번 불렀고, 두 번 모두 같은 box를 고친다. 두 번째 호출을 10+7=17 에서 시작하면 틀린다. r에는 마지막(두 번째) 호출의 결과만 남는다.",
  "order": 32,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "C30",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "malloc으로 만든 2차원 배열 채우기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid fill(int **g, int *src, int r, int c) {\n    for (int i = 0; i < r * c; i++)\n        g[(i / c + 1) % r][(i + 2) % c] = src[i];\n}\n\nint main() {\n    int r = 2, c = 3, total = 0;\n    int src[] = {4, 9, 1, 6, 3, 8};\n    int **g = (int **)malloc(sizeof(int *) * r);\n    for (int i = 0; i < r; i++)\n        g[i] = (int *)malloc(sizeof(int) * c);\n    fill(g, src, r, c);\n    for (int i = 0; i < r; i++) {\n        for (int j = 0; j < c; j++) {\n            int k = i * c + j;\n            if (k % 2 == 0) total += g[i][j];\n            else total -= g[i][j];\n        }\n    }\n    printf(\"%d\", total);\n    return 0;\n}",
  "answer": [
   "-11"
  ],
  "concept": "malloc은 프로그램이 실행되는 도중에 필요한 크기만큼 기억 공간을 빌려 오는 함수다. 포인터는 값이 있는 위치를 담는 변수이고, int ** 는 'int 포인터의 위치'를 담는 이중 포인터다. 먼저 줄 수만큼 포인터 칸을 빌리고, 각 칸에 한 줄 분량의 int 칸을 빌려 이으면 g[줄][칸] 처럼 2차원 배열로 쓸 수 있다. % 는 나눈 나머지를 구하는 연산이라, 번호가 끝을 넘으면 다시 0부터 돌게 만들 때 쓴다.",
  "steps": [
   {
    "line": 12,
    "state": "g: 포인터 2칸",
    "explain": "줄 2개를 가리킬 포인터 칸을 빌린다."
   },
   {
    "line": 14,
    "state": "g[0], g[1]: 각각 int 3칸",
    "explain": "줄마다 3칸을 빌려 2줄 3칸짜리 표가 된다."
   },
   {
    "line": 6,
    "state": "i = 0, 1, 2 → 줄 (0 + 1) % 2 = 1, 칸 2, 0, 1 → g[1] = {9, 1, 4}",
    "explain": "i / c 는 정수 나눗셈이라 i가 0~2일 때 0이다. 칸 번호는 (i + 2) % 3 이라 2, 0, 1 순서다."
   },
   {
    "line": 6,
    "state": "i = 3, 4, 5 → 줄 (1 + 1) % 2 = 0, 칸 2, 0, 1 → g[0] = {3, 8, 6}",
    "explain": "뒤쪽 세 값 6, 3, 8이 0번 줄에 들어간다."
   },
   {
    "line": 18,
    "state": "k: g[0]은 0, 1, 2 / g[1]은 3, 4, 5",
    "explain": "표의 칸에 왼쪽 위부터 차례로 붙인 번호다."
   },
   {
    "line": 19,
    "state": "+3 -8 +6 -9 +1 -4",
    "explain": "k가 짝수면 더하고 홀수면 뺀다."
   },
   {
    "line": 23,
    "state": "출력: -11",
    "explain": "3 - 8 + 6 - 9 + 1 - 4 = -11"
   }
  ],
  "focus": [
   6
  ],
  "trap": "src의 값이 앞에서부터 차례로 들어가지 않는다. 앞의 세 값은 1번 줄에, 뒤의 세 값은 0번 줄에 들어가고 칸도 두 칸씩 밀려 들어간다. 표를 먼저 정확히 그린 뒤에 더하고 빼야 한다. 답이 음수인 것도 빠뜨리지 않는다.",
  "order": 101,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "C35",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "이중 포인터로 구조체 배열 바꾸기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\ntypedef struct {\n    int r;\n    int c;\n} Pos;\n\nint main() {\n    Pos g[3] = {{2, 7}, {4, 1}, {9, 3}};\n    Pos *p = g;\n    Pos **pp = &p;\n\n    (*pp)[0] = (*pp)[2];\n    (*pp)++;\n    (*pp)->c += 5;\n\n    printf(\"%d %d %d\", g[0].r, g[0].c + g[1].c, p->r);\n    return 0;\n}",
  "answer": [
   "9 9 4"
  ],
  "concept": "포인터는 값이 있는 위치를 담는 변수다. 이중 포인터는 '포인터 변수의 위치'를 담는 변수로, 선언할 때 * 를 두 개 쓴다. pp가 p의 위치를 담고 있으면 *pp 는 p 그 자체다. 그래서 (*pp)[0] 은 p[0], 곧 g[0] 이다. 구조체는 여러 값을 하나로 묶은 자료형이고, 묶인 값 하나하나를 멤버라고 한다. typedef 는 자료형에 새 이름을 붙이는 말로, 여기서는 struct { } 로 묶은 자료형을 Pos 라는 이름으로 쓸 수 있게 한다. 구조체끼리 = 로 대입하면 멤버가 모두 복사된다. (*pp)++ 는 p를 다음 칸으로 옮긴다. 포인터->멤버 는 포인터가 가리키는 구조체의 멤버를 뜻한다.",
  "steps": [
   {
    "line": 9,
    "state": "g[0] = {2, 7}, g[1] = {4, 1}, g[2] = {9, 3}",
    "explain": "구조체 세 개짜리 배열을 만든다."
   },
   {
    "line": 11,
    "state": "p → g[0], pp → p",
    "explain": "p는 배열의 첫 칸을, pp는 변수 p를 가리킨다."
   },
   {
    "line": 13,
    "state": "g[0] = {9, 3}",
    "explain": "(*pp)[0] 은 g[0], (*pp)[2] 는 g[2] 다. g[2]의 두 멤버가 g[0]으로 복사된다."
   },
   {
    "line": 14,
    "state": "p → g[1]",
    "explain": "*pp 는 p이므로 p가 한 칸 뒤로 옮겨진다. pp는 그대로 p를 가리킨다."
   },
   {
    "line": 15,
    "state": "g[1] = {4, 6}",
    "explain": "(*pp)->c 는 p가 가리키는 g[1]의 c다. 1에 5를 더한다."
   },
   {
    "line": 17,
    "state": "g[0].r = 9, g[0].c + g[1].c = 3 + 6 = 9, p->r = 4",
    "explain": "p는 g[1]을 가리키므로 p->r 은 4다."
   },
   {
    "line": 17,
    "state": "출력: 9 9 4",
    "explain": "세 값을 공백으로 띄워 출력한다."
   }
  ],
  "focus": [
   13,
   14,
   15
  ],
  "trap": "(*pp)++ 가 옮기는 것은 pp가 아니라 p다. 그 뒤의 (*pp)->c 는 g[0]이 아니라 g[1]의 c를 바꾼다. 또 13번째 줄은 두 칸을 맞바꾸는 것이 아니라 복사다. g[2]는 {9, 3} 그대로이고 g[0]만 {9, 3}으로 바뀐다.",
  "order": 121,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "C40",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "문자열 길이를 세어 뒤쪽 글자 꺼내기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    char w[] = \"KEYBOARD\";\n    int n = 0;\n    while (w[n] != '\\0')\n        n++;\n    printf(\"%c%c\", w[n - 3], w[n / 2]);\n    return 0;\n}",
  "answer": [
   "AO"
  ],
  "concept": "C에서 문자열은 글자를 한 칸에 하나씩 넣은 배열이다. 마지막 글자 뒤에는 문자열의 끝을 알리는 널 문자('\\0')가 자동으로 들어간다. 칸 번호(인덱스)는 0부터 센다. 그래서 널 문자가 나올 때까지 센 수 n이 문자열의 길이이고, 마지막 글자는 w[n - 1] 이다. %c 는 글자 하나를 출력하는 서식이다.",
  "steps": [
   {
    "line": 4,
    "state": "w: K(0) E(1) Y(2) B(3) O(4) A(5) R(6) D(7) \\0(8)",
    "explain": "여덟 글자 뒤에 널 문자가 붙는다."
   },
   {
    "line": 6,
    "state": "n = 0, 1, 2, ... 로 늘어남",
    "explain": "w[n] 이 널 문자가 아닌 동안 n을 1씩 늘린다."
   },
   {
    "line": 7,
    "state": "n = 8",
    "explain": "w[8] 이 널 문자라 반복이 끝난다. 8은 문자열의 길이다."
   },
   {
    "line": 8,
    "state": "w[n - 3] = w[5] = 'A'",
    "explain": "뒤에서 세 번째 글자다."
   },
   {
    "line": 8,
    "state": "w[n / 2] = w[4] = 'O'",
    "explain": "8 / 2 = 4 이다."
   },
   {
    "line": 8,
    "state": "출력: AO",
    "explain": "두 글자를 붙여 출력한다."
   }
  ],
  "focus": [
   6,
   8
  ],
  "trap": "반복이 끝났을 때 n은 마지막 글자 D의 번호 7이 아니라 널 문자의 번호 8이다. 그래서 w[n - 3] 은 w[4] 가 아니라 w[5] 다. 칸 번호를 1부터 세면 한 칸씩 밀려 틀린다.",
  "order": 141,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "C45",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "두 포인터로 문자열 뒤집고 홀수 번째 칸 출력",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n#include <string.h>\n\nvoid flip(char *s) {\n    char *lo = s;\n    char *hi = s + strlen(s) - 1;\n    while (lo < hi) {\n        char t = *lo;\n        *lo = *hi;\n        *hi = t;\n        lo++;\n        hi--;\n    }\n}\n\nint main() {\n    char word[50] = \"KEYBOARDS\";\n    flip(word);\n    int n = strlen(word);\n    for (int i = 1; i < n; i += 2)\n        printf(\"%c\", word[i]);\n    return 0;\n}",
  "answer": [
   "DABE"
  ],
  "concept": "포인터는 값이 있는 위치를 담는 변수다. strlen은 문자열의 글자 수를 돌려준다. 배열 크기 50이 아니라 실제 글자 수다. lo는 첫 글자의 위치, hi는 마지막 글자의 위치(s + 글자 수 - 1)에서 시작한다. *lo 는 lo가 가리키는 칸의 글자다. 두 칸의 글자를 맞바꾼 뒤 lo는 한 칸 뒤로, hi는 한 칸 앞으로 옮기기를 둘이 만날 때까지 되풀이하면 문자열이 뒤집힌다.",
  "steps": [
   {
    "line": 17,
    "state": "word = \"KEYBOARDS\" (9글자)",
    "explain": "50칸 배열에 9글자를 넣는다."
   },
   {
    "line": 6,
    "state": "lo → word[0] 'K', hi → word[8] 'S'",
    "explain": "글자 수가 9이므로 마지막 글자는 8번 칸이다."
   },
   {
    "line": 10,
    "state": "K↔S, E↔D, Y↔R, B↔A 를 차례로 바꿈",
    "explain": "한 번 바꿀 때마다 lo는 뒤로, hi는 앞으로 한 칸 옮긴다."
   },
   {
    "line": 7,
    "state": "lo와 hi가 모두 word[4] 'O' → lo < hi 거짓",
    "explain": "글자 수가 홀수라 가운데 글자 O는 그대로 남고 반복이 끝난다."
   },
   {
    "line": 18,
    "state": "word = \"SDRAOBYEK\"",
    "explain": "함수가 원래 배열을 직접 바꿨으므로 main의 word가 뒤집혀 있다."
   },
   {
    "line": 20,
    "state": "i = 1, 3, 5, 7 → D, A, B, E",
    "explain": "1번 칸부터 두 칸씩 건너뛴다. 칸 번호는 0부터 센다."
   },
   {
    "line": 21,
    "state": "출력: DABE",
    "explain": "네 글자가 붙어서 출력된다."
   }
  ],
  "focus": [
   18,
   20
  ],
  "trap": "i가 0이 아니라 1에서 시작한다. 칸 번호는 0부터 세므로 1번 칸은 둘째 글자다. 그래서 SROYK가 아니라 DABE다. 또 뒤집기 전의 문자열 KEYBOARDS에서 고르면 EBAD가 되어 틀린다. flip은 위치를 받아 원래 배열을 직접 바꾼다.",
  "order": 161,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "C47",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "글자 종류마다 다르게 밀어 바꾸기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint is_up(char c) { return c >= 'A' && c <= 'Z'; }\nint is_low(char c) { return c >= 'a' && c <= 'z'; }\nint is_num(char c) { return c >= '0' && c <= '9'; }\n\nvoid shift(char *p) {\n    while (*p != '\\0') {\n        if (is_up(*p))\n            printf(\"%c\", (*p - 'A' + 4) % 26 + 'A');\n        else if (is_low(*p))\n            printf(\"%c\", (*p - 'a' + 7) % 26 + 'a');\n        else if (is_num(*p))\n            printf(\"%c\", (*p - '0' + 6) % 10 + '0');\n        else\n            printf(\"%c\", *p);\n        p++;\n    }\n}\n\nint main() {\n    char *msg = \"Yo 2 x7\";\n    shift(msg);\n    return 0;\n}",
  "answer": [
   "Cv 8 e3"
  ],
  "concept": "C에서 글자는 숫자(문자 코드)로 저장되고, A~Z, a~z, 0~9는 각각 코드가 1씩 이어져 있다. 그래서 *p - 'A' 는 그 글자가 A에서 몇 번째인지(A는 0, B는 1, …, Z는 25)를 준다. 여기에 수를 더하고 % 26(26으로 나눈 나머지)을 하면 Z를 넘어갔을 때 다시 A쪽으로 돌아온다. 마지막에 'A'를 더하면 다시 글자가 된다. 숫자는 10가지이므로 % 10을 쓴다. 문자열 끝에는 '\\0'(끝을 알리는 글자)이 있어 거기서 반복을 멈춘다.",
  "steps": [
   {
    "line": 22,
    "state": "msg = \"Yo 2 x7\"",
    "explain": "p는 첫 글자 Y의 위치에서 시작한다."
   },
   {
    "line": 10,
    "state": "'Y': 24번째 → (24 + 4) % 26 = 2 → 'C'",
    "explain": "대문자는 4칸 민다. Z를 넘어가 A, B, C로 돌아온다."
   },
   {
    "line": 12,
    "state": "'o': 14번째 → (14 + 7) % 26 = 21 → 'v'",
    "explain": "소문자는 7칸 민다."
   },
   {
    "line": 16,
    "state": "' ' → 그대로 ' '",
    "explain": "공백은 세 종류 어디에도 들지 않아 그대로 출력된다."
   },
   {
    "line": 14,
    "state": "'2': (2 + 6) % 10 = 8 → '8'",
    "explain": "숫자는 6을 더하고 10으로 나눈 나머지를 쓴다."
   },
   {
    "line": 12,
    "state": "'x': 23번째 → (23 + 7) % 26 = 4 → 'e'",
    "explain": "z를 넘어가 a쪽으로 돌아온다."
   },
   {
    "line": 14,
    "state": "'7': (7 + 6) % 10 = 3 → '3'",
    "explain": "13에서 일의 자리만 남는다."
   },
   {
    "line": 23,
    "state": "출력: Cv 8 e3",
    "explain": "공백 두 개도 그대로 나온다."
   }
  ],
  "focus": [
   10,
   12,
   14
  ],
  "trap": "대문자, 소문자, 숫자마다 미는 칸 수가 다르다(4, 7, 6). 끝을 넘어가면 처음으로 돌아오는 것을 잊지 않는다. Y에서 4칸은 C이고, 7 + 6은 13이 아니라 3이다. 공백도 출력되므로 답에 공백을 빼고 Cv8e3으로 쓰면 틀린다.",
  "order": 163,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "C49",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "문자열을 덮어쓴 뒤 남는 길이",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nvoid put(char *to, char *from) {\n    while (*from) {\n        *to = *from;\n        to++;\n        from++;\n    }\n    *to = '\\0';\n}\n\nint main() {\n    char *w = \"moon\";\n    char buf[40] = \"satellite\";\n    int total = 0;\n    put(buf, w);\n    for (int k = 0; buf[k] != '\\0'; k++) {\n        total += k * 2;\n    }\n    printf(\"%d\", total);\n    return 0;\n}",
  "answer": [
   "12"
  ],
  "concept": "C의 문자열은 글자들이 차례로 놓이고 맨 끝에 '\\0'(널 문자, 문자열이 끝났다는 표시)이 붙은 것이다. 포인터는 값이 있는 위치를 담는 변수이고, *to 는 to가 가리키는 칸의 값이다. to++ 는 다음 칸을 가리키게 한다. while (*from) 은 from이 가리키는 글자가 '\\0'이 아닌 동안 반복한다. 문자열을 읽는 쪽은 처음 만나는 '\\0'에서 멈추므로, 그 뒤에 남아 있는 글자는 없는 것으로 친다.",
  "steps": [
   {
    "line": 14,
    "state": "w → \"moon\" (4글자), buf = \"satellite\" (9글자)",
    "explain": "buf는 40칸짜리 배열이고 앞의 9칸에 글자가 들어 있다."
   },
   {
    "line": 16,
    "state": "to → buf[0], from → 'm'",
    "explain": "to는 buf의 첫 칸을, from은 \"moon\"의 첫 글자를 가리킨다."
   },
   {
    "line": 5,
    "state": "buf: m o o n l l i t e",
    "explain": "한 글자씩 옮겨 적는다. 네 번 반복하면 앞의 네 칸이 moon으로 바뀐다."
   },
   {
    "line": 9,
    "state": "buf[4] = '\\0' → buf = \"moon\"",
    "explain": "다섯째 칸에 끝 표시를 넣는다. 뒤의 l, i, t, e는 남아 있지만 문자열에 속하지 않는다."
   },
   {
    "line": 17,
    "state": "k = 0, 1, 2, 3 에서만 반복",
    "explain": "buf[4]가 '\\0'이라 k가 4일 때 멈춘다."
   },
   {
    "line": 18,
    "state": "total = 0 + 2 + 4 + 6 = 12",
    "explain": "글자가 아니라 칸 번호 k의 두 배를 더한다."
   },
   {
    "line": 20,
    "state": "출력: 12",
    "explain": "total을 출력한다."
   }
  ],
  "focus": [
   9,
   18
  ],
  "trap": "buf에 원래 9글자가 있었다고 k를 8까지 돌리면 틀린다. put이 다섯째 칸에 '\\0'을 넣었으므로 buf는 4글자짜리 \"moon\"이다. 또 더하는 값은 글자가 아니라 칸 번호의 두 배다.",
  "order": 180,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "C50",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "포인터 배열로 2차원 배열 읽기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint main() {\n    int g[3][4] = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24};\n    int *row[2] = {g[2], g[0]};\n    int r = row[0][3] + *(row[1] + 2) - **row;\n    printf(\"%d\", r);\n    return 0;\n}",
  "answer": [
   "12"
  ],
  "concept": "2차원 배열 g[3][4] 는 4칸짜리 줄이 3개 있는 표다. 값을 한 줄로 늘어놓고 초기화하면 앞에서부터 4개씩 한 줄을 채운다. g[2] 는 셋째 줄의 첫 칸 위치다. 포인터 배열은 위치를 여러 개 담는 배열이다. row[0][3] 은 row[0]이 가리키는 줄의 3번 칸이고, *(row[1] + 2) 는 row[1]이 가리키는 줄에서 2칸 뒤의 값이다. *row 는 row[0]과 같으므로 **row 는 row[0]이 가리키는 줄의 첫 칸 값이다.",
  "steps": [
   {
    "line": 4,
    "state": "g[0] = {2, 4, 6, 8}, g[1] = {10, 12, 14, 16}, g[2] = {18, 20, 22, 24}",
    "explain": "12개의 값이 4개씩 세 줄에 차례로 들어간다."
   },
   {
    "line": 5,
    "state": "row[0] → g[2], row[1] → g[0]",
    "explain": "순서가 뒤바뀌어 있다. row[0]이 마지막 줄을, row[1]이 첫 줄을 가리킨다."
   },
   {
    "line": 6,
    "state": "row[0][3] = g[2][3] = 24",
    "explain": "마지막 줄의 3번 칸이다. 칸 번호는 0부터 센다."
   },
   {
    "line": 6,
    "state": "*(row[1] + 2) = g[0][2] = 6",
    "explain": "첫 줄에서 2칸 뒤의 값이다."
   },
   {
    "line": 6,
    "state": "**row = *row[0] = g[2][0] = 18",
    "explain": "row[0]이 가리키는 줄의 첫 칸이다."
   },
   {
    "line": 6,
    "state": "r = 24 + 6 - 18 = 12",
    "explain": "앞의 둘을 더하고 마지막 값을 뺀다."
   },
   {
    "line": 7,
    "state": "출력: 12",
    "explain": "r을 출력한다."
   }
  ],
  "focus": [
   5,
   6
  ],
  "trap": "row[0]이 g[0]을 가리킨다고 생각하면 틀린다. 중괄호 안의 순서대로 row[0]은 g[2], row[1]은 g[0]이다. **row 도 g의 맨 첫 값 2가 아니라 g[2][0]인 18이다.",
  "order": 181,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "C51",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "값만 넘긴 교환 함수와 switch",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nvoid change(int x, int y) {\n    int t = x;\n    x = y;\n    y = t;\n}\n\nint main() {\n    int p = 7;\n    int q = 30;\n    change(p, q);\n    switch (p) {\n    case 30:\n        q -= 5;\n    case 7:\n        q += 4;\n    case 3:\n        q += 10;\n        break;\n    default:\n        q = 0;\n    }\n    printf(\"%d\", q - p);\n    return 0;\n}",
  "answer": [
   "37"
  ],
  "concept": "함수에 변수를 넘기면 값이 복사되어 매개변수(함수가 값을 받는 변수)에 들어간다. 함수 안에서 매개변수를 바꿔도 원래 변수는 바뀌지 않는다. 원래 변수를 바꾸려면 값이 아니라 위치(포인터)를 넘겨야 한다. switch는 괄호 안의 값과 같은 case로 건너뛰어 거기서부터 아래로 실행한다. break를 만나야 switch를 빠져나오고, break가 없으면 다음 case의 문장도 이어서 실행한다.",
  "steps": [
   {
    "line": 11,
    "state": "p = 7, q = 30",
    "explain": "두 변수를 만든다."
   },
   {
    "line": 12,
    "state": "change 안: x = 7, y = 30 (복사본)",
    "explain": "p와 q의 값이 x와 y에 복사된다."
   },
   {
    "line": 6,
    "state": "change 안: x = 30, y = 7 / main: p = 7, q = 30",
    "explain": "복사본끼리만 바뀐다. 함수가 끝나면 x와 y는 사라진다."
   },
   {
    "line": 13,
    "state": "p = 7 → case 7 로 이동",
    "explain": "p는 그대로 7이다. case 30은 건너뛴다."
   },
   {
    "line": 17,
    "state": "q = 34",
    "explain": "case 7의 문장이다. break가 없어 아래로 계속 간다."
   },
   {
    "line": 19,
    "state": "q = 44",
    "explain": "case 3의 문장도 실행한 뒤 break로 빠져나온다. default는 실행하지 않는다."
   },
   {
    "line": 24,
    "state": "q - p = 44 - 7 = 37 → 출력: 37",
    "explain": "q에서 p를 뺀 값을 출력한다."
   }
  ],
  "focus": [
   12,
   16,
   18
  ],
  "trap": "change가 p와 q를 바꿨다고 보고 case 30부터 시작하면 틀린다. 값만 넘겼으므로 p는 7 그대로다. 또 case 7에서 멈추지 않는다. break가 없어서 case 3의 q += 10 까지 실행한다.",
  "order": 182,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "C56",
  "topic": "c-pointer",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "이중 포인터로 배열 값 고치기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nvoid turn(int **q, int n) {\n    for (int i = 0; i < n; i++)\n        *(*q + i) = (*(*q + i) * 2 + i) % n;\n}\n\nint main() {\n    int d[] = {2, 7, 1, 9, 4};\n    int *p = d;\n    int **pp = &p;\n    turn(pp, 5);\n    printf(\"%d %d\", d[0] + d[2], d[3]);\n    return 0;\n}",
  "answer": [
   "8 1"
  ],
  "concept": "포인터는 값이 있는 위치를 담는 변수다. 이중 포인터(int **)는 '포인터 변수의 위치'를 담는 변수다. 여기서 p는 배열 d의 첫 칸을 가리키고, pp(함수 안에서는 q)는 p를 가리킨다. *q 는 p와 같으므로 d의 첫 칸의 위치이고, *q + i 는 거기서 i칸 뒤의 위치, *(*q + i) 는 그 칸의 값으로 d[i] 와 같다. 함수가 배열의 위치를 받아 고치므로 main의 d가 바뀐다. % 는 나눈 나머지를 구한다.",
  "steps": [
   {
    "line": 11,
    "state": "d = {2, 7, 1, 9, 4}, p → d[0], pp → p",
    "explain": "pp는 p를 가리키고, p는 배열의 첫 칸을 가리킨다."
   },
   {
    "line": 5,
    "state": "i=0: (2×2+0) % 5 = 4 → d[0] = 4",
    "explain": "*(*q + 0) 은 d[0] 이다."
   },
   {
    "line": 5,
    "state": "i=1: (7×2+1) % 5 = 0 → d[1] = 0",
    "explain": "15를 5로 나눈 나머지는 0이다."
   },
   {
    "line": 5,
    "state": "i=2: (1×2+2) % 5 = 4 → d[2] = 4",
    "explain": "4는 5보다 작아 그대로 남는다."
   },
   {
    "line": 5,
    "state": "i=3: (9×2+3) % 5 = 1 → d[3] = 1",
    "explain": "21을 5로 나눈 나머지는 1이다."
   },
   {
    "line": 5,
    "state": "i=4: (4×2+4) % 5 = 2 → d = {4, 0, 4, 1, 2}",
    "explain": "12를 5로 나눈 나머지는 2다."
   },
   {
    "line": 13,
    "state": "d[0] + d[2] = 8, d[3] = 1 → 출력: 8 1",
    "explain": "함수에서 고친 값이 main의 배열에 그대로 남아 있다."
   }
  ],
  "focus": [
   5
  ],
  "trap": "*(*q + i) 를 '첫 칸의 값에 i를 더한 것'으로 읽으면 틀린다. 괄호 안에서 위치를 i칸 옮긴 다음 그 칸의 값을 꺼낸다. 계산 순서도 조심한다. 값에 먼저 2를 곱하고, i를 더하고, 마지막에 5로 나눈 나머지를 구한다.",
  "order": 202,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "C16",
  "topic": "c-ds",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "연결 리스트 따라가기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Node {\n    int v;\n    struct Node *next;\n};\n\nint main() {\n    struct Node a = {3, NULL}, b = {5, NULL}, c = {8, NULL};\n    a.next = &c;\n    c.next = &b;\n    struct Node *p = &a;\n    int s = 0;\n    while (p != NULL) {\n        s = s * 2 + p->v;\n        p = p->next;\n    }\n    printf(\"%d\", s);\n    return 0;\n}",
  "answer": [
   "33"
  ],
  "concept": "연결 리스트는 각 칸(노드)이 값과 함께 '다음 칸의 위치'를 가지고 있는 자료구조다. 다음 칸이 없으면 NULL을 넣는다. 변수를 만든 순서가 아니라 next가 가리키는 순서로 따라간다.",
  "steps": [
   {
    "line": 9,
    "state": "a(3), b(5), c(8)",
    "explain": "세 노드 모두 next는 NULL이다."
   },
   {
    "line": 11,
    "state": "a → c → b",
    "explain": "a 다음은 c, c 다음은 b다. b의 next는 NULL로 남는다."
   },
   {
    "line": 15,
    "state": "p=a: s=3",
    "explain": "0 * 2 + 3."
   },
   {
    "line": 15,
    "state": "p=c: s=14",
    "explain": "3 * 2 + 8."
   },
   {
    "line": 15,
    "state": "p=b: s=33",
    "explain": "14 * 2 + 5. 그 뒤 p는 NULL이 되어 반복이 끝난다."
   },
   {
    "line": 18,
    "state": "출력: 33",
    "explain": "s를 출력한다."
   }
  ],
  "focus": [
   10,
   11,
   15
  ],
  "trap": "방문 순서는 a, b, c가 아니라 a, c, b다. 순서를 틀리면 30이 나온다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C17",
  "topic": "c-ds",
  "lang": "C",
  "level": 2,
  "kind": "output",
  "title": "배열로 만든 스택",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nint st[10];\nint top = -1;\n\nvoid push(int x) { st[++top] = x; }\nint pop() { return st[top--]; }\n\nint main() {\n    push(4);\n    push(7);\n    push(2);\n    int a = pop();\n    push(a + pop());\n    push(1);\n    int b = pop();\n    printf(\"%d %d %d\", a, b, pop());\n    return 0;\n}",
  "answer": [
   "2 1 9"
  ],
  "concept": "스택은 나중에 넣은 것을 먼저 꺼내는 자료구조다. 넣는 것을 push, 꺼내는 것을 pop이라 한다. top은 맨 위 칸의 번호다. ++top 은 먼저 1을 늘린 뒤 쓰고, top-- 는 먼저 쓴 뒤 1을 줄인다.",
  "steps": [
   {
    "line": 12,
    "state": "스택: 4 7 2",
    "explain": "오른쪽이 맨 위다."
   },
   {
    "line": 13,
    "state": "a=2, 스택: 4 7",
    "explain": "맨 위의 2를 꺼낸다."
   },
   {
    "line": 14,
    "state": "스택: 4 9",
    "explain": "7을 꺼내 2 + 7 = 9를 다시 넣는다."
   },
   {
    "line": 15,
    "state": "스택: 4 9 1",
    "explain": "1을 넣는다."
   },
   {
    "line": 16,
    "state": "b=1, 스택: 4 9",
    "explain": "방금 넣은 1을 꺼낸다."
   },
   {
    "line": 17,
    "state": "출력: 2 1 9",
    "explain": "마지막 pop은 9를 꺼낸다."
   }
  ],
  "focus": [
   14
  ],
  "trap": "pop을 한 값은 스택에서 사라진다. 14행에서 7이 빠진 뒤 9가 들어간다는 점을 놓치면 마지막 값이 달라진다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C20",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "이진 트리 순회와 카운터",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Node {\n    int v;\n    struct Node *l, *r;\n};\n\nint cnt = 0, pick = 0;\n\nvoid visit(struct Node *n) {\n    if (n == NULL)\n        return;\n    visit(n->l);\n    cnt++;\n    if (cnt == 3)\n        pick = n->v;\n    visit(n->r);\n}\n\nint main() {\n    struct Node d = {4, NULL, NULL}, e = {9, NULL, NULL};\n    struct Node b = {6, &d, NULL}, c = {8, NULL, &e};\n    struct Node a = {7, &b, &c};\n    visit(&a);\n    printf(\"%d %d\", pick, cnt);\n    return 0;\n}",
  "answer": [
   "7 5"
  ],
  "concept": "이진 트리는 각 노드가 왼쪽 자식과 오른쪽 자식을 최대 하나씩 가지는 자료구조다. 이 함수는 왼쪽을 모두 돈 다음 자기 자신을 세고, 그 다음 오른쪽을 돈다. 이런 순서를 중위 순회라고 한다. 함수 밖에서 선언한 cnt는 모든 호출이 함께 쓴다.",
  "steps": [
   {
    "line": 23,
    "state": "a(7): 왼쪽 b(6), 오른쪽 c(8) / b의 왼쪽 d(4) / c의 오른쪽 e(9)",
    "explain": "트리 모양을 먼저 그린다."
   },
   {
    "line": 13,
    "state": "visit(a) → visit(b) → visit(d)",
    "explain": "왼쪽으로 끝까지 내려간다."
   },
   {
    "line": 14,
    "state": "d(4): cnt=1",
    "explain": "d의 왼쪽은 NULL이라 바로 돌아오고, d를 센다."
   },
   {
    "line": 14,
    "state": "b(6): cnt=2",
    "explain": "d가 끝나 b로 돌아와 b를 센다. b의 오른쪽은 NULL이다."
   },
   {
    "line": 16,
    "state": "a(7): cnt=3, pick=7",
    "explain": "세 번째로 센 노드가 a다."
   },
   {
    "line": 14,
    "state": "c(8): cnt=4, e(9): cnt=5",
    "explain": "c의 왼쪽은 NULL이라 c를 먼저 세고, 그 다음 e를 센다."
   },
   {
    "line": 25,
    "state": "출력: 7 5",
    "explain": "세 번째 노드의 값과 전체 노드 수를 출력한다."
   }
  ],
  "focus": [
   13,
   14
  ],
  "trap": "세는 순서는 a, b, d 가 아니라 d, b, a, c, e 다. cnt++ 가 왼쪽 호출 뒤에 있기 때문이다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "C23",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "후위 순회에서 네 번째로 센 노드",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Node {\n    int key;\n    struct Node *left, *right;\n};\n\nint seq = 0, found = 0;\n\nvoid walk(struct Node *t) {\n    if (t == NULL)\n        return;\n    walk(t->left);\n    walk(t->right);\n    if (++seq == 4)\n        found = t->key;\n}\n\nint main() {\n    struct Node n1 = {12, NULL, NULL}, n2 = {35, NULL, NULL}, n3 = {27, NULL, NULL};\n    struct Node n4 = {18, &n1, &n2}, n5 = {41, NULL, &n3};\n    struct Node root = {50, &n4, &n5};\n    walk(&root);\n    printf(\"%d %d\", found, seq);\n    return 0;\n}",
  "answer": [
   "27 6"
  ],
  "concept": "구조체는 여러 값을 하나로 묶은 자료형이고, 포인터는 값이 있는 위치를 담는 변수다. 트리는 한 칸(노드) 아래에 자식 노드가 가지처럼 달린 자료구조다. 구조체 안에 자기와 같은 구조체를 가리키는 포인터 left, right를 두면 노드끼리 이어 트리를 만들 수 있다. NULL은 가리키는 곳이 없다는 표시로, 그쪽에 자식이 없다는 뜻이다. 이 함수는 왼쪽 자식과 오른쪽 자식을 모두 돈 다음에야 자기 자신을 센다. 이런 순서를 후위 순회라고 한다. 함수 밖에서 선언한 seq는 모든 호출이 함께 쓰는 전역 변수다. ++seq 는 먼저 1을 늘리고, 늘어난 값으로 비교한다.",
  "steps": [
   {
    "line": 22,
    "state": "root(50): 왼쪽 n4(18), 오른쪽 n5(41) / n4: 왼쪽 n1(12), 오른쪽 n2(35) / n5: 오른쪽 n3(27)",
    "explain": "트리 모양을 먼저 그린다. n5의 왼쪽은 NULL이다."
   },
   {
    "line": 13,
    "state": "walk(root) → walk(n4) → walk(n1)",
    "explain": "자기를 세기 전에 왼쪽으로 끝까지 내려간다."
   },
   {
    "line": 15,
    "state": "n1(12): seq=1",
    "explain": "n1의 두 자식은 NULL이라 바로 돌아오고, n1을 센다. 1은 4가 아니다."
   },
   {
    "line": 15,
    "state": "n2(35): seq=2",
    "explain": "n4로 돌아와 오른쪽 n2로 간다. n4는 아직 세지 않는다."
   },
   {
    "line": 15,
    "state": "n4(18): seq=3",
    "explain": "두 자식이 모두 끝났으니 이제 n4를 센다."
   },
   {
    "line": 14,
    "state": "walk(root)의 오른쪽 → walk(n5) → walk(n3)",
    "explain": "root도 아직 세지 않고 오른쪽 n5로 간다. n5의 왼쪽은 NULL이라 n3으로 간다."
   },
   {
    "line": 16,
    "state": "n3(27): seq=4, found=27",
    "explain": "seq를 먼저 늘려 4가 되었고, 4와 같으므로 이 노드의 값을 저장한다."
   },
   {
    "line": 15,
    "state": "n5(41): seq=5, root(50): seq=6",
    "explain": "n5를 세고, 마지막으로 root를 센다."
   },
   {
    "line": 24,
    "state": "출력: 27 6",
    "explain": "네 번째로 센 노드의 값과 전체 노드 수를 출력한다."
   }
  ],
  "focus": [
   14,
   15
  ],
  "trap": "세는 순서는 12, 35, 18, 27, 41, 50 이다. 세는 줄이 두 자식 호출보다 뒤에 있어서, 맨 위의 root가 가장 마지막에 세어진다. 위에서부터 50, 18, 12, 35 로 세면 35라고 틀린다. ++seq 는 늘린 뒤에 비교하므로 seq가 3일 때 들어온 노드가 네 번째다.",
  "order": 20,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-2",
  "verified": "auto"
 },
 {
  "id": "C27",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "트리 전위 순회의 세 번째 노드",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Node {\n    char name;\n    struct Node *left, *right;\n};\n\nint seq = 0;\n\nvoid walk(struct Node *t) {\n    if (t == NULL)\n        return;\n    seq++;\n    if (seq == 3)\n        printf(\"%c\", t->name);\n    walk(t->left);\n    walk(t->right);\n}\n\nint main() {\n    struct Node g = {'G', NULL, NULL}, k = {'K', NULL, NULL};\n    struct Node m = {'M', NULL, &g}, r = {'R', &k, NULL};\n    struct Node t = {'T', &m, &r};\n    walk(&t);\n    return 0;\n}",
  "answer": [
   "G"
  ],
  "concept": "트리는 한 노드에서 자식 노드로 가지를 뻗는 자료구조이고, 노드는 값과 자식의 위치를 묶은 한 덩어리다. 이 함수는 자기 자신을 먼저 세고, 그 다음 왼쪽 자식, 마지막에 오른쪽 자식으로 간다. 이런 순서를 전위 순회라고 한다. 자기 안에서 자기를 다시 부르는 함수를 재귀 함수라 한다. 함수 밖에서 선언한 seq는 모든 호출이 함께 쓴다.",
  "steps": [
   {
    "line": 23,
    "state": "T: 왼쪽 M, 오른쪽 R / M: 오른쪽 G / R: 왼쪽 K",
    "explain": "트리 모양을 먼저 그린다. M은 왼쪽 자식이 없고, R은 오른쪽 자식이 없다."
   },
   {
    "line": 13,
    "state": "T: seq=1",
    "explain": "walk(T). 내려가기 전에 자기부터 센다."
   },
   {
    "line": 13,
    "state": "M: seq=2",
    "explain": "T의 왼쪽인 M으로 간다."
   },
   {
    "line": 12,
    "state": "M의 왼쪽은 NULL: seq=2 그대로",
    "explain": "NULL이면 세기 전에 돌아온다."
   },
   {
    "line": 15,
    "state": "G: seq=3, G 출력",
    "explain": "M의 오른쪽인 G가 세 번째다."
   },
   {
    "line": 17,
    "state": "R: seq=4, K: seq=5",
    "explain": "T의 왼쪽이 모두 끝난 뒤에야 오른쪽 R로 가고, 이어서 R의 왼쪽 K로 간다."
   },
   {
    "line": 24,
    "state": "출력: G",
    "explain": "seq가 3일 때만 출력하므로 한 글자만 나온다."
   }
  ],
  "focus": [
   13,
   14
  ],
  "trap": "방문 순서는 T, M, G, R, K 다. 위에서부터 층별로 T, M, R 로 세면 R이 되어 틀린다. seq++ 가 두 재귀 호출보다 앞에 있으니 자기를 먼저 센다. M의 왼쪽처럼 NULL인 자리는 12행에서 바로 돌아가므로 세지 않는다.",
  "order": 31,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "C31",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "연결 리스트에서 노드를 맨 앞으로 옮기기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {\n    char ch;\n    struct Node *next;\n} Node;\n\nNode *push(Node *head, char ch) {\n    Node *n = (Node *)malloc(sizeof(Node));\n    n->ch = ch;\n    n->next = head;\n    return n;\n}\nNode *pull(Node *head, char ch) {\n    Node *prev = NULL, *cur = head;\n    for (; cur != NULL && cur->ch != ch; cur = cur->next)\n        prev = cur;\n    if (cur == NULL || prev == NULL) return head;\n    prev->next = cur->next;\n    cur->next = head;\n    return cur;\n}\nint main() {\n    Node *head = NULL;\n    for (char c = 'a'; c <= 'e'; c++) head = push(head, c);\n    head = pull(head, 'b');\n    head = pull(head, 'd');\n    for (Node *p = head; p != NULL; p = p->next) printf(\"%c\", p->ch);\n    return 0;\n}",
  "answer": [
   "dbeca"
  ],
  "concept": "연결 리스트는 값과 '다음 칸의 위치'를 함께 담은 칸(노드)들을 줄줄이 이은 자료구조다. typedef 는 자료형에 새 이름을 붙이는 말로, 여기서는 struct Node 로 묶은 자료형을 Node 라는 짧은 이름으로 쓸 수 있게 한다. malloc(크기) 는 프로그램이 실행되는 동안 그 크기만큼의 기억 공간을 새로 받아 그 위치를 돌려주는 함수다. head는 맨 앞 노드의 위치를 담는다. 새 노드의 next에 지금의 head를 넣고 그 노드를 새 head로 삼으면 맨 앞에 끼워 넣는 것이 된다. 중간의 노드를 빼려면 바로 앞 노드의 next를 그 노드의 다음 노드로 바꾸면 된다. p->ch 는 포인터(위치를 담는 변수) p가 가리키는 노드의 ch 값을 뜻한다.",
  "steps": [
   {
    "line": 11,
    "state": "a 넣음: a / b 넣음: b → a",
    "explain": "새 노드가 늘 맨 앞에 붙는다."
   },
   {
    "line": 25,
    "state": "리스트: e → d → c → b → a",
    "explain": "a부터 e까지 넣었으므로 나중에 넣은 e가 맨 앞이다."
   },
   {
    "line": 16,
    "state": "pull(head, 'b'): cur = b, prev = c",
    "explain": "앞에서부터 b를 찾는다. prev는 b 바로 앞의 노드다."
   },
   {
    "line": 19,
    "state": "e → d → c → a (b가 빠짐)",
    "explain": "c의 다음을 b의 다음인 a로 바꿔 b를 줄에서 뺀다."
   },
   {
    "line": 20,
    "state": "b → e → d → c → a",
    "explain": "b의 다음을 원래 맨 앞인 e로 잇고, b를 새 head로 돌려준다."
   },
   {
    "line": 27,
    "state": "cur = d, prev = e → d → b → e → c → a",
    "explain": "같은 방법으로 d를 빼서 맨 앞에 붙인다."
   },
   {
    "line": 28,
    "state": "출력: dbeca",
    "explain": "head부터 next를 따라가며 글자를 출력한다."
   }
  ],
  "focus": [
   11,
   19,
   20
  ],
  "trap": "넣은 순서 abcde가 아니라 거꾸로 edcba에서 시작한다. pull은 두 노드를 맞바꾸는 것이 아니라 찾은 노드 하나를 빼서 맨 앞에 붙이는 것이다. 그래서 나머지 노드의 순서는 그대로 유지된다. 두 번째 pull은 첫 번째 pull이 끝난 뒤의 리스트에서 한다.",
  "order": 102,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "C34",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "원형 큐에 넣고 꺼내기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n#define N 4\n\nstruct Ring {\n    int buf[N];\n    int head, tail;\n};\n\nvoid put(struct Ring *r, int v) {\n    r->buf[r->tail] = v;\n    r->tail = (r->tail + 1) % N;\n}\n\nint take(struct Ring *r) {\n    int v = r->buf[r->head];\n    r->head = (r->head + 1) % N;\n    return v;\n}\n\nint main() {\n    struct Ring r = {{0}, 0, 0};\n    put(&r, 5); put(&r, 8); take(&r);\n    put(&r, 2); put(&r, 7); put(&r, 9);\n    int x = take(&r);\n    int y = take(&r);\n    printf(\"%d %d %d\", x, y, r.tail);\n    return 0;\n}",
  "answer": [
   "8 2 1"
  ],
  "concept": "큐는 먼저 넣은 값이 먼저 나오는 자료 구조다. 여기서는 배열과 두 개의 번호로 만든다. tail은 다음에 넣을 칸, head는 다음에 꺼낼 칸의 번호다. 번호를 1 늘린 뒤 % N(N으로 나눈 나머지, 2번째 줄에서 N을 4로 정했다)을 하면 마지막 칸 다음에 다시 0번 칸으로 돌아간다. 이렇게 배열의 끝과 처음을 이어 쓰는 큐를 원형 큐라고 한다. 구조체는 여러 값을 하나로 묶은 자료형이고, 포인터는 값이 있는 위치를 담는 변수다. r->tail 은 포인터 r이 가리키는 구조체 안의 tail 값이라는 뜻이다. 함수에 &r(위치)을 넘겼으므로 함수 안에서 바꾼 것이 main의 r에 그대로 남는다.",
  "steps": [
   {
    "line": 21,
    "state": "buf = {0, 0, 0, 0}, head = 0, tail = 0",
    "explain": "빈 큐를 만든다."
   },
   {
    "line": 22,
    "state": "buf = {5, 8, 0, 0}, tail = 2",
    "explain": "5와 8을 0번, 1번 칸에 넣는다."
   },
   {
    "line": 22,
    "state": "head = 1 (꺼낸 값 5는 쓰지 않음)",
    "explain": "take가 5를 돌려주지만 받는 변수가 없어 버려진다. head만 1로 늘어난다."
   },
   {
    "line": 23,
    "state": "buf = {5, 8, 2, 7}, tail = (3 + 1) % 4 = 0",
    "explain": "2와 7을 2번, 3번 칸에 넣는다. tail이 끝을 넘어 0으로 돌아온다."
   },
   {
    "line": 23,
    "state": "buf = {9, 8, 2, 7}, tail = 1",
    "explain": "9는 이미 꺼낸 0번 칸에 들어간다."
   },
   {
    "line": 24,
    "state": "x = buf[1] = 8, head = 2",
    "explain": "head가 가리키는 1번 칸의 값을 꺼낸다."
   },
   {
    "line": 25,
    "state": "y = buf[2] = 2, head = 3",
    "explain": "그 다음 칸의 값을 꺼낸다."
   },
   {
    "line": 26,
    "state": "출력: 8 2 1",
    "explain": "x, y, tail을 공백으로 띄워 출력한다."
   }
  ],
  "focus": [
   11,
   22
  ],
  "trap": "처음에 넣은 5는 22번째 줄의 take에서 이미 나갔다. 돌려받은 값을 쓰지 않아도 head는 늘어난다. 그래서 x는 5가 아니라 8이다. 또 tail은 4가 되지 않는다. % 4 때문에 0으로 돌아가고, 9를 넣은 뒤에는 1이다. 9는 맨 뒤가 아니라 0번 칸에 들어간다는 점도 확인한다.",
  "order": 120,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "C37",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "앞에 끼워 넣는 연결 리스트",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Cell {\n    char ch;\n    struct Cell *link;\n};\n\nstruct Cell *build(char *s) {\n    struct Cell *top = NULL, *n;\n    while (*s) {\n        n = malloc(sizeof(struct Cell));\n        n->ch = *s++;\n        n->link = top;\n        top = n;\n    }\n    return top;\n}\n\nint main() {\n    struct Cell *cur = build(\"CODE\");\n    while (cur) {\n        putchar(cur->ch);\n        struct Cell *old = cur;\n        cur = cur->link;\n        free(old);\n    }\n    return 0;\n}",
  "answer": [
   "EDOC"
  ],
  "concept": "연결 리스트는 각 칸(노드)이 값과 '다음 칸의 위치'를 가지고 이어진 자료 구조다. malloc은 실행 중에 새 칸을 만들 자리를 얻는 함수이고, free는 그 자리를 돌려주는 함수다. *s++ 는 s가 가리키는 글자를 먼저 꺼낸 뒤 s를 다음 글자로 옮긴다. 문자열의 끝에는 값이 0인 글자가 있어서 while (*s) 는 끝에서 멈춘다. 새 칸의 link에 지금의 맨 앞(top)을 넣고 top을 새 칸으로 바꾸면, 새 칸이 항상 맨 앞에 끼워진다. putchar는 글자 하나를 출력한다.",
  "steps": [
   {
    "line": 10,
    "state": "top = NULL",
    "explain": "아직 칸이 하나도 없다."
   },
   {
    "line": 13,
    "state": "새 칸 ch = 'C', s는 'O'를 가리킴",
    "explain": "글자를 꺼낸 뒤에 s가 한 칸 옮겨진다."
   },
   {
    "line": 15,
    "state": "top: C → NULL",
    "explain": "새 칸의 link는 그때의 top(NULL)이고, top이 새 칸으로 바뀐다."
   },
   {
    "line": 15,
    "state": "top: O → C → NULL",
    "explain": "두 번째 글자 O가 C 앞에 끼워진다."
   },
   {
    "line": 15,
    "state": "top: D → O → C → NULL",
    "explain": "세 번째 글자 D가 맨 앞에 온다."
   },
   {
    "line": 15,
    "state": "top: E → D → O → C → NULL",
    "explain": "마지막 글자 E가 맨 앞에 온다. 다음 글자는 문자열의 끝이라 반복이 끝난다."
   },
   {
    "line": 23,
    "state": "E, D, O, C 순서로 출력",
    "explain": "맨 앞 칸부터 link를 따라가며 한 글자씩 출력한다. cur이 NULL이 되면 멈춘다."
   },
   {
    "line": 23,
    "state": "출력: EDOC",
    "explain": "넣은 순서와 반대로 나온다."
   }
  ],
  "focus": [
   13,
   14
  ],
  "trap": "새 칸을 뒤에 붙이는 것이 아니라 앞에 끼워 넣으므로 글자가 넣은 순서의 반대로 나온다. CODE라고 쓰면 틀린다. n->ch = *s++ 에서 ++ 는 글자를 꺼낸 다음에 적용되므로 첫 글자 C도 빠지지 않고 들어간다.",
  "order": 123,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "C41",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "연결 리스트를 따라가며 계산하고 XOR 하기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Node {\n    unsigned int v;\n    struct Node *next;\n};\n\nint main() {\n    struct Node a = {4u, NULL};\n    struct Node b = {9u, NULL};\n    struct Node c = {6u, NULL};\n    struct Node *p;\n    unsigned int acc = 1;\n    c.next = &a;\n    a.next = &b;\n    for (p = &c; p != NULL; p = p->next)\n        acc = acc * 2 + p->v;\n    acc = (acc ^ 21u) + 50;\n    printf(\"%u\", acc);\n    return 0;\n}",
  "answer": [
   "86"
  ],
  "concept": "연결 리스트는 값과 '다음 것의 위치'를 함께 담은 노드를 줄줄이 이은 자료구조다. next 에 다음 노드의 위치를 넣어 잇고, next 가 NULL(가리키는 곳 없음)이면 끝이다. p = p->next 는 다음 노드로 넘어간다는 뜻이다. unsigned int 는 0 이상의 정수만 담는 자료형이고, 4u 의 u 는 그런 수라는 표시이며 %u 로 출력한다. ^ 는 XOR 연산자로, 두 수를 2진수로 놓고 같은 자리의 숫자(비트)가 서로 다르면 1, 같으면 0으로 만든다.",
  "steps": [
   {
    "line": 11,
    "state": "a.v = 4, b.v = 9, c.v = 6, next는 모두 NULL",
    "explain": "노드 세 개를 만든다. 아직 이어져 있지 않다."
   },
   {
    "line": 15,
    "state": "c → a → b → NULL",
    "explain": "c 다음이 a, a 다음이 b다. b.next 는 NULL 그대로다."
   },
   {
    "line": 17,
    "state": "p = c: acc = 1 * 2 + 6 = 8",
    "explain": "c에서 시작한다. acc는 1에서 시작한다."
   },
   {
    "line": 17,
    "state": "p = a: acc = 8 * 2 + 4 = 20",
    "explain": "c.next 를 따라 a로 간다."
   },
   {
    "line": 17,
    "state": "p = b: acc = 20 * 2 + 9 = 49",
    "explain": "a.next 를 따라 b로 간다. 그 다음 p는 NULL이 되어 반복이 끝난다."
   },
   {
    "line": 18,
    "state": "49 = 110001, 21 = 010101 → XOR = 100100 = 36",
    "explain": "같은 자리의 비트가 다르면 1이다."
   },
   {
    "line": 18,
    "state": "acc = 36 + 50 = 86",
    "explain": "괄호 안의 XOR를 먼저 한 뒤 50을 더한다."
   },
   {
    "line": 19,
    "state": "출력: 86",
    "explain": "%u 로 출력한다."
   }
  ],
  "focus": [
   13,
   16,
   18
  ],
  "trap": "노드를 만든 순서(a, b, c)가 아니라 next 로 이은 순서(c, a, b)로 따라가야 한다. acc는 0이 아니라 1에서 시작한다. ^ 는 거듭제곱이 아니라 비트끼리 비교하는 XOR다. 49 ^ 21 을 49의 21제곱으로 생각하면 안 된다.",
  "order": 142,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "C52",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "구조체로 이은 연결 리스트 따라가기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct cell {\n    int v;\n    struct cell *next;\n};\n\nint main() {\n    struct cell x = {4, NULL};\n    struct cell y = {9, NULL};\n    struct cell z = {15, NULL};\n    struct cell *top = &z;\n    z.next = &x;\n    x.next = &y;\n    printf(\"%d\", top->next->next->v + top->next->v);\n    return 0;\n}",
  "answer": [
   "13"
  ],
  "concept": "구조체는 여러 값을 하나로 묶은 것이다. 연결 리스트는 각 칸(노드)이 값과 '다음 칸의 위치'를 함께 가지고 줄줄이 이어진 자료구조다. &z 는 z가 있는 위치다. 포인터(위치를 담는 변수)로 구조체 안의 값(멤버)을 꺼낼 때는 -> 를 쓴다. top->next 는 top이 가리키는 칸의 next, 곧 그 다음 칸이다. -> 를 한 번 쓸 때마다 한 칸씩 넘어간다. NULL은 가리키는 곳이 없다는 표시다.",
  "steps": [
   {
    "line": 11,
    "state": "x.v = 4, y.v = 9, z.v = 15, next는 모두 NULL",
    "explain": "세 칸을 만든다. 아직 서로 이어져 있지 않다."
   },
   {
    "line": 12,
    "state": "top → z",
    "explain": "시작점은 변수를 만든 순서와 상관없이 z다."
   },
   {
    "line": 13,
    "state": "z → x",
    "explain": "z의 다음 칸이 x가 된다."
   },
   {
    "line": 14,
    "state": "top → z(15) → x(4) → y(9) → NULL",
    "explain": "x의 다음 칸이 y가 된다. y의 next는 NULL 그대로다."
   },
   {
    "line": 15,
    "state": "top->next->next->v = y.v = 9",
    "explain": "top에서 두 칸 넘어가면 y다."
   },
   {
    "line": 15,
    "state": "top->next->v = x.v = 4",
    "explain": "top에서 한 칸 넘어가면 x다."
   },
   {
    "line": 15,
    "state": "9 + 4 = 13 → 출력: 13",
    "explain": "두 값을 더해 출력한다."
   }
  ],
  "focus": [
   13,
   14,
   15
  ],
  "trap": "변수를 만든 순서(x, y, z)대로 이어졌다고 생각하면 틀린다. 이어진 순서는 z → x → y다. top->next 는 y가 아니라 x이고, top->next->next 가 y다.",
  "order": 183,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "C55",
  "topic": "c-ds",
  "lang": "C",
  "level": 3,
  "kind": "output",
  "title": "연결 리스트에서 두 칸씩 값 바꾸기",
  "question": "다음 C 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "#include <stdio.h>\n\nstruct Node { int v; struct Node *next; };\n\nvoid mix(struct Node *p) {\n    while (p != NULL && p->next != NULL) {\n        int t = p->v;\n        p->v = p->next->v;\n        p->next->v = t;\n        p = p->next->next;\n    }\n}\n\nint main() {\n    struct Node a = {1, NULL}, b = {2, NULL}, c = {3, NULL};\n    struct Node d = {4, NULL}, e = {5, NULL};\n    a.next = &d; d.next = &b;\n    b.next = &e; e.next = &c;\n    mix(&a);\n    for (struct Node *q = &a; q != NULL; q = q->next)\n        printf(\"%d\", q->v);\n    return 0;\n}",
  "answer": [
   "41523"
  ],
  "concept": "연결 리스트는 값과 '다음 칸의 위치'를 함께 담은 칸(노드)을 줄줄이 이은 자료구조다. next 에 다음 노드의 위치를 넣어 잇고, 마지막 노드의 next 는 NULL(가리키는 곳 없음)이다. p->v 는 p가 가리키는 노드의 v 값이다. 노드를 읽는 순서는 변수를 만든 순서가 아니라 next 로 이은 순서다. 이 함수는 노드의 연결은 그대로 두고, 앞에서부터 두 노드씩 값만 서로 바꾼다.",
  "steps": [
   {
    "line": 15,
    "state": "a=1, b=2, c=3, d=4, e=5",
    "explain": "노드 다섯 개를 만든다. 아직 서로 이어져 있지 않다."
   },
   {
    "line": 18,
    "state": "연결 순서: a → d → b → e → c, 값 순서: 1 4 2 5 3",
    "explain": "next 로 이은 순서다. 만든 순서와 다르다."
   },
   {
    "line": 9,
    "state": "1번째: a와 d의 값 교환 → 4 1 2 5 3",
    "explain": "p는 a, p->next 는 d다."
   },
   {
    "line": 10,
    "state": "p가 두 칸 뒤인 b로 이동",
    "explain": "p->next->next 는 d의 다음인 b다."
   },
   {
    "line": 9,
    "state": "2번째: b와 e의 값 교환 → 4 1 5 2 3",
    "explain": "p는 b, p->next 는 e다."
   },
   {
    "line": 6,
    "state": "p가 c로 이동, c의 next 는 NULL → 반복 끝",
    "explain": "짝이 없는 마지막 노드는 그대로 둔다."
   },
   {
    "line": 21,
    "state": "출력: 41523",
    "explain": "a부터 next 를 따라가며 값을 붙여 출력한다."
   }
  ],
  "focus": [
   10,
   17,
   18
  ],
  "trap": "a, b, c, d, e 순서로 이어져 있다고 보면 틀린다. 17~18번 줄에서 이은 순서는 a, d, b, e, c다. 또 한 번 바꾼 뒤 한 칸이 아니라 두 칸을 건너뛰므로, 바꾼 값을 다시 옆 칸과 바꾸지 않는다. 노드가 홀수 개라 마지막 c는 바뀌지 않는다.",
  "order": 201,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "J1",
  "topic": "java-basic",
  "lang": "Java",
  "level": 1,
  "kind": "output",
  "title": "조건에 따라 나눠 더하기",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 0, b = 0;\n        for (int i = 1; i <= 10; i++) {\n            if (i % 2 == 0)\n                a += i;\n            else if (i % 3 == 0)\n                b += i;\n        }\n        System.out.print(a + \" \" + b);\n    }\n}",
  "answer": [
   "30 12"
  ],
  "concept": "if 뒤의 else if 는 앞 조건이 거짓일 때만 검사한다. 앞 조건이 참이면 뒤 조건은 보지도 않고 넘어간다.",
  "steps": [
   {
    "line": 3,
    "state": "a=0, b=0",
    "explain": "두 합계를 0으로 만든다."
   },
   {
    "line": 6,
    "state": "a=30",
    "explain": "짝수 2, 4, 6, 8, 10이 a에 더해진다."
   },
   {
    "line": 8,
    "state": "b=12",
    "explain": "짝수가 아닌 수 가운데 3의 배수인 3과 9만 b에 더해진다."
   },
   {
    "line": 10,
    "state": "출력: 30 12",
    "explain": "숫자와 문자열을 + 로 이으면 문자열이 된다."
   }
  ],
  "focus": [
   5,
   7
  ],
  "trap": "6은 3의 배수지만 짝수라서 첫 조건에서 끝난다. b에 6을 더하면 18이 되어 틀린다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J14",
  "topic": "java-basic",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "덧셈과 문자열 연결의 순서",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 3, b = 4;\n        String s = \"R\";\n        System.out.println(a + b + s + a + b);\n        System.out.println(s + (a + b) + a * b);\n        s += a + b;\n        System.out.println(s + 1);\n    }\n}",
  "answer": [
   "7R34\nR712\nR71"
  ],
  "concept": "+ 는 양쪽이 모두 숫자면 덧셈이고, 한쪽이라도 문자열이면 두 값을 이어 붙인다. 이것을 문자열 연결이라고 한다. + 가 여러 개 있으면 왼쪽부터 하나씩 계산한다. 괄호와 곱셈은 + 보다 먼저 계산한다. s += x 는 오른쪽 x를 먼저 계산한 다음 s 뒤에 붙인다.",
  "steps": [
   {
    "line": 5,
    "state": "a + b = 7",
    "explain": "맨 왼쪽은 숫자끼리라 덧셈이다."
   },
   {
    "line": 5,
    "state": "7 + \"R\" = \"7R\" → \"7R3\" → \"7R34\"",
    "explain": "문자열이 한 번 나온 뒤로는 계속 이어 붙인다. 3과 4는 더해지지 않는다."
   },
   {
    "line": 6,
    "state": "(a + b) = 7, a * b = 12",
    "explain": "괄호와 곱셈을 먼저 계산한다."
   },
   {
    "line": 6,
    "state": "\"R\" + 7 = \"R7\" → \"R7\" + 12 = \"R712\"",
    "explain": "왼쪽이 문자열이므로 이어 붙인다."
   },
   {
    "line": 7,
    "state": "s = \"R\" + 7 = \"R7\"",
    "explain": "오른쪽 a + b 를 먼저 7로 계산한 뒤 s에 붙인다."
   },
   {
    "line": 8,
    "state": "\"R7\" + 1 = \"R71\"",
    "explain": "문자열과 숫자이므로 이어 붙인다. 8이 되지 않는다."
   },
   {
    "line": 8,
    "state": "출력: 7R34 / R712 / R71",
    "explain": "세 줄이 출력된다."
   }
  ],
  "focus": [
   5,
   7
  ],
  "trap": "5행을 34R34 로 쓰면 틀린다. 문자열보다 앞에 있는 3과 4는 숫자끼리라 먼저 더해져 7이 된다. 반대로 문자열 뒤의 3과 4는 더해지지 않고 차례로 붙는다.",
  "order": 13,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-1",
  "verified": "auto"
 },
 {
  "id": "J32",
  "topic": "java-basic",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "enum의 name(), ordinal(), values()",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "enum Size { XS, S, M, XL }\n\npublic class Main {\n    public static void main(String[] args) {\n        Size a = Size.M;\n        Size b = Size.values()[a.name().length()];\n        Size c = Size.values()[b.name().length() + a.ordinal()];\n        System.out.print(b.name() + c.name() + a.ordinal());\n    }\n}",
  "answer": [
   "SXL2"
  ],
  "concept": "enum(열거형)은 정해진 이름 몇 개만 값으로 가질 수 있는 타입이다. 적은 순서대로 0부터 번호가 붙는다. name() 은 그 값의 이름을 문자열로 돌려주고, ordinal() 은 번호를 돌려준다. values() 는 모든 값을 적은 순서대로 담은 배열을 돌려주므로 values()[1] 은 두 번째 값이다. 문자열의 length() 는 글자 수다.",
  "steps": [
   {
    "line": 1,
    "state": "XS(0), S(1), M(2), XL(3)",
    "explain": "적은 순서대로 0부터 번호가 붙는다."
   },
   {
    "line": 5,
    "state": "a = M",
    "explain": "이름은 \"M\", 번호는 2다."
   },
   {
    "line": 6,
    "state": "a.name().length() = 1 → b = values()[1] = S",
    "explain": "\"M\" 은 한 글자다. 배열의 1번은 S다."
   },
   {
    "line": 7,
    "state": "b.name().length() + a.ordinal() = 1 + 2 = 3",
    "explain": "\"S\" 는 한 글자, M의 번호는 2다."
   },
   {
    "line": 7,
    "state": "c = values()[3] = XL",
    "explain": "배열의 3번은 XL이다."
   },
   {
    "line": 8,
    "state": "\"S\" + \"XL\" + 2",
    "explain": "문자열에 숫자를 + 하면 숫자가 글자로 바뀌어 뒤에 붙는다."
   },
   {
    "line": 8,
    "state": "출력: SXL2",
    "explain": "줄바꿈 없이 한 줄로 출력된다."
   }
  ],
  "focus": [
   6,
   7
  ],
  "trap": "대괄호 안의 수는 이름의 글자 수이지 a의 번호가 아니다. values()[a.name().length()] 는 values()[2] 가 아니라 values()[1] 이라 b는 M이 아니라 S다. 번호는 1이 아니라 0부터 붙으므로 M의 ordinal() 은 3이 아니라 2다.",
  "order": 146,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "J2",
  "topic": "java-static",
  "lang": "Java",
  "level": 1,
  "kind": "output",
  "title": "static 변수와 인스턴스 변수",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Counter {\n    static int total = 0;\n    int id = 0;\n\n    Counter() {\n        total++;\n        id++;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Counter a = new Counter();\n        Counter b = new Counter();\n        Counter c = new Counter();\n        System.out.print(a.id + \" \" + c.id + \" \" + Counter.total);\n    }\n}",
  "answer": [
   "1 1 3"
  ],
  "concept": "클래스는 설계도이고, new 로 만든 것을 객체라고 한다. 보통 변수(인스턴스 변수)는 객체마다 따로 있다. static 변수는 클래스에 하나만 있어 모든 객체가 함께 쓴다. 생성자는 new 를 할 때 자동으로 실행되는 부분이다.",
  "steps": [
   {
    "line": 13,
    "state": "total=1, a.id=1",
    "explain": "객체 a가 만들어지며 생성자가 실행된다."
   },
   {
    "line": 14,
    "state": "total=2, b.id=1",
    "explain": "b의 id는 새로 0에서 시작해 1이 된다. total은 이어서 늘어난다."
   },
   {
    "line": 15,
    "state": "total=3, c.id=1",
    "explain": "c도 마찬가지다."
   },
   {
    "line": 16,
    "state": "출력: 1 1 3",
    "explain": "id는 객체마다 1이고 total만 3이다."
   }
  ],
  "focus": [
   2,
   3
  ],
  "trap": "id는 객체마다 따로 있어서 1, 2, 3으로 늘지 않는다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J3",
  "topic": "java-static",
  "lang": "Java",
  "level": 2,
  "kind": "output",
  "title": "오버로딩",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static int calc(int a, int b) { return a + b; }\n    static double calc(double a, double b) { return a * b; }\n    static String calc(String a, int b) { return a + b; }\n\n    public static void main(String[] args) {\n        System.out.println(calc(3, 4));\n        System.out.println(calc(3, 4.0));\n        System.out.println(calc(\"3\", 4));\n    }\n}",
  "answer": [
   "7\n12.0\n34"
  ],
  "concept": "오버로딩은 이름이 같은 메서드를 받는 값(매개변수)의 종류나 개수를 다르게 해서 여러 개 만드는 것이다. 호출할 때 넘긴 값의 종류에 맞는 것이 골라진다.",
  "steps": [
   {
    "line": 7,
    "state": "calc(int, int) → 7",
    "explain": "두 값이 모두 정수라 더하는 메서드가 불린다."
   },
   {
    "line": 8,
    "state": "calc(double, double) → 12.0",
    "explain": "4.0은 실수다. 3이 3.0으로 바뀌어 곱하는 메서드가 불린다."
   },
   {
    "line": 9,
    "state": "calc(String, int) → \"34\"",
    "explain": "문자열에 숫자를 + 하면 이어 붙는다."
   },
   {
    "line": 9,
    "state": "출력: 7 / 12.0 / 34",
    "explain": "println은 한 줄씩 출력한다."
   }
  ],
  "focus": [
   8,
   9
  ],
  "trap": "실수는 12가 아니라 12.0으로 출력된다. 그리고 \"3\" + 4 는 7이 아니라 34다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J4",
  "topic": "java-static",
  "lang": "Java",
  "level": 2,
  "kind": "output",
  "title": "재귀 메서드",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static int f(int n) {\n        if (n < 2)\n            return n;\n        return f(n / 2) + n % 2;\n    }\n\n    public static void main(String[] args) {\n        System.out.print(f(13) + \" \" + f(8));\n    }\n}",
  "answer": [
   "3 1"
  ],
  "concept": "재귀 메서드는 자기 자신을 다시 부른다. 정수끼리 나누면 몫만 남으므로 n / 2 는 절반을 버림한 값이고, n % 2 는 n이 홀수면 1, 짝수면 0이다.",
  "steps": [
   {
    "line": 5,
    "state": "f(13) = f(6) + 1",
    "explain": "13 / 2 는 6, 13 % 2 는 1."
   },
   {
    "line": 5,
    "state": "f(6) = f(3) + 0, f(3) = f(1) + 1",
    "explain": "계속 절반으로 줄인다."
   },
   {
    "line": 4,
    "state": "f(1) = 1",
    "explain": "n < 2 이므로 n을 그대로 돌려준다."
   },
   {
    "line": 5,
    "state": "f(13) = 1 + 1 + 0 + 1 = 3",
    "explain": "거꾸로 올라오며 더한다."
   },
   {
    "line": 5,
    "state": "f(8) = f(4) + 0 = f(2) + 0 = f(1) + 0 = 1",
    "explain": "8, 4, 2는 모두 짝수다."
   },
   {
    "line": 9,
    "state": "출력: 3 1",
    "explain": "두 결과를 공백으로 이어 출력한다."
   }
  ],
  "focus": [
   3,
   4
  ],
  "trap": "종료 조건이 돌려주는 값은 0이 아니라 n이다. f(1)은 1이다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J11",
  "topic": "java-static",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "오버로딩은 선언 타입으로 고른다",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class P {\n    String who() { return \"P\"; }\n}\n\nclass C extends P {\n    String who() { return \"C\"; }\n}\n\npublic class Main {\n    static String f(P p) { return \"p\" + p.who(); }\n    static String f(C c) { return \"c\" + c.who(); }\n    static String f(int n) { return \"i\" + n; }\n    static String f(double d) { return \"d\" + d; }\n\n    public static void main(String[] args) {\n        P a = new C();\n        C b = new C();\n        System.out.println(f(a) + \" \" + f(b));\n        System.out.println(f('A' + 1) + \" \" + f(7 / 2) + \" \" + f(7 / 2.0));\n    }\n}",
  "answer": [
   "pC cC\ni66 i3 d3.5"
  ],
  "concept": "이름이 같은 메서드 가운데 어느 것을 부를지(오버로딩)는 변수의 선언 타입을 보고 정한다. 반면 오버라이딩한 메서드는 실제 객체의 것이 실행된다. 글자(char)는 속으로 숫자이고 'A'는 65다. 정수끼리 나누면 정수, 하나라도 실수면 실수가 된다.",
  "steps": [
   {
    "line": 16,
    "state": "a: 선언 타입 P, 실제 객체 C",
    "explain": "선언 타입과 실제 객체를 나눠 적어 둔다."
   },
   {
    "line": 10,
    "state": "f(a) → \"pC\"",
    "explain": "선언 타입이 P라서 f(P)가 골라진다. 그 안의 who()는 실제 객체 C의 것이다."
   },
   {
    "line": 11,
    "state": "f(b) → \"cC\"",
    "explain": "b는 선언 타입이 C다."
   },
   {
    "line": 12,
    "state": "f('A' + 1) → \"i66\"",
    "explain": "글자에 숫자를 더하면 int가 된다. 65 + 1."
   },
   {
    "line": 12,
    "state": "f(7 / 2) → \"i3\"",
    "explain": "정수끼리 나누어 3."
   },
   {
    "line": 13,
    "state": "f(7 / 2.0) → \"d3.5\"",
    "explain": "실수가 섞여 3.5."
   },
   {
    "line": 19,
    "state": "출력: pC cC / i66 i3 d3.5",
    "explain": "두 줄로 출력된다."
   }
  ],
  "focus": [
   10,
   18,
   19
  ],
  "trap": "f(a)에서 실제 객체가 C라고 f(C)가 불리는 것이 아니다. 또 'A' + 1 은 글자 B가 아니라 숫자 66이다.",
  "order": 4,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J22",
  "topic": "java-static",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "구간을 반으로 나누는 재귀",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static int pick(int[] v, int lo, int hi) {\n        if (lo >= hi) return 0;\n        int mid = (lo + hi) / 2;\n        return v[mid] + Math.max(pick(v, lo, mid), pick(v, mid + 1, hi));\n    }\n\n    public static void main(String[] args) {\n        int[] v = {6, 1, 7, 3, 9, 2};\n        System.out.print(pick(v, 0, 5));\n    }\n}",
  "answer": [
   "19"
  ],
  "concept": "재귀는 메서드가 자기 자신을 다시 부르는 것이다. 이 코드는 배열의 구간 lo~hi를 가운데 mid에서 둘로 나누고, 왼쪽 절반(lo~mid)과 오른쪽 절반(mid+1~hi)에 같은 일을 다시 시킨다. 이렇게 큰 문제를 작은 문제로 쪼개 푸는 방법을 분할 정복이라고 한다. 구간에 칸이 하나만 남으면(lo >= hi) 더 나누지 않고 0을 돌려준다. Math.max(a, b) 는 둘 중 큰 값을 돌려준다. 정수끼리의 나눗셈은 소수점 아래를 버린다.",
  "steps": [
   {
    "line": 10,
    "state": "pick(0, 5): mid = 2, v[2] = 7",
    "explain": "(0 + 5) / 2 는 2.5가 아니라 2다. 왼쪽 pick(0, 2), 오른쪽 pick(3, 5) 를 부른다."
   },
   {
    "line": 4,
    "state": "pick(0, 2): mid = 1, v[1] = 1 → pick(0, 1) 과 pick(2, 2)",
    "explain": "왼쪽 절반을 다시 나눈다."
   },
   {
    "line": 4,
    "state": "pick(0, 1): mid = 0, v[0] = 6 → 6 + max(0, 0) = 6",
    "explain": "pick(0, 0) 과 pick(1, 1) 은 칸이 하나라 0이다."
   },
   {
    "line": 5,
    "state": "pick(0, 2) = 1 + max(6, 0) = 7",
    "explain": "pick(2, 2) 는 0이다."
   },
   {
    "line": 4,
    "state": "pick(3, 5): mid = 4, v[4] = 9 → pick(3, 4) 와 pick(5, 5)",
    "explain": "오른쪽 절반을 나눈다."
   },
   {
    "line": 5,
    "state": "pick(3, 4) = 3 + max(0, 0) = 3, pick(3, 5) = 9 + max(3, 0) = 12",
    "explain": "pick(3, 4) 는 mid = 3이라 v[3] = 3을 더한다."
   },
   {
    "line": 5,
    "state": "pick(0, 5) = 7 + max(7, 12) = 19",
    "explain": "양쪽 가운데 큰 쪽만 더한다."
   },
   {
    "line": 10,
    "state": "출력: 19",
    "explain": "줄바꿈 없이 19가 출력된다."
   }
  ],
  "focus": [
   3,
   5
  ],
  "trap": "칸이 하나만 남은 구간은 그 칸의 값이 아니라 0을 돌려준다. 또 왼쪽 구간은 lo~mid로 mid를 다시 포함한다. 그래서 pick(0, 5) 의 왼쪽은 pick(0, 1) 이 아니라 pick(0, 2) 이고, 그 안에서는 새로 구한 mid로 v[1] 이 더해진다. 양쪽을 다 더하는 것이 아니라 max로 큰 쪽 하나만 더한다는 것도 놓치기 쉽다.",
  "order": 106,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "J23",
  "topic": "java-static",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "문자열용 메서드와 정수용 메서드의 재귀",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static int step(int n) {\n        if (n <= 1) return 1;\n        return step(n - 1) + step(n - 3);\n    }\n\n    static int step(String s) {\n        int n = Integer.valueOf(s);\n        if (n <= 1) return n;\n        return step(n - 2) + step(n - 1);\n    }\n\n    public static void main(String[] args) {\n        System.out.print(step(\"6\"));\n    }\n}",
  "answer": [
   "10"
  ],
  "concept": "오버로딩은 이름은 같고 매개변수의 타입이 다른 메서드를 여러 개 두는 것이다. 부를 때 넘기는 값의 타입을 보고 어느 메서드를 쓸지 정해진다. \"6\" 은 문자열이라 step(String) 이, n - 2 같은 정수는 step(int) 가 불린다. Integer.valueOf(s) 는 숫자가 적힌 문자열을 정수로 바꾼다. 재귀는 메서드가 자기 자신을 다시 부르는 것이며, 더 부르지 않고 값을 돌려주는 조건(여기서는 n <= 1)이 있어야 끝난다.",
  "steps": [
   {
    "line": 14,
    "state": "step(\"6\") → step(String) 호출",
    "explain": "큰따옴표로 감싼 \"6\" 은 문자열이다."
   },
   {
    "line": 8,
    "state": "n = 6",
    "explain": "문자열 \"6\" 을 정수 6으로 바꾼다."
   },
   {
    "line": 10,
    "state": "step(4) + step(5) → 둘 다 step(int)",
    "explain": "n - 2 와 n - 1 은 정수이므로 여기서부터는 정수용 메서드만 불린다."
   },
   {
    "line": 3,
    "state": "step(1) = 1, step(0) = 1, step(-1) = 1",
    "explain": "1 이하이면 모두 1이다."
   },
   {
    "line": 4,
    "state": "step(2) = step(1) + step(-1) = 2",
    "explain": "작은 수부터 차례로 구한다."
   },
   {
    "line": 4,
    "state": "step(3) = step(2) + step(0) = 3, step(4) = step(3) + step(1) = 4",
    "explain": "앞에서 구한 값을 쓴다."
   },
   {
    "line": 4,
    "state": "step(5) = step(4) + step(2) = 4 + 2 = 6",
    "explain": "step(4) 는 4, step(2) 는 2다."
   },
   {
    "line": 14,
    "state": "step(4) + step(5) = 4 + 6 → 출력: 10",
    "explain": "문자열용 메서드가 돌려준 값이 출력된다."
   }
  ],
  "focus": [
   4,
   10
  ],
  "trap": "두 메서드는 이름만 같고 계산식이 다르다. 문자열용은 처음 한 번만 실행되고, 그 안에서 부르는 step(4), step(5) 는 정수용이다. 정수용 계산식(n - 1 과 n - 3, 1 이하이면 1)을 써야 하는데 문자열용 계산식(n - 2 와 n - 1)으로 끝까지 계산하면 틀린다.",
  "order": 107,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "J27",
  "topic": "java-static",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "static 메서드는 선언 타입을 따른다",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Unit {\n    int cost(int n) { return n * 2; }\n    static String tag() { return \"U\"; }\n}\n\nclass Tank extends Unit {\n    int cost(int n) { return n * 3; }\n    String cost(String s) { return s + \"!\"; }\n    static String tag() { return \"T\"; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Unit u = new Tank();\n        Tank t = new Tank();\n        System.out.println(u.cost(4) + u.tag() + t.tag());\n    }\n}",
  "answer": [
   "12UT"
  ],
  "concept": "오버라이딩은 부모의 메서드를 자식이 같은 이름, 같은 매개변수로 다시 쓰는 것이다. 이때는 변수를 선언한 타입이 아니라 실제로 만들어진 객체의 메서드가 실행된다. static 메서드는 객체가 아니라 클래스에 딸린 메서드다. 그래서 오버라이딩되지 않고, 변수를 선언한 타입의 것이 불린다. 이름은 같고 매개변수가 다른 메서드를 따로 두는 것은 오버로딩이라고 하며 서로 다른 메서드다. 정수 + 문자열은 덧셈이 아니라 이어 붙이기다.",
  "steps": [
   {
    "line": 14,
    "state": "u: 선언 타입 Unit, 실제 객체 Tank",
    "explain": "부모 타입 변수에 자식 객체를 담았다."
   },
   {
    "line": 15,
    "state": "t: 선언 타입 Tank, 실제 객체 Tank",
    "explain": "선언 타입과 실제 객체가 같다."
   },
   {
    "line": 7,
    "state": "u.cost(4) = 4 * 3 = 12",
    "explain": "cost(int)는 오버라이딩되었으므로 실제 객체 Tank의 것이 실행된다."
   },
   {
    "line": 3,
    "state": "u.tag() = \"U\"",
    "explain": "tag는 static이라 u의 선언 타입 Unit의 것이 불린다."
   },
   {
    "line": 9,
    "state": "t.tag() = \"T\"",
    "explain": "t의 선언 타입은 Tank이므로 Tank의 tag가 불린다."
   },
   {
    "line": 16,
    "state": "12 + \"U\" + \"T\"",
    "explain": "왼쪽부터 계산한다. 정수 12에 문자열을 이어 붙인다."
   },
   {
    "line": 16,
    "state": "출력: 12UT",
    "explain": "println이므로 출력 뒤에 줄이 바뀐다."
   }
  ],
  "focus": [
   3,
   7,
   16
  ],
  "trap": "u.tag() 를 T라고 쓰기 쉽다. 실제 객체가 Tank여도 static 메서드는 선언 타입 Unit의 것이 불려 U가 나온다. 반대로 static이 아닌 cost(int)는 실제 객체 Tank의 것이 실행되어 8이 아니라 12다. cost(String)은 매개변수가 달라 이 코드에서는 불리지 않는다.",
  "order": 126,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "J35",
  "topic": "java-static",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "하나뿐인 객체를 여러 변수가 함께 쓰기",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Board {\n    private static Board one = null;\n    private int total = 0;\n\n    private Board() {}\n\n    static Board get() {\n        if (one == null) {\n            one = new Board();\n        }\n        return one;\n    }\n\n    void add(int n) { total += n; }\n    int getTotal() { return total; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Board a = Board.get();\n        a.add(3);\n        Board b = Board.get();\n        b.add(5);\n        Board c = Board.get();\n        c.add(b.getTotal());\n        a.add(1);\n        System.out.print(c.getTotal());\n    }\n}",
  "answer": [
   "17"
  ],
  "concept": "static 변수는 객체마다 따로 생기지 않고 클래스에 하나만 있는 변수다. get()은 static 변수 one이 비어 있을 때(null일 때)만 객체를 새로 만들고, 그 뒤로는 이미 만든 객체를 돌려준다. 생성자(객체를 만들 때 실행되는 부분)가 private이라 클래스 밖에서는 new로 만들 수 없다. 이렇게 객체가 하나만 만들어지게 하는 방법을 싱글톤이라고 한다. 객체를 담는 변수는 객체 자체가 아니라 객체의 위치를 담으므로, a, b, c는 모두 같은 객체를 가리킨다.",
  "steps": [
   {
    "line": 20,
    "state": "one == null → 객체를 만듦. a → 객체, total = 0",
    "explain": "처음 부를 때만 new가 실행된다."
   },
   {
    "line": 21,
    "state": "total = 3",
    "explain": "a로 3을 더한다."
   },
   {
    "line": 22,
    "state": "one != null → 같은 객체. b → 같은 객체",
    "explain": "새로 만들지 않고 이미 있는 것을 돌려준다."
   },
   {
    "line": 23,
    "state": "total = 3 + 5 = 8",
    "explain": "b로 더해도 같은 객체의 total이 바뀐다."
   },
   {
    "line": 25,
    "state": "b.getTotal() = 8 → total = 8 + 8 = 16",
    "explain": "c도 같은 객체다. 지금 값 8을 다시 더한다."
   },
   {
    "line": 26,
    "state": "total = 17",
    "explain": "a로 1을 더한다."
   },
   {
    "line": 27,
    "state": "출력: 17",
    "explain": "c로 읽어도 같은 total이다."
   }
  ],
  "focus": [
   8,
   25
  ],
  "trap": "a, b, c가 서로 다른 객체라고 보면 c의 total은 0에 b의 5를 더한 5가 된다. 틀린 답이다. get()은 객체를 한 번만 만들기 때문에 세 변수는 같은 객체를 가리키고, 더한 값이 모두 한 total에 쌓인다. total은 static이 아니지만 객체가 하나뿐이라 함께 쓰이는 것이다.",
  "order": 164,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "J42",
  "topic": "java-static",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "재귀로 겹친 글자 빼고 뒤집기",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static String pick(String s, int i, boolean[] used) {\n        if (i == s.length()) {\n            return \"\";\n        }\n        char c = s.charAt(i);\n        String rest = pick(s, i + 1, used);\n        if (!used[c]) {\n            used[c] = true;\n            return rest + c;\n        }\n        return rest;\n    }\n\n    public static void main(String[] args) {\n        String s = \"coffee\";\n        boolean[] used = new boolean[128];\n        System.out.print(pick(s, 0, used));\n    }\n}",
  "answer": [
   "efoc"
  ],
  "concept": "재귀는 메서드가 자기 자신을 다시 부르는 것이다. 부른 쪽은 불린 쪽이 끝나 값을 돌려줄 때까지 멈춰 기다린다. 그래서 재귀 호출 아래에 있는 문장은 가장 깊이 들어간 호출부터 거꾸로 실행된다. s.charAt(i) 는 i번째 글자다. boolean 배열은 처음에 모두 false이고, used[c] 처럼 글자를 칸 번호로 쓰면 그 글자의 문자 코드 번호 칸을 쓴다. 여기서는 '이 글자를 이미 썼는가'를 적어 두는 용도다.",
  "steps": [
   {
    "line": 16,
    "state": "s = \"coffee\" (c, o, f, f, e, e)",
    "explain": "여섯 글자이고 f와 e가 두 번씩 나온다."
   },
   {
    "line": 7,
    "state": "pick(0) → pick(1) → … → pick(6)",
    "explain": "각 호출은 자기 글자 c만 기억한 채 다음 호출을 부르고 기다린다."
   },
   {
    "line": 4,
    "state": "pick(6) = \"\"",
    "explain": "i가 길이와 같아지면 빈 문자열을 돌려주고 되돌아가기 시작한다."
   },
   {
    "line": 10,
    "state": "pick(5): e 처음 → \"e\"",
    "explain": "되돌아오며 처음 검사하는 글자는 맨 뒤의 e다. used['e']가 참이 된다."
   },
   {
    "line": 12,
    "state": "pick(4): e 이미 씀 → \"e\"",
    "explain": "앞쪽 e는 이미 표시되어 있어 붙이지 않는다."
   },
   {
    "line": 10,
    "state": "pick(3): f → \"ef\" / pick(2): f 건너뜀 → \"ef\"",
    "explain": "f도 뒤쪽 것만 붙는다."
   },
   {
    "line": 10,
    "state": "pick(1): o → \"efo\" / pick(0): c → \"efoc\"",
    "explain": "글자는 rest의 뒤에 붙는다."
   },
   {
    "line": 18,
    "state": "출력: efoc",
    "explain": "pick(0)이 돌려준 문자열을 출력한다."
   }
  ],
  "focus": [
   7,
   10
  ],
  "trap": "앞에서부터 검사한다고 생각해 cofe라고 쓰면 틀린다. 검사하는 문장이 재귀 호출 아래에 있으므로 맨 뒤 글자부터 검사하고 붙인다. 그래서 겹친 글자가 빠진 채 뒤집힌 efoc가 된다.",
  "order": 186,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "J48",
  "topic": "java-static",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "제네릭 타입 변수와 오버로딩 선택",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Slot<T> {\n    T item;\n    Slot(T item) { this.item = item; }\n    void show() { Main.tag(item); }\n}\n\npublic class Main {\n    static void tag(Double x) { System.out.print(\"D\" + x); }\n    static void tag(Number x) { System.out.print(\"N\" + x); }\n    static void tag(Object x) { System.out.print(\"O\" + x); }\n\n    public static void main(String[] args) {\n        new Slot<>(2.5).show();\n        tag(2.5);\n    }\n}",
  "answer": [
   "O2.5D2.5"
  ],
  "concept": "오버로딩은 이름은 같고 매개변수의 타입이 다른 메서드를 여러 개 두는 것이다. 그중 어느 것을 부를지는 실행하기 전(컴파일할 때) 넘기는 값의 선언 타입만 보고 정한다. 제네릭은 클래스를 만들 때 타입을 T 같은 이름으로 비워 두고, 쓸 때 정하는 방법이다. Slot<T> 안에서 item의 선언 타입은 T인데, 클래스를 컴파일할 때는 T가 무엇이 될지 모르므로 모든 클래스의 부모인 Object 로 다룬다. Double 은 실수를 담는 클래스이고, Number 는 숫자 클래스들의 부모다.",
  "steps": [
   {
    "line": 13,
    "state": "new Slot<>(2.5): item = 2.5 (실제 객체는 Double)",
    "explain": "실수 2.5가 Double 객체로 바뀌어 들어간다."
   },
   {
    "line": 4,
    "state": "show(): tag(item), item의 선언 타입은 T",
    "explain": "Slot 안에서는 T가 무엇인지 모르므로 Object 로 본다."
   },
   {
    "line": 10,
    "state": "tag(Object) 선택 → O2.5",
    "explain": "실제 객체가 Double 이어도 선언 타입으로 고른다."
   },
   {
    "line": 14,
    "state": "tag(2.5): 실수 값은 Double 로 바뀜",
    "explain": "main에서 직접 넘긴 2.5는 Double 에 딱 맞는다."
   },
   {
    "line": 8,
    "state": "tag(Double) 선택 → D2.5",
    "explain": "가장 잘 맞는 매개변수 타입을 고른다."
   },
   {
    "line": 14,
    "state": "출력: O2.5D2.5",
    "explain": "줄바꿈 없이 이어서 출력된다."
   }
  ],
  "focus": [
   4,
   10
  ],
  "trap": "item에 들어 있는 것이 Double 이니 tag(Double) 이 불린다고 생각하기 쉽다. 오버로딩은 실제 객체가 아니라 선언 타입으로 정하고, T는 Object 로 다뤄지므로 O2.5가 먼저 나온다. 같은 2.5라도 main에서 직접 넘기면 D2.5다.",
  "order": 206,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "J5",
  "topic": "java-ref",
  "lang": "Java",
  "level": 1,
  "kind": "output",
  "title": "문자열 비교",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"java\";\n        String b = \"java\";\n        String c = new String(\"java\");\n        System.out.println(a == b);\n        System.out.println(a == c);\n        System.out.println(a.equals(c));\n    }\n}",
  "answer": [
   "true\nfalse\ntrue"
  ],
  "concept": "문자열 변수는 글자 자체가 아니라 문자열 객체가 있는 위치를 담는다. == 는 같은 객체를 가리키는지 비교하고, equals 는 글자 내용이 같은지 비교한다. 따옴표로 쓴 같은 문자열은 하나의 객체를 함께 쓰지만, new 는 항상 새 객체를 만든다.",
  "steps": [
   {
    "line": 4,
    "state": "a, b → 같은 \"java\" 객체",
    "explain": "따옴표로 쓴 같은 문자열은 하나만 만들어진다."
   },
   {
    "line": 5,
    "state": "c → 새로 만든 \"java\" 객체",
    "explain": "내용은 같지만 다른 객체다."
   },
   {
    "line": 6,
    "state": "a == b → true",
    "explain": "같은 객체를 가리킨다."
   },
   {
    "line": 7,
    "state": "a == c → false",
    "explain": "다른 객체를 가리킨다."
   },
   {
    "line": 8,
    "state": "출력: true / false / true",
    "explain": "equals 는 내용을 비교하므로 true."
   }
  ],
  "focus": [
   5,
   7
  ],
  "trap": "new String 으로 만든 문자열은 내용이 같아도 == 로 비교하면 false다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J6",
  "topic": "java-ref",
  "lang": "Java",
  "level": 2,
  "kind": "output",
  "title": "배열 참조와 값 전달",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static void change(int[] arr, int n) {\n        arr[0] = 99;\n        n = 99;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] b = a;\n        int n = 5;\n        b[1] = 20;\n        change(a, n);\n        System.out.print(a[0] + \" \" + a[1] + \" \" + b[0] + \" \" + n);\n    }\n}",
  "answer": [
   "99 20 99 5"
  ],
  "concept": "배열 변수는 배열이 있는 위치를 담는다. b = a 는 배열을 복사하는 것이 아니라 같은 배열을 함께 가리키게 한다. 메서드에 배열을 넘기면 같은 배열을 가리키게 되고, int 같은 기본형은 값만 복사된다.",
  "steps": [
   {
    "line": 9,
    "state": "a, b → 같은 배열 [1,2,3]",
    "explain": "배열은 하나뿐이다."
   },
   {
    "line": 11,
    "state": "배열: [1,20,3]",
    "explain": "b로 바꿨지만 a로 봐도 바뀌어 있다."
   },
   {
    "line": 3,
    "state": "배열: [99,20,3]",
    "explain": "arr도 같은 배열을 가리킨다."
   },
   {
    "line": 4,
    "state": "change 안의 n=99, main의 n=5",
    "explain": "n은 복사본이라 main의 n은 그대로다."
   },
   {
    "line": 13,
    "state": "출력: 99 20 99 5",
    "explain": "a[0]과 b[0]은 같은 칸이다."
   }
  ],
  "focus": [
   4,
   9
  ],
  "trap": "n은 바뀌지 않는다. 배열은 메서드 안에서 바꾸면 밖에서도 바뀌지만 int는 그렇지 않다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J12",
  "topic": "java-ref",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "2차원 배열의 행 참조",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] m = {{1, 2}, {3, 4}, {5, 6}};\n        int[] row = m[1];\n        int[][] n = m;\n        m[1] = new int[]{7, 8};\n        row[0] = 30;\n        n[2][1] = 60;\n        m[0] = m[2];\n        m[0][0] = 50;\n        System.out.println(row[0] + \" \" + m[1][0] + \" \" + n[1][1]);\n        System.out.println(m[2][0] + \" \" + n[0][1]);\n    }\n}",
  "answer": [
   "30 7 8\n50 60"
  ],
  "concept": "Java의 2차원 배열은 '행 배열들의 위치를 담은 배열'이다. 행 하나를 다른 변수에 넣으면 그 행을 함께 가리킨다. 행을 새 배열로 바꾸는 것(m[1] = ...)과 행 안의 값을 바꾸는 것(row[0] = ...)은 다른 일이다.",
  "steps": [
   {
    "line": 4,
    "state": "row → {3,4}",
    "explain": "row는 지금의 두 번째 행을 가리킨다."
   },
   {
    "line": 5,
    "state": "n, m → 같은 바깥 배열",
    "explain": "n으로 바꿔도 m에서 보인다."
   },
   {
    "line": 6,
    "state": "m[1] → 새 {7,8}, row → 옛 {3,4}",
    "explain": "m의 두 번째 칸만 새 행으로 바뀌었다. row는 옛 행을 그대로 가리킨다."
   },
   {
    "line": 7,
    "state": "옛 행: {30,4}",
    "explain": "m과는 이제 관계없는 배열이 바뀐다."
   },
   {
    "line": 8,
    "state": "m[2]: {5,60}",
    "explain": "n과 m은 같은 배열이다."
   },
   {
    "line": 10,
    "state": "m[0], m[2] → 같은 행 {50,60}",
    "explain": "m[0]이 m[2]와 같은 행을 가리키게 한 뒤 첫 값을 50으로 바꾼다."
   },
   {
    "line": 12,
    "state": "출력: 30 7 8 / 50 60",
    "explain": "m[2][0]도 50으로 보인다."
   }
  ],
  "focus": [
   4,
   6,
   7
  ],
  "trap": "6행 뒤로 row와 m[1]은 서로 다른 배열이다. row[0] = 30 이 m[1][0]을 바꾼다고 보면 틀린다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J18",
  "topic": "java-ref",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "행을 함께 쓰는 두 배열",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] a = {{1, 2}, {3, 4}};\n        int[][] b = new int[2][];\n        b[0] = a[0];\n        b[1] = a[1];\n        a[0][1] = 9;\n        b[1] = new int[]{7, 8};\n        b[1][0] = 5;\n        b[0][0] = 6;\n        a[1][1] += b[1][1];\n        System.out.println(\"\" + a[0][0] + a[0][1] + a[1][0] + a[1][1]);\n        System.out.println(\"\" + b[0][0] + b[0][1] + b[1][0] + b[1][1]);\n    }\n}",
  "answer": [
   "69312\n6958"
  ],
  "concept": "Java의 2차원 배열은 '행 배열들의 위치를 담은 배열'이다. b[0] = a[0] 은 값을 베끼는 것이 아니라 같은 행을 함께 가리키게 한다. 함께 가리키는 행의 값을 바꾸면 양쪽에서 보인다. 반면 b[1] = new int[]{…} 는 b의 칸이 새 행을 가리키게 바꾸는 것이라 a에는 아무 영향이 없다. \"\" + 숫자 는 숫자를 글자로 이어 붙인다.",
  "steps": [
   {
    "line": 6,
    "state": "a[0], b[0] → {1,2} / a[1], b[1] → {3,4}",
    "explain": "바깥 배열은 따로지만 행 두 개는 함께 쓴다."
   },
   {
    "line": 7,
    "state": "함께 쓰는 첫 행: {1,9}",
    "explain": "b[0]으로 봐도 9다."
   },
   {
    "line": 8,
    "state": "b[1] → 새 {7,8}, a[1] → {3,4}",
    "explain": "b의 둘째 칸만 새 행으로 바뀌었다."
   },
   {
    "line": 9,
    "state": "b[1]: {5,8}, a[1]: {3,4}",
    "explain": "새 행만 바뀐다."
   },
   {
    "line": 10,
    "state": "함께 쓰는 첫 행: {6,9}",
    "explain": "a[0][0]도 6이 된다."
   },
   {
    "line": 11,
    "state": "a[1]: {3, 4+8} = {3,12}",
    "explain": "서로 다른 행이라 4와 8이 따로 있다."
   },
   {
    "line": 12,
    "state": "출력: 69312",
    "explain": "6, 9, 3, 12를 더하지 않고 글자로 이어 붙인다."
   },
   {
    "line": 13,
    "state": "출력: 69312 / 6958",
    "explain": "b는 6, 9, 5, 8이다."
   }
  ],
  "focus": [
   8,
   12
  ],
  "trap": "첫 행은 a와 b가 함께 써서 한쪽에서 고치면 양쪽에 보인다. 둘째 행은 8행에서 b만 새 배열로 바꿨으므로 그 뒤로는 서로 남남이다. 또 맨 앞의 \"\" 때문에 숫자를 더하지 않고 이어 붙인다. 30이나 28처럼 합을 쓰면 틀린다.",
  "order": 34,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "J25",
  "topic": "java-ref",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "배열과 문자열을 메서드에 넘기기",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static void fill(String[] box, String tag) {\n        box[1] = tag;\n        tag = \"Q\";\n    }\n\n    public static void main(String[] args) {\n        String[] box = {\"M\", \"N\"};\n        String tag = \"K\";\n        fill(box, tag);\n        System.out.print(box[0] + box[1] + tag);\n    }\n}",
  "answer": [
   "MKK"
  ],
  "concept": "Java에서 배열이나 문자열을 담은 변수에는 실제 내용이 아니라 그 내용이 있는 곳을 가리키는 값(참조)이 들어 있다. 메서드를 부르면 이 참조가 복사되어 매개변수에 들어간다. 그래서 매개변수로 배열의 칸을 바꾸면(box[1] = ...) 같은 배열을 보고 있는 main에서도 바뀐 것이 보인다. 하지만 매개변수 자체에 새 값을 대입하면(tag = ...) 메서드 안의 복사본만 다른 곳을 가리키게 되고, main의 변수는 그대로다.",
  "steps": [
   {
    "line": 8,
    "state": "main의 box → {\"M\", \"N\"}",
    "explain": "두 칸짜리 문자열 배열을 만든다."
   },
   {
    "line": 9,
    "state": "main의 tag = \"K\"",
    "explain": "문자열 변수를 만든다."
   },
   {
    "line": 10,
    "state": "fill의 box → 같은 배열, fill의 tag = \"K\"",
    "explain": "두 참조가 복사되어 넘어간다. 배열은 하나뿐이다."
   },
   {
    "line": 3,
    "state": "배열 = {\"M\", \"K\"}",
    "explain": "하나뿐인 배열의 1번 칸을 바꾼다. main의 box로 봐도 바뀌어 있다."
   },
   {
    "line": 4,
    "state": "fill의 tag = \"Q\", main의 tag = \"K\"",
    "explain": "fill 안의 변수만 새 문자열을 가리킨다. main의 tag는 바뀌지 않는다."
   },
   {
    "line": 11,
    "state": "box[0] + box[1] + tag = \"M\" + \"K\" + \"K\"",
    "explain": "main의 변수들로 문자열을 잇는다."
   },
   {
    "line": 11,
    "state": "출력: MKK",
    "explain": "줄바꿈 없이 출력한다."
   }
  ],
  "focus": [
   3,
   4
  ],
  "trap": "마지막 글자를 Q라고 쓰기 쉽다. tag = \"Q\" 는 fill 안의 매개변수에만 대입한 것이라 main의 tag는 K 그대로다. 반대로 box[1] = tag 는 배열 안의 칸을 바꾼 것이라 main에서도 보인다. '변수에 새로 대입'과 '가리키는 것의 안쪽을 바꿈'을 구분한다.",
  "order": 124,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "J28",
  "topic": "java-ref",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "객체 배열에서 참조 바꾸기",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Cup {\n    int ml;\n    Cup(int ml) { this.ml = ml; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Cup p = new Cup(10);\n        Cup q = new Cup(20);\n        Cup r = new Cup(30);\n        Cup[] arr = {p, q, r};\n\n        Cup t = arr[1];\n        arr[1] = arr[2];\n        arr[2] = t;\n        arr[2].ml += arr[0].ml;\n        arr[0] = arr[1];\n        arr[0].ml = 5;\n\n        System.out.println(p.ml + \"-\" + q.ml + \"-\" + r.ml);\n    }\n}",
  "answer": [
   "10-30-5"
  ],
  "concept": "객체를 담은 변수에는 객체 자체가 아니라 그 객체를 가리키는 값(참조)이 들어 있다. 객체 배열의 각 칸도 참조를 담는다. 그래서 arr[1] = arr[2] 는 객체를 복사하는 것이 아니라 arr[1] 칸이 가리키는 대상을 바꾸는 것이다. 객체는 여전히 세 개뿐이다. 반면 arr[2].ml = ... 처럼 점을 찍어 객체 안의 변수를 바꾸면 그 칸이 가리키는 객체의 값이 바뀌고, 같은 객체를 가리키는 다른 변수(p, q, r)로 봐도 바뀌어 있다.",
  "steps": [
   {
    "line": 11,
    "state": "arr = {p, q, r} / p.ml = 10, q.ml = 20, r.ml = 30",
    "explain": "배열의 세 칸이 세 객체를 차례로 가리킨다."
   },
   {
    "line": 15,
    "state": "arr = {p, r, q}",
    "explain": "1번 칸과 2번 칸이 가리키는 대상을 맞바꾼다. 객체의 값은 그대로다."
   },
   {
    "line": 16,
    "state": "q.ml = 20 + 10 = 30",
    "explain": "arr[2] 는 q, arr[0] 은 p다. q의 ml에 p의 ml을 더한다."
   },
   {
    "line": 17,
    "state": "arr = {r, r, q}",
    "explain": "0번 칸도 r을 가리키게 된다. p 객체는 변수 p가 계속 가리킨다."
   },
   {
    "line": 18,
    "state": "r.ml = 5",
    "explain": "arr[0] 은 이제 r이므로 r의 ml이 바뀐다."
   },
   {
    "line": 20,
    "state": "p.ml = 10, q.ml = 30, r.ml = 5",
    "explain": "변수 p, q, r이 가리키는 객체는 처음과 같다."
   },
   {
    "line": 20,
    "state": "출력: 10-30-5",
    "explain": "정수와 문자열을 이어 붙여 출력한다."
   }
  ],
  "focus": [
   14,
   16,
   18
  ],
  "trap": "배열 칸을 바꿔도 변수 p, q, r이 가리키는 객체는 바뀌지 않는다. 바뀌는 것은 '어느 칸이 어느 객체를 가리키는가'뿐이다. 그래서 arr[2].ml 을 고칠 때 r이 아니라 q가 바뀌고, arr[0].ml = 5 는 p가 아니라 r을 바꾼다. 줄마다 배열의 각 칸이 누구를 가리키는지 적어 가며 푼다.",
  "order": 127,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "J40",
  "topic": "java-ref",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "배열을 == 로 비교하기",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static void same(int[] m, int[] n) {\n        if (m == n) {\n            System.out.print(\"S\");\n        } else {\n            System.out.print(\"D\");\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] p = new int[] {5, 6, 7};\n        int[] q = new int[] {5, 6, 7};\n        int[] r = p;\n        same(p, q);\n        same(p, r);\n        same(q, r);\n    }\n}",
  "answer": [
   "DSD"
  ],
  "concept": "배열 변수에는 배열 자체가 아니라 배열이 있는 곳을 가리키는 값이 들어 있다. 이 값을 참조라고 한다. new 를 쓸 때마다 새 배열이 따로 만들어진다. 배열 변수끼리 == 로 비교하면 안에 든 값이 아니라 '같은 배열을 가리키는가'를 본다. int[] r = p 는 배열을 복사하지 않고 p와 같은 배열을 가리키게 한다.",
  "steps": [
   {
    "line": 11,
    "state": "p → 배열1 {5, 6, 7}",
    "explain": "첫 번째 배열을 만든다."
   },
   {
    "line": 12,
    "state": "q → 배열2 {5, 6, 7}",
    "explain": "new 를 또 썼으므로 내용은 같아도 다른 배열이다."
   },
   {
    "line": 13,
    "state": "r → 배열1",
    "explain": "새 배열을 만들지 않고 p가 가리키는 배열을 함께 가리킨다."
   },
   {
    "line": 14,
    "state": "배열1 == 배열2 → 거짓 → D",
    "explain": "서로 다른 배열이므로 else 쪽이 실행된다."
   },
   {
    "line": 15,
    "state": "배열1 == 배열1 → 참 → S",
    "explain": "같은 배열을 가리키므로 참이다."
   },
   {
    "line": 16,
    "state": "배열2 == 배열1 → 거짓 → D",
    "explain": "r은 p와 같은 배열을 가리키고, q와는 다르다."
   },
   {
    "line": 16,
    "state": "출력: DSD",
    "explain": "줄바꿈 없이 이어서 출력된다."
   }
  ],
  "focus": [
   3,
   13
  ],
  "trap": "p와 q는 내용이 5, 6, 7로 같아서 S가 나올 것 같지만 == 는 내용을 비교하지 않는다. 따로 new 로 만든 배열은 항상 다르다고 나온다. S가 나오는 것은 같은 배열을 함께 가리키는 p와 r뿐이다.",
  "order": 184,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "J43",
  "topic": "java-ref",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "split으로 나눈 조각 고르기",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"MISSISSIPPI\";\n        String[] t = s.split(\"S\");\n        System.out.print(t[2] + \",\" + t.length);\n    }\n}",
  "answer": [
   "I,5"
  ],
  "concept": "s.split(\"S\") 는 문자열 s를 글자 S가 나오는 곳마다 잘라 조각들의 배열로 돌려준다. 자르는 기준이 된 S는 조각에 들어가지 않는다. S가 두 번 연달아 나오면 그 사이에는 글자가 없으므로 길이가 0인 빈 문자열 조각이 하나 생긴다. 배열의 칸 번호는 0부터 세고, t.length 는 조각의 수다.",
  "steps": [
   {
    "line": 3,
    "state": "s = \"MISSISSIPPI\"",
    "explain": "S가 네 번 나온다. 두 번씩 붙어 있다."
   },
   {
    "line": 4,
    "state": "MI | (빈 조각) | I | (빈 조각) | IPPI",
    "explain": "S마다 자른다. 붙어 있는 두 S 사이에는 빈 문자열이 생긴다."
   },
   {
    "line": 4,
    "state": "t[0] = \"MI\", t[1] = \"\", t[2] = \"I\", t[3] = \"\", t[4] = \"IPPI\"",
    "explain": "빈 문자열도 한 칸을 차지한다."
   },
   {
    "line": 5,
    "state": "t[2] = \"I\"",
    "explain": "0부터 세어 세 번째 조각이다."
   },
   {
    "line": 5,
    "state": "t.length = 5",
    "explain": "빈 조각 두 개를 포함해 다섯 칸이다."
   },
   {
    "line": 5,
    "state": "출력: I,5",
    "explain": "조각, 쉼표, 조각의 수를 이어 붙여 출력한다."
   }
  ],
  "focus": [
   4,
   5
  ],
  "trap": "빈 조각을 세지 않으면 조각이 MI, I, IPPI 세 개라고 보고 t[2]를 IPPI, 길이를 3이라고 쓰게 된다. 붙어 있는 S 사이의 빈 문자열도 배열의 한 칸이다. 칸 번호가 0부터라는 점도 함께 확인한다.",
  "order": 187,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "J45",
  "topic": "java-ref",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "equals로 이웃한 문자열 비교",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static void scan(String[] w) {\n        for (int i = 1; i < w.length; i++) {\n            if (w[i - 1].equals(w[i]))\n                System.out.print(\"S\");\n            else\n                System.out.print(\"D\");\n        }\n        for (String t : w)\n            System.out.print(t);\n    }\n\n    public static void main(String[] args) {\n        String[] w = new String[4];\n        w[0] = \"go\";\n        w[1] = new String(\"go\");\n        w[2] = \"Go\";\n        w[3] = \"go\";\n        scan(w);\n    }\n}",
  "answer": [
   "SDDgogoGogo"
  ],
  "concept": "문자열의 equals 는 두 문자열의 글자가 모두 같은지 비교한다. new String(\"go\") 처럼 새로 만든 문자열 객체라도 글자가 같으면 equals 는 참이다. (== 는 같은 객체인지를 비교하므로 결과가 다를 수 있다.) equals 는 대문자와 소문자를 다른 글자로 본다. for (String t : w) 는 배열 w의 칸을 앞에서부터 하나씩 t에 담아 반복하는 문장으로, 향상된 for문이라고 한다.",
  "steps": [
   {
    "line": 18,
    "state": "w = {\"go\", new String(\"go\"), \"Go\", \"go\"}",
    "explain": "네 칸에 문자열을 넣는다. 둘째 칸은 새로 만든 객체다."
   },
   {
    "line": 4,
    "state": "i=1: \"go\".equals(\"go\") → 참 → S",
    "explain": "새로 만든 객체여도 글자가 같으므로 참이다."
   },
   {
    "line": 4,
    "state": "i=2: \"go\".equals(\"Go\") → 거짓 → D",
    "explain": "g와 G는 다른 글자다."
   },
   {
    "line": 4,
    "state": "i=3: \"Go\".equals(\"go\") → 거짓 → D",
    "explain": "이웃한 칸끼리 비교하므로 w[2]와 w[3]을 본다."
   },
   {
    "line": 10,
    "state": "go, go, Go, go 를 이어서 출력",
    "explain": "배열의 네 칸을 차례로 출력한다."
   },
   {
    "line": 10,
    "state": "출력: SDDgogoGogo",
    "explain": "줄바꿈 없이 모두 한 줄에 이어진다."
   }
  ],
  "focus": [
   4,
   16
  ],
  "trap": "new String(\"go\") 는 다른 객체라서 다르다고 보면 첫 글자를 D로 쓰게 된다. equals 는 객체가 아니라 글자를 비교하므로 S다. 비교는 세 번(4칸이면 이웃한 쌍이 3개)이고, 그 뒤에 배열의 내용 네 개가 이어 붙는다.",
  "order": 203,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "J7",
  "topic": "java-exception",
  "lang": "Java",
  "level": 2,
  "kind": "output",
  "title": "예외와 finally",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 2, 0};\n        int s = 0;\n        try {\n            for (int i = 0; i < 4; i++)\n                s += 8 / a[i];\n            s += 100;\n        } catch (ArithmeticException e) {\n            s += 10;\n        } catch (Exception e) {\n            s += 20;\n        } finally {\n            s += 1;\n        }\n        System.out.print(s);\n    }\n}",
  "answer": [
   "17"
  ],
  "concept": "예외는 실행 중에 생기는 오류다. try 안에서 예외가 생기면 남은 줄을 건너뛰고 그 예외에 맞는 catch 로 간다. 맞는 catch 는 위에서부터 하나만 실행된다. finally 는 예외가 생기든 말든 항상 실행된다.",
  "steps": [
   {
    "line": 7,
    "state": "i=0: s=2",
    "explain": "8 / 4."
   },
   {
    "line": 7,
    "state": "i=1: s=6",
    "explain": "8 / 2 = 4를 더한다."
   },
   {
    "line": 7,
    "state": "i=2: 0으로 나누기",
    "explain": "정수를 0으로 나누면 ArithmeticException 이 생긴다. 8행은 실행되지 않는다."
   },
   {
    "line": 10,
    "state": "s=16",
    "explain": "첫 번째 catch 가 받는다. 두 번째 catch 는 실행되지 않는다."
   },
   {
    "line": 14,
    "state": "s=17",
    "explain": "finally 는 항상 실행된다."
   },
   {
    "line": 16,
    "state": "출력: 17",
    "explain": "s를 출력한다."
   }
  ],
  "focus": [
   6,
   7
  ],
  "trap": "반복이 i < 4 라서 배열 범위를 벗어날 것 같지만, 그 전에 0으로 나누는 오류가 먼저 생긴다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J19",
  "topic": "java-exception",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "오버로딩과 비어 있는 Integer",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static Integer bonus;\n\n    static void rate(int score) {\n        if (score > 80)\n            bonus = 5;\n    }\n\n    static void rate(double score) {\n        if (score >= 80)\n            bonus = 9;\n    }\n\n    public static void main(String[] args) {\n        try {\n            rate(80);\n            int total = bonus + 100;\n            System.out.println(\"T\" + total);\n        } catch (NullPointerException e) {\n            System.out.println(\"N\");\n        } finally {\n            System.out.println(\"F\");\n        }\n    }\n}",
  "answer": [
   "N\nF"
  ],
  "concept": "이름은 같고 매개변수의 타입이 다른 메서드를 여러 개 두는 것을 오버로딩이라 하며, 넘긴 값의 타입과 꼭 맞는 쪽이 불린다. Integer는 int 값을 객체로 감싼 타입(래퍼 타입)이라, 값을 넣지 않으면 0이 아니라 '아무것도 가리키지 않음'을 뜻하는 null이다. null인 Integer로 덧셈을 하려고 하면 꺼낼 숫자가 없어 NullPointerException이라는 예외(실행 중 오류)가 난다. 예외가 나면 try의 남은 줄은 건너뛰고 catch로 가며, finally는 언제나 실행된다.",
  "steps": [
   {
    "line": 2,
    "state": "bonus = null",
    "explain": "값을 넣지 않은 Integer는 null이다."
   },
   {
    "line": 16,
    "state": "80은 int → rate(int) 선택",
    "explain": "정수를 넘겼으니 int를 받는 쪽이 불린다."
   },
   {
    "line": 5,
    "state": "80 > 80 은 거짓, bonus = null 그대로",
    "explain": "같은 값은 '초과'가 아니다. 대입이 일어나지 않는다."
   },
   {
    "line": 17,
    "state": "NullPointerException 발생",
    "explain": "null에서 숫자를 꺼낼 수 없다. 아래의 T 출력은 건너뛴다."
   },
   {
    "line": 20,
    "state": "출력: N",
    "explain": "NullPointerException을 받는 catch가 실행된다."
   },
   {
    "line": 22,
    "state": "출력: N / F",
    "explain": "finally는 예외가 나든 안 나든 실행된다."
   }
  ],
  "focus": [
   5,
   16,
   17
  ],
  "trap": "80 > 80 은 거짓이라 bonus에 5가 들어가지 않는다. rate(double)의 >= 를 보고 9가 들어간다고 생각해도 틀린다. 정수 80은 rate(int)로 간다. 그리고 bonus가 null이라고 해서 Tnull 이나 T100 이 출력되지 않는다. null로 덧셈을 하려는 순간 예외가 나서 T를 출력하는 줄은 건너뛰고 catch로 넘어간다.",
  "order": 35,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "J20",
  "topic": "java-exception",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "여러 catch 가운데 하나와 finally",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int[] box = {4, 8, 2};\n        int k = 3;\n        try {\n            System.out.print(\"S\");\n            System.out.print(box[k] / k);\n            System.out.print(\"T\");\n        } catch (ArithmeticException e) {\n            System.out.print(\"A\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.print(\"B\");\n        } catch (Exception e) {\n            System.out.print(\"C\");\n        } finally {\n            System.out.print(\"F\");\n        }\n        System.out.print(\"E\");\n    }\n}",
  "answer": [
   "SBFE"
  ],
  "concept": "예외는 실행 도중에 생기는 오류다. try 안에서 예외가 생기면 그 줄에서 멈추고, 아래의 catch를 위에서부터 차례로 살펴 종류가 맞는 첫 번째 catch 하나만 실행한다. ArithmeticException은 0으로 나누는 것 같은 계산 오류, ArrayIndexOutOfBoundsException은 배열에 없는 번호의 칸을 쓸 때 생기는 예외다. Exception은 모든 예외를 받는다. finally는 예외가 생기든 안 생기든 마지막에 꼭 실행된다.",
  "steps": [
   {
    "line": 3,
    "state": "box = {4, 8, 2}, 쓸 수 있는 번호: 0, 1, 2",
    "explain": "세 칸짜리 배열이다."
   },
   {
    "line": 6,
    "state": "출력: S",
    "explain": "예외가 생기기 전의 줄은 그대로 실행된다."
   },
   {
    "line": 7,
    "state": "box[3] → ArrayIndexOutOfBoundsException",
    "explain": "3번 칸은 없다. 나눗셈을 하기 전에 예외가 생기고 try의 남은 줄(T 출력)은 건너뛴다."
   },
   {
    "line": 9,
    "state": "ArithmeticException: 맞지 않음",
    "explain": "계산 오류가 아니므로 지나간다."
   },
   {
    "line": 12,
    "state": "출력: SB",
    "explain": "종류가 맞는 catch가 실행된다. 그 아래의 catch (Exception e) 는 실행되지 않는다."
   },
   {
    "line": 16,
    "state": "출력: SBF",
    "explain": "finally는 항상 실행된다."
   },
   {
    "line": 18,
    "state": "출력: SBFE",
    "explain": "예외를 처리했으므로 try 문 다음 줄도 이어서 실행된다."
   }
  ],
  "focus": [
   7,
   11
  ],
  "trap": "나눗셈이 보인다고 ArithmeticException의 A를 고르면 틀린다. 3으로 나누는 것은 오류가 아니고, 그 전에 box[3] 에서 먼저 예외가 생긴다. catch는 맞는 것 하나만 실행되므로 C는 나오지 않는다. 예외가 생긴 줄 아래의 T도 출력되지 않는다.",
  "order": 104,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "J26",
  "topic": "java-exception",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "람다식 안에서 던진 예외",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    interface Rule {\n        int check(int n) throws Exception;\n    }\n\n    static int test(Rule r, int n) {\n        try {\n            return r.check(n);\n        } catch (Exception e) {\n            return -4;\n        }\n    }\n\n    public static void main(String[] args) {\n        Rule r = n -> {\n            if (n % 3 == 0) {\n                throw new Exception();\n            }\n            return n + 10;\n        };\n        System.out.print(test(r, 6) + test(r, 5) + test(k -> k * k, 6));\n    }\n}",
  "answer": [
   "47"
  ],
  "concept": "인터페이스는 메서드의 모양(이름, 매개변수, 반환 타입)만 정해 둔 것이다. 메서드가 하나뿐인 인터페이스는 람다식으로 내용을 채울 수 있다. 람다식은 '매개변수 -> 실행할 내용' 모양으로 쓰는 이름 없는 메서드다. 예외는 실행 중에 생긴 오류를 알리는 객체이고 throw로 던진다. try 안에서 예외가 던져지면 남은 부분을 건너뛰고 catch로 넘어간다. 예외가 없으면 catch는 실행되지 않는다.",
  "steps": [
   {
    "line": 15,
    "state": "r: 3의 배수면 예외, 아니면 n + 10",
    "explain": "람다식을 변수 r에 담는다. 이 줄에서는 아직 실행되지 않는다."
   },
   {
    "line": 17,
    "state": "test(r, 6): 6 % 3 == 0 → 예외 던짐",
    "explain": "6은 3의 배수라 예외가 던져진다. return n + 10 은 실행되지 않는다."
   },
   {
    "line": 10,
    "state": "test(r, 6) = -4",
    "explain": "catch가 예외를 받아 -4를 돌려준다."
   },
   {
    "line": 19,
    "state": "test(r, 5) = 5 + 10 = 15",
    "explain": "5는 3의 배수가 아니라 예외 없이 15를 돌려준다."
   },
   {
    "line": 21,
    "state": "test(k -> k * k, 6) = 6 * 6 = 36",
    "explain": "그 자리에서 만든 다른 람다식이다. 예외를 던지지 않는다."
   },
   {
    "line": 21,
    "state": "-4 + 15 + 36 = 47",
    "explain": "세 값이 모두 정수라 덧셈을 한다."
   },
   {
    "line": 21,
    "state": "출력: 47",
    "explain": "줄바꿈 없이 출력한다."
   }
  ],
  "focus": [
   17,
   19,
   21
  ],
  "trap": "test(r, 6) 을 16이라고 계산하면 틀린다. 예외가 던져지면 그 아래의 return n + 10 은 실행되지 않고 catch의 -4가 결과가 된다. 또 세 번째 호출은 r이 아니라 새 람다식 k -> k * k 를 쓰므로 6이 3의 배수여도 예외가 나지 않는다. 세 값은 문자열이 아니라 정수라서 이어 붙이지 않고 더한다.",
  "order": 125,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "J47",
  "topic": "java-exception",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "여러 catch 중 하나와 finally",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "public class Main {\n    static void open(int key) throws Exception {\n        if (key < 0)\n            throw new ArithmeticException();\n    }\n\n    public static void main(String[] args) {\n        int score = 0;\n        try {\n            open(-1);\n            score += 1;\n        } catch (ArithmeticException e) {\n            score += 20;\n        } catch (Exception e) {\n            score += 300;\n        } finally {\n            score += 4000;\n        }\n        System.out.print(score);\n    }\n}",
  "answer": [
   "4020"
  ],
  "concept": "예외는 프로그램을 실행하다 생기는 오류 상황이다. throw 는 예외를 직접 일으킨다. try 안에서 예외가 생기면 그 아래 문장은 건너뛰고, catch 를 위에서부터 차례로 보아 예외의 종류가 맞는 첫 번째 하나만 실행한다. Exception 은 모든 예외의 부모라서 어떤 예외든 받을 수 있지만, 위에서 이미 받았으면 실행되지 않는다. finally 는 예외가 생겼든 아니든 마지막에 반드시 실행된다.",
  "steps": [
   {
    "line": 8,
    "state": "score = 0",
    "explain": "점수를 0으로 시작한다."
   },
   {
    "line": 4,
    "state": "open(-1): ArithmeticException 발생",
    "explain": "key가 0보다 작아 예외를 일으킨다."
   },
   {
    "line": 11,
    "state": "score += 1 은 건너뜀 → score = 0",
    "explain": "예외가 생기면 try 의 남은 문장은 실행하지 않는다."
   },
   {
    "line": 13,
    "state": "첫 번째 catch 실행 → score = 20",
    "explain": "예외의 종류가 ArithmeticException 과 맞는다."
   },
   {
    "line": 14,
    "state": "두 번째 catch 는 실행하지 않음",
    "explain": "catch 는 맞는 것 하나만 실행한다."
   },
   {
    "line": 17,
    "state": "finally 실행 → score = 4020",
    "explain": "finally 는 항상 실행된다."
   },
   {
    "line": 19,
    "state": "출력: 4020",
    "explain": "score를 출력한다."
   }
  ],
  "focus": [
   4,
   12
  ],
  "trap": "메서드 머리에 throws Exception 이라고 적혀 있다고 해서 Exception 쪽 catch 가 실행되는 것이 아니다. 실제로 던져진 예외는 ArithmeticException 이므로 첫 번째 catch 만 실행된다. 두 catch 를 모두 더해 4320으로 쓰거나, 건너뛴 score += 1 을 더해 4021로 쓰지 않도록 한다.",
  "order": 205,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "J8",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 2,
  "kind": "output",
  "title": "오버라이딩",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Animal {\n    String sound() { return \"...\"; }\n    String talk() { return \"A:\" + sound(); }\n}\n\nclass Dog extends Animal {\n    String sound() { return \"woof\"; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        Animal b = new Animal();\n        System.out.print(a.talk() + \" \" + b.talk());\n    }\n}",
  "answer": [
   "A:woof A:..."
  ],
  "concept": "상속은 부모 클래스의 변수와 메서드를 자식 클래스가 물려받는 것이다. 자식이 부모의 메서드를 같은 이름으로 다시 만드는 것을 오버라이딩이라 한다. 어떤 메서드가 실행될지는 변수의 종류가 아니라 실제로 만든 객체가 정한다.",
  "steps": [
   {
    "line": 12,
    "state": "a → Dog 객체",
    "explain": "변수의 종류는 Animal이지만 실제 객체는 Dog다."
   },
   {
    "line": 3,
    "state": "a.talk(): \"A:\" + sound()",
    "explain": "Dog에는 talk가 없어 부모의 talk가 실행된다."
   },
   {
    "line": 7,
    "state": "sound() → \"woof\"",
    "explain": "객체가 Dog이므로 Dog의 sound가 불린다."
   },
   {
    "line": 2,
    "state": "b.talk(): sound() → \"...\"",
    "explain": "b는 Animal 객체라 Animal의 sound가 불린다."
   },
   {
    "line": 14,
    "state": "출력: A:woof A:...",
    "explain": "두 결과를 공백으로 이어 출력한다."
   }
  ],
  "focus": [
   3,
   7
  ],
  "trap": "부모의 talk 안에서 부른 sound도 자식 것이 실행된다. '부모 메서드 안이니 부모의 sound'라고 생각하면 틀린다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J9",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 2,
  "kind": "output",
  "title": "생성자 호출 순서",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Parent {\n    Parent() {\n        System.out.print(\"P \");\n    }\n    Parent(int x) {\n        System.out.print(\"P\" + x + \" \");\n    }\n}\n\nclass Child extends Parent {\n    Child() {\n        System.out.print(\"C \");\n    }\n    Child(int x) {\n        super(x);\n        System.out.print(\"C\" + x + \" \");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Child();\n        new Child(7);\n    }\n}",
  "answer": [
   "P C P7 C7"
  ],
  "concept": "자식 객체를 만들면 부모의 생성자가 먼저 실행되고 그 다음 자식의 생성자가 실행된다. super(값) 은 부모의 생성자 가운데 그 값을 받는 것을 고른다. 쓰지 않으면 값을 받지 않는 부모 생성자가 자동으로 불린다.",
  "steps": [
   {
    "line": 22,
    "state": "new Child()",
    "explain": "Child()에는 super가 없어 Parent()가 자동으로 먼저 불린다."
   },
   {
    "line": 3,
    "state": "출력: P",
    "explain": "부모 생성자가 P를 출력한다."
   },
   {
    "line": 12,
    "state": "출력: P C",
    "explain": "부모 생성자가 끝난 뒤 자식 생성자가 실행된다."
   },
   {
    "line": 15,
    "state": "new Child(7): super(7)",
    "explain": "값을 받는 부모 생성자 Parent(int)를 부른다."
   },
   {
    "line": 6,
    "state": "출력: P C P7",
    "explain": "\"P\" + 7 은 P7이다."
   },
   {
    "line": 16,
    "state": "출력: P C P7 C7",
    "explain": "마지막으로 자식 생성자의 출력이 붙는다."
   }
  ],
  "focus": [
   11,
   15
  ],
  "trap": "new Child() 에서도 부모 생성자가 먼저 실행된다. C부터 쓰면 틀린다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J10",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "필드 숨김과 오버라이딩",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class A {\n    int x = 10;\n    int get() { return x; }\n    int twice() { return get() * 2; }\n}\n\nclass B extends A {\n    int x = 20;\n    int get() { return x + 1; }\n    int sum() { return super.x + x; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A a = new B();\n        B b = (B) a;\n        System.out.print(a.x + \" \" + a.get() + \" \" + a.twice() + \" \" + b.sum());\n    }\n}",
  "answer": [
   "10 21 42 30"
  ],
  "concept": "메서드는 실제 객체의 것이 실행되지만(오버라이딩), 변수(필드)는 그렇지 않다. 자식이 부모와 같은 이름의 변수를 만들면 둘 다 따로 있게 되고, 어느 것을 쓸지는 변수의 종류(선언한 타입)가 정한다. super.x 는 부모의 x를 뜻한다.",
  "steps": [
   {
    "line": 15,
    "state": "a → B 객체 (A의 x=10, B의 x=20)",
    "explain": "객체 안에 x가 두 개 있다."
   },
   {
    "line": 17,
    "state": "a.x → 10",
    "explain": "a의 종류가 A이므로 A의 x를 본다."
   },
   {
    "line": 9,
    "state": "a.get() → 21",
    "explain": "객체가 B라서 B의 get이 실행되고, 그 안의 x는 B의 x(20)다."
   },
   {
    "line": 4,
    "state": "a.twice() → 42",
    "explain": "twice는 A에만 있지만 그 안의 get()은 B의 get이다. 21 * 2."
   },
   {
    "line": 10,
    "state": "b.sum() → 30",
    "explain": "b는 a와 같은 객체다. 10 + 20."
   },
   {
    "line": 17,
    "state": "출력: 10 21 42 30",
    "explain": "네 값을 공백으로 이어 출력한다."
   }
  ],
  "focus": [
   2,
   8,
   17
  ],
  "trap": "a.x 는 20이 아니라 10이다. 변수는 메서드와 달리 선언한 타입을 따른다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "J13",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "오버로딩과 오버라이딩이 정해지는 때",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Item {}\nclass Book extends Item {}\n\nclass Desk {\n    void put(Item x) { System.out.print(\"A\"); }\n}\n\nclass Shelf extends Desk {\n    void put(Item x) { System.out.print(\"B\"); }\n    void put(Book x) { System.out.print(\"C\"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Desk d = new Shelf();\n        Shelf s = new Shelf();\n        Book b = new Book();\n        Item i = b;\n        d.put(b);\n        s.put(b);\n        s.put(i);\n    }\n}",
  "answer": [
   "BCB"
  ],
  "concept": "오버로딩은 이름은 같고 매개변수가 다른 메서드를 여러 개 두는 것이다. 그중 어느 것을 부를지는 실행하기 전(컴파일할 때) 변수를 선언한 타입만 보고 정한다. 오버라이딩은 부모의 메서드를 자식이 같은 이름, 같은 매개변수로 다시 쓰는 것이다. 이때는 실행할 때 실제로 만들어진 객체의 메서드가 불린다. 그래서 먼저 선언 타입으로 '어떤 모양의 메서드인지' 고르고, 그 다음 실제 객체에서 그 모양의 메서드를 찾는다.",
  "steps": [
   {
    "line": 15,
    "state": "d: 선언 타입 Desk, 실제 객체 Shelf",
    "explain": "부모 타입 변수에 자식 객체를 담았다."
   },
   {
    "line": 18,
    "state": "b: 선언 타입 Book / i: 선언 타입 Item, 실제 객체는 같은 Book",
    "explain": "i와 b는 같은 객체를 가리키지만 선언 타입이 다르다."
   },
   {
    "line": 19,
    "state": "d.put(b): Desk에는 put(Item)뿐 → put(Item)으로 결정",
    "explain": "d의 선언 타입 Desk에서 고른다. Book은 Item의 자식이라 put(Item)에 넘길 수 있다."
   },
   {
    "line": 9,
    "state": "실제 객체 Shelf의 put(Item) 실행 → B",
    "explain": "Shelf가 put(Item)을 다시 썼으므로 Shelf의 것이 실행된다."
   },
   {
    "line": 20,
    "state": "s.put(b): Shelf에서 put(Book)으로 결정 → C",
    "explain": "s의 선언 타입은 Shelf라 put(Book)도 고를 수 있다. b의 선언 타입 Book에 딱 맞는 것을 고른다."
   },
   {
    "line": 21,
    "state": "s.put(i): i의 선언 타입 Item → put(Item) → B",
    "explain": "i가 실제로는 Book이어도 선언 타입이 Item이므로 put(Item)이 골라진다."
   },
   {
    "line": 21,
    "state": "출력: BCB",
    "explain": "줄바꿈 없이 이어서 출력된다."
   }
  ],
  "focus": [
   9,
   19,
   21
  ],
  "trap": "d.put(b) 에서 C가 나온다고 생각하기 쉽다. d의 선언 타입 Desk에는 put(Book)이 없으므로 put(Item)으로 정해지고, 실행할 때 Shelf의 put(Item)이 불려 B가 나온다. s.put(i) 도 i의 선언 타입이 Item이라 C가 아니라 B다.",
  "order": 12,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-1",
  "verified": "auto"
 },
 {
  "id": "J15",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "super 생성자와 super.메서드",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Device {\n    int power;\n    Device(int power) {\n        this.power = power;\n    }\n    void show() {\n        System.out.print(power + 1 + \"W\");\n    }\n}\n\nclass Lamp extends Device {\n    int level;\n    Lamp(int power, int level) {\n        super(power * 2);\n        this.level = level;\n    }\n    void show() {\n        super.show();\n        System.out.print(level + power + \"L\" + level + power);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Device d = new Lamp(4, 3);\n        d.show();\n        System.out.print(\"-\");\n        new Device(5).show();\n    }\n}",
  "answer": [
   "9W11L38-6W"
  ],
  "concept": "상속은 부모 클래스의 필드(객체 안의 변수)와 메서드를 자식 클래스가 물려받는 것이다. 생성자는 객체를 만들 때 자동으로 실행되는 부분이고, 자식 생성자의 super(값) 은 부모 생성자를 부른다. 부모에 있는 메서드를 자식이 같은 이름으로 다시 만드는 것을 오버라이딩이라고 하고, 그 안에서 super.show() 라고 쓰면 부모의 show를 부른다. + 는 왼쪽부터 계산한다. 숫자끼리는 더하고, 문자열을 만난 뒤로는 이어 붙인다. print는 줄을 바꾸지 않는다.",
  "steps": [
   {
    "line": 14,
    "state": "power = 8",
    "explain": "new Lamp(4, 3) 에서 부모 생성자에 4 * 2 = 8을 넘긴다. 부모 생성자가 power에 8을 넣는다."
   },
   {
    "line": 15,
    "state": "power = 8, level = 3",
    "explain": "자식의 필드 level에 3을 넣는다."
   },
   {
    "line": 26,
    "state": "Lamp의 show 실행",
    "explain": "d가 가리키는 객체는 Lamp다. Lamp가 다시 만든 show가 실행된다."
   },
   {
    "line": 7,
    "state": "화면: 9W",
    "explain": "super.show() 로 부모의 show가 먼저 실행된다. 8 + 1 = 9를 계산한 뒤 \"W\"를 붙인다."
   },
   {
    "line": 19,
    "state": "화면: 9W11L38",
    "explain": "3 + 8 = 11을 먼저 계산하고 \"L\"을 붙인다. 그 뒤의 level과 power는 더하지 않고 3, 8을 차례로 붙인다."
   },
   {
    "line": 27,
    "state": "화면: 9W11L38-",
    "explain": "줄을 바꾸지 않고 바로 뒤에 붙는다."
   },
   {
    "line": 28,
    "state": "출력: 9W11L38-6W",
    "explain": "새 Device 객체는 power가 5다. 부모의 show만 실행되어 5 + 1 = 6에 \"W\"를 붙인다."
   }
  ],
  "focus": [
   14,
   18,
   19
  ],
  "trap": "super.show() 가 자식의 출력보다 앞에 있으므로 9W가 먼저 나온다. \"L\" 앞의 level + power 는 숫자 덧셈이라 11이지만, \"L\" 뒤에서는 이미 문자열이라 38로 이어 붙는다. print는 줄을 바꾸지 않으므로 답은 한 줄이다. power는 4가 아니라 생성자에서 두 배가 된 8이다.",
  "order": 23,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-2",
  "verified": "auto"
 },
 {
  "id": "J16",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "접근 제한자와 오버라이딩한 계산",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Item {\n    int base;\n    private int fee = 5;\n    protected int extra;\n    void set(int b, int e) {\n        base = b;\n        extra = e;\n    }\n    int total() {\n        return base + fee + extra;\n    }\n}\n\nclass Gift extends Item {\n    int wrap = 2;\n    int total() {\n        return base + extra * wrap;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Item a = new Item();\n        Item b = new Gift();\n        a.set(10, 3);\n        b.set(10, 3);\n        System.out.println(a.total() + b.total());\n    }\n}",
  "answer": [
   "34"
  ],
  "concept": "필드(객체 안의 변수) 앞의 private은 그 클래스 안에서만 쓸 수 있다는 뜻이고, protected는 자식 클래스에서도 쓸 수 있다는 뜻이다. 아무것도 붙이지 않은 필드는 같은 묶음(패키지)의 클래스에서 쓸 수 있다. 자식은 부모의 메서드를 물려받아 그대로 쓴다. 부모에 있는 메서드를 자식이 같은 이름으로 다시 만드는 것을 오버라이딩이라고 하고, 어떤 메서드가 실행될지는 변수의 타입이 아니라 실제 객체가 정한다.",
  "steps": [
   {
    "line": 23,
    "state": "a → Item 객체: base=0, fee=5, extra=0",
    "explain": "값을 주지 않은 int 필드는 0이다."
   },
   {
    "line": 24,
    "state": "b → Gift 객체: base=0, fee=5, extra=0, wrap=2",
    "explain": "변수의 타입은 Item이지만 실제 객체는 Gift다."
   },
   {
    "line": 25,
    "state": "a: base=10, extra=3",
    "explain": "set으로 두 필드를 넣는다."
   },
   {
    "line": 26,
    "state": "b: base=10, extra=3",
    "explain": "Gift에는 set이 없으므로 물려받은 Item의 set이 실행된다."
   },
   {
    "line": 10,
    "state": "a.total() = 10 + 5 + 3 = 18",
    "explain": "a는 Item 객체이므로 Item의 total을 쓴다."
   },
   {
    "line": 17,
    "state": "b.total() = 10 + 3 * 2 = 16",
    "explain": "b는 Gift 객체이므로 Gift가 다시 만든 total을 쓴다. 곱셈을 먼저 한다. fee는 이 식에 없다."
   },
   {
    "line": 27,
    "state": "출력: 34",
    "explain": "두 값이 모두 숫자이므로 18 + 16 = 34를 출력한다."
   }
  ],
  "focus": [
   3,
   17,
   24
  ],
  "trap": "b의 타입이 Item이라고 Item의 total을 쓰면 18 + 18 = 36으로 틀린다. 실제 객체가 Gift이므로 Gift의 total이 실행된다. private인 fee는 Gift 안에서 쓸 수 없고 Gift의 식에도 없으므로 b의 계산에는 5가 들어가지 않는다.",
  "order": 24,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-2",
  "verified": "auto"
 },
 {
  "id": "J17",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "부모 타입 변수와 실제 객체",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Device {\n    int power = 10;\n    int level() {\n        return power;\n    }\n    String info() {\n        return \"D\" + level();\n    }\n}\n\nclass Phone extends Device {\n    int bonus = 5;\n    int level() {\n        return super.power * 2 + bonus;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Device d = new Phone();\n        Device e = new Device();\n        System.out.println(d.level() + \" \" + d.info());\n        System.out.println(e.level() + \" \" + e.info());\n    }\n}",
  "answer": [
   "25 D25\n10 D10"
  ],
  "concept": "상속은 부모 클래스의 필드(객체 안의 변수)와 메서드를 자식 클래스가 물려받는 것이다. 자식이 부모와 같은 이름·같은 모양의 메서드를 다시 쓰는 것을 오버라이딩이라 한다. 부모 타입 변수에 자식 객체를 담을 수 있는데, 메서드를 부르면 변수의 타입이 아니라 실제로 만들어진 객체의 메서드가 실행된다. 이것을 동적 바인딩이라 한다. super.power 는 부모에게서 물려받은 필드 power를 읽는다.",
  "steps": [
   {
    "line": 20,
    "state": "d: 변수 타입 Device, 실제 객체 Phone",
    "explain": "new 뒤에 쓴 것이 실제 객체다."
   },
   {
    "line": 14,
    "state": "d.level() = 10 * 2 + 5 = 25",
    "explain": "실제 객체가 Phone이라 Phone의 level()이 실행된다."
   },
   {
    "line": 7,
    "state": "d.info() = \"D\" + 25 = D25",
    "explain": "info()는 부모에만 있지만, 그 안에서 부르는 level()도 실제 객체인 Phone의 것이다."
   },
   {
    "line": 22,
    "state": "출력: 25 D25",
    "explain": "첫 줄을 출력한다."
   },
   {
    "line": 4,
    "state": "e.level() = 10, e.info() = D10",
    "explain": "e의 실제 객체는 Device라 부모의 level()이 실행된다."
   },
   {
    "line": 23,
    "state": "출력: 25 D25 / 10 D10",
    "explain": "두 줄이 출력된다."
   }
  ],
  "focus": [
   7,
   14,
   20
  ],
  "trap": "d의 변수 타입이 Device라고 해서 Device의 level()이 불리는 것이 아니다. 실제 객체가 Phone이므로 Phone의 level()이 불린다. 부모의 info() 안에서 부르는 level()도 마찬가지라 D10이 아니라 D25다.",
  "order": 33,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "J21",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "부모 생성자가 부른 오버라이딩 메서드",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Tank {\n    static int sum = 2;\n    int n = 4;\n    Tank() {\n        sum += n--;\n        mix();\n    }\n    void mix() { sum += 100; }\n}\n\nclass Pump extends Tank {\n    int n = 7;\n    Pump() {\n        n -= 3;\n        sum += ++n;\n        mix();\n    }\n    @Override\n    void mix() { sum = sum * 2 - n; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Pump();\n        System.out.println(Tank.sum);\n    }\n}",
  "answer": [
   "29"
  ],
  "concept": "생성자는 객체를 만들 때 자동으로 실행되는 부분이다. 자식 객체를 만들면 부모의 생성자가 먼저 실행되고, 그 다음에 자식의 필드(객체 안의 변수)에 처음 값이 들어가고, 마지막으로 자식 생성자의 내용이 실행된다. 오버라이딩은 부모의 메서드를 자식이 같은 이름으로 다시 쓰는 것이고, 이때는 부모 생성자 안에서 불러도 자식의 메서드가 실행된다. 부모와 자식에 이름이 같은 필드가 있으면 서로 다른 변수이고, 각 클래스의 코드는 자기 클래스의 필드를 쓴다. static 변수는 객체마다 따로 있지 않고 하나만 있어 모두가 함께 쓴다.",
  "steps": [
   {
    "line": 24,
    "state": "sum = 2, Tank의 n = 4, Pump의 n = 0",
    "explain": "부모 생성자가 먼저 실행된다. 이때 Pump의 n에는 아직 7이 들어가지 않아 기본값 0이다."
   },
   {
    "line": 5,
    "state": "sum = 2 + 4 = 6, Tank의 n = 3",
    "explain": "n-- 는 지금 값 4를 먼저 쓰고 나서 1을 줄인다."
   },
   {
    "line": 6,
    "state": "실제 객체가 Pump → Pump의 mix() 실행",
    "explain": "부모 생성자 안에서 불러도 자식이 다시 쓴 메서드가 실행된다."
   },
   {
    "line": 19,
    "state": "sum = 6 * 2 - 0 = 12",
    "explain": "여기서 n은 Pump의 n이고 아직 0이다."
   },
   {
    "line": 12,
    "state": "Pump의 n = 7",
    "explain": "부모 생성자가 끝난 뒤에야 자식 필드에 처음 값이 들어간다."
   },
   {
    "line": 15,
    "state": "n = 7 - 3 = 4 → ++n 으로 5, sum = 12 + 5 = 17",
    "explain": "++n 은 먼저 1을 늘린 뒤 그 값을 쓴다."
   },
   {
    "line": 19,
    "state": "sum = 17 * 2 - 5 = 29",
    "explain": "Pump 생성자가 부른 mix() 다."
   },
   {
    "line": 25,
    "state": "출력: 29",
    "explain": "static 변수 sum을 출력한다."
   }
  ],
  "focus": [
   6,
   12,
   19
  ],
  "trap": "Tank 생성자 안의 mix() 가 Tank의 mix()(100 더하기)라고 생각하면 틀린다. 만들어지는 객체가 Pump이므로 Pump의 mix() 가 실행된다. 그리고 그때 Pump의 n은 7이 아니라 0이다. 자식 필드의 처음 값은 부모 생성자가 끝난 뒤에 들어간다.",
  "order": 105,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "J30",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "blank",
  "title": "인터페이스를 구현하는 키워드",
  "question": "Lamp 클래스가 Device 인터페이스를 구현하도록 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "interface Device {\n    int power();\n}\n\nclass Lamp ____ Device {\n    int watt = 40;\n    public int power() { return watt; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Device d = new Lamp();\n        System.out.println(d.power() * 3);\n    }\n}",
  "answer": [
   "implements"
  ],
  "concept": "인터페이스는 '이런 메서드가 있어야 한다'는 약속만 적어 둔 것이다. 메서드의 이름과 모양만 있고 내용은 없다. 클래스가 그 약속대로 메서드의 내용을 채우는 것을 구현이라고 하며, 클래스 이름 뒤에 'implements 인터페이스 이름'을 쓴다. 구현한 클래스의 객체는 인터페이스 타입 변수에 담을 수 있다. 클래스가 다른 클래스를 물려받을 때 쓰는 extends 와는 다른 키워드다.",
  "steps": [
   {
    "line": 1,
    "state": "Device: power() 라는 메서드가 있어야 한다는 약속",
    "explain": "interface 로 선언했다. power() 의 내용은 없다."
   },
   {
    "line": 5,
    "state": "class Lamp implements Device",
    "explain": "클래스가 인터페이스를 구현할 때는 implements 를 쓴다."
   },
   {
    "line": 7,
    "state": "Lamp의 power(): watt를 돌려줌",
    "explain": "약속한 메서드의 내용을 채웠다. 인터페이스의 메서드를 구현할 때는 public 을 붙인다."
   },
   {
    "line": 12,
    "state": "d: 선언 타입 Device, 실제 객체 Lamp",
    "explain": "Lamp가 Device를 구현했으므로 Device 변수에 담을 수 있다."
   },
   {
    "line": 13,
    "state": "d.power() = 40 → 40 * 3 = 120",
    "explain": "실제 객체인 Lamp의 power() 가 실행된다."
   },
   {
    "line": 13,
    "state": "출력: 120",
    "explain": "빈칸이 맞으면 120이 출력된다."
   }
  ],
  "focus": [
   5
  ],
  "trap": "extends 를 쓰면 틀린다. 클래스가 클래스를 물려받을 때는 extends, 클래스가 인터페이스를 구현할 때는 implements 다. 철자도 주의한다. 끝에 s가 붙은 implements 이고, implement 라고 쓰면 오답이다.",
  "order": 144,
  "expected": "120",
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "J31",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "blank",
  "title": "자식 생성자에서 부모 생성자 부르기",
  "question": "Vip 클래스의 생성자에서 부모 클래스 Member의 생성자를 불러 name과 point를 채우려고 한다. 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "class Member {\n    String name;\n    int point;\n    Member(String name, int point) {\n        this.name = name;\n        this.point = point;\n    }\n}\n\nclass Vip extends Member {\n    int rate;\n    Vip(String name, int point, int rate) {\n        ____(name, point);\n        this.rate = rate;\n    }\n    int bonus() { return point * rate / 100; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Vip v = new Vip(\"Lee\", 4500, 8);\n        System.out.println(v.name + \" \" + v.bonus());\n    }\n}",
  "answer": [
   "super"
  ],
  "concept": "생성자는 객체를 만들 때 한 번 실행되어 처음 값을 넣는 특별한 메서드다. 상속은 부모 클래스의 변수와 메서드를 자식 클래스가 물려받는 것이고, extends 로 쓴다. 자식 생성자 안에서 부모 생성자를 부를 때는 부모 클래스의 이름이 아니라 super(값들) 이라고 쓴다. 이 줄은 생성자의 첫 줄이어야 한다. this 는 지금 만들어지는 객체 자신을 뜻한다.",
  "steps": [
   {
    "line": 10,
    "state": "Vip는 Member의 자식",
    "explain": "name과 point는 부모 Member에 있는 변수다."
   },
   {
    "line": 21,
    "state": "new Vip(\"Lee\", 4500, 8)",
    "explain": "Vip의 생성자가 실행된다."
   },
   {
    "line": 13,
    "state": "super(name, point) → Member(\"Lee\", 4500) 실행",
    "explain": "부모 생성자를 부른다."
   },
   {
    "line": 6,
    "state": "name = \"Lee\", point = 4500",
    "explain": "부모 생성자가 두 변수를 채운다."
   },
   {
    "line": 14,
    "state": "rate = 8",
    "explain": "자식의 변수는 자식 생성자가 채운다."
   },
   {
    "line": 16,
    "state": "bonus(): 4500 * 8 / 100 = 360",
    "explain": "36000을 100으로 나눈다."
   },
   {
    "line": 22,
    "state": "출력: Lee 360",
    "explain": "이름, 공백, 보너스를 이어서 출력한다."
   }
  ],
  "focus": [
   13
  ],
  "trap": "Member(name, point) 처럼 부모 클래스의 이름을 쓰면 틀린다. 부모 생성자는 super 로 부른다. this(name, point) 도 안 된다. this(...) 는 같은 클래스의 다른 생성자를 부르는데, Vip에는 값 두 개를 받는 생성자가 없다. Member에는 값을 받지 않는 생성자가 없으므로 이 줄을 빼도 오류가 난다.",
  "order": 145,
  "expected": "Lee 360",
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "J36",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "생성자와 메서드가 실행되는 순서",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오. (실행된 생성자와 메서드가 찍는 글자가 순서대로 나온다.)",
  "code": "class Shape {\n    int w, h;\n    Shape(int w, int h) {\n        System.out.print(\"A\");\n        this.w = w; this.h = h;\n    }\n    int area() {\n        System.out.print(\"B\");\n        return w * h;\n    }\n}\nclass Box extends Shape {\n    int w;\n    Box(int w) {\n        super(w + 2, w);\n        System.out.print(\"C\");\n        this.w = w;\n    }\n    int area(int d) {\n        System.out.print(\"D\");\n        return super.area() * d;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Box(4);\n        System.out.print(\"E\");\n        System.out.print(s.area());\n    }\n}",
  "answer": [
   "ACEB24"
  ],
  "concept": "상속은 부모 클래스의 변수와 메서드를 자식 클래스가 물려받는 것이다. 생성자는 객체를 만들 때 자동으로 실행되는 부분이다. 자식 객체를 만들면 자식 생성자가 불리지만, 그 첫 줄의 super(...)가 부모 생성자를 먼저 실행한다. 오버로딩은 이름은 같고 매개변수가 다른 메서드를 따로 두는 것이다. Box의 area(int d)는 부모의 area()와 매개변수가 달라서 부모의 것을 다시 쓴 것(오버라이딩)이 아니라 별개의 메서드다. this.w 는 그 클래스에 선언된 w를 가리킨다.",
  "steps": [
   {
    "line": 26,
    "state": "new Box(4) → Box 생성자 호출, w = 4",
    "explain": "자식 생성자로 들어간다."
   },
   {
    "line": 15,
    "state": "super(6, 4) → Shape 생성자 실행",
    "explain": "자식 생성자의 나머지보다 부모 생성자가 먼저 실행된다."
   },
   {
    "line": 4,
    "state": "출력: A / Shape의 w = 6, h = 4",
    "explain": "부모 쪽 변수에 6과 4가 들어간다."
   },
   {
    "line": 16,
    "state": "출력: AC / Box의 w = 4",
    "explain": "부모 생성자가 끝난 뒤 자식 생성자의 나머지가 실행된다. Box에 따로 선언한 w에 4가 들어간다."
   },
   {
    "line": 27,
    "state": "출력: ACE",
    "explain": "main으로 돌아와 E를 찍는다."
   },
   {
    "line": 28,
    "state": "s.area(): 매개변수 없는 area()는 Shape에만 있음",
    "explain": "Box의 area(int d)는 매개변수가 달라 불리지 않는다."
   },
   {
    "line": 8,
    "state": "출력: ACEB / 반환값 6 × 4 = 24",
    "explain": "Shape의 area()는 Shape의 w(6)와 h(4)를 쓴다."
   },
   {
    "line": 28,
    "state": "출력: ACEB24",
    "explain": "반환된 24가 마지막에 찍힌다."
   }
  ],
  "focus": [
   15,
   19,
   28
  ],
  "trap": "D는 한 번도 출력되지 않는다. Box의 area(int d)는 매개변수가 있어서 s.area()로는 불리지 않는다. 부모 생성자가 먼저라서 CA가 아니라 AC다. 또 넓이는 Box의 w(4)가 아니라 Shape의 w(6)로 계산하므로 16이 아니라 24다. B가 24보다 먼저 나오는 것은 area()가 끝나야 출력할 값이 정해지기 때문이다.",
  "order": 165,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "J37",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "부모 타입 변수로 부른 오버라이딩 메서드",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Meter {\n    int low, high;\n    Meter(int low, int high) {\n        this.low = low;\n        this.high = high;\n    }\n\n    void show() {\n        System.out.println(high - low);\n    }\n}\n\nclass Gauge extends Meter {\n    int step = 4;\n\n    Gauge(int n) {\n        super(n, n * 3);\n    }\n\n    void show() {\n        System.out.println(step * step + low);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Meter m = new Gauge(7);\n        m.show();\n    }\n}",
  "answer": [
   "23"
  ],
  "concept": "오버라이딩은 부모의 메서드를 자식이 같은 이름, 같은 매개변수로 다시 쓰는 것이다. 변수를 부모 타입으로 선언했더라도, 실행할 때는 실제로 만들어진 객체의 메서드가 불린다. super(...)는 부모의 생성자(객체를 만들 때 실행되는 부분)를 부르는 문장이다. 자식은 부모의 변수(low, high)를 물려받아 자기 메서드에서 쓸 수 있다.",
  "steps": [
   {
    "line": 27,
    "state": "new Gauge(7) → Gauge 생성자, n = 7",
    "explain": "실제로 만들어지는 객체는 Gauge다."
   },
   {
    "line": 17,
    "state": "super(7, 21) → low = 7, high = 21",
    "explain": "부모 생성자가 두 값을 넣는다."
   },
   {
    "line": 14,
    "state": "step = 4",
    "explain": "Gauge에 따로 있는 변수다."
   },
   {
    "line": 28,
    "state": "m: 선언 타입 Meter, 실제 객체 Gauge → Gauge의 show()",
    "explain": "Gauge가 show()를 다시 썼으므로 그쪽이 실행된다."
   },
   {
    "line": 21,
    "state": "step * step + low = 16 + 7 = 23",
    "explain": "곱셈을 먼저 하고 물려받은 low를 더한다."
   },
   {
    "line": 21,
    "state": "출력: 23",
    "explain": "println이므로 23을 찍고 줄을 바꾼다."
   }
  ],
  "focus": [
   14,
   21,
   27
  ],
  "trap": "m의 선언 타입이 Meter라고 Meter의 show()가 실행된다고 보면 21 - 7 = 14가 나온다. 틀린 답이다. 실제 객체가 Gauge이므로 Gauge의 show()가 실행된다. 생성자에 넘긴 7이 step에 들어가는 것도 아니다. step은 4 그대로다.",
  "order": 166,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "J41",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "인터페이스 구현과 조건에 따른 합",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "interface Filter {\n    int total(int[] d, boolean big);\n}\n\nclass TenFilter implements Filter {\n    public int total(int[] d, boolean big) {\n        int sum = 0;\n        for (int i = 0; i < d.length; i++) {\n            if ((big && d[i] >= 10) || (!big && d[i] < 10)) {\n                sum += d[i];\n            }\n        }\n        return sum;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] d = {4, 15, 8, 23, 10, 6, 11};\n        Filter f = new TenFilter();\n        System.out.print(f.total(d, true) + \", \" + f.total(d, false));\n    }\n}",
  "answer": [
   "59, 18"
  ],
  "concept": "인터페이스는 '이런 메서드가 있어야 한다'는 약속만 적어 둔 것이다. implements 를 쓴 클래스가 그 메서드의 내용을 실제로 채운다. 인터페이스 타입 변수에 구현한 클래스의 객체를 담을 수 있고, 메서드를 부르면 그 객체의 메서드가 실행된다. && 는 양쪽이 모두 참일 때, || 는 한쪽이라도 참일 때 참이다. ! 는 참과 거짓을 뒤집는다. 숫자와 문자열을 + 로 이으면 문자열로 붙는다.",
  "steps": [
   {
    "line": 19,
    "state": "d = {4, 15, 8, 23, 10, 6, 11}",
    "explain": "일곱 칸짜리 배열이다."
   },
   {
    "line": 20,
    "state": "f: 타입은 Filter, 실제 객체는 TenFilter",
    "explain": "total을 부르면 TenFilter에 쓴 내용이 실행된다."
   },
   {
    "line": 9,
    "state": "big = true: d[i] >= 10 인 값만 통과",
    "explain": "big이 참이면 !big은 거짓이라 뒤쪽 조건은 항상 거짓이다."
   },
   {
    "line": 10,
    "state": "15 + 23 + 10 + 11 = 59",
    "explain": "10은 '10 이상'에 들어간다."
   },
   {
    "line": 9,
    "state": "big = false: d[i] < 10 인 값만 통과",
    "explain": "이번에는 앞쪽 조건이 항상 거짓이다."
   },
   {
    "line": 10,
    "state": "4 + 8 + 6 = 18",
    "explain": "10보다 작은 값만 더한다."
   },
   {
    "line": 21,
    "state": "출력: 59, 18",
    "explain": "두 결과 사이에 쉼표와 공백 한 칸이 들어간다."
   }
  ],
  "focus": [
   9,
   21
  ],
  "trap": "10을 어느 쪽에 넣는지가 함정이다. >= 는 '이상'이므로 10은 true 쪽 합에 들어간다. 그리고 가운데 문자열이 \", \" 이므로 쉼표 뒤에 공백 한 칸을 꼭 써야 한다.",
  "order": 185,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "J46",
  "topic": "java-inherit",
  "lang": "Java",
  "level": 3,
  "kind": "output",
  "title": "같은 이름의 필드와 오버라이딩한 메서드",
  "question": "다음 Java 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Box {\n    int w = 2;\n    int area() { return w * w; }\n}\n\nclass Crate extends Box {\n    int w = 5;\n    int area() { return w + 10; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box p = new Crate();\n        Crate q = new Crate();\n        System.out.print(p.w * p.area() + q.w * q.area());\n    }\n}",
  "answer": [
   "105"
  ],
  "concept": "상속은 부모 클래스의 내용을 자식 클래스가 물려받는 것이다. 자식이 부모의 메서드를 같은 이름, 같은 매개변수로 다시 쓰는 것을 오버라이딩이라고 하며, 이때는 변수를 선언한 타입과 상관없이 실제로 만들어진 객체의 메서드가 실행된다. 필드(클래스 안의 변수)는 다르다. 자식이 같은 이름의 필드를 만들면 객체 안에 필드가 두 개 생기고, '변수.필드'로 읽을 때는 변수를 선언한 타입의 것을 읽는다. 메서드 안에서 쓴 w는 그 메서드가 들어 있는 클래스의 w다.",
  "steps": [
   {
    "line": 13,
    "state": "p: 선언 타입 Box, 실제 객체 Crate",
    "explain": "부모 타입 변수에 자식 객체를 담았다."
   },
   {
    "line": 15,
    "state": "p.w = 2",
    "explain": "필드는 선언 타입 Box의 것을 읽는다."
   },
   {
    "line": 8,
    "state": "p.area() = 5 + 10 = 15",
    "explain": "메서드는 실제 객체 Crate의 것이 실행된다. 그 안의 w는 Crate의 5다."
   },
   {
    "line": 15,
    "state": "q.w = 5, q.area() = 15",
    "explain": "q는 선언 타입도 실제 객체도 Crate다."
   },
   {
    "line": 15,
    "state": "2 × 15 + 5 × 15 = 30 + 75 = 105",
    "explain": "곱셈을 먼저 하고 더한다."
   },
   {
    "line": 15,
    "state": "출력: 105",
    "explain": "계산한 값 하나를 출력한다."
   }
  ],
  "focus": [
   7,
   8,
   15
  ],
  "trap": "p.w 를 5로 읽으면 틀린다. 필드는 선언 타입(Box)을 따르므로 2다. 반대로 p.area() 를 Box의 것으로 보고 2 × 2 = 4라고 해도 틀린다. 메서드는 실제 객체(Crate)를 따른다. 필드와 메서드의 규칙이 서로 다르다는 점이 함정이다.",
  "order": 204,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "P1",
  "topic": "py-slice",
  "lang": "Python",
  "level": 1,
  "kind": "output",
  "title": "문자열 슬라이싱",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "s = \"PROGRAMMING\"\na = s[2:5]\nb = s[-4:]\nc = s[::3]\nd = s[::-1][:3]\nprint(a, b, c, d)",
  "answer": [
   "OGR MING PGMN GNI"
  ],
  "concept": "슬라이싱은 s[시작:끝:간격] 으로 일부를 잘라 내는 것이다. 번호는 0부터 세고, 끝 번호의 글자는 포함하지 않는다. 음수 번호는 뒤에서부터 센다. 간격이 -1이면 거꾸로 읽는다.",
  "steps": [
   {
    "line": 1,
    "state": "P0 R1 O2 G3 R4 A5 M6 M7 I8 N9 G10",
    "explain": "글자마다 번호를 붙여 둔다."
   },
   {
    "line": 2,
    "state": "a='OGR'",
    "explain": "2번부터 4번까지. 5번은 포함하지 않는다."
   },
   {
    "line": 3,
    "state": "b='MING'",
    "explain": "뒤에서 네 번째 글자부터 끝까지."
   },
   {
    "line": 4,
    "state": "c='PGMN'",
    "explain": "0, 3, 6, 9번 글자."
   },
   {
    "line": 5,
    "state": "d='GNI'",
    "explain": "거꾸로 뒤집은 GNIMMARGORP 의 앞 세 글자."
   },
   {
    "line": 6,
    "state": "출력: OGR MING PGMN GNI",
    "explain": "print는 값 사이에 공백을 넣는다."
   }
  ],
  "focus": [
   2,
   5
  ],
  "trap": "s[2:5]는 5번 글자 A를 포함하지 않는다. OGRA로 쓰면 틀린다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P2",
  "topic": "py-slice",
  "lang": "Python",
  "level": 2,
  "kind": "output",
  "title": "split과 join",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "text = \"apple,banana;cherry\"\nparts = text.replace(\";\", \",\").split(\",\")\nresult = \"\"\nfor p in parts:\n    result += p[0].upper() + str(len(p))\nprint(result)\nprint(\"-\".join(parts[::-1]))",
  "answer": [
   "A5B6C6\ncherry-banana-apple"
  ],
  "concept": "replace는 글자를 바꾸고, split은 기준 글자로 잘라 리스트로 만들고, join은 리스트의 문자열들을 사이 글자로 이어 붙인다. 숫자를 문자열에 붙이려면 str로 문자열로 바꿔야 한다.",
  "steps": [
   {
    "line": 2,
    "state": "parts=['apple','banana','cherry']",
    "explain": "세미콜론을 쉼표로 바꾼 뒤 쉼표로 자른다."
   },
   {
    "line": 5,
    "state": "result='A5'",
    "explain": "첫 글자를 대문자로 바꾸고 글자 수 5를 붙인다."
   },
   {
    "line": 5,
    "state": "result='A5B6C6'",
    "explain": "banana는 6글자, cherry도 6글자다."
   },
   {
    "line": 6,
    "state": "출력: A5B6C6",
    "explain": "첫 줄을 출력한다."
   },
   {
    "line": 7,
    "state": "출력: A5B6C6 / cherry-banana-apple",
    "explain": "[::-1]로 순서를 뒤집은 뒤 - 로 잇는다."
   }
  ],
  "focus": [
   5,
   7
  ],
  "trap": "join은 '사이에 넣을 글자'.join(리스트) 순서로 쓴다. 맨 앞이나 맨 뒤에는 - 가 붙지 않는다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P11",
  "topic": "py-slice",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "뒤집은 문자열에서 글자 걸러 내기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "s = \"Banana Bread\"\ndrop = \"ab\"\nr = s[::-1]\nt = \"\".join(c for c in r if c not in drop)\nprint(t)\nprint(len(r) - len(t))",
  "answer": [
   "derB nnB\n4"
  ],
  "concept": "슬라이스는 [시작:끝:간격] 으로 일부를 잘라 내는 방법이다. s[::-1] 은 간격이 -1이라 문자열을 뒤에서부터 읽어 뒤집는다. c not in drop 은 글자 c가 drop 안에 없으면 참이다. (c for c in r if 조건) 은 r의 글자를 하나씩 꺼내 조건이 참인 것만 내놓는 식으로, 제너레이터 식이라고 한다. \"\".join(...) 은 내놓은 글자들을 사이에 아무것도 넣지 않고 하나의 문자열로 붙인다.",
  "steps": [
   {
    "line": 3,
    "state": "r = \"daerB ananaB\"",
    "explain": "s를 뒤에서부터 읽은 문자열이다. 길이는 12 그대로다."
   },
   {
    "line": 4,
    "state": "지울 글자: 소문자 a, 소문자 b",
    "explain": "drop 안에 있는 글자는 건너뛴다. 대문자 B는 drop에 없다."
   },
   {
    "line": 4,
    "state": "d, e, r, B, 공백, n, n, B 가 남음",
    "explain": "a가 나올 때마다 모두 빠진다. a는 네 번 나온다."
   },
   {
    "line": 4,
    "state": "t = \"derB nnB\"",
    "explain": "남은 글자를 차례로 붙인다. 공백도 글자이므로 남는다."
   },
   {
    "line": 6,
    "state": "len(r) - len(t) = 12 - 8 = 4",
    "explain": "빠진 글자의 수다."
   },
   {
    "line": 6,
    "state": "출력: derB nnB / 4",
    "explain": "두 줄이 출력된다."
   }
  ],
  "focus": [
   2,
   4
  ],
  "trap": "a는 한 번만 지워지는 것이 아니라 나올 때마다 모두 지워진다. 그리고 대문자와 소문자는 다른 글자다. drop에는 소문자 b만 있으므로 대문자 B는 남는다.",
  "order": 14,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-1",
  "verified": "auto"
 },
 {
  "id": "P12",
  "topic": "py-slice",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "음수 간격 슬라이스와 end",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "nums = list(range(2, 20, 3))\nfor x in nums[::-2]:\n    print(x, end=\"-\")\nprint(len(nums))",
  "answer": [
   "17-11-5-6"
  ],
  "concept": "range(시작, 끝, 간격) 은 시작부터 간격만큼 건너뛰며 끝 바로 앞까지의 수를 만든다. 슬라이스는 [시작:끝:간격] 으로 일부를 잘라 내는 방법이다. 간격이 음수이고 시작을 비우면 맨 끝 원소에서 출발해 앞쪽으로 간다. print 는 값을 출력한 뒤 원래 줄을 바꾸는데, end 를 주면 줄바꿈 대신 그 글자를 붙인다.",
  "steps": [
   {
    "line": 1,
    "state": "nums = [2, 5, 8, 11, 14, 17]",
    "explain": "2부터 3씩 늘린다. 20은 끝이라 들어가지 않고, 17 다음은 20이라 멈춘다."
   },
   {
    "line": 2,
    "state": "nums[::-2] = [17, 11, 5]",
    "explain": "맨 끝 17에서 출발해 두 칸씩 앞으로 간다."
   },
   {
    "line": 3,
    "state": "화면: 17-11-5-",
    "explain": "값마다 뒤에 - 가 붙고 줄은 바뀌지 않는다. 마지막 5 뒤에도 붙는다."
   },
   {
    "line": 4,
    "state": "len(nums) = 6",
    "explain": "nums 자체는 바뀌지 않아 여섯 개다."
   },
   {
    "line": 4,
    "state": "출력: 17-11-5-6",
    "explain": "앞에서 줄이 바뀌지 않았으므로 같은 줄에 이어 출력된다."
   }
  ],
  "focus": [
   2,
   3
  ],
  "trap": "nums[::-2] 는 맨 앞 2가 아니라 맨 끝 17에서 시작한다. 또 end=\"-\" 는 값 사이에만 붙는 것이 아니라 값마다 뒤에 붙으므로 마지막 5 뒤에도 - 가 있다. 그래서 6이 다음 줄이 아니라 바로 뒤에 붙는다.",
  "order": 15,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-1",
  "verified": "auto"
 },
 {
  "id": "P15",
  "topic": "py-slice",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "슬라이스 세 조각 이어 붙이기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "s = \"read_me_first.txt\"\na = s[:4]\nb = s[7:10]\nc = s[-6:]\nprint(a + b + c)",
  "answer": [
   "read_fist.txt"
  ],
  "concept": "슬라이스는 문자열의 일부를 잘라 내는 것으로 s[시작:끝] 으로 쓴다. 번호(인덱스)는 0부터 세고, 끝 번호의 글자는 들어가지 않는다. 시작을 비우면 맨 앞부터, 끝을 비우면 맨 뒤까지다. 음수 번호는 뒤에서부터 세며 -1이 마지막 글자다.",
  "steps": [
   {
    "line": 1,
    "state": "r0 e1 a2 d3 _4 m5 e6 _7 f8 i9 r10 s11 t12 .13 t14 x15 t16",
    "explain": "글자마다 번호를 적는다. 밑줄과 점도 한 글자다. 모두 17글자다."
   },
   {
    "line": 2,
    "state": "a = \"read\"",
    "explain": "0번부터 3번까지다. 4번 밑줄은 들어가지 않는다."
   },
   {
    "line": 3,
    "state": "b = \"_fi\"",
    "explain": "7번부터 9번까지다. 7번은 밑줄이고 10번 r은 들어가지 않는다."
   },
   {
    "line": 4,
    "state": "c = \"st.txt\"",
    "explain": "-6번은 뒤에서 여섯 번째인 11번 s다. 거기서 끝까지다."
   },
   {
    "line": 5,
    "state": "출력: read_fist.txt",
    "explain": "세 조각을 차례로 이어 붙인다."
   }
  ],
  "focus": [
   3
  ],
  "trap": "끝 번호의 글자는 포함하지 않는다. s[7:10] 을 7번부터 10번까지로 보면 _fir 이 되어 틀린다. 밑줄도 한 글자로 세어야 번호가 밀리지 않는다.",
  "order": 26,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-2",
  "verified": "auto"
 },
 {
  "id": "P33",
  "topic": "py-slice",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "리스트의 문자열마다 한 글자씩 뽑아 붙이기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "towns = [\"Gangneung\", \"Sokcho\", \"Yeosu\", \"Mokpo\", \"Andong\", \"Jeju\"]\ncode = \"T\"\n\nfor t in towns:\n    code = code + t[2]\n\nprint(code)",
  "answer": [
   "Tnkokdj"
  ],
  "concept": "리스트는 여러 값을 순서대로 담는 자료형이다. for t in towns 는 리스트의 값을 앞에서부터 하나씩 꺼내 t에 넣고 아래 문장을 되풀이한다. 문자열 뒤에 [번호]를 붙이면 그 자리의 글자 하나를 얻는데, 번호는 0부터 센다. 그래서 t[2]는 셋째 글자다. 문자열끼리 + 를 하면 이어 붙는다.",
  "steps": [
   {
    "line": 2,
    "state": "code = \"T\"",
    "explain": "처음부터 T 한 글자가 들어 있다."
   },
   {
    "line": 5,
    "state": "\"Gangneung\"[2] = n → code = \"Tn\"",
    "explain": "G가 0번, a가 1번, n이 2번이다."
   },
   {
    "line": 5,
    "state": "\"Sokcho\"[2] = k → code = \"Tnk\"",
    "explain": "셋째 글자 k를 붙인다."
   },
   {
    "line": 5,
    "state": "\"Yeosu\"[2] = o, \"Mokpo\"[2] = k → code = \"Tnkok\"",
    "explain": "같은 방법으로 붙인다."
   },
   {
    "line": 5,
    "state": "\"Andong\"[2] = d, \"Jeju\"[2] = j → code = \"Tnkokdj\"",
    "explain": "여섯 단어를 모두 돌았다."
   },
   {
    "line": 7,
    "state": "출력: Tnkokdj",
    "explain": "T와 뽑은 여섯 글자가 이어져 나온다."
   }
  ],
  "focus": [
   2,
   5
  ],
  "trap": "번호는 0부터 세므로 t[2]는 둘째 글자가 아니라 셋째 글자다. 둘째 글자를 뽑으면 Taoeone가 되어 틀린다. 그리고 code는 빈 문자열이 아니라 \"T\"에서 시작하므로 답의 첫 글자는 T다. 대문자와 소문자도 그대로 써야 한다.",
  "order": 167,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-1",
  "verified": "auto"
 },
 {
  "id": "P38",
  "topic": "py-slice",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "슬라이스로 부분 문자열 세기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "def hits(text, key):\n    n = 0\n    for i in range(len(text)):\n        part = text[i:i + len(key)]\n        if part == key:\n            n += 1\n    return n\n\ns = \"nanananab\"\na = \"na\"\nb = \"nan\"\nprint(f\"na{hits(s, a)}nan{hits(s, b)}\")",
  "answer": [
   "na4nan3"
  ],
  "concept": "슬라이스 text[i:j] 는 i번 글자부터 j번 바로 앞 글자까지 잘라 낸다. 끝이 문자열 길이를 넘어가도 오류가 나지 않고 있는 데까지만 잘린다. range(len(text)) 는 0부터 마지막 칸 번호까지 차례로 내놓는다. f\"...\" 는 f-문자열이라고 하며, 중괄호 안의 식을 계산한 값이 그 자리에 들어가고 중괄호 밖의 글자는 그대로 출력된다.",
  "steps": [
   {
    "line": 9,
    "state": "s = \"nanananab\" (칸 번호 0~8)",
    "explain": "n은 0, 2, 4, 6번 칸에 있다."
   },
   {
    "line": 4,
    "state": "key = \"na\": 시작 칸마다 두 글자씩 자름",
    "explain": "na, an, na, an, na, an, na, ab, b 순서로 잘린다."
   },
   {
    "line": 6,
    "state": "\"na\"와 같은 곳: 0, 2, 4, 6번 칸 → 4",
    "explain": "같을 때마다 1씩 센다."
   },
   {
    "line": 4,
    "state": "key = \"nan\": 시작 칸마다 세 글자씩 자름",
    "explain": "nan, ana, nan, ana, nan, ana, nab, ab, b 순서로 잘린다."
   },
   {
    "line": 6,
    "state": "\"nan\"과 같은 곳: 0, 2, 4번 칸 → 3",
    "explain": "0~2번, 2~4번, 4~6번처럼 서로 겹쳐도 각각 센다. 6번 칸에서는 nab라 다르다."
   },
   {
    "line": 12,
    "state": "출력: na4nan3",
    "explain": "중괄호 밖의 na, nan은 그대로 나오고 중괄호 자리에 4와 3이 들어간다."
   }
  ],
  "focus": [
   4
  ],
  "trap": "\"nan\"을 겹치지 않게 세면 1이나 2가 나온다. 이 코드는 시작 칸을 한 칸씩 옮기며 비교하므로 겹친 것도 모두 세어 3이다. 출력에는 공백이 없다. na4nan3 을 붙여 써야 한다.",
  "order": 188,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-2",
  "verified": "auto"
 },
 {
  "id": "P43",
  "topic": "py-slice",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "양 끝부터 맞바꾼 리스트와 간격 슬라이스",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "def flip(a):\n    for i in range(len(a) // 2):\n        a[i], a[-i - 1] = a[-i - 1], a[i]\n\nnums = [3, 8, 1, 6, 4, 9, 2]\nflip(nums)\nprint(sum(nums[::3]) - sum(nums[1::2]))",
  "answer": [
   "-12"
  ],
  "concept": "리스트를 함수에 넘기면 복사본이 아니라 같은 리스트가 넘어가므로, 함수 안에서 칸을 바꾸면 바깥 리스트도 바뀐다. 음수 인덱스는 뒤에서부터 센다. a[-1] 이 마지막 칸이다. 'x, y = y, x' 는 두 값을 맞바꾼다. // 는 나눗셈의 몫만 구한다. 슬라이스 [시작:끝:간격] 에서 nums[::3] 은 0번부터 3칸마다, nums[1::2] 는 1번부터 2칸마다 꺼낸다. sum 은 합을 구한다.",
  "steps": [
   {
    "line": 2,
    "state": "len(a) // 2 = 7 // 2 = 3 → i = 0, 1, 2",
    "explain": "몫만 구하므로 세 번 반복한다."
   },
   {
    "line": 3,
    "state": "i=0: a[0] ↔ a[-1] → [2, 8, 1, 6, 4, 9, 3]",
    "explain": "첫 칸과 마지막 칸을 맞바꾼다."
   },
   {
    "line": 3,
    "state": "i=1: a[1] ↔ a[-2] → [2, 9, 1, 6, 4, 8, 3]",
    "explain": "앞에서 둘째와 뒤에서 둘째를 맞바꾼다."
   },
   {
    "line": 3,
    "state": "i=2: a[2] ↔ a[-3] → [2, 9, 4, 6, 1, 8, 3]",
    "explain": "가운데 6은 짝이 없어 그대로다. 리스트가 뒤집혔다."
   },
   {
    "line": 7,
    "state": "nums[::3] = [2, 6, 3] → 합 11",
    "explain": "0번, 3번, 6번 칸이다."
   },
   {
    "line": 7,
    "state": "nums[1::2] = [9, 6, 8] → 합 23",
    "explain": "1번, 3번, 5번 칸이다."
   },
   {
    "line": 7,
    "state": "11 - 23 → 출력: -12",
    "explain": "앞의 합에서 뒤의 합을 뺀다."
   }
  ],
  "focus": [
   6,
   7
  ],
  "trap": "슬라이스를 뒤집기 전의 리스트에서 꺼내면 틀린다. flip이 nums 자체를 바꿔 놓았다. 또 [::3] 과 [1::2] 는 시작 위치와 간격이 모두 다르다. 3번 칸의 6은 양쪽에 다 들어간다. 결과가 음수인 것도 그대로 적는다.",
  "order": 207,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "P3",
  "topic": "py-list",
  "lang": "Python",
  "level": 1,
  "kind": "output",
  "title": "리스트 복사",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "a = [1, 2, 3]\nb = a\nc = a[:]\nb.append(4)\nc.append(5)\na[0] = 9\nprint(a)\nprint(b)\nprint(c)",
  "answer": [
   "[9, 2, 3, 4]\n[9, 2, 3, 4]\n[1, 2, 3, 5]"
  ],
  "concept": "b = a 는 리스트를 복사하지 않고 같은 리스트에 이름을 하나 더 붙인다. a[:] 는 내용을 복사해 새 리스트를 만든다.",
  "steps": [
   {
    "line": 2,
    "state": "a, b → 같은 리스트 [1,2,3]",
    "explain": "이름만 둘이고 리스트는 하나다."
   },
   {
    "line": 3,
    "state": "c → 새 리스트 [1,2,3]",
    "explain": "복사본이다."
   },
   {
    "line": 4,
    "state": "a, b: [1,2,3,4]",
    "explain": "b에 넣었지만 a도 같은 리스트다."
   },
   {
    "line": 5,
    "state": "c: [1,2,3,5]",
    "explain": "c만 바뀐다."
   },
   {
    "line": 6,
    "state": "a, b: [9,2,3,4]",
    "explain": "c에는 영향이 없다."
   },
   {
    "line": 9,
    "state": "출력: [9, 2, 3, 4] / [9, 2, 3, 4] / [1, 2, 3, 5]",
    "explain": "리스트를 출력하면 쉼표 뒤에 공백이 붙는다."
   }
  ],
  "focus": [
   2,
   3
  ],
  "trap": "b는 a와 같은 리스트라서 a를 바꾸면 b도 바뀐다. 출력할 때 쉼표 뒤의 공백도 그대로 써야 한다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P4",
  "topic": "py-list",
  "lang": "Python",
  "level": 2,
  "kind": "output",
  "title": "슬라이스에 값 넣기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "nums = [1, 2, 3, 4, 5, 6, 7, 8]\na = nums[1::2]\nb = nums[-3:-1]\nnums[2:5] = [0]\nprint(a)\nprint(b)\nprint(nums, len(nums))",
  "answer": [
   "[2, 4, 6, 8]\n[6, 7]\n[1, 2, 0, 6, 7, 8] 6"
  ],
  "concept": "리스트를 슬라이싱하면 새 리스트가 만들어진다. 슬라이스 자리에 값을 넣으면(nums[2:5] = ...) 그 구간이 통째로 바뀌며, 넣는 개수가 달라도 된다.",
  "steps": [
   {
    "line": 2,
    "state": "a=[2,4,6,8]",
    "explain": "1번부터 한 칸씩 건너뛴다."
   },
   {
    "line": 3,
    "state": "b=[6,7]",
    "explain": "뒤에서 세 번째부터 뒤에서 첫 번째 앞까지."
   },
   {
    "line": 4,
    "state": "nums=[1,2,0,6,7,8]",
    "explain": "2~4번 자리의 3, 4, 5가 0 하나로 바뀐다."
   },
   {
    "line": 5,
    "state": "출력: [2, 4, 6, 8]",
    "explain": "a는 이미 따로 만들어진 리스트라 바뀌지 않는다."
   },
   {
    "line": 7,
    "state": "출력: [2, 4, 6, 8] / [6, 7] / [1, 2, 0, 6, 7, 8] 6",
    "explain": "길이는 8에서 6으로 줄었다."
   }
  ],
  "focus": [
   3,
   4
  ],
  "trap": "nums[-3:-1] 은 마지막 값 8을 포함하지 않는다. 또 4행 뒤의 길이는 8이 아니다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P10",
  "topic": "py-list",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "얕은 복사와 +=",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "a = [[1, 2], [3, 4]]\nb = a[:]\nc = [row[:] for row in a]\nb[0] += [9]\nb[1] = b[1] + [8]\nc[0][0] = 7\na.append([5])\nprint(a)\nprint(b)\nprint(len(c), c[0])",
  "answer": [
   "[[1, 2, 9], [3, 4], [5]]\n[[1, 2, 9], [3, 4, 8]]\n2 [7, 2]"
  ],
  "concept": "a[:] 는 바깥 리스트만 복사한다(얕은 복사). 안쪽 리스트는 a와 b가 함께 가리킨다. 리스트에서 += 는 그 리스트 자체를 늘리고, b[1] = b[1] + [8] 은 새 리스트를 만들어 바꿔 끼운다.",
  "steps": [
   {
    "line": 2,
    "state": "b: 바깥만 새것, 안쪽 두 리스트는 a와 공유",
    "explain": "바깥 리스트만 복사되었다."
   },
   {
    "line": 3,
    "state": "c: 안쪽까지 모두 새것",
    "explain": "row[:] 로 안쪽 리스트도 하나씩 복사했다."
   },
   {
    "line": 4,
    "state": "a[0], b[0] = [1,2,9]",
    "explain": "+= 는 함께 쓰는 안쪽 리스트를 직접 늘린다."
   },
   {
    "line": 5,
    "state": "b[1]=[3,4,8], a[1]=[3,4]",
    "explain": "새 리스트를 만들어 b에만 끼웠다."
   },
   {
    "line": 6,
    "state": "c[0]=[7,2]",
    "explain": "c는 완전히 따로라 a, b에 영향이 없다."
   },
   {
    "line": 7,
    "state": "a=[[1,2,9],[3,4],[5]]",
    "explain": "바깥 리스트는 따로라 b의 길이는 그대로 2다."
   },
   {
    "line": 10,
    "state": "출력: [[1, 2, 9], [3, 4], [5]] / [[1, 2, 9], [3, 4, 8]] / 2 [7, 2]",
    "explain": "세 줄이 출력된다."
   }
  ],
  "focus": [
   4,
   5
  ],
  "trap": "4행과 5행은 비슷해 보이지만 결과가 다르다. += 는 a에도 보이고, = ... + ... 는 b에서만 보인다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P13",
  "topic": "py-list",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "중첩 리스트의 얕은 복사",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "base = [[1, 2], [3]]\ndup = base.copy()\ndup[0] += [5]\ndup[1] = [9]\ndup.append([7])\nprint(base)\nprint(dup)",
  "answer": [
   "[[1, 2, 5], [3]]\n[[1, 2, 5], [9], [7]]"
  ],
  "concept": "리스트 안에 리스트가 들어 있는 것을 중첩 리스트라고 한다. copy() 는 바깥 리스트만 새로 만들고, 안쪽 리스트는 원본과 함께 가리킨다. 이런 복사를 얕은 복사라고 한다. 리스트에서 += 는 새 리스트를 만들지 않고 그 리스트 자체를 늘린다. 반면 dup[1] = [9] 처럼 칸에 새 리스트를 넣으면 그 칸이 가리키는 대상만 바뀐다.",
  "steps": [
   {
    "line": 1,
    "state": "base = [[1, 2], [3]]",
    "explain": "바깥 리스트 안에 안쪽 리스트가 둘 있다."
   },
   {
    "line": 2,
    "state": "dup: 바깥은 새것, 안쪽 [1, 2] 와 [3] 은 base와 공유",
    "explain": "바깥 리스트만 복사되었다."
   },
   {
    "line": 3,
    "state": "base[0], dup[0] = [1, 2, 5]",
    "explain": "+= 는 함께 가리키는 안쪽 리스트를 직접 늘린다. base에서도 보인다."
   },
   {
    "line": 4,
    "state": "dup[1] = [9], base[1] = [3]",
    "explain": "dup의 둘째 칸에 새 리스트를 넣었다. base의 둘째 칸은 그대로다."
   },
   {
    "line": 5,
    "state": "dup = [[1, 2, 5], [9], [7]]",
    "explain": "바깥 리스트는 따로이므로 dup만 길어진다."
   },
   {
    "line": 7,
    "state": "출력: [[1, 2, 5], [3]] / [[1, 2, 5], [9], [7]]",
    "explain": "base가 첫 줄, dup이 둘째 줄이다."
   }
  ],
  "focus": [
   2,
   3
  ],
  "trap": "복사본 dup만 바뀐다고 생각해 base를 [[1, 2], [3]] 으로 쓰면 틀린다. 안쪽 리스트 [1, 2] 는 둘이 함께 가리키고 있어서 3행의 += 가 base에도 보인다. 4행과 5행은 dup의 바깥 리스트만 바꾸므로 base에는 보이지 않는다.",
  "order": 16,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-1",
  "verified": "auto"
 },
 {
  "id": "P6",
  "topic": "py-dict",
  "lang": "Python",
  "level": 1,
  "kind": "output",
  "title": "집합 연산",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "a = {1, 2, 3, 4, 5}\nb = set([4, 5, 5, 6, 7])\nprint(len(b))\nprint(sorted(a & b))\nprint(sorted(a - b))\nprint(len(a | b), 6 in a ^ b)",
  "answer": [
   "4\n[4, 5]\n[1, 2, 3]\n7 True"
  ],
  "concept": "집합은 같은 값을 한 번만 담는다. & 는 둘 다에 있는 값(교집합), | 는 합친 값(합집합), - 는 앞에만 있는 값(차집합), ^ 는 한쪽에만 있는 값이다. sorted는 정렬한 리스트를 돌려준다.",
  "steps": [
   {
    "line": 2,
    "state": "b={4,5,6,7}",
    "explain": "5가 두 번 있어도 하나만 남는다."
   },
   {
    "line": 3,
    "state": "출력: 4",
    "explain": "b의 길이를 출력한다."
   },
   {
    "line": 4,
    "state": "a & b = [4, 5]",
    "explain": "양쪽에 모두 있는 값."
   },
   {
    "line": 5,
    "state": "a - b = [1, 2, 3]",
    "explain": "a에만 있는 값."
   },
   {
    "line": 6,
    "state": "a | b = {1..7}, a ^ b = {1,2,3,6,7}",
    "explain": "합집합은 7개, 6은 b에만 있으므로 ^ 결과에 들어 있다."
   },
   {
    "line": 6,
    "state": "출력: 4 / [4, 5] / [1, 2, 3] / 7 True",
    "explain": "네 줄이 출력된다."
   }
  ],
  "focus": [
   2,
   6
  ],
  "trap": "set([4, 5, 5, 6, 7]) 의 길이는 5가 아니라 4다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P5",
  "topic": "py-dict",
  "lang": "Python",
  "level": 2,
  "kind": "output",
  "title": "딕셔너리로 개수 세기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "words = [\"sql\", \"java\", \"c\", \"sql\", \"python\", \"java\", \"sql\"]\ncount = {}\nfor w in words:\n    count[w] = count.get(w, 0) + 1\ntop = max(count, key=count.get)\nprint(len(count), top, count[top])\nprint(count.get(\"go\", -1))",
  "answer": [
   "4 sql 3\n-1"
  ],
  "concept": "딕셔너리는 이름표(키)와 값을 짝지어 담는다. get(키, 기본값) 은 키가 있으면 그 값을, 없으면 기본값을 돌려준다. max에 key=count.get 을 주면 '값이 가장 큰 키'를 고른다.",
  "steps": [
   {
    "line": 2,
    "state": "count={}",
    "explain": "빈 딕셔너리다."
   },
   {
    "line": 4,
    "state": "count={'sql':1}",
    "explain": "sql이 아직 없어 0 + 1."
   },
   {
    "line": 4,
    "state": "count={'sql':3,'java':2,'c':1,'python':1}",
    "explain": "반복이 끝난 상태다."
   },
   {
    "line": 5,
    "state": "top='sql'",
    "explain": "값이 가장 큰 키."
   },
   {
    "line": 6,
    "state": "출력: 4 sql 3",
    "explain": "len은 키의 개수다."
   },
   {
    "line": 7,
    "state": "출력: 4 sql 3 / -1",
    "explain": "go는 없는 키라 기본값 -1이 나온다."
   }
  ],
  "focus": [
   4,
   6
  ],
  "trap": "len(count) 는 단어의 전체 개수 7이 아니라 서로 다른 단어의 개수 4다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P14",
  "topic": "py-dict",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "클래스 변수 딕셔너리 순회",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Menu:\n    price = {\"tea\": \"low\", \"cake\": \"mid\", \"soup\": \"high\"}\n\n    def code(self):\n        out = \"\"\n        for name, grade in Menu.price.items():\n            out += name[-1] + grade[0]\n        return out\n\nm = Menu()\nMenu.price[\"rice\"] = \"mid\"\nprint(m.code())",
  "answer": [
   "alemphem"
  ],
  "concept": "딕셔너리는 키와 값을 짝지어 담는 자료다. 클래스 안에서 메서드 밖에 만든 변수는 클래스 변수라고 하며, 그 클래스로 만든 모든 객체가 함께 쓴다. .items() 로 순회하면 (키, 값) 짝이 넣은 순서대로 하나씩 나온다. 문자열의 [0] 은 첫 글자, [-1] 은 마지막 글자다.",
  "steps": [
   {
    "line": 2,
    "state": "price: tea→low, cake→mid, soup→high",
    "explain": "클래스 변수로 딕셔너리를 만든다."
   },
   {
    "line": 11,
    "state": "price: tea→low, cake→mid, soup→high, rice→mid",
    "explain": "새 키는 맨 뒤에 들어간다. 객체 m을 먼저 만들었어도 같은 딕셔너리를 본다."
   },
   {
    "line": 7,
    "state": "tea, low → out = \"al\"",
    "explain": "tea의 마지막 글자 a와 low의 첫 글자 l을 붙인다."
   },
   {
    "line": 7,
    "state": "cake, mid → out = \"alem\"",
    "explain": "cake의 마지막 글자 e와 mid의 첫 글자 m을 붙인다."
   },
   {
    "line": 7,
    "state": "soup, high → out = \"alemph\"",
    "explain": "soup의 마지막 글자 p와 high의 첫 글자 h를 붙인다."
   },
   {
    "line": 7,
    "state": "rice, mid → out = \"alemphem\"",
    "explain": "나중에 넣은 rice도 순회에 나온다."
   },
   {
    "line": 12,
    "state": "출력: alemphem",
    "explain": "이어 붙인 문자열을 출력한다."
   }
  ],
  "focus": [
   6,
   7,
   11
  ],
  "trap": "딕셔너리는 글자 순서가 아니라 넣은 순서대로 순회한다. 키를 cake, rice, soup, tea 로 정렬해서 읽으면 틀린다. name[-1] 은 첫 글자가 아니라 마지막 글자다. 11행에서 넣은 rice를 빠뜨리지 않는다.",
  "order": 25,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-2",
  "verified": "auto"
 },
 {
  "id": "P23",
  "topic": "py-dict",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "딕셔너리 값으로 만든 집합의 교집합",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "nums = [2, 3, 4, 5]\nplus = {n: n + 3 for n in nums}\nseen = set(plus.values())\n\nnums[0] = 40\nplus[4] = 5\nseen.add(40)\n\nboth = seen & set(plus.values())\nprint(len(both), len(plus))",
  "answer": [
   "3 4"
  ],
  "concept": "딕셔너리는 키와 값을 짝지어 담는 자료형이다. {n: n + 3 for n in nums} 는 nums의 값을 하나씩 꺼내 키는 n, 값은 n + 3 인 짝을 만드는 식으로, 딕셔너리 컴프리헨션이라고 한다. values() 는 값들만 꺼낸다. 집합(set)은 같은 값을 하나만 담는 자료형이고, & 는 두 집합에 모두 들어 있는 값만 남기는 교집합이다. set(...) 으로 만든 집합은 그때의 값을 따로 담은 것이라, 나중에 리스트나 딕셔너리를 바꿔도 따라 바뀌지 않는다.",
  "steps": [
   {
    "line": 2,
    "state": "plus = {2: 5, 3: 6, 4: 7, 5: 8}",
    "explain": "nums의 네 값으로 짝 네 개를 만든다."
   },
   {
    "line": 3,
    "state": "seen = {5, 6, 7, 8}",
    "explain": "그때의 값들로 집합을 만든다."
   },
   {
    "line": 5,
    "state": "nums = [40, 3, 4, 5] / plus는 그대로",
    "explain": "리스트만 바뀐다. 이미 만들어진 딕셔너리에는 영향이 없다."
   },
   {
    "line": 6,
    "state": "plus = {2: 5, 3: 6, 4: 5, 5: 8}",
    "explain": "키 4는 이미 있으므로 값만 7에서 5로 바뀐다. 짝의 수는 4개 그대로다."
   },
   {
    "line": 7,
    "state": "seen = {5, 6, 7, 8, 40}",
    "explain": "집합에 40을 넣는다."
   },
   {
    "line": 9,
    "state": "set(plus.values()) = {5, 6, 8}",
    "explain": "값 5가 두 번 있지만 집합에는 하나만 들어간다."
   },
   {
    "line": 9,
    "state": "both = {5, 6, 8}",
    "explain": "양쪽에 모두 있는 값이다. 7과 40은 오른쪽 집합에 없다."
   },
   {
    "line": 10,
    "state": "출력: 3 4",
    "explain": "both의 원소 수와 plus의 짝 수를 공백으로 띄워 출력한다."
   }
  ],
  "focus": [
   2,
   5,
   9
  ],
  "trap": "nums[0] = 40 은 딕셔너리를 바꾸지 않는다. plus는 만들 때 값을 이미 가져갔기 때문이다. 그래서 40은 교집합에 들어가지 않는다. 또 plus[4] = 5 뒤에는 값 5가 두 개지만 집합으로 바꾸면 하나가 되어, 오른쪽 집합은 네 개가 아니라 {5, 6, 8} 세 개다. 7은 seen에 남아 있지만 딕셔너리에서는 사라졌다.",
  "order": 128,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-2",
  "verified": "auto"
 },
 {
  "id": "P28",
  "topic": "py-dict",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "enumerate로 딕셔너리에 튜플 넣기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "rows = [[4, 8, 6], [10], [7, 3, 5, 9], [2, 2]]\ninfo = {}\nfor i, r in enumerate(rows, 1):\n    info[i] = (len(r), sum(r))\nprint(info)",
  "answer": [
   "{1: (3, 18), 2: (1, 10), 3: (4, 24), 4: (2, 4)}",
   "{1:(3,18),2:(1,10),3:(4,24),4:(2,4)}"
  ],
  "concept": "딕셔너리는 키와 값을 짝지어 담는 자료형이고 {키: 값} 모양으로 출력된다. 튜플은 여러 값을 소괄호로 묶은 것이다. enumerate(목록, 1) 은 목록의 항목을 하나씩 꺼내면서 1부터 시작하는 번호를 함께 준다. 시작 번호를 쓰지 않으면 0부터다. len 은 항목의 수, sum 은 항목의 합이다. info[i] = 값 은 키 i에 값을 넣는다.",
  "steps": [
   {
    "line": 1,
    "state": "rows: 리스트 네 개가 든 리스트",
    "explain": "안쪽 리스트의 길이가 서로 다르다."
   },
   {
    "line": 3,
    "state": "i = 1, r = [4, 8, 6]",
    "explain": "번호는 1부터 시작한다."
   },
   {
    "line": 4,
    "state": "info[1] = (3, 18)",
    "explain": "항목이 3개, 합이 18이다. 길이가 먼저, 합이 나중이다."
   },
   {
    "line": 4,
    "state": "info[2] = (1, 10)",
    "explain": "[10] 은 항목 1개, 합 10이다."
   },
   {
    "line": 4,
    "state": "info[3] = (4, 24)",
    "explain": "7 + 3 + 5 + 9 = 24 이다."
   },
   {
    "line": 4,
    "state": "info[4] = (2, 4)",
    "explain": "2 + 2 = 4 이다."
   },
   {
    "line": 5,
    "state": "출력: {1: (3, 18), 2: (1, 10), 3: (4, 24), 4: (2, 4)}",
    "explain": "콜론과 쉼표 뒤에 공백이 한 칸씩 들어간다. 넣은 순서대로 출력된다."
   }
  ],
  "focus": [
   3,
   4
  ],
  "trap": "enumerate(rows, 1) 이라 키는 0이 아니라 1부터 시작한다. 튜플 안은 (합, 길이)가 아니라 코드에 적힌 대로 (길이, 합) 순서다. 출력은 중괄호, 콜론, 소괄호까지 그대로 적어야 한다.",
  "order": 147,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-3",
  "verified": "auto"
 },
 {
  "id": "P7",
  "topic": "py-func",
  "lang": "Python",
  "level": 2,
  "kind": "output",
  "title": "전역 변수와 지역 변수",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "x = 10\n\ndef a():\n    x = 20\n    return x\n\ndef b():\n    global x\n    x += 5\n    return x\n\nprint(a(), x)\nprint(b(), x)",
  "answer": [
   "20 10\n15 15"
  ],
  "concept": "함수 밖에서 만든 변수를 전역 변수, 함수 안에서 만든 변수를 지역 변수라 한다. 함수 안에서 값을 넣으면 같은 이름의 지역 변수가 새로 생긴다. global 을 쓰면 전역 변수를 직접 바꾼다.",
  "steps": [
   {
    "line": 1,
    "state": "전역 x=10",
    "explain": "전역 변수를 만든다."
   },
   {
    "line": 4,
    "state": "a(): 지역 x=20",
    "explain": "a 안에서만 쓰는 새 변수다. 전역 x는 그대로다."
   },
   {
    "line": 12,
    "state": "출력: 20 10",
    "explain": "a()의 결과 20과 전역 x 10."
   },
   {
    "line": 9,
    "state": "b(): 전역 x=15",
    "explain": "global 이라 전역 x에 5를 더한다."
   },
   {
    "line": 13,
    "state": "출력: 20 10 / 15 15",
    "explain": "b()가 먼저 실행되므로 뒤의 x도 15다."
   }
  ],
  "focus": [
   4,
   8
  ],
  "trap": "a() 안의 x = 20 은 전역 x를 바꾸지 않는다. 첫 줄을 20 20으로 쓰면 틀린다.",
  "order": 1,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P8",
  "topic": "py-func",
  "lang": "Python",
  "level": 2,
  "kind": "output",
  "title": "기본값, 가변 인수, lambda",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "def calc(x, y=2, *args):\n    return x * y + sum(args)\n\nf = lambda n: n ** 2 if n % 2 else n // 2\n\nprint(calc(3))\nprint(calc(3, 4, 5, 6))\nprint(list(map(f, [1, 2, 3, 4])))",
  "answer": [
   "6\n23\n[1, 1, 9, 2]"
  ],
  "concept": "y=2 처럼 쓰면 값을 넘기지 않았을 때 쓸 기본값이 된다. *args 는 남는 값들을 한꺼번에 받는다. lambda 는 이름 없이 한 줄로 쓰는 함수다. '값1 if 조건 else 값2' 는 조건이 참이면 값1, 아니면 값2다. map은 리스트의 값마다 함수를 적용한다.",
  "steps": [
   {
    "line": 6,
    "state": "calc(3): x=3, y=2, args=()",
    "explain": "3 * 2 + 0 = 6."
   },
   {
    "line": 7,
    "state": "calc(3,4,5,6): x=3, y=4, args=(5,6)",
    "explain": "3 * 4 + 11 = 23."
   },
   {
    "line": 4,
    "state": "f(1)=1, f(2)=1, f(3)=9, f(4)=2",
    "explain": "n % 2 가 1(홀수)이면 제곱, 0(짝수)이면 2로 나눈 몫."
   },
   {
    "line": 8,
    "state": "출력: 6 / 23 / [1, 1, 9, 2]",
    "explain": "세 줄이 출력된다."
   }
  ],
  "focus": [
   4
  ],
  "trap": "n % 2 가 0이면 거짓이다. 짝수일 때 제곱하는 것으로 거꾸로 읽지 않는다.",
  "order": 2,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P9",
  "topic": "py-func",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "가변 기본값과 클래스 변수",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "def add(x, box=[]):\n    box.append(x)\n    return box\n\nclass Bag:\n    items = []\n\n    def __init__(self, name):\n        self.name = name\n\n    def put(self, v):\n        self.items.append(v)\n        self.items = [i * 2 for i in self.items]\n\na = add(1)\nb = add(2, [])\nc = add(3)\nx = Bag(\"x\")\ny = Bag(\"y\")\nx.put(5)\ny.put(7)\nprint(a, b, len(c))\nprint(x.items, y.items, Bag.items)",
  "answer": [
   "[1, 3] [2] 2\n[10] [10, 14] [5, 7]"
  ],
  "concept": "함수의 기본값 리스트는 함수를 만들 때 한 번만 만들어져 호출할 때마다 같은 것을 다시 쓴다. 클래스 바로 아래에 만든 변수(클래스 변수)도 모든 객체가 함께 쓴다. 그런데 self.items = ... 처럼 값을 넣으면 그 객체만의 변수가 새로 생긴다.",
  "steps": [
   {
    "line": 15,
    "state": "기본 box=[1], a → 기본 box",
    "explain": "기본값 리스트에 1이 들어간다."
   },
   {
    "line": 16,
    "state": "b=[2]",
    "explain": "리스트를 직접 넘겼으므로 기본 box와 관계없다."
   },
   {
    "line": 17,
    "state": "기본 box=[1,3], a와 c가 같은 리스트",
    "explain": "같은 기본 리스트에 3이 더해진다. a도 [1, 3]이 된다."
   },
   {
    "line": 12,
    "state": "x.put(5): Bag.items=[5]",
    "explain": "x에는 아직 자기 items가 없어 클래스의 리스트에 넣는다."
   },
   {
    "line": 13,
    "state": "x.items=[10]",
    "explain": "x만의 새 리스트가 생긴다. Bag.items는 [5] 그대로다."
   },
   {
    "line": 12,
    "state": "y.put(7): Bag.items=[5,7]",
    "explain": "y도 클래스의 리스트에 넣는다."
   },
   {
    "line": 13,
    "state": "y.items=[10,14]",
    "explain": "[5, 7]을 두 배 한 새 리스트가 y의 것이 된다."
   },
   {
    "line": 23,
    "state": "출력: [1, 3] [2] 2 / [10] [10, 14] [5, 7]",
    "explain": "두 줄이 출력된다."
   }
  ],
  "focus": [
   1,
   13,
   17
  ],
  "trap": "a는 [1]이 아니다. c = add(3) 이 같은 리스트에 3을 넣었기 때문이다. 그리고 y.items에는 x가 넣은 5의 두 배인 10도 들어 있다.",
  "order": 3,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "verified": "auto"
 },
 {
  "id": "P16",
  "topic": "py-func",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "상속받은 리스트 고치기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Shelf:\n    def __init__(self):\n        self.books = [3, 1, 4, 2]\n\n    def add(self, i, n):\n        self.books[i] += n\n\n\nclass Store(Shelf):\n    def __init__(self, extra):\n        super().__init__()\n        self.books.append(extra)\n\n    def sell(self, i):\n        self.books[i] -= 1\n\n    def double(self, i):\n        self.books[i] *= 2\n\n\ns = Store(5)\ns.add(1, 6)\ns.sell(3)\ns.double(2)\nprint(s.books[2], sum(s.books))",
  "answer": [
   "8 24"
  ],
  "concept": "class Store(Shelf) 는 Shelf의 메서드를 물려받는 클래스를 만든다(상속). __init__ 은 객체를 만들 때 자동으로 실행되는 메서드다. 자식이 __init__ 을 따로 쓰면 부모 것은 자동으로 실행되지 않으므로 super().__init__() 으로 직접 불러야 부모가 만드는 self.books가 생긴다. 리스트의 위치 번호(인덱스)는 0부터 센다. sum(리스트) 는 모든 값을 더한다.",
  "steps": [
   {
    "line": 11,
    "state": "books = [3, 1, 4, 2]",
    "explain": "부모의 __init__ 이 리스트를 만든다."
   },
   {
    "line": 12,
    "state": "books = [3, 1, 4, 2, 5]",
    "explain": "끝에 5를 붙인다."
   },
   {
    "line": 22,
    "state": "books = [3, 7, 4, 2, 5]",
    "explain": "인덱스 1은 둘째 칸이다. 1 + 6 = 7. add는 부모에게서 물려받았다."
   },
   {
    "line": 23,
    "state": "books = [3, 7, 4, 1, 5]",
    "explain": "인덱스 3은 넷째 칸이다. 2 - 1 = 1."
   },
   {
    "line": 24,
    "state": "books = [3, 7, 8, 1, 5]",
    "explain": "인덱스 2는 셋째 칸이다. 4 * 2 = 8."
   },
   {
    "line": 25,
    "state": "3+7+8+1+5 = 24 / 출력: 8 24",
    "explain": "books[2]와 합계를 출력한다."
   }
  ],
  "focus": [
   12,
   22
  ],
  "trap": "인덱스는 0부터 센다. add(1, 6)이 첫 칸 3을 고친다고 보면 틀린다. 고치는 메서드가 add, sell, double 세 개이니 하나도 빠뜨리지 말고 차례로 적용한다. __init__ 에서 5를 붙인 것도 합계에 들어간다.",
  "order": 36,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "P17",
  "topic": "py-func",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "기본값 리스트는 하나뿐",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "def keep(v, box=[]):\n    box.append(v)\n    return box\n\n\ndef diff(a, b):\n    return a - b\n\n\nkeep(5)\nother = keep(9, [7])\nkeep(2)\nr = diff(min(keep(4)), max(keep(1)))\nprint(r, len(other), len(keep(0)))",
  "answer": [
   "-3 2 5"
  ],
  "concept": "매개변수에 box=[] 처럼 기본값을 적어 두면, 그 자리에 값을 넘기지 않았을 때 기본값이 쓰인다. 이 기본값 리스트는 함수를 정의할 때 한 번만 만들어지고, 값을 넘기지 않은 모든 호출이 그 리스트 하나를 함께 쓴다. 그래서 앞 호출에서 넣은 값이 남아 있다. 함수를 부를 때 괄호 안의 값들은 왼쪽부터 차례로 계산된다. min은 가장 작은 값, max는 가장 큰 값을 돌려준다.",
  "steps": [
   {
    "line": 10,
    "state": "기본 리스트 = [5]",
    "explain": "box를 넘기지 않아 기본 리스트에 5가 들어간다."
   },
   {
    "line": 11,
    "state": "other = [7, 9], 기본 리스트 = [5]",
    "explain": "리스트를 직접 넘겼으니 기본 리스트와는 관계없다."
   },
   {
    "line": 12,
    "state": "기본 리스트 = [5, 2]",
    "explain": "앞에서 넣은 5가 남아 있다."
   },
   {
    "line": 13,
    "state": "왼쪽 먼저: keep(4) → [5, 2, 4], min = 2",
    "explain": "왼쪽 값부터 계산한다. 이때는 아직 1이 들어가지 않았다."
   },
   {
    "line": 13,
    "state": "그 다음: keep(1) → [5, 2, 4, 1], max = 5",
    "explain": "오른쪽 값을 계산한다."
   },
   {
    "line": 7,
    "state": "r = 2 - 5 = -3",
    "explain": "작은 수에서 큰 수를 빼서 음수다."
   },
   {
    "line": 14,
    "state": "keep(0) → [5, 2, 4, 1, 0], 길이 5 / 출력: -3 2 5",
    "explain": "other는 [7, 9] 그대로라 길이가 2다."
   }
  ],
  "focus": [
   1,
   13
  ],
  "trap": "keep을 부를 때마다 빈 리스트로 새로 시작한다고 보면 min은 4, max는 1이 되어 3이라고 쓰게 된다. 기본 리스트는 하나뿐이라 값이 계속 쌓인다. 또 왼쪽의 min을 계산할 때는 아직 1이 들어가기 전이므로 min은 1이 아니라 2다. 답의 부호(-)도 빠뜨리지 않는다.",
  "order": 37,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2026-3",
  "verified": "auto"
 },
 {
  "id": "P18",
  "topic": "py-func",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "리스트로 만든 트리에서 짝수 층의 합",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "class Node:\n    def __init__(self, val):\n        self.val = val\n        self.kids = []\n\ndef build(data):\n    nodes = [Node(v) for v in data]\n    for i in range(1, len(data)):\n        nodes[(i - 1) // 2].kids.append(nodes[i])\n    return nodes[0]\n\ndef total(node, depth=0):\n    s = node.val if depth % 2 == 0 else 0\n    for k in node.kids:\n        s += total(k, depth + 1)\n    return s\n\nroot = build([4, 7, 2, 9, 1, 6, 3, 8])\nprint(total(root))",
  "answer": [
   "23"
  ],
  "concept": "클래스는 값과 기능을 묶은 틀이고, Node(v) 처럼 부르면 그 틀로 객체가 하나 만들어진다. __init__ 은 객체가 만들어질 때 자동으로 실행되어 self.val 같은 값을 넣어 준다. 트리는 한 칸(노드) 아래에 자식 노드들이 가지처럼 달린 자료구조이고, 맨 위의 노드를 루트라고 한다. 리스트의 i번째 값을 (i - 1) // 2 번째 값의 자식으로 달면 위에서부터 한 층씩, 왼쪽부터 차례로 채운 트리가 된다. // 는 나눈 몫만 남기는 연산이다. '값1 if 조건 else 값2' 는 조건이 참이면 값1, 거짓이면 값2가 된다.",
  "steps": [
   {
    "line": 7,
    "state": "노드 8개: 4, 7, 2, 9, 1, 6, 3, 8",
    "explain": "리스트의 값마다 노드를 하나씩 만든다. 번호는 0부터 7까지다."
   },
   {
    "line": 9,
    "state": "i = 1, 2 → 부모 0번(4) / i = 3, 4 → 부모 1번(7) / i = 5, 6 → 부모 2번(2)",
    "explain": "(i - 1) // 2 가 부모의 번호다."
   },
   {
    "line": 9,
    "state": "i = 7 → 부모 3번(9)",
    "explain": "(7 - 1) // 2 = 3 이므로 8은 9의 자식이다."
   },
   {
    "line": 10,
    "state": "0층: 4 / 1층: 7, 2 / 2층: 9, 1, 6, 3 / 3층: 8",
    "explain": "루트인 0번 노드를 돌려준다."
   },
   {
    "line": 13,
    "state": "0층(짝수): 4를 더함, 1층(홀수): 0",
    "explain": "depth를 2로 나눈 나머지가 0인 층만 값을 더한다."
   },
   {
    "line": 15,
    "state": "2층(짝수): 9 + 1 + 6 + 3 = 19, 3층(홀수): 0",
    "explain": "자식으로 내려갈 때마다 depth가 1씩 커진다."
   },
   {
    "line": 19,
    "state": "4 + 19 = 23 → 출력: 23",
    "explain": "짝수 층에 있는 값만 모두 더한 것이다."
   }
  ],
  "focus": [
   9,
   13
  ],
  "trap": "모든 값을 더한 40이 아니다. 루트가 있는 층은 1층이 아니라 0층이고, 0은 짝수이므로 루트의 값 4도 더해진다. 마지막 값 8은 3층(홀수)이라 빠진다. 층을 틀리지 않으려면 트리를 먼저 그려 본다.",
  "order": 108,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2025-1",
  "verified": "auto"
 },
 {
  "id": "P44",
  "topic": "py-func",
  "lang": "Python",
  "level": 3,
  "kind": "output",
  "title": "type으로 값의 종류 가리기",
  "question": "다음 Python 프로그램을 실행했을 때 출력되는 결과를 쓰시오.",
  "code": "def weigh(v):\n    if type(v) == type(\"\"):\n        return len(v)\n    elif type(v) == type(0):\n        return v // 10\n    else:\n        return 7\n\na = \"3.14\"\nb = 3.14\nc = [3, 14]\nd = 314\nprint(weigh(a) + weigh(b) + weigh(c) + weigh(d))",
  "answer": [
   "49"
  ],
  "concept": "type(값) 은 그 값의 종류(자료형)를 알려 준다. type(\"\") 은 문자열(str), type(0) 은 정수(int)다. 따옴표로 감싼 값은 안에 숫자가 들어 있어도 문자열이다. 소수점이 있는 수는 실수(float)로, 정수와 다른 종류다. len(문자열) 은 글자 수이며 점도 한 글자로 센다. // 는 나눗셈의 몫만 구한다.",
  "steps": [
   {
    "line": 9,
    "state": "a: 문자열, b: 실수, c: 리스트, d: 정수",
    "explain": "네 값의 종류가 모두 다르다."
   },
   {
    "line": 3,
    "state": "weigh(a): 문자열 → len(\"3.14\") = 4",
    "explain": "3, 점, 1, 4 네 글자다."
   },
   {
    "line": 7,
    "state": "weigh(b): 실수 → 문자열도 정수도 아님 → 7",
    "explain": "3.14는 float 이라 두 조건 모두 거짓이다."
   },
   {
    "line": 7,
    "state": "weigh(c): 리스트 → 7",
    "explain": "리스트도 두 조건에 맞지 않는다."
   },
   {
    "line": 5,
    "state": "weigh(d): 정수 → 314 // 10 = 31",
    "explain": "몫만 구한다."
   },
   {
    "line": 13,
    "state": "4 + 7 + 7 + 31 → 출력: 49",
    "explain": "네 반환값을 더한다."
   }
  ],
  "focus": [
   2,
   4
  ],
  "trap": "\"3.14\" 를 수로 보면 틀린다. 따옴표 안에 있으므로 문자열이고 길이는 점을 포함해 4다. 3.14는 수이지만 정수가 아니므로 type(0) 과 같지 않아 else 로 간다. 리스트 c에 len 을 써서 2라고 하지 않도록 한다. 이 함수는 문자열일 때만 len 을 쓴다.",
  "order": 208,
  "expected": null,
  "setup": null,
  "set": null,
  "dbms": null,
  "exam": "2024-3",
  "verified": "auto"
 },
 {
  "id": "S1",
  "topic": "sql-agg",
  "lang": "SQL",
  "level": 1,
  "kind": "output",
  "title": "집계 함수와 NULL",
  "question": "emp 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오. 한 행의 값은 공백으로 구분하고, 여러 행은 줄을 바꿔 쓴다.",
  "code": "SELECT COUNT(*), COUNT(bonus), SUM(bonus), AVG(salary)\nFROM emp;",
  "answer": [
   "5 2 150 350",
   "5 2 150 350.0"
  ],
  "concept": "NULL은 '값이 없음'을 뜻한다. COUNT(*) 는 행의 수를 세고, COUNT(열) 은 그 열에 값이 있는 행만 센다. SUM과 AVG도 NULL인 행은 빼고 계산한다.",
  "steps": [
   {
    "line": 2,
    "state": "emp: 5행",
    "explain": "bonus는 2행에만, salary는 4행에만 값이 있다."
   },
   {
    "line": 1,
    "state": "COUNT(*)=5, COUNT(bonus)=2",
    "explain": "NULL인 bonus 3개는 세지 않는다."
   },
   {
    "line": 1,
    "state": "SUM(bonus)=150",
    "explain": "50 + 100."
   },
   {
    "line": 1,
    "state": "AVG(salary)=350",
    "explain": "(300 + 400 + 500 + 200) / 4. NULL인 Choi는 나누는 수에도 넣지 않는다."
   },
   {
    "line": 1,
    "state": "결과: 5 2 150 350",
    "explain": "한 행이 나온다."
   }
  ],
  "trap": "AVG는 5로 나누지 않는다. 1400 / 5 = 280으로 계산하면 틀린다.",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);",
  "order": 1,
  "expected": null,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   }
  ]
 },
 {
  "id": "S2",
  "topic": "sql-agg",
  "lang": "SQL",
  "level": 2,
  "kind": "blank",
  "title": "GROUP BY와 HAVING 빈칸",
  "question": "emp 테이블에서 급여 합계가 500 이상인 부서만 출력하려고 한다. 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "SELECT dept, SUM(salary) AS total\nFROM emp\nGROUP BY dept\n____ SUM(salary) >= 500\nORDER BY dept;",
  "answer": [
   "HAVING"
  ],
  "concept": "GROUP BY는 같은 값끼리 묶어 묶음마다 한 행을 만든다. 묶은 결과에 조건을 걸 때는 WHERE가 아니라 HAVING을 쓴다. WHERE는 묶기 전의 행에 조건을 건다.",
  "steps": [
   {
    "line": 3,
    "state": "A: Kim, Lee / B: Park, Choi / C: Jung",
    "explain": "dept가 같은 행끼리 묶는다."
   },
   {
    "line": 1,
    "state": "A=700, B=500, C=200",
    "explain": "B의 Choi는 NULL이라 더하지 않는다."
   },
   {
    "line": 4,
    "state": "A=700, B=500 만 남음",
    "explain": "합계에 거는 조건이므로 HAVING이다."
   },
   {
    "line": 5,
    "state": "결과: A 700 / B 500",
    "explain": "dept 순서로 정렬한다."
   }
  ],
  "focus": [
   4
  ],
  "trap": "집계 함수(SUM, COUNT 등)로 거는 조건은 WHERE에 쓸 수 없다.",
  "expected": "A 700\nB 500",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);",
  "order": 2,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   }
  ]
 },
 {
  "id": "S3",
  "topic": "sql-agg",
  "lang": "SQL",
  "level": 2,
  "kind": "sql",
  "title": "부서별 인원 수 SQL 작성",
  "question": "emp 테이블에서 부서(dept)별 사원 수를 구하는 SQL문을 쓰시오. 결과는 부서, 사원 수 순으로 출력하고 부서의 오름차순으로 정렬한다.",
  "code": "",
  "answer": [
   "SELECT dept, COUNT(*)\nFROM emp\nGROUP BY dept\nORDER BY dept;",
   "SELECT dept, COUNT(id) FROM emp GROUP BY dept ORDER BY dept ASC;"
  ],
  "concept": "묶음마다 개수를 세려면 GROUP BY로 묶고 COUNT(*) 를 쓴다. ORDER BY는 결과를 정렬하며, 따로 쓰지 않으면 작은 값부터(오름차순) 정렬한다.",
  "steps": [
   {
    "line": 2,
    "state": "emp: 5행",
    "explain": "emp 테이블에서 가져온다."
   },
   {
    "line": 3,
    "state": "A: 2행, B: 2행, C: 1행",
    "explain": "dept가 같은 행끼리 묶는다."
   },
   {
    "line": 1,
    "state": "A 2, B 2, C 1",
    "explain": "묶음마다 부서와 행의 수를 고른다."
   },
   {
    "line": 4,
    "state": "결과: A 2 / B 2 / C 1",
    "explain": "부서 이름 순서로 정렬한다."
   }
  ],
  "trap": "SELECT에 쓴 dept는 GROUP BY에도 있어야 한다. GROUP BY를 빼면 전체가 한 묶음이 되어 한 행만 나온다.",
  "expected": "A 2\nB 2\nC 1",
  "ordered": true,
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);",
  "order": 3,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   }
  ]
 },
 {
  "id": "S11",
  "topic": "sql-agg",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "DISTINCT와 결과 행의 수",
  "question": "sale 테이블이 아래와 같을 때, 다음 세 SQL문이 각각 돌려주는 행의 수를 (1), (2), (3) 순서대로 공백으로 구분해 쓰시오.",
  "code": "-- (1)\nSELECT DISTINCT city FROM sale;\n-- (2)\nSELECT COUNT(DISTINCT city) FROM sale;\n-- (3)\nSELECT DISTINCT item FROM sale WHERE qty >= 10;",
  "answer": [
   "4 1 2"
  ],
  "concept": "DISTINCT는 결과에서 값이 같은 행을 하나만 남긴다. COUNT처럼 여러 행을 값 하나로 줄이는 함수를 집계 함수라고 한다. GROUP BY 없이 집계 함수만 쓰면 결과는 항상 한 행이다. COUNT(DISTINCT 열) 은 서로 다른 값이 몇 가지인지 센다. WHERE는 조건에 맞는 행만 남기며, DISTINCT보다 먼저 적용된다.",
  "steps": [
   {
    "line": 2,
    "state": "city: Seoul, Busan, Seoul, Daegu, Busan, Incheon, Seoul",
    "explain": "일곱 행의 city를 꺼낸다."
   },
   {
    "line": 2,
    "state": "(1) Seoul, Busan, Daegu, Incheon → 4행",
    "explain": "같은 값은 하나만 남긴다."
   },
   {
    "line": 4,
    "state": "(2) 값은 4, 행의 수는 1행",
    "explain": "서로 다른 city가 4가지라 4라는 값 하나가 나온다. 묻는 것은 행의 수이므로 1이다."
   },
   {
    "line": 6,
    "state": "qty >= 10: pen(12), pen(20), cup(15)",
    "explain": "WHERE로 먼저 세 행을 고른다."
   },
   {
    "line": 6,
    "state": "(3) pen, cup → 2행",
    "explain": "고른 행의 item에서 같은 값을 하나로 줄인다."
   },
   {
    "line": 6,
    "state": "행의 수: 4 1 2",
    "explain": "(1), (2), (3) 순서다."
   }
  ],
  "focus": [
   4,
   6
  ],
  "trap": "(2)를 4라고 쓰면 틀린다. 4는 결과 안에 들어 있는 값이고, 결과는 한 행뿐이다. (3)은 조건에 맞는 행이 3개지만 pen이 두 번 나와 DISTINCT 뒤에는 2행이다.",
  "order": 17,
  "expected": null,
  "setup": "CREATE TABLE sale (sid INTEGER, item TEXT, city TEXT, qty INTEGER);\nINSERT INTO sale VALUES (1,'pen','Seoul',12),(2,'cup','Busan',5),(3,'pen','Seoul',20),(4,'bag','Daegu',8),(5,'cup','Busan',15),(6,'pen','Incheon',3),(7,'bag','Seoul',9);",
  "check": "SELECT (SELECT COUNT(*) FROM (SELECT DISTINCT city FROM sale)), (SELECT COUNT(*) FROM (SELECT COUNT(DISTINCT city) FROM sale)), (SELECT COUNT(*) FROM (SELECT DISTINCT item FROM sale WHERE qty >= 10))",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-1",
  "verified": "auto",
  "tables": [
   {
    "name": "sale",
    "columns": [
     "sid",
     "item",
     "city",
     "qty"
    ],
    "rows": [
     [
      1,
      "pen",
      "Seoul",
      12
     ],
     [
      2,
      "cup",
      "Busan",
      5
     ],
     [
      3,
      "pen",
      "Seoul",
      20
     ],
     [
      4,
      "bag",
      "Daegu",
      8
     ],
     [
      5,
      "cup",
      "Busan",
      15
     ],
     [
      6,
      "pen",
      "Incheon",
      3
     ],
     [
      7,
      "bag",
      "Seoul",
      9
     ]
    ]
   }
  ]
 },
 {
  "id": "S26",
  "topic": "sql-agg",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "한 열만 꺼내고 같은 값 줄이기",
  "question": "crew 테이블에서 한 열만 골라 같은 값을 하나로 줄인 결과를 구하려고 한다. 이렇게 열을 골라내는 연산을 관계대수에서는 프로젝트(기호 π)라고 하며, π rank (crew) 처럼 쓴다. 이것을 SQL로 쓰고 정렬을 붙이면 아래와 같다. 이 SQL문의 실행 결과를 한 줄에 한 행씩 쓰시오.\n\ncrew(cid, name, rank)\n1 Han chief\n2 Seo staff\n3 Yoon manager\n4 Moon staff\n5 Baek chief\n6 Kang staff\n7 Ryu senior",
  "code": "SELECT DISTINCT rank\nFROM crew\nORDER BY rank;",
  "answer": [
   "chief\nmanager\nsenior\nstaff"
  ],
  "concept": "관계대수는 표에서 원하는 자료를 얻는 연산을 기호로 적는 방법이다. 그중 프로젝트(π)는 표에서 지정한 열만 골라내는 연산이고, 결과에서 같은 행은 하나만 남는다. SQL에서는 SELECT 뒤에 열 이름을 써서 열을 고르고, DISTINCT를 붙여 값이 같은 행을 하나로 줄인다. ORDER BY는 결과를 정렬하며, 방향을 쓰지 않으면 작은 값부터(오름차순)다. 문자는 알파벳 순서로 비교한다.",
  "steps": [
   {
    "line": 2,
    "state": "crew: 7행",
    "explain": "crew 테이블의 일곱 행에서 시작한다."
   },
   {
    "line": 1,
    "state": "rank: chief, staff, manager, staff, chief, staff, senior",
    "explain": "rank 열만 꺼낸다. 아직 일곱 개다."
   },
   {
    "line": 1,
    "state": "chief, staff, manager, senior",
    "explain": "DISTINCT가 같은 값을 하나로 줄인다. staff 세 개와 chief 두 개가 하나씩만 남아 네 행이 된다."
   },
   {
    "line": 3,
    "state": "결과: chief\nmanager\nsenior\nstaff",
    "explain": "알파벳 순서로 정렬한다."
   }
  ],
  "focus": [
   1
  ],
  "trap": "일곱 행을 모두 쓰면 틀린다. 열을 골라낸 뒤 같은 값은 하나만 남으므로 결과는 네 행이다. 한 번만 나온 값(manager, senior)만 남기는 것도 아니다. 여러 번 나온 chief와 staff도 한 번씩은 나온다.",
  "order": 129,
  "expected": null,
  "setup": "CREATE TABLE crew (cid INTEGER, name TEXT, rank TEXT);\nINSERT INTO crew VALUES (1,'Han','chief'),(2,'Seo','staff'),(3,'Yoon','manager'),(4,'Moon','staff'),(5,'Baek','chief'),(6,'Kang','staff'),(7,'Ryu','senior');",
  "set": null,
  "dbms": "SQLite",
  "exam": "2025-2",
  "verified": "auto",
  "tables": [
   {
    "name": "crew",
    "columns": [
     "cid",
     "name",
     "rank"
    ],
    "rows": [
     [
      1,
      "Han",
      "chief"
     ],
     [
      2,
      "Seo",
      "staff"
     ],
     [
      3,
      "Yoon",
      "manager"
     ],
     [
      4,
      "Moon",
      "staff"
     ],
     [
      5,
      "Baek",
      "chief"
     ],
     [
      6,
      "Kang",
      "staff"
     ],
     [
      7,
      "Ryu",
      "senior"
     ]
    ]
   }
  ]
 },
 {
  "id": "S32",
  "topic": "sql-agg",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "NULL이 있는 열의 COUNT와 IN, OR",
  "question": "lend 테이블에 다음 SQL문을 실행했을 때 출력되는 결과를 쓰시오.\n\nlend(lid, days, fee)\n1 3 500\n2 NULL 800\n3 5 NULL\n4 7 800\n5 NULL NULL\n6 5 300\n7 2 1000",
  "code": "SELECT COUNT(fee)\nFROM lend\nWHERE days IN (5, 7) OR fee IN (800, 1000);",
  "answer": [
   "4"
  ],
  "concept": "NULL은 값이 없다는 표시다. IN (값들) 은 열의 값이 괄호 안의 값 중 하나와 같으면 참이다. 열이 NULL이면 무엇과도 같다고 할 수 없어 참이 되지 않는다. OR는 한쪽만 참이어도 참이다. COUNT(*) 는 행의 수를 세지만, COUNT(열) 은 그 열이 NULL이 아닌 행만 센다. WHERE로 행을 먼저 고르고, 그 다음에 COUNT를 한다.",
  "steps": [
   {
    "line": 2,
    "state": "lend: 일곱 행",
    "explain": "days와 fee에 NULL이 섞여 있다."
   },
   {
    "line": 3,
    "state": "days IN (5, 7): 3번, 4번, 6번",
    "explain": "2번과 5번은 days가 NULL이라 참이 아니다."
   },
   {
    "line": 3,
    "state": "fee IN (800, 1000): 2번, 4번, 7번",
    "explain": "3번과 5번은 fee가 NULL이라 참이 아니다."
   },
   {
    "line": 3,
    "state": "OR로 남는 행: 2번, 3번, 4번, 6번, 7번 → 5행",
    "explain": "한쪽만 참이어도 남는다. 1번과 5번은 양쪽 다 참이 아니다."
   },
   {
    "line": 1,
    "state": "fee: 800, NULL, 800, 300, 1000",
    "explain": "남은 다섯 행의 fee다. 3번의 fee가 NULL이다."
   },
   {
    "line": 1,
    "state": "NULL을 빼고 센다 → 결과: 4",
    "explain": "COUNT(fee) 는 fee가 NULL이 아닌 행만 센다."
   }
  ],
  "focus": [
   1,
   3
  ],
  "trap": "남은 행은 5개지만 답은 5가 아니다. COUNT(fee) 는 fee가 NULL인 3번 행을 세지 않는다. 반대로 2번 행은 days가 NULL이어도 fee가 800이라 OR 조건이 참이 되어 남는다. NULL이 있다고 행을 무조건 빼면 안 된다.",
  "order": 149,
  "expected": null,
  "setup": "CREATE TABLE lend (lid INTEGER, days INTEGER, fee INTEGER);\nINSERT INTO lend VALUES (1,3,500),(2,NULL,800),(3,5,NULL),(4,7,800),(5,NULL,NULL),(6,5,300),(7,2,1000);",
  "set": null,
  "dbms": "SQLite",
  "exam": "2025-3",
  "verified": "auto",
  "tables": [
   {
    "name": "lend",
    "columns": [
     "lid",
     "days",
     "fee"
    ],
    "rows": [
     [
      1,
      3,
      500
     ],
     [
      2,
      "NULL",
      800
     ],
     [
      3,
      5,
      "NULL"
     ],
     [
      4,
      7,
      800
     ],
     [
      5,
      "NULL",
      "NULL"
     ],
     [
      6,
      5,
      300
     ],
     [
      7,
      2,
      1000
     ]
    ]
   }
  ]
 },
 {
  "id": "S37",
  "topic": "sql-agg",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "AND와 OR가 섞인 조건의 행 수",
  "question": "staff 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오.",
  "code": "SELECT COUNT(*)\nFROM staff\nWHERE sno > 300\n  AND pay >= 4000 OR sno = 100;",
  "answer": [
   "3"
  ],
  "concept": "WHERE는 조건이 참인 행만 남긴다. AND는 양쪽이 모두 참일 때, OR는 한쪽이라도 참일 때 참이다. 한 조건 안에 AND와 OR가 함께 있으면 괄호가 없어도 AND를 먼저 묶어서 계산한다. 그래서 이 조건은 '(sno > 300 AND pay >= 4000) OR sno = 100' 과 같다. COUNT(*)는 남은 행의 수를 세는 집계 함수(여러 행을 값 하나로 줄이는 함수)다.",
  "steps": [
   {
    "line": 2,
    "state": "staff: (100, 2500), (200, 4500), (300, 5000), (400, 3800), (500, 4200), (600, 4000)",
    "explain": "sno와 pay만 적은 여섯 행이다."
   },
   {
    "line": 4,
    "state": "조건: (sno > 300 AND pay >= 4000) OR sno = 100",
    "explain": "AND를 먼저 묶는다."
   },
   {
    "line": 3,
    "state": "sno > 300 AND pay >= 4000: 500(4200), 600(4000)",
    "explain": "400은 pay가 3800이라 빠진다. 4000은 >= 4000에 들어간다."
   },
   {
    "line": 4,
    "state": "OR sno = 100: 100 추가 → 100, 500, 600",
    "explain": "100번은 pay가 2500이지만 OR 쪽 조건만으로 참이 된다."
   },
   {
    "line": 1,
    "state": "결과: 3",
    "explain": "남은 행은 3개다."
   }
  ],
  "focus": [
   3,
   4
  ],
  "trap": "줄바꿈 모양 때문에 'sno > 300 AND (pay >= 4000 OR sno = 100)' 으로 읽으면 2가 나온다. 틀린 답이다. 줄을 어떻게 나누든 AND가 OR보다 먼저 묶인다. 그래서 sno가 100인 행은 pay가 낮아도 세어진다. 200번과 300번은 pay가 높지만 sno > 300이 아니라서 빠진다.",
  "order": 169,
  "expected": null,
  "setup": "CREATE TABLE staff (sno INTEGER, sname TEXT, pay INTEGER);\nINSERT INTO staff VALUES (100,'Kang',2500),(200,'Moon',4500),(300,'Ryu',5000),(400,'Shin',3800),(500,'Jang',4200),(600,'Oh',4000);",
  "set": null,
  "dbms": "SQLite",
  "exam": "2024-1",
  "verified": "auto",
  "tables": [
   {
    "name": "staff",
    "columns": [
     "sno",
     "sname",
     "pay"
    ],
    "rows": [
     [
      100,
      "Kang",
      2500
     ],
     [
      200,
      "Moon",
      4500
     ],
     [
      300,
      "Ryu",
      5000
     ],
     [
      400,
      "Shin",
      3800
     ],
     [
      500,
      "Jang",
      4200
     ],
     [
      600,
      "Oh",
      4000
     ]
    ]
   }
  ]
 },
 {
  "id": "S4",
  "topic": "sql-order",
  "lang": "SQL",
  "level": 1,
  "kind": "output",
  "title": "LIKE와 정렬",
  "question": "emp 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오. 한 행의 값은 공백으로 구분하고, 여러 행은 줄을 바꿔 쓴다.",
  "code": "SELECT name, salary\nFROM emp\nWHERE name LIKE 'K%' OR name LIKE '%g'\nORDER BY salary DESC;",
  "answer": [
   "Kim 300\nJung 200"
  ],
  "concept": "LIKE는 글자 모양으로 찾는다. % 는 '아무 글자나 0개 이상'이라는 뜻이어서 'K%' 는 K로 시작하는 것, '%g' 는 g로 끝나는 것이다. ORDER BY 뒤의 DESC는 큰 값부터 정렬한다는 뜻이다.",
  "steps": [
   {
    "line": 3,
    "state": "Kim, Jung",
    "explain": "K로 시작하는 Kim, g로 끝나는 Jung이 남는다."
   },
   {
    "line": 4,
    "state": "Kim(300), Jung(200)",
    "explain": "salary가 큰 순서."
   },
   {
    "line": 1,
    "state": "결과: Kim 300 / Jung 200",
    "explain": "name과 salary를 출력한다."
   }
  ],
  "focus": [
   4
  ],
  "trap": "DESC는 내림차순이다. 작은 값부터 쓰면 틀린다.",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);",
  "order": 1,
  "expected": null,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   }
  ]
 },
 {
  "id": "S14",
  "topic": "sql-order",
  "lang": "SQL",
  "level": 3,
  "kind": "blank",
  "title": "LIKE 패턴과 내림차순 정렬",
  "question": "product 테이블에서 상품명(pname)이 P로 시작하는 상품을 모두 찾아, 가격(price)이 높은 것부터 출력하려고 한다. 빈칸에 들어갈 패턴을 쓰시오.",
  "code": "SELECT pname, price\nFROM product\nWHERE pname LIKE '____'\nORDER BY price DESC;",
  "answer": [
   "P%"
  ],
  "concept": "LIKE는 문자열이 어떤 모양(패턴)과 맞는지 검사한다. 패턴에서 % 는 0글자 이상의 아무 글자들을, _ 는 정확히 한 글자를 뜻한다. ORDER BY는 결과를 정렬한다. 열 이름 뒤에 DESC를 쓰면 큰 값부터(내림차순), 쓰지 않거나 ASC를 쓰면 작은 값부터(오름차순) 정렬한다.",
  "steps": [
   {
    "line": 2,
    "state": "product: Pen 300, Pencil 500, Paper 200, Pin 400, Cup 900, Pad 150",
    "explain": "product 테이블의 여섯 행에서 시작한다."
   },
   {
    "line": 3,
    "state": "Pen, Pencil, Paper, Pin, Pad",
    "explain": "P 뒤에 몇 글자가 오든 맞아야 하므로 P% 다. Cup은 P로 시작하지 않아 빠진다."
   },
   {
    "line": 1,
    "state": "Pen 300, Pencil 500, Paper 200, Pin 400, Pad 150",
    "explain": "남은 행에서 상품명과 가격을 고른다."
   },
   {
    "line": 4,
    "state": "결과: Pencil 500\nPin 400\nPen 300\nPaper 200\nPad 150",
    "explain": "DESC이므로 가격이 큰 것부터 나온다."
   }
  ],
  "focus": [
   3
  ],
  "trap": "% 와 _ 를 헷갈리지 않는다. _ 는 한 글자만 대신하므로 P__ 로 쓰면 세 글자인 Pen, Pin, Pad만 나오고 Pencil과 Paper가 빠진다. 큰 값부터 정렬하는 키워드는 DESC이고, ASC는 작은 값부터다.",
  "order": 27,
  "expected": "Pencil 500\nPin 400\nPen 300\nPaper 200\nPad 150",
  "setup": "CREATE TABLE product (pid INTEGER, pname TEXT, price INTEGER);\nINSERT INTO product VALUES (1,'Pen',300),(2,'Pencil',500),(3,'Paper',200),(4,'Pin',400),(5,'Cup',900),(6,'Pad',150);",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-2",
  "verified": "auto",
  "tables": [
   {
    "name": "product",
    "columns": [
     "pid",
     "pname",
     "price"
    ],
    "rows": [
     [
      1,
      "Pen",
      300
     ],
     [
      2,
      "Pencil",
      500
     ],
     [
      3,
      "Paper",
      200
     ],
     [
      4,
      "Pin",
      400
     ],
     [
      5,
      "Cup",
      900
     ],
     [
      6,
      "Pad",
      150
     ]
    ]
   }
  ]
 },
 {
  "id": "S19",
  "topic": "sql-order",
  "lang": "SQL",
  "level": 3,
  "kind": "blank",
  "title": "가격이 높은 순으로 정렬",
  "question": "product 테이블에서 상품 이름(pname)과 가격(price)을 가격이 높은 것부터 차례로 출력하려고 한다. 빈칸에는 ① 정렬을 뜻하는 키워드, ② 정렬 기준이 되는 열 이름, ③ 정렬 방향이 차례로 들어간다. 빈칸에 들어갈 내용을 ①, ②, ③ 순서대로 공백으로 구분해 쓰시오.",
  "code": "SELECT pname, price\nFROM product\n____;",
  "answer": [
   "ORDER BY price DESC"
  ],
  "concept": "ORDER BY는 결과의 행을 정렬하는 키워드다. 'ORDER BY 열 이름 방향' 순서로 쓴다. 방향은 ASC(오름차순, 작은 값부터)와 DESC(내림차순, 큰 값부터) 두 가지이고, 쓰지 않으면 ASC다. ORDER BY는 SELECT문의 맨 끝에 온다.",
  "steps": [
   {
    "line": 2,
    "state": "pen 1200 / note 3500 / tape 800 / bag 9000",
    "explain": "정렬하기 전의 네 행이다."
   },
   {
    "line": 3,
    "state": "① ORDER BY ② price ③ DESC",
    "explain": "가격이 기준이므로 열은 price, 높은 것부터이므로 방향은 DESC다."
   },
   {
    "line": 3,
    "state": "9000 → 3500 → 1200 → 800",
    "explain": "큰 값부터 늘어놓는다."
   },
   {
    "line": 1,
    "state": "결과: bag 9000 / note 3500 / pen 1200 / tape 800",
    "explain": "이름과 가격 두 열을 출력한다."
   }
  ],
  "focus": [
   3
  ],
  "trap": "높은 것부터는 DESC다. 방향을 쓰지 않거나 ASC를 쓰면 낮은 것부터 나온다. 키워드는 ORDER 하나가 아니라 ORDER BY 두 단어이고, SORT BY나 DESCENDING이라고 쓰지 않는다. 열 이름은 pname이 아니라 정렬 기준인 price다.",
  "order": 39,
  "expected": "bag 9000\nnote 3500\npen 1200\ntape 800",
  "setup": "CREATE TABLE product (pid INTEGER, pname TEXT, price INTEGER);\nINSERT INTO product VALUES (1,'pen',1200),(2,'note',3500),(3,'tape',800),(4,'bag',9000);",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-3",
  "verified": "auto",
  "tables": [
   {
    "name": "product",
    "columns": [
     "pid",
     "pname",
     "price"
    ],
    "rows": [
     [
      1,
      "pen",
      1200
     ],
     [
      2,
      "note",
      3500
     ],
     [
      3,
      "tape",
      800
     ],
     [
      4,
      "bag",
      9000
     ]
    ]
   }
  ]
 },
 {
  "id": "S5",
  "topic": "sql-join",
  "lang": "SQL",
  "level": 2,
  "kind": "output",
  "title": "LEFT JOIN과 COUNT",
  "question": "emp, dept 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오. 한 행의 값은 공백으로 구분하고, 여러 행은 줄을 바꿔 쓴다.",
  "code": "SELECT d.dname, COUNT(e.id)\nFROM dept d LEFT JOIN emp e ON d.dept = e.dept\nGROUP BY d.dname\nORDER BY d.dname;",
  "answer": [
   "Dev 2\nHR 0\nSales 2"
  ],
  "concept": "조인은 두 테이블을 조건이 맞는 행끼리 옆으로 붙이는 것이다. LEFT JOIN은 왼쪽 테이블의 행을 모두 남기고, 짝이 없으면 오른쪽 열을 NULL로 채운다.",
  "steps": [
   {
    "line": 2,
    "state": "Sales-Kim, Sales-Lee, Dev-Park, Dev-Choi, HR-NULL",
    "explain": "HR(D)은 짝이 되는 사원이 없지만 남는다."
   },
   {
    "line": 3,
    "state": "Dev: 2행, HR: 1행, Sales: 2행",
    "explain": "부서 이름으로 묶는다."
   },
   {
    "line": 1,
    "state": "Dev 2, HR 0, Sales 2",
    "explain": "COUNT(e.id) 는 NULL을 세지 않아 HR은 0이다."
   },
   {
    "line": 4,
    "state": "결과: Dev 2 / HR 0 / Sales 2",
    "explain": "이름의 알파벳 순서."
   }
  ],
  "focus": [
   1,
   2
  ],
  "trap": "HR은 결과에서 빠지지 않는다. 그리고 COUNT(*) 였다면 HR은 1이 된다. emp의 C 부서(Jung)는 dept에 없어 나오지 않는다.",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);\nCREATE TABLE dept (dept TEXT, dname TEXT);\nINSERT INTO dept VALUES ('A','Sales'),('B','Dev'),('D','HR');",
  "order": 1,
  "expected": null,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   },
   {
    "name": "dept",
    "columns": [
     "dept",
     "dname"
    ],
    "rows": [
     [
      "A",
      "Sales"
     ],
     [
      "B",
      "Dev"
     ],
     [
      "D",
      "HR"
     ]
    ]
   }
  ]
 },
 {
  "id": "S8",
  "topic": "sql-join",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "LEFT JOIN 뒤 NULL 조건",
  "question": "emp, dept 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오. 한 행의 값은 공백으로 구분하고, 여러 행은 줄을 바꿔 쓴다.",
  "code": "SELECT COUNT(*), COUNT(d.dname), SUM(e.salary)\nFROM emp e LEFT JOIN dept d ON e.dept = d.dept\nWHERE d.dname IS NULL OR e.bonus IS NULL;",
  "answer": [
   "3 2 600"
  ],
  "concept": "LEFT JOIN에서 짝이 없는 행은 오른쪽 열이 NULL이 된다. 그래서 '오른쪽 열 IS NULL' 조건으로 짝이 없는 행을 찾을 수 있다. NULL인지 확인할 때는 = 이 아니라 IS NULL 을 쓴다.",
  "steps": [
   {
    "line": 2,
    "state": "Kim-Sales, Lee-Sales, Park-Dev, Choi-Dev, Jung-NULL",
    "explain": "emp가 왼쪽이라 5행이 모두 남는다. C 부서는 dept에 없어 Jung의 dname은 NULL이다."
   },
   {
    "line": 3,
    "state": "Lee, Choi, Jung",
    "explain": "Lee와 Choi는 bonus가 NULL, Jung은 dname이 NULL(bonus도 NULL)이다."
   },
   {
    "line": 1,
    "state": "COUNT(*)=3, COUNT(d.dname)=2",
    "explain": "Jung의 dname은 NULL이라 세지 않는다."
   },
   {
    "line": 1,
    "state": "SUM(e.salary)=600",
    "explain": "400 + 200. Choi의 salary는 NULL이라 더하지 않는다."
   },
   {
    "line": 1,
    "state": "결과: 3 2 600",
    "explain": "한 행이 나온다."
   }
  ],
  "focus": [
   1,
   3
  ],
  "trap": "세 집계가 각각 다른 NULL을 건너뛴다. COUNT(*) 는 아무것도 건너뛰지 않는다.",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);\nCREATE TABLE dept (dept TEXT, dname TEXT);\nINSERT INTO dept VALUES ('A','Sales'),('B','Dev'),('D','HR');",
  "order": 2,
  "expected": null,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   },
   {
    "name": "dept",
    "columns": [
     "dept",
     "dname"
    ],
    "rows": [
     [
      "A",
      "Sales"
     ],
     [
      "B",
      "Dev"
     ],
     [
      "D",
      "HR"
     ]
    ]
   }
  ]
 },
 {
  "id": "S16",
  "topic": "sql-join",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "외부 조인으로 짝 없는 행 세기",
  "question": "member, rental 테이블에 다음 SQL문을 실행했을 때 출력되는 결과를 쓰시오.\n\nmember(mid, name)\n1 Ahn\n2 Bae\n3 Cho\n4 Do\n5 Eom\n6 Go\n\nrental(rid, mid, book)\n11 1 DB\n12 1 OS\n13 3 C\n14 3 Java\n15 3 SQL\n16 5 Net\n17 9 Web",
  "code": "SELECT COUNT(*)\nFROM rental r RIGHT OUTER JOIN member m\n  ON r.mid = m.mid\nWHERE r.rid IS NULL;",
  "answer": [
   "3"
  ],
  "concept": "조인은 두 표의 행을 조건이 맞는 것끼리 옆으로 붙이는 것이다. 외부 조인은 짝이 없는 행도 버리지 않고 남긴다. RIGHT OUTER JOIN은 JOIN의 오른쪽에 쓴 표의 행을 모두 남기고, 짝이 없으면 왼쪽 표의 열을 NULL(값이 없음)로 채운다. NULL인지는 = 가 아니라 IS NULL로 검사한다.",
  "steps": [
   {
    "line": 2,
    "state": "남기는 표: member (오른쪽)",
    "explain": "RIGHT이므로 JOIN 오른쪽에 쓴 member의 여섯 행은 모두 남는다."
   },
   {
    "line": 3,
    "state": "Ahn 2행, Cho 3행, Eom 1행",
    "explain": "mid가 같은 대여마다 한 행씩 생긴다. 대여가 여러 건인 회원은 행이 늘어난다."
   },
   {
    "line": 3,
    "state": "Bae, Do, Go: 각 1행 (r 쪽은 NULL)",
    "explain": "대여가 없는 회원도 한 행씩 남고, rental의 열은 NULL이 된다. mid가 9인 대여는 맞는 회원이 없어 버려진다."
   },
   {
    "line": 3,
    "state": "조인 결과: 2 + 3 + 1 + 3 = 9행",
    "explain": "조건으로 거르기 전의 행 수다."
   },
   {
    "line": 4,
    "state": "r.rid가 NULL인 행: Bae, Do, Go",
    "explain": "짝이 없어 NULL로 채워진 행만 남긴다."
   },
   {
    "line": 1,
    "state": "결과: 3",
    "explain": "남은 행의 수를 센다."
   }
  ],
  "focus": [
   2,
   4
  ],
  "trap": "남는 쪽은 RIGHT라는 말 그대로 JOIN 오른쪽의 member다. 왼쪽의 rental을 남긴다고 보면 대여 일곱 건이 모두 남는데, 그 행들은 r.rid에 값이 있어 조건에 맞는 행이 없으므로 0으로 틀린다. 조인 결과는 회원 수 6행이 아니라 대여 건수만큼 늘어난 9행이라는 것도 확인한다.",
  "order": 29,
  "expected": null,
  "setup": "CREATE TABLE member (mid INTEGER, name TEXT);\nINSERT INTO member VALUES (1,'Ahn'),(2,'Bae'),(3,'Cho'),(4,'Do'),(5,'Eom'),(6,'Go');\nCREATE TABLE rental (rid INTEGER, mid INTEGER, book TEXT);\nINSERT INTO rental VALUES (11,1,'DB'),(12,1,'OS'),(13,3,'C'),(14,3,'Java'),(15,3,'SQL'),(16,5,'Net'),(17,9,'Web');",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-2",
  "verified": "auto",
  "tables": [
   {
    "name": "member",
    "columns": [
     "mid",
     "name"
    ],
    "rows": [
     [
      1,
      "Ahn"
     ],
     [
      2,
      "Bae"
     ],
     [
      3,
      "Cho"
     ],
     [
      4,
      "Do"
     ],
     [
      5,
      "Eom"
     ],
     [
      6,
      "Go"
     ]
    ]
   },
   {
    "name": "rental",
    "columns": [
     "rid",
     "mid",
     "book"
    ],
    "rows": [
     [
      11,
      1,
      "DB"
     ],
     [
      12,
      1,
      "OS"
     ],
     [
      13,
      3,
      "C"
     ],
     [
      14,
      3,
      "Java"
     ],
     [
      15,
      3,
      "SQL"
     ],
     [
      16,
      5,
      "Net"
     ],
     [
      17,
      9,
      "Web"
     ]
    ]
   }
  ]
 },
 {
  "id": "S18",
  "topic": "sql-join",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "빌린 적 없는 회원 수",
  "question": "member 테이블과 rental 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오.",
  "code": "SELECT COUNT(*)\nFROM member m\nLEFT JOIN rental r ON m.mid = r.mid\nWHERE r.mid IS NULL;",
  "answer": [
   "2"
  ],
  "concept": "JOIN은 두 테이블의 행을 조건에 맞춰 옆으로 붙이는 것이다. LEFT JOIN은 왼쪽 테이블(member)의 행을 모두 남긴다. 오른쪽(rental)에 짝이 없는 행은 오른쪽 열을 모두 NULL(값 없음)로 채워 한 행으로 남긴다. 그래서 '오른쪽 열 IS NULL' 조건을 걸면 짝이 없는 행만 고를 수 있다. COUNT(*)는 남은 행의 수를 센다.",
  "steps": [
   {
    "line": 3,
    "state": "Han-없음 / Seo-tent / Seo-chair / Yoon-없음 / Bae-lamp / Noh-stove",
    "explain": "Seo는 두 번 빌려 두 행이 된다. 붙인 결과는 모두 6행이다."
   },
   {
    "line": 3,
    "state": "Han, Yoon 행의 r.mid = NULL",
    "explain": "짝이 없는 회원은 rental 쪽 열이 NULL로 채워진다."
   },
   {
    "line": 4,
    "state": "남는 행: Han, Yoon",
    "explain": "r.mid가 NULL인 행만 남긴다."
   },
   {
    "line": 1,
    "state": "결과: 2",
    "explain": "남은 행은 2개다."
   }
  ],
  "focus": [
   3,
   4
  ],
  "trap": "member의 전체 행 수 5, 붙인 뒤의 전체 행 수 6, 짝이 있는 행 수 4를 쓰면 틀린다. IS NULL 조건은 한 번도 빌리지 않은 회원의 행만 남긴다.",
  "order": 38,
  "expected": null,
  "setup": "CREATE TABLE member (mid INTEGER, mname TEXT);\nINSERT INTO member VALUES (1,'Han'),(2,'Seo'),(3,'Yoon'),(4,'Bae'),(5,'Noh');\nCREATE TABLE rental (rid INTEGER, mid INTEGER, item TEXT);\nINSERT INTO rental VALUES (11,2,'tent'),(12,4,'lamp'),(13,2,'chair'),(14,5,'stove');",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-3",
  "verified": "auto",
  "tables": [
   {
    "name": "member",
    "columns": [
     "mid",
     "mname"
    ],
    "rows": [
     [
      1,
      "Han"
     ],
     [
      2,
      "Seo"
     ],
     [
      3,
      "Yoon"
     ],
     [
      4,
      "Bae"
     ],
     [
      5,
      "Noh"
     ]
    ]
   },
   {
    "name": "rental",
    "columns": [
     "rid",
     "mid",
     "item"
    ],
    "rows": [
     [
      11,
      2,
      "tent"
     ],
     [
      12,
      4,
      "lamp"
     ],
     [
      13,
      2,
      "chair"
     ],
     [
      14,
      5,
      "stove"
     ]
    ]
   }
  ]
 },
 {
  "id": "S21",
  "topic": "sql-join",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "FROM에 테이블 두 개를 쓴 조인",
  "question": "member, point 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오. 한 행을 한 줄에 쓰고 열은 공백으로 구분한다.",
  "code": "SELECT mname, score\nFROM member, point\nWHERE member.mid = point.mid AND score >= 700\nORDER BY score DESC;",
  "answer": [
   "Kang 950\nShin 700"
  ],
  "concept": "조인은 두 테이블의 행을 짝지어 하나의 결과로 만드는 것이다. FROM 뒤에 테이블 두 개를 쉼표로 나열하면 두 테이블의 행을 짝지을 수 있는 모든 경우가 만들어진다. 그중에서 WHERE의 member.mid = point.mid 조건이 번호가 같은 짝만 남긴다. AND는 앞뒤 조건이 모두 참인 행만 남긴다. ORDER BY score DESC 는 score가 큰 것부터 차례로 늘어놓는다.",
  "steps": [
   {
    "line": 2,
    "state": "member 4행 × point 5행 = 20가지 짝",
    "explain": "두 테이블의 행을 짝지을 수 있는 모든 경우다."
   },
   {
    "line": 3,
    "state": "Kang-950, Oh-300, Shin-700, Shin-650",
    "explain": "mid가 같은 짝만 남는다. member의 Baek(4)은 point에 없고, point의 mid 7은 member에 없어 빠진다."
   },
   {
    "line": 3,
    "state": "Kang-950, Shin-700",
    "explain": "700 이상만 남는다. 700은 포함된다."
   },
   {
    "line": 1,
    "state": "열: mname, score",
    "explain": "이름과 점수만 꺼낸다."
   },
   {
    "line": 4,
    "state": "Kang 950\nShin 700",
    "explain": "점수가 큰 행부터 나온다."
   }
  ],
  "focus": [
   3
  ],
  "trap": "point에서 점수가 가장 높은 990점 행은 mid가 7인데, member에 7번 회원이 없어 짝을 이루지 못하고 빠진다. 점수만 보고 세 행이라고 답하면 틀린다. Shin은 point에 두 행이 있지만 650은 조건에 맞지 않아 700인 행만 남는다.",
  "order": 109,
  "expected": null,
  "setup": "CREATE TABLE member (mid INTEGER, mname TEXT);\nINSERT INTO member VALUES (1,'Kang'),(2,'Oh'),(3,'Shin'),(4,'Baek');\nCREATE TABLE point (mid INTEGER, score INTEGER);\nINSERT INTO point VALUES (1,950),(2,300),(3,700),(3,650),(7,990);",
  "set": null,
  "dbms": "SQLite",
  "exam": "2025-1",
  "verified": "auto",
  "tables": [
   {
    "name": "member",
    "columns": [
     "mid",
     "mname"
    ],
    "rows": [
     [
      1,
      "Kang"
     ],
     [
      2,
      "Oh"
     ],
     [
      3,
      "Shin"
     ],
     [
      4,
      "Baek"
     ]
    ]
   },
   {
    "name": "point",
    "columns": [
     "mid",
     "score"
    ],
    "rows": [
     [
      1,
      950
     ],
     [
      2,
      300
     ],
     [
      3,
      700
     ],
     [
      3,
      650
     ],
     [
      7,
      990
     ]
    ]
   }
  ]
 },
 {
  "id": "S31",
  "topic": "sql-join",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "CROSS JOIN과 LIKE 패턴",
  "question": "city 테이블과 rule 테이블에 다음 SQL문을 실행했을 때 출력되는 결과를 쓰시오.\n\ncity(cname)\nSEOUL\nSUWON\nBUSAN\nSOKCHO\nDAEGU\n\nrule(pat)\nS%\n%O%\n_U%",
  "code": "SELECT COUNT(*)\nFROM city CROSS JOIN rule\nWHERE cname LIKE pat;",
  "answer": [
   "8"
  ],
  "concept": "CROSS JOIN은 두 테이블의 행을 가능한 모든 짝으로 묶는다. 5행과 3행이면 15개의 짝이 생긴다. LIKE는 문자열이 어떤 모양(패턴)과 맞는지 검사한다. 패턴에서 % 는 0글자 이상의 아무 글자들을, _ 는 정확히 한 글자를 뜻한다. 여기서는 패턴이 rule 테이블의 pat 열에 들어 있어, 짝마다 도시 이름을 그 행의 패턴과 맞춰 본다. COUNT(*) 는 남은 행의 수다.",
  "steps": [
   {
    "line": 2,
    "state": "5행 × 3행 = 15개의 짝",
    "explain": "도시 하나마다 패턴 세 개가 모두 붙는다."
   },
   {
    "line": 3,
    "state": "S% : SEOUL, SUWON, SOKCHO → 3",
    "explain": "S로 시작하는 이름이다."
   },
   {
    "line": 3,
    "state": "%O% : SEOUL, SUWON, SOKCHO → 3",
    "explain": "어디든 O가 들어 있는 이름이다. BUSAN과 DAEGU에는 O가 없다."
   },
   {
    "line": 3,
    "state": "_U% : SUWON, BUSAN → 2",
    "explain": "둘째 글자가 U인 이름이다. SEOUL의 U는 넷째, DAEGU의 U는 다섯째 글자다."
   },
   {
    "line": 1,
    "state": "3 + 3 + 2 = 8 → 결과: 8",
    "explain": "조건에 맞는 짝의 수를 센다."
   }
  ],
  "focus": [
   2,
   3
  ],
  "trap": "도시의 수를 세는 것이 아니라 (도시, 패턴) 짝의 수를 센다. SUWON은 세 패턴에 모두 맞아 3번 세어진다. 겹친다고 빼면 안 된다. _ 는 정확히 한 글자이므로 _U% 는 'U가 들어 있는 이름'이 아니라 '둘째 글자가 U인 이름'이다.",
  "order": 148,
  "expected": null,
  "setup": "CREATE TABLE city (cname TEXT);\nINSERT INTO city VALUES ('SEOUL'),('SUWON'),('BUSAN'),('SOKCHO'),('DAEGU');\nCREATE TABLE rule (pat TEXT);\nINSERT INTO rule VALUES ('S%'),('%O%'),('_U%');",
  "set": null,
  "dbms": "SQLite",
  "exam": "2025-3",
  "verified": "auto",
  "tables": [
   {
    "name": "city",
    "columns": [
     "cname"
    ],
    "rows": [
     [
      "SEOUL"
     ],
     [
      "SUWON"
     ],
     [
      "BUSAN"
     ],
     [
      "SOKCHO"
     ],
     [
      "DAEGU"
     ]
    ]
   },
   {
    "name": "rule",
    "columns": [
     "pat"
    ],
    "rows": [
     [
      "S%"
     ],
     [
      "%O%"
     ],
     [
      "_U%"
     ]
    ]
   }
  ]
 },
 {
  "id": "S6",
  "topic": "sql-sub",
  "lang": "SQL",
  "level": 2,
  "kind": "output",
  "title": "평균보다 큰 행",
  "question": "emp 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오. 한 행의 값은 공백으로 구분하고, 여러 행은 줄을 바꿔 쓴다.",
  "code": "SELECT name\nFROM emp\nWHERE salary > (SELECT AVG(salary) FROM emp)\nORDER BY name;",
  "answer": [
   "Lee\nPark"
  ],
  "concept": "서브쿼리는 SQL문 안에 괄호로 넣은 또 하나의 SELECT문이다. 안쪽이 먼저 실행되어 값 하나가 되고, 바깥쪽이 그 값을 쓴다.",
  "steps": [
   {
    "line": 3,
    "state": "AVG(salary)=350",
    "explain": "괄호 안이 먼저 계산된다. NULL은 빼고 평균을 낸다."
   },
   {
    "line": 3,
    "state": "Lee(400), Park(500)",
    "explain": "350보다 큰 행. Choi는 NULL이라 비교 결과가 참이 아니다."
   },
   {
    "line": 4,
    "state": "결과: Lee / Park",
    "explain": "이름 순서로 정렬한다."
   }
  ],
  "focus": [
   3
  ],
  "trap": "NULL은 어떤 값과 비교해도 참이 되지 않는다. Choi는 결과에 나오지 않는다.",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);",
  "order": 1,
  "expected": null,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   }
  ]
 },
 {
  "id": "S9",
  "topic": "sql-sub",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "상관 서브쿼리",
  "question": "emp 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오. 한 행의 값은 공백으로 구분하고, 여러 행은 줄을 바꿔 쓴다.",
  "code": "SELECT name\nFROM emp e\nWHERE e.salary > (SELECT AVG(s.salary)\n                  FROM emp s\n                  WHERE s.dept = e.dept AND s.id <> e.id);",
  "answer": [
   "Lee"
  ],
  "concept": "바깥 SELECT의 행 값을 안쪽에서 쓰는 서브쿼리를 상관 서브쿼리라 한다. 바깥 행 하나마다 안쪽이 다시 계산된다. 여기서는 '같은 부서의 다른 사원들 평균'을 구한다. <> 는 '같지 않다'는 뜻이다. 평균을 낼 값이 하나도 없으면 AVG는 NULL이 된다.",
  "steps": [
   {
    "line": 5,
    "state": "Kim(A, 300): 다른 A 사원 평균 = 400",
    "explain": "Lee만 남는다. 300 > 400 은 거짓."
   },
   {
    "line": 5,
    "state": "Lee(A, 400): 다른 A 사원 평균 = 300",
    "explain": "400 > 300 은 참이다."
   },
   {
    "line": 5,
    "state": "Park(B, 500): 다른 B 사원 평균 = NULL",
    "explain": "Choi의 salary가 NULL이라 평균을 낼 값이 없다. NULL과 비교하면 참이 아니다."
   },
   {
    "line": 5,
    "state": "Choi(B, NULL), Jung(C, 200): 참이 아님",
    "explain": "Choi는 자기 급여가 NULL이고, Jung은 같은 부서에 다른 사원이 없어 평균이 NULL이다."
   },
   {
    "line": 1,
    "state": "결과: Lee",
    "explain": "한 행만 나온다."
   }
  ],
  "focus": [
   3,
   5
  ],
  "trap": "Park은 급여가 가장 높지만 결과에 나오지 않는다. 비교할 평균이 NULL이기 때문이다.",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);",
  "order": 2,
  "expected": null,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   }
  ]
 },
 {
  "id": "S13",
  "topic": "sql-sub",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "조인과 평균 서브쿼리, COUNT",
  "question": "staff, team 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오.",
  "code": "SELECT COUNT(*)\nFROM staff s JOIN team t ON s.dno = t.dno\nWHERE s.pay > (SELECT AVG(pay) FROM staff);",
  "answer": [
   "2"
  ],
  "concept": "조인은 두 테이블을 조건이 맞는 행끼리 옆으로 붙이는 것이다. JOIN만 쓰면 내부 조인이라서 양쪽에 짝이 있는 행만 남는다. 서브쿼리는 SQL문 안에 괄호로 넣은 또 하나의 SELECT문이다. 여기서는 값 하나(평균)를 돌려주며, 바깥의 FROM과는 따로 staff 전체를 가지고 계산한다. COUNT(*) 는 남은 행의 수를 센다.",
  "steps": [
   {
    "line": 3,
    "state": "AVG(pay) = (450+400+500+350+200+100+800) / 7 = 400",
    "explain": "괄호 안은 staff 일곱 행 전체의 평균이다. 팀이 없는 Ryu의 800도 들어간다."
   },
   {
    "line": 2,
    "state": "조인 결과: Han, Seo, Yoon, Moon, Bae, Nam (6행)",
    "explain": "Ryu의 dno 40은 team에 없어 빠진다. team의 50번은 사원이 없어 빠진다."
   },
   {
    "line": 3,
    "state": "pay > 400: Han(450), Yoon(500)",
    "explain": "Seo는 400으로 평균과 같아서 빠진다. > 는 같은 값을 넣지 않는다."
   },
   {
    "line": 1,
    "state": "결과: 2",
    "explain": "남은 행은 사원 두 명이다."
   }
  ],
  "focus": [
   2,
   3
  ],
  "trap": "세 군데에서 틀리기 쉽다. 평균은 조인에 걸리지 않는 Ryu까지 넣은 400이다(조인된 6명만으로 내면 다른 값이 된다). 평균과 같은 Seo(400)는 > 조건에 맞지 않는다. 그리고 세는 것은 부서의 수가 아니라 사원의 수다. 두 사람 모두 10번 팀이지만 답은 1이 아니라 2다.",
  "order": 19,
  "expected": null,
  "setup": "CREATE TABLE staff (sno INTEGER, sname TEXT, dno INTEGER, pay INTEGER);\nINSERT INTO staff VALUES (1,'Han',10,450),(2,'Seo',10,400),(3,'Yoon',10,500),(4,'Moon',20,350),(5,'Bae',20,200),(6,'Nam',30,100),(7,'Ryu',40,800);\nCREATE TABLE team (dno INTEGER, tname TEXT);\nINSERT INTO team VALUES (10,'Plan'),(20,'Sales'),(30,'Design'),(50,'Audit');",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-1",
  "verified": "auto",
  "tables": [
   {
    "name": "staff",
    "columns": [
     "sno",
     "sname",
     "dno",
     "pay"
    ],
    "rows": [
     [
      1,
      "Han",
      10,
      450
     ],
     [
      2,
      "Seo",
      10,
      400
     ],
     [
      3,
      "Yoon",
      10,
      500
     ],
     [
      4,
      "Moon",
      20,
      350
     ],
     [
      5,
      "Bae",
      20,
      200
     ],
     [
      6,
      "Nam",
      30,
      100
     ],
     [
      7,
      "Ryu",
      40,
      800
     ]
    ]
   },
   {
    "name": "team",
    "columns": [
     "dno",
     "tname"
    ],
    "rows": [
     [
      10,
      "Plan"
     ],
     [
      20,
      "Sales"
     ],
     [
      30,
      "Design"
     ],
     [
      50,
      "Audit"
     ]
    ]
   }
  ]
 },
 {
  "id": "S15",
  "topic": "sql-sub",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "상관 서브쿼리와 COUNT(*)",
  "question": "staff 테이블에 다음 SQL문을 실행했을 때 출력되는 결과를 쓰시오.\n\nstaff(sid, name, team, pay)\n1 Han X 300\n2 Seo X 500\n3 Yoon X 400\n4 Moon Y 600\n5 Baek Y 200\n6 Kang Z 900",
  "code": "SELECT COUNT(*)\nFROM staff s\nWHERE s.pay > (SELECT AVG(t.pay)\n               FROM staff t\n               WHERE t.team = s.team\n                 AND t.sid <> s.sid);",
  "answer": [
   "2"
  ],
  "concept": "서브쿼리는 SQL문 안에 괄호로 넣은 또 하나의 SELECT문이다. 안쪽 SELECT가 바깥 행의 값(s.team, s.sid)을 쓰면 상관 서브쿼리라고 하며, 바깥 행 하나마다 안쪽을 다시 계산한다. 여기서 안쪽은 '같은 팀에서 나를 뺀 사람들의 평균 급여'다. AVG는 평균을 구하는데, 계산할 행이 하나도 없으면 NULL(값이 없음)이 된다. NULL과 비교한 조건은 참이 아니므로 그 행은 빠진다. COUNT(*) 는 남은 행의 수다.",
  "steps": [
   {
    "line": 2,
    "state": "X: Han 300, Seo 500, Yoon 400 / Y: Moon 600, Baek 200 / Z: Kang 900",
    "explain": "바깥 표 s의 행을 하나씩 본다. 안쪽 표 t는 같은 staff 표다."
   },
   {
    "line": 3,
    "state": "Han: 300 > (500+400)/2=450 → 거짓",
    "explain": "Han을 뺀 X팀의 평균과 비교한다."
   },
   {
    "line": 3,
    "state": "Seo: 500 > (300+400)/2=350 → 참",
    "explain": "Seo를 뺀 X팀의 평균과 비교한다."
   },
   {
    "line": 3,
    "state": "Yoon: 400 > (300+500)/2=400 → 거짓",
    "explain": "같은 값은 크다고 하지 않는다."
   },
   {
    "line": 3,
    "state": "Moon: 600 > 200 → 참, Baek: 200 > 600 → 거짓",
    "explain": "Y팀은 서로가 상대의 평균이다."
   },
   {
    "line": 6,
    "state": "Kang: 900 > NULL → 참이 아님",
    "explain": "Z팀에는 Kang 말고 아무도 없어 평균이 NULL이다. 이 행은 빠진다."
   },
   {
    "line": 1,
    "state": "남은 행: Seo, Moon → 결과: 2",
    "explain": "남은 행의 수를 센다."
   }
  ],
  "focus": [
   5,
   6
  ],
  "trap": "혼자 있는 팀의 Kang은 급여가 가장 높지만 세지 않는다. 비교할 평균이 NULL이라 조건이 참이 되지 않기 때문이다. 평균을 표 전체나 팀 전체로 한 번만 구하지 말고, 행마다 '나를 뺀 같은 팀'으로 다시 구한다.",
  "order": 28,
  "expected": null,
  "setup": "CREATE TABLE staff (sid INTEGER, name TEXT, team TEXT, pay INTEGER);\nINSERT INTO staff VALUES (1,'Han','X',300),(2,'Seo','X',500),(3,'Yoon','X',400),(4,'Moon','Y',600),(5,'Baek','Y',200),(6,'Kang','Z',900);",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-2",
  "verified": "auto",
  "tables": [
   {
    "name": "staff",
    "columns": [
     "sid",
     "name",
     "team",
     "pay"
    ],
    "rows": [
     [
      1,
      "Han",
      "X",
      300
     ],
     [
      2,
      "Seo",
      "X",
      500
     ],
     [
      3,
      "Yoon",
      "X",
      400
     ],
     [
      4,
      "Moon",
      "Y",
      600
     ],
     [
      5,
      "Baek",
      "Y",
      200
     ],
     [
      6,
      "Kang",
      "Z",
      900
     ]
    ]
   }
  ]
 },
 {
  "id": "S20",
  "topic": "sql-sub",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "두 번 겹친 서브쿼리",
  "question": "staff 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 쓰시오.",
  "code": "SELECT MAX(pay)\nFROM staff\nWHERE sid IN (SELECT sid\n              FROM staff\n              WHERE pay < (SELECT AVG(pay)\n                           FROM staff\n                           WHERE hire_year = 2024));",
  "answer": [
   "390"
  ],
  "concept": "서브쿼리는 SQL문 안의 괄호 속에 들어 있는 또 하나의 SELECT문이다. 여러 번 겹쳐 있으면 가장 안쪽부터 계산한다. AVG는 평균, MAX는 가장 큰 값을 구한다. 'IN (목록)'은 값이 목록 안에 들어 있으면 참이다.",
  "steps": [
   {
    "line": 7,
    "state": "2024년 입사: Baek 300, Do 500, Gil 400",
    "explain": "가장 안쪽부터 본다. 2024년에 입사한 세 명만 고른다."
   },
   {
    "line": 5,
    "state": "(300 + 500 + 400) / 3 = 400",
    "explain": "세 명의 평균이다."
   },
   {
    "line": 5,
    "state": "pay < 400: Baek(300), Cha(390), Eom(350) → sid 2, 3, 5",
    "explain": "가운데 서브쿼리는 입사 연도와 관계없이 전체 직원 중에서 400 미만을 고른다. Gil의 400은 미만이 아니다."
   },
   {
    "line": 3,
    "state": "sid가 2, 3, 5인 행: pay 300, 390, 350",
    "explain": "바깥 조회는 이 세 명만 본다."
   },
   {
    "line": 1,
    "state": "결과: 390",
    "explain": "셋 중 가장 큰 값이다."
   }
  ],
  "focus": [
   5,
   7
  ],
  "trap": "평균은 전체 직원이 아니라 2024년 입사자 세 명으로 낸다. 연도 조건을 빼고 전체 평균(약 441)으로 계산하면 400이 나와 틀린다. 부등호는 '평균 미만'(<)이다. 방향을 거꾸로 보면 700이 되고, 딱 400인 Gil은 미만에 들지 않는다.",
  "order": 40,
  "expected": null,
  "setup": "CREATE TABLE staff (sid INTEGER, sname TEXT, hire_year INTEGER, pay INTEGER);\nINSERT INTO staff VALUES (1,'Ahn',2022,700),(2,'Baek',2024,300),(3,'Cha',2023,390),(4,'Do',2024,500),(5,'Eom',2022,350),(6,'Gil',2024,400),(7,'Hong',2023,450);",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-3",
  "verified": "auto",
  "tables": [
   {
    "name": "staff",
    "columns": [
     "sid",
     "sname",
     "hire_year",
     "pay"
    ],
    "rows": [
     [
      1,
      "Ahn",
      2022,
      700
     ],
     [
      2,
      "Baek",
      2024,
      300
     ],
     [
      3,
      "Cha",
      2023,
      390
     ],
     [
      4,
      "Do",
      2024,
      500
     ],
     [
      5,
      "Eom",
      2022,
      350
     ],
     [
      6,
      "Gil",
      2024,
      400
     ],
     [
      7,
      "Hong",
      2023,
      450
     ]
    ]
   }
  ]
 },
 {
  "id": "S36",
  "topic": "sql-sub",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "IN과 서브쿼리로 고른 행",
  "question": "goods 테이블과 maker 테이블이 아래와 같을 때, 다음 SQL문의 실행 결과를 한 줄에 한 행씩 쓰시오.",
  "code": "SELECT gname\nFROM goods\nWHERE mcode IN (SELECT mcode\n                FROM maker\n                WHERE region = 'K');",
  "answer": [
   "lamp\nclock\nvase"
  ],
  "concept": "서브쿼리는 SQL문 안에 괄호로 넣은 또 하나의 SELECT문이다. 괄호 안이 먼저 실행되어 값의 목록을 만든다. '열 IN (목록)' 은 열의 값이 목록 안에 하나라도 있으면 참이다. 바깥 SELECT는 goods의 행을 하나씩 보면서 조건이 참인 행만 남긴다. 그래서 결과의 행 수는 goods의 행 수를 넘지 않는다.",
  "steps": [
   {
    "line": 3,
    "state": "maker에서 region = 'K': (1, m1), (3, m3), (4, m1), (5, m9)",
    "explain": "괄호 안의 서브쿼리가 먼저 실행된다. m2는 region이 J라 빠진다."
   },
   {
    "line": 3,
    "state": "서브쿼리 결과 목록: m1, m3, m1, m9",
    "explain": "m1이 두 번 들어 있지만 목록에 있는지만 따지므로 상관없다."
   },
   {
    "line": 2,
    "state": "goods: lamp m1, chair m2, clock m1, vase m3, desk m4",
    "explain": "바깥 SELECT가 볼 다섯 행이다."
   },
   {
    "line": 3,
    "state": "lamp(m1) 참, chair(m2) 거짓, clock(m1) 참, vase(m3) 참, desk(m4) 거짓",
    "explain": "mcode가 목록 안에 있는 행만 남는다."
   },
   {
    "line": 1,
    "state": "결과: lamp\nclock\nvase",
    "explain": "남은 세 행의 gname을 출력한다."
   }
  ],
  "focus": [
   3
  ],
  "trap": "조인처럼 생각해서 lamp와 clock이 두 번씩 나온다고 보면 틀린다. IN은 목록에 있는지 없는지만 보므로 maker에 m1이 두 번 있어도 goods의 한 행은 한 번만 나온다. 또 m9는 목록에 있지만 goods에 그런 상품이 없으므로 결과에 영향을 주지 않는다.",
  "order": 168,
  "expected": null,
  "setup": "CREATE TABLE goods (gno INTEGER, gname TEXT, mcode TEXT);\nINSERT INTO goods VALUES (1,'lamp','m1'),(2,'chair','m2'),(3,'clock','m1'),(4,'vase','m3'),(5,'desk','m4');\nCREATE TABLE maker (mno INTEGER, mcode TEXT, region TEXT);\nINSERT INTO maker VALUES (1,'m1','K'),(2,'m2','J'),(3,'m3','K'),(4,'m1','K'),(5,'m9','K');",
  "set": null,
  "dbms": "SQLite",
  "exam": "2024-1",
  "verified": "auto",
  "tables": [
   {
    "name": "goods",
    "columns": [
     "gno",
     "gname",
     "mcode"
    ],
    "rows": [
     [
      1,
      "lamp",
      "m1"
     ],
     [
      2,
      "chair",
      "m2"
     ],
     [
      3,
      "clock",
      "m1"
     ],
     [
      4,
      "vase",
      "m3"
     ],
     [
      5,
      "desk",
      "m4"
     ]
    ]
   },
   {
    "name": "maker",
    "columns": [
     "mno",
     "mcode",
     "region"
    ],
    "rows": [
     [
      1,
      "m1",
      "K"
     ],
     [
      2,
      "m2",
      "J"
     ],
     [
      3,
      "m3",
      "K"
     ],
     [
      4,
      "m1",
      "K"
     ],
     [
      5,
      "m9",
      "K"
     ]
    ]
   }
  ]
 },
 {
  "id": "S46",
  "topic": "sql-sub",
  "lang": "SQL",
  "level": 3,
  "kind": "output",
  "title": "겹친 서브쿼리와 조인한 행의 수",
  "question": "member 테이블과 club 테이블이 아래와 같을 때, 다음 SQL문을 실행한 결과를 쓰시오.\n\nmember(mid, name, club_id)\n1 Kim 1\n2 Lee 2\n3 Park 1\n4 Choi 3\n5 Jung 3\n\nclub(club_id, cname)\n1 Chess\n2 Tennis\n3 Chess\n3 Music",
  "code": "SELECT COUNT(*)\nFROM member m JOIN club c ON m.club_id = c.club_id\nWHERE c.cname IN (\n  SELECT cname FROM club\n  WHERE club_id IN (\n    SELECT club_id FROM member\n    GROUP BY club_id\n    HAVING COUNT(*) >= 2));",
  "answer": [
   "6"
  ],
  "concept": "서브쿼리는 SQL문 안에 괄호로 넣은 또 하나의 SELECT문이다. 겹쳐 있으면 가장 안쪽부터 계산한다. GROUP BY는 같은 값끼리 행을 묶고, HAVING은 묶음에 조건을 건다. IN (목록) 은 값이 목록 안에 있으면 참이다. JOIN ... ON 은 두 표에서 조건이 맞는 행끼리 짝을 지어 한 행으로 만든다. 한쪽 행에 맞는 상대 행이 둘이면 결과도 두 행이 된다. COUNT(*) 는 남은 행의 수다.",
  "steps": [
   {
    "line": 8,
    "state": "member의 club_id별 인원: 1 → 2명, 2 → 1명, 3 → 2명 → {1, 3}",
    "explain": "가장 안쪽이다. 2명 이상인 club_id만 남는다."
   },
   {
    "line": 5,
    "state": "club에서 club_id가 1 또는 3인 행의 cname: Chess, Chess, Music",
    "explain": "가운데 서브쿼리다. 목록은 Chess와 Music이다."
   },
   {
    "line": 2,
    "state": "조인: Kim-Chess, Park-Chess, Lee-Tennis",
    "explain": "club_id 1과 2는 club에 한 행씩 있다."
   },
   {
    "line": 2,
    "state": "조인: Choi-Chess, Choi-Music, Jung-Chess, Jung-Music → 모두 7행",
    "explain": "club_id 3은 club에 두 행이 있어 한 사람이 두 행이 된다."
   },
   {
    "line": 3,
    "state": "cname이 Chess 또는 Music인 행만 남김 → Lee-Tennis 제외",
    "explain": "7행 중 1행이 빠진다."
   },
   {
    "line": 1,
    "state": "남은 행의 수 → 결과: 6",
    "explain": "COUNT(*) 는 값 하나를 돌려준다."
   }
  ],
  "focus": [
   2,
   8
  ],
  "trap": "회원이 5명이니 답이 5를 넘지 않는다고 생각하면 틀린다. club에 club_id 3이 두 행 있어서 Choi와 Jung은 조인 결과에 두 번씩 나온다. 또 안쪽 조건은 '2명 이상'이라 club_id 2(Tennis)만 빠진다.",
  "order": 209,
  "expected": null,
  "setup": "CREATE TABLE member (mid INTEGER, name TEXT, club_id INTEGER);\nINSERT INTO member VALUES (1,'Kim',1),(2,'Lee',2),(3,'Park',1),(4,'Choi',3),(5,'Jung',3);\nCREATE TABLE club (club_id INTEGER, cname TEXT);\nINSERT INTO club VALUES (1,'Chess'),(2,'Tennis'),(3,'Chess'),(3,'Music');",
  "set": null,
  "dbms": "SQLite",
  "exam": "2024-3",
  "verified": "auto",
  "tables": [
   {
    "name": "member",
    "columns": [
     "mid",
     "name",
     "club_id"
    ],
    "rows": [
     [
      1,
      "Kim",
      1
     ],
     [
      2,
      "Lee",
      2
     ],
     [
      3,
      "Park",
      1
     ],
     [
      4,
      "Choi",
      3
     ],
     [
      5,
      "Jung",
      3
     ]
    ]
   },
   {
    "name": "club",
    "columns": [
     "club_id",
     "cname"
    ],
    "rows": [
     [
      1,
      "Chess"
     ],
     [
      2,
      "Tennis"
     ],
     [
      3,
      "Chess"
     ],
     [
      3,
      "Music"
     ]
    ]
   }
  ]
 },
 {
  "id": "S7",
  "topic": "sql-ddl",
  "lang": "SQL",
  "level": 1,
  "kind": "blank",
  "title": "UPDATE문 빈칸",
  "question": "emp 테이블에서 A 부서 사원의 급여를 100씩 올리려고 한다. 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "UPDATE emp\n____ salary = salary + 100\nWHERE dept = 'A';",
  "answer": [
   "SET"
  ],
  "concept": "UPDATE는 이미 있는 행의 값을 바꾼다. 'UPDATE 테이블 SET 열 = 값 WHERE 조건' 순서로 쓴다. WHERE를 빼면 모든 행이 바뀐다.",
  "steps": [
   {
    "line": 1,
    "state": "대상: emp",
    "explain": "바꿀 테이블을 정한다."
   },
   {
    "line": 3,
    "state": "대상 행: Kim(300), Lee(400)",
    "explain": "dept가 A인 행만 고른다."
   },
   {
    "line": 2,
    "state": "A 부서의 salary: 400 500",
    "explain": "바꿀 열과 값은 SET 뒤에 쓴다. 각각 100씩 늘어난다. 확인 결과: 400 / 500"
   }
  ],
  "focus": [
   2
  ],
  "trap": "값을 바꾸는 키워드는 SET이다. INSERT에 쓰는 VALUES와 헷갈리지 않는다.",
  "expected": "400\n500",
  "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);\nINSERT INTO emp VALUES (1,'Kim','A',300,50),(2,'Lee','A',400,NULL),(3,'Park','B',500,100),(4,'Choi','B',NULL,NULL),(5,'Jung','C',200,NULL);",
  "check": "SELECT salary FROM emp WHERE dept = 'A' ORDER BY id",
  "order": 1,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "emp",
    "columns": [
     "id",
     "name",
     "dept",
     "salary",
     "bonus"
    ],
    "rows": [
     [
      1,
      "Kim",
      "A",
      300,
      50
     ],
     [
      2,
      "Lee",
      "A",
      400,
      "NULL"
     ],
     [
      3,
      "Park",
      "B",
      500,
      100
     ],
     [
      4,
      "Choi",
      "B",
      "NULL",
      "NULL"
     ],
     [
      5,
      "Jung",
      "C",
      200,
      "NULL"
     ]
    ]
   }
  ]
 },
 {
  "id": "S10",
  "topic": "sql-ddl",
  "lang": "SQL",
  "level": 3,
  "kind": "blank",
  "title": "외래키 제약 빈칸",
  "question": "orders 테이블의 cid가 customer 테이블의 cid를 참조하도록 외래키 제약을 만들려고 한다. 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "CREATE TABLE orders (\n  oid INTEGER PRIMARY KEY,\n  cid INTEGER,\n  CONSTRAINT fk_cust FOREIGN KEY (cid) ____ customer(cid)\n);",
  "answer": [
   "REFERENCES"
  ],
  "concept": "외래키는 다른 테이블의 값을 가리키는 열이다. 'FOREIGN KEY (내 열) REFERENCES 상대 테이블(상대 열)' 로 쓴다. CONSTRAINT 뒤에는 이 제약에 붙일 이름을 적는다.",
  "steps": [
   {
    "line": 2,
    "state": "oid: 기본키",
    "explain": "행을 구분하는 열이다."
   },
   {
    "line": 3,
    "state": "cid: 고객 번호",
    "explain": "customer 테이블의 cid를 가리킬 열이다."
   },
   {
    "line": 4,
    "state": "orders.cid → 참조 확인: customer cid cid",
    "explain": "가리킬 테이블과 열 앞에 REFERENCES를 쓴다. 상대 테이블 customer, 내 열 cid, 상대 열 cid."
   }
  ],
  "focus": [
   4
  ],
  "trap": "철자는 REFERENCE가 아니라 끝에 S가 붙은 REFERENCES다.",
  "expected": "customer cid cid",
  "setup": "CREATE TABLE customer (cid INTEGER PRIMARY KEY, cname TEXT);",
  "check": "SELECT \"table\", \"from\", \"to\" FROM pragma_foreign_key_list('orders')",
  "order": 2,
  "set": null,
  "dbms": "SQLite",
  "verified": "auto",
  "tables": [
   {
    "name": "customer",
    "columns": [
     "cid",
     "cname"
    ],
    "rows": []
   }
  ]
 },
 {
  "id": "S12",
  "topic": "sql-ddl",
  "lang": "SQL",
  "level": 3,
  "kind": "blank",
  "title": "외래키 제약: 참조하는 표와 열",
  "question": "enroll 테이블의 stu_no 열이 student 테이블의 sid 열을 참조하도록 fk_enroll_student 라는 이름의 외래키 제약을 만들려고 한다. 빈칸에 들어갈 내용을 쓰시오.",
  "code": "CREATE TABLE enroll (\n  eno INTEGER PRIMARY KEY,\n  stu_no INTEGER,\n  subject TEXT,\n  CONSTRAINT fk_enroll_student FOREIGN KEY (stu_no) ____\n);",
  "answer": [
   "REFERENCES student(sid)",
   "REFERENCES student (sid)"
  ],
  "concept": "제약은 테이블에 들어갈 수 있는 값을 정해 두는 규칙이다. 외래키는 다른 테이블의 값을 가리키는 열이고, 외래키 제약은 그 열에 상대 테이블에 있는 값만 들어가게 한다. 'CONSTRAINT 제약 이름 FOREIGN KEY (내 열) REFERENCES 상대 테이블(상대 열)' 순서로 쓴다.",
  "steps": [
   {
    "line": 1,
    "state": "만드는 테이블: enroll",
    "explain": "외래키를 가지는 쪽이다."
   },
   {
    "line": 3,
    "state": "stu_no: 학생 번호",
    "explain": "student 테이블의 sid를 가리킬 열이다."
   },
   {
    "line": 5,
    "state": "CONSTRAINT fk_enroll_student",
    "explain": "CONSTRAINT 뒤에는 제약에 붙일 이름이 온다."
   },
   {
    "line": 5,
    "state": "FOREIGN KEY (stu_no)",
    "explain": "FOREIGN KEY 뒤 괄호에는 지금 만드는 테이블의 열을 쓴다."
   },
   {
    "line": 5,
    "state": "REFERENCES student(sid) → 참조 확인: student stu_no sid",
    "explain": "REFERENCES 뒤에는 상대 테이블과 그 테이블의 열을 쓴다. 상대 테이블 student, 내 열 stu_no, 상대 열 sid."
   }
  ],
  "focus": [
   5
  ],
  "trap": "두 열의 이름이 다르다. FOREIGN KEY 괄호에는 내 테이블의 열 stu_no, REFERENCES 뒤 괄호에는 상대 테이블의 열 sid가 온다. REFERENCES student(stu_no) 라고 쓰면 틀린다. student에는 stu_no라는 열이 없다.",
  "order": 18,
  "expected": "student stu_no sid",
  "setup": "CREATE TABLE student (sid INTEGER PRIMARY KEY, sname TEXT);",
  "check": "SELECT \"table\", \"from\", \"to\" FROM pragma_foreign_key_list('enroll')",
  "set": null,
  "dbms": "SQLite",
  "exam": "2026-1",
  "verified": "auto",
  "tables": [
   {
    "name": "student",
    "columns": [
     "sid",
     "sname"
    ],
    "rows": []
   }
  ]
 },
 {
  "id": "S17",
  "topic": "sql-ddl",
  "lang": "SQL",
  "level": 3,
  "kind": "blank",
  "title": "도메인 정의 빈칸",
  "question": "'A', 'B', 'C', 'D' 중 하나만 넣을 수 있고, 값을 주지 않으면 'C'가 들어가는 한 글자짜리 자료형 GRADE_TYPE을 만들려고 한다. 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "CREATE ____ GRADE_TYPE CHAR(1)\n  DEFAULT 'C'\n  CONSTRAINT VALID_GRADE CHECK (VALUE IN ('A', 'B', 'C', 'D'));",
  "answer": [
   "DOMAIN"
  ],
  "concept": "도메인은 한 열에 넣을 수 있는 값의 범위다. CREATE DOMAIN은 자료형에 조건을 붙여 새 자료형처럼 이름을 지어 두는 문장이다. 'CREATE DOMAIN 이름 자료형' 뒤에 DEFAULT(값을 주지 않았을 때 넣을 값)와 CHECK(지켜야 할 조건)를 쓴다. 도메인의 CHECK 안에서는 아직 열 이름이 없으므로 들어올 값을 VALUE라고 쓴다. 만든 도메인은 표를 만들 때 열의 자료형 자리에 쓴다.",
  "steps": [
   {
    "line": 1,
    "state": "GRADE_TYPE: 한 글자 문자",
    "explain": "CREATE 뒤에 만들 것의 종류를 쓴다. 값의 범위를 정한 자료형이므로 DOMAIN이다."
   },
   {
    "line": 2,
    "state": "기본값: 'C'",
    "explain": "값을 주지 않으면 'C'가 들어간다."
   },
   {
    "line": 3,
    "state": "허용 값: 'A', 'B', 'C', 'D' / 제약 이름: VALID_GRADE",
    "explain": "CONSTRAINT 뒤는 제약에 붙인 이름이다. VALUE는 들어올 값을 가리킨다."
   },
   {
    "line": 1,
    "state": "도메인 GRADE_TYPE이 만들어짐",
    "explain": "실행 결과로 나오는 행은 없다. 빈칸의 답은 DOMAIN이다."
   }
  ],
  "focus": [
   1
  ],
  "trap": "빈칸에 CONSTRAINT나 DEFAULT를 쓰지 않는다. 둘은 도메인 안에서 제약의 이름과 기본값을 정하는 말이고 이미 아래 줄에 있다. CREATE 바로 뒤에는 TABLE, VIEW, INDEX, DOMAIN처럼 만들 것의 종류가 온다. CHECK 안의 VALUE를 열 이름이나 VALUES로 쓰는 것도 자주 틀린다.",
  "order": 30,
  "expected": "도메인 GRADE_TYPE이 만들어짐",
  "setup": null,
  "set": null,
  "dbms": "표준 SQL",
  "exam": "2026-2",
  "verified": "manual"
 },
 {
  "id": "S41",
  "topic": "sql-ddl",
  "lang": "SQL",
  "level": 3,
  "kind": "blank",
  "title": "조회한 행을 다른 테이블에 넣기",
  "question": "applicant(ano, name, city, age) 테이블에서 이름이 Sora인 사람을 찾아 staff(sno, name, age, team) 테이블에 team을 'dev'로 하여 추가하려고 한다. 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "INSERT INTO staff (sno, name, age, team)\n____ ano, name, age, 'dev' FROM applicant WHERE name = 'Sora';",
  "answer": [
   "SELECT"
  ],
  "concept": "INSERT는 테이블에 행을 추가하는 문장이다. 값을 직접 적어 넣을 때는 'INSERT INTO 테이블 (열들) VALUES (값들)' 로 쓴다. 다른 테이블에서 찾은 행을 넣을 때는 VALUES 대신 SELECT 문을 그대로 이어 쓴다. 이때 SELECT가 내놓는 값들이 INSERT의 열 목록에 순서대로 들어간다. 'dev' 처럼 테이블에 없는 고정된 값도 SELECT 목록에 적을 수 있다.",
  "steps": [
   {
    "line": 1,
    "state": "넣을 곳: staff의 sno, name, age, team",
    "explain": "네 열에 차례로 값이 들어간다."
   },
   {
    "line": 2,
    "state": "FROM applicant WHERE name = 'Sora' → (503, Sora, Daegu, 24)",
    "explain": "값을 직접 적지 않고 다른 테이블에서 찾아온다. FROM이 있으므로 앞에는 조회문이 와야 한다."
   },
   {
    "line": 2,
    "state": "빈칸 = SELECT",
    "explain": "VALUES 뒤에는 괄호로 묶은 값이 오고 FROM을 쓸 수 없다."
   },
   {
    "line": 2,
    "state": "SELECT 결과: 503, Sora, 24, dev",
    "explain": "ano, name, age와 고정된 값 'dev'가 나온다. city는 고르지 않았다."
   },
   {
    "line": 1,
    "state": "staff: 101 Duri 35 sales / 503 Sora 24 dev",
    "explain": "조회한 한 행이 staff에 추가되어 두 행이 된다."
   }
  ],
  "trap": "INSERT라고 해서 무조건 VALUES를 쓰면 틀린다. 뒤에 'FROM 테이블 WHERE 조건'이 이어지면 조회한 결과를 넣는 것이므로 SELECT다. 값을 괄호 안에 직접 적은 경우에만 VALUES를 쓴다.",
  "order": 189,
  "expected": "101 Duri 35 sales\n503 Sora 24 dev",
  "setup": "CREATE TABLE applicant (ano INTEGER PRIMARY KEY, name TEXT, city TEXT, age INTEGER);\nCREATE TABLE staff (sno INTEGER PRIMARY KEY, name TEXT, age INTEGER, team TEXT);\nINSERT INTO applicant VALUES (501,'Mina','Busan',27),(502,'Jiho','Seoul',31),(503,'Sora','Daegu',24);\nINSERT INTO staff VALUES (101,'Duri',35,'sales');",
  "check": "SELECT sno, name, age, team FROM staff ORDER BY sno",
  "set": null,
  "dbms": "SQLite",
  "exam": "2024-2",
  "verified": "auto",
  "tables": [
   {
    "name": "applicant",
    "columns": [
     "ano",
     "name",
     "city",
     "age"
    ],
    "rows": [
     [
      501,
      "Mina",
      "Busan",
      27
     ],
     [
      502,
      "Jiho",
      "Seoul",
      31
     ],
     [
      503,
      "Sora",
      "Daegu",
      24
     ]
    ]
   },
   {
    "name": "staff",
    "columns": [
     "sno",
     "name",
     "age",
     "team"
    ],
    "rows": [
     [
      101,
      "Duri",
      35,
      "sales"
     ]
    ]
   }
  ]
 },
 {
  "id": "S42",
  "topic": "sql-ddl",
  "lang": "SQL",
  "level": 3,
  "kind": "blank",
  "title": "UPDATE에서 바꿀 값을 적는 절",
  "question": "staff(sno, name, age, team) 테이블에서 sno가 102인 직원이 퇴사하여 team 값을 'left'로 바꾸려고 한다. 빈칸에 들어갈 키워드를 쓰시오.",
  "code": "UPDATE staff\n____ team = 'left'\nWHERE sno = 102;",
  "answer": [
   "SET"
  ],
  "concept": "UPDATE는 이미 있는 행의 값을 바꾸는 문장이다. 'UPDATE 테이블 SET 열 = 새 값 WHERE 조건' 순서로 쓴다. SET 뒤에는 어느 열을 무슨 값으로 바꿀지 적고, WHERE 뒤에는 어느 행을 바꿀지 적는다. WHERE를 빼면 테이블의 모든 행이 바뀐다.",
  "steps": [
   {
    "line": 1,
    "state": "바꿀 테이블: staff (3행)",
    "explain": "UPDATE 바로 뒤에는 테이블 이름이 온다. FROM은 쓰지 않는다."
   },
   {
    "line": 2,
    "state": "빈칸 뒤: team = 'left'",
    "explain": "'열 = 새 값' 모양이다. 이것을 이끄는 키워드가 빈칸이다."
   },
   {
    "line": 2,
    "state": "빈칸 = SET",
    "explain": "바꿀 열과 값은 SET 뒤에 적는다."
   },
   {
    "line": 3,
    "state": "대상 행: (102, Hana, 29, dev)",
    "explain": "조건에 맞는 한 행만 바뀐다."
   },
   {
    "line": 3,
    "state": "staff: 101 Duri 35 sales / 102 Hana 29 left / 103 Sora 24 dev",
    "explain": "102번의 team만 left가 되고 나머지 두 행은 그대로다."
   }
  ],
  "focus": [
   2
  ],
  "trap": "값을 넣는다고 VALUES를 쓰거나, 조건처럼 보인다고 WHERE를 쓰면 틀린다. UPDATE에서 새 값을 정하는 절은 SET 하나뿐이다. INSERT는 VALUES, UPDATE는 SET, DELETE는 FROM과 짝을 이룬다.",
  "order": 190,
  "expected": "101 Duri 35 sales\n102 Hana 29 left\n103 Sora 24 dev",
  "setup": "CREATE TABLE staff (sno INTEGER PRIMARY KEY, name TEXT, age INTEGER, team TEXT);\nINSERT INTO staff VALUES (101,'Duri',35,'sales'),(102,'Hana',29,'dev'),(103,'Sora',24,'dev');",
  "check": "SELECT sno, name, age, team FROM staff ORDER BY sno",
  "set": null,
  "dbms": "SQLite",
  "exam": "2024-2",
  "verified": "auto",
  "tables": [
   {
    "name": "staff",
    "columns": [
     "sno",
     "name",
     "age",
     "team"
    ],
    "rows": [
     [
      101,
      "Duri",
      35,
      "sales"
     ],
     [
      102,
      "Hana",
      29,
      "dev"
     ],
     [
      103,
      "Sora",
      24,
      "dev"
     ]
    ]
   }
  ]
 }
];
window.LESSONS = [
 {
  "topic": "c-loop",
  "exam": "반복문 계산은 C 문제의 바탕입니다. for나 while로 값을 더하거나 숫자의 자릿수를 다루는 코드를 주고 출력 결과를 쓰게 합니다. 기출 수준 문제에서는 break, continue와 함께 나오므로, 한 회차씩 변수 값을 적어 가는 연습을 해 두어야 합니다.",
  "parts": [
   {
    "title": "for문은 세 칸으로 읽는다",
    "text": [
     "반복문은 같은 일을 여러 번 되풀이하게 하는 문장입니다. for문은 괄호 안을 세미콜론(;)으로 나눈 세 칸으로 읽습니다. 첫째 칸은 시작할 때 한 번만 하는 일, 둘째 칸은 계속 돌지 정하는 조건, 셋째 칸은 한 번 돌 때마다 마지막에 하는 일입니다.",
     "`sum += i`는 sum에 i를 더해 다시 sum에 넣는다는 뜻입니다. `i++`는 i를 1 늘립니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n        sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
    "output": "15",
    "walk": [
     {
      "line": 4,
      "text": "합계를 담을 변수 sum을 0으로 만든다."
     },
     {
      "line": 5,
      "text": "i는 1에서 시작한다. i가 5 이하인 동안 돌고, 한 번 돌 때마다 i가 1 커진다."
     },
     {
      "line": 6,
      "text": "i가 1, 2, 3, 4, 5일 때 한 번씩 실행된다. sum은 1, 3, 6, 10, 15로 바뀐다."
     },
     {
      "line": 5,
      "text": "i가 6이 되면 6 <= 5가 거짓이므로 반복이 끝난다."
     },
     {
      "line": 8,
      "text": "sum의 값 15를 출력한다."
     }
    ],
    "check": {
     "question": "시작값과 늘어나는 폭을 바꾸었습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 2; i <= 11; i += 3) {\n        sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
     "answer": [
      "26"
     ],
     "explain": "i는 2에서 시작해 3씩 커지므로 2, 5, 8, 11입니다. 14는 11 이하가 아니어서 반복이 끝납니다. 2 + 5 + 8 + 11 = 26입니다."
    }
   },
   {
    "title": "나머지 연산자 %로 골라내기",
    "text": [
     "`%`는 나눗셈의 나머지를 구하는 연산자입니다. 7 % 2는 7을 2로 나눈 나머지인 1입니다. 그래서 `i % 2 == 1`은 'i가 홀수다', `i % 3 == 0`은 'i가 3으로 나누어떨어진다'는 뜻이 됩니다.",
     "`==`는 양쪽이 같은지 묻는 기호이고, `=` 하나는 값을 넣는 기호입니다. if 아래에 중괄호가 없으면 바로 다음 한 문장만 if에 딸립니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int count = 0;\n    for (int i = 1; i <= 9; i++) {\n        if (i % 2 == 1)\n            count++;\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
    "output": "5",
    "walk": [
     {
      "line": 5,
      "text": "i는 1부터 9까지 1씩 커진다."
     },
     {
      "line": 6,
      "text": "i를 2로 나눈 나머지가 1인지, 곧 홀수인지 검사한다."
     },
     {
      "line": 7,
      "text": "i가 1, 3, 5, 7, 9일 때만 실행된다. count는 5가 된다."
     },
     {
      "line": 9,
      "text": "count의 값 5를 출력한다."
     }
    ],
    "check": {
     "question": "이번에는 조건에 맞는 값을 세지 않고 더합니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 20; i++) {\n        if (i % 4 == 0)\n            sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
     "answer": [
      "60"
     ],
     "explain": "1부터 20까지에서 4로 나누어떨어지는 수는 4, 8, 12, 16, 20입니다. 모두 더하면 60입니다. 끝 값 20이 조건 i <= 20에 포함되는지 먼저 확인합니다."
    }
   },
   {
    "title": "while문으로 자릿수 떼어 내기",
    "text": [
     "while문은 괄호 안의 조건이 참인 동안 계속 도는 반복문입니다. 몇 번 돌지 미리 정해지지 않은 일에 씁니다.",
     "정수끼리 나누면 소수점 아래는 버려집니다. 그래서 `n % 10`은 n의 마지막 자릿수이고, `n /= 10`은 n에서 마지막 자릿수를 떼어 낸 수로 n을 바꿉니다. 이 두 줄을 되풀이하면 숫자를 뒤에서부터 한 자리씩 꺼낼 수 있습니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int n = 472;\n    int sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
    "output": "13",
    "walk": [
     {
      "line": 6,
      "text": "n이 0보다 큰 동안 반복한다. 처음 n은 472다."
     },
     {
      "line": 7,
      "text": "1회차: 472 % 10은 2다. sum은 2가 된다."
     },
     {
      "line": 8,
      "text": "1회차: 472 / 10은 47이다. n은 47이 된다."
     },
     {
      "line": 7,
      "text": "2회차: 47 % 10은 7이다. sum은 9가 된다. 이어서 n은 4가 된다."
     },
     {
      "line": 7,
      "text": "3회차: 4 % 10은 4다. sum은 13이 된다. 이어서 n은 0이 된다."
     },
     {
      "line": 6,
      "text": "n이 0이므로 0 > 0이 거짓이 되어 반복이 끝난다."
     },
     {
      "line": 10,
      "text": "sum의 값 13을 출력한다."
     }
    ],
    "check": {
     "question": "꺼낸 자릿수가 5 이상일 때만 셉니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int n = 3806;\n    int count = 0;\n    while (n > 0) {\n        if (n % 10 >= 5)\n            count++;\n        n /= 10;\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
     "answer": [
      "2"
     ],
     "explain": "뒤에서부터 6, 0, 8, 3이 차례로 나옵니다. 5 이상인 것은 6과 8이므로 count는 2입니다. `n /= 10`은 if에 딸려 있지 않아 매 회차 실행됩니다."
    }
   },
   {
    "title": "continue와 break",
    "text": [
     "continue는 이번 회차의 남은 줄을 건너뛰고 다음 회차로 넘어갑니다. for문에서는 건너뛴 뒤에도 셋째 칸(`i++`)은 실행됩니다.",
     "break는 반복문 자체를 그 자리에서 끝냅니다. 두 문장이 함께 나오면 위에 있는 조건부터 차례로 검사합니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 == 0)\n            continue;\n        if (i > 7)\n            break;\n        sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
    "output": "16",
    "walk": [
     {
      "line": 6,
      "text": "i가 짝수이면 아래 줄을 건너뛰고 다음 회차로 간다."
     },
     {
      "line": 10,
      "text": "i가 1, 3, 5, 7일 때 실행된다. sum은 1, 4, 9, 16으로 바뀐다."
     },
     {
      "line": 7,
      "text": "i가 8일 때는 짝수이므로 continue로 넘어가 8행까지 가지 않는다."
     },
     {
      "line": 9,
      "text": "i가 9일 때 9 > 7이 참이므로 break로 반복문을 끝낸다. 9는 더하지 않는다."
     },
     {
      "line": 12,
      "text": "sum의 값 16을 출력한다."
     }
    ],
    "check": {
     "question": "변수 i를 반복문 밖에서 선언했습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int i;\n    int sum = 0;\n    for (i = 1; i <= 10; i++) {\n        if (i % 3 == 0)\n            continue;\n        sum += i;\n        if (sum > 10)\n            break;\n    }\n    printf(\"%d %d\", i, sum);\n    return 0;\n}",
     "answer": [
      "5 12"
     ],
     "explain": "i가 1, 2일 때 sum은 1, 3이 됩니다. 3은 continue로 건너뜁니다. 4에서 sum은 7, 5에서 12가 되어 12 > 10이 참이므로 break합니다. break로 끝나면 i++가 실행되지 않으므로 i는 5로 남습니다."
    }
   }
  ]
 },
 {
  "topic": "c-array",
  "exam": "배열은 반복문과 묶여 나오는 C의 기본 유형입니다. 칸 번호가 0부터 시작한다는 점, 2차원 배열의 행과 열, 두 칸의 값을 바꾸는 정렬 코드를 다룹니다. 정렬 문제는 다 정렬된 결과가 아니라 한두 회전 뒤의 상태를 묻기도 하므로, 회전마다 배열을 다시 적어 보아야 합니다.",
  "parts": [
   {
    "title": "칸 번호는 0부터 시작한다",
    "text": [
     "배열은 같은 종류의 값을 줄지어 담는 변수입니다. `int a[4]`는 정수 4칸짜리 배열을 만든다는 뜻입니다.",
     "칸 번호를 인덱스라고 하며 0부터 셉니다. 4칸짜리 배열의 칸은 a[0], a[1], a[2], a[3]입니다. 마지막 칸의 번호는 칸 수보다 1 작습니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a[4] = {7, 2, 9, 4};\n    printf(\"%d %d\", a[0], a[3]);\n    return 0;\n}",
    "output": "7 4",
    "walk": [
     {
      "line": 4,
      "text": "a[0]=7, a[1]=2, a[2]=9, a[3]=4로 채워진다."
     },
     {
      "line": 5,
      "text": "첫 칸 a[0]의 7과 마지막 칸 a[3]의 4를 출력한다."
     }
    ],
    "check": {
     "question": "반복문이 뒤에서부터 거꾸로 돕니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {3, 8, 1, 6, 5};\n    int sum = 0;\n    for (int i = 4; i >= 2; i--) {\n        sum += a[i];\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
     "answer": [
      "12"
     ],
     "explain": "i는 4, 3, 2 순서로 바뀝니다. a[4]=5, a[3]=6, a[2]=1을 더해 12입니다. `i--`는 i를 1 줄입니다."
    }
   },
   {
    "title": "배열을 훑으며 값 찾기",
    "text": [
     "가장 작은 값을 찾을 때는 첫 칸의 값을 임시 답으로 두고, 나머지 칸을 차례로 비교해 더 작은 값이 나오면 임시 답을 바꿉니다. 가장 큰 값을 찾는 코드는 비교 기호의 방향만 다릅니다.",
     "반복문의 조건이 `i < 5`이면 i는 4까지만 갑니다. 칸 수가 5인 배열의 마지막 칸 번호가 4이기 때문입니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {6, 3, 8, 2, 7};\n    int min = a[0];\n    for (int i = 1; i < 5; i++) {\n        if (a[i] < min)\n            min = a[i];\n    }\n    printf(\"%d\", min);\n    return 0;\n}",
    "output": "2",
    "walk": [
     {
      "line": 5,
      "text": "첫 칸의 값 6을 임시 최솟값으로 둔다."
     },
     {
      "line": 6,
      "text": "첫 칸은 이미 봤으므로 i는 1부터 4까지 돈다."
     },
     {
      "line": 8,
      "text": "i=1일 때 3 < 6이므로 min은 3이 된다. i=2일 때 8은 더 작지 않아 그대로다."
     },
     {
      "line": 8,
      "text": "i=3일 때 2 < 3이므로 min은 2가 된다. i=4일 때 7은 더 작지 않다."
     },
     {
      "line": 10,
      "text": "min의 값 2를 출력한다."
     }
    ],
    "check": {
     "question": "첫 칸보다 큰 값이 몇 개인지 셉니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a[6] = {5, 9, 2, 7, 5, 8};\n    int count = 0;\n    for (int i = 1; i < 6; i++) {\n        if (a[i] > a[0])\n            count++;\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
     "answer": [
      "3"
     ],
     "explain": "a[0]은 5입니다. 뒤의 값 9, 2, 7, 5, 8 가운데 5보다 큰 것은 9, 7, 8입니다. 같은 값 5는 '크다'에 들지 않으므로 답은 3입니다."
    }
   },
   {
    "title": "2차원 배열: 행과 열",
    "text": [
     "2차원 배열은 표처럼 가로줄과 세로줄이 있는 배열입니다. `int a[2][3]`은 2행 3열입니다. a[i][j]에서 앞의 i는 행(가로줄) 번호, 뒤의 j는 열(세로줄) 번호이고 둘 다 0부터 셉니다.",
     "반복문 안에 반복문이 있으면, 바깥 반복문이 한 번 돌 때마다 안쪽 반복문이 처음부터 끝까지 돕니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int sum = 0;\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (j == 1)\n                sum += a[i][j];\n        }\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
    "output": "7",
    "walk": [
     {
      "line": 4,
      "text": "0행은 1 2 3, 1행은 4 5 6이다."
     },
     {
      "line": 6,
      "text": "바깥 반복문은 행 번호 i를 0, 1로 바꾼다."
     },
     {
      "line": 7,
      "text": "안쪽 반복문은 행마다 열 번호 j를 0, 1, 2로 바꾼다."
     },
     {
      "line": 9,
      "text": "j가 1인 칸만 더한다. a[0][1]=2와 a[1][1]=5를 더해 sum은 7이 된다."
     },
     {
      "line": 12,
      "text": "sum의 값 7을 출력한다."
     }
    ],
    "check": {
     "question": "행 번호가 열 번호보다 큰 칸만 더합니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    int sum = 0;\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) {\n            if (i > j)\n                sum += a[i][j];\n        }\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
     "answer": [
      "19"
     ],
     "explain": "i > j인 칸은 a[1][0]=4, a[2][0]=7, a[2][1]=8입니다. 표로 그리면 왼쪽 아래 세 칸입니다. 4 + 7 + 8 = 19입니다."
    }
   },
   {
    "title": "두 칸 바꾸기와 버블 정렬 한 회전",
    "text": [
     "두 칸의 값을 서로 바꾸려면 임시 변수가 필요합니다. 한쪽 값을 임시 변수에 옮겨 두지 않으면 덮어쓸 때 사라지기 때문입니다.",
     "버블 정렬은 이웃한 두 칸을 비교해 앞이 더 크면 서로 바꾸는 일을 앞에서부터 되풀이하는 정렬입니다. 한 회전이 끝나면 가장 큰 값이 맨 뒤로 갑니다. 아래 코드는 한 회전만 합니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a[4] = {5, 1, 4, 2};\n    for (int j = 0; j < 3; j++) {\n        if (a[j] > a[j + 1]) {\n            int t = a[j];\n            a[j] = a[j + 1];\n            a[j + 1] = t;\n        }\n    }\n    for (int i = 0; i < 4; i++)\n        printf(\"%d \", a[i]);\n    return 0;\n}",
    "output": "1 4 2 5",
    "walk": [
     {
      "line": 5,
      "text": "j는 0, 1, 2로 바뀐다. 매번 a[j]와 바로 뒤 칸 a[j + 1]을 비교한다."
     },
     {
      "line": 6,
      "text": "j=0: 5 > 1이므로 바꾼다. 배열은 1 5 4 2가 된다."
     },
     {
      "line": 6,
      "text": "j=1: 5 > 4이므로 바꾼다. 배열은 1 4 5 2가 된다."
     },
     {
      "line": 6,
      "text": "j=2: 5 > 2이므로 바꾼다. 배열은 1 4 2 5가 된다. 가장 큰 5가 맨 뒤로 갔다."
     },
     {
      "line": 13,
      "text": "칸마다 값과 빈칸 하나를 출력한다. 결과는 1 4 2 5다."
     }
    ],
    "check": {
     "question": "양 끝에서부터 두 칸씩 바꿉니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {1, 2, 3, 4, 5};\n    for (int i = 0; i < 2; i++) {\n        int t = a[i];\n        a[i] = a[4 - i];\n        a[4 - i] = t;\n    }\n    for (int i = 0; i < 5; i++)\n        printf(\"%d \", a[i]);\n    return 0;\n}",
     "answer": [
      "5 4 3 2 1"
     ],
     "explain": "i=0일 때 a[0]과 a[4]를 바꿔 5 2 3 4 1이 됩니다. i=1일 때 a[1]과 a[3]을 바꿔 5 4 3 2 1이 됩니다. 가운데 칸 a[2]는 그대로입니다."
    }
   }
  ]
 },
 {
  "topic": "c-misc",
  "exam": "비트 연산, static 변수, 재귀 함수는 저마다 열 줄 안팎의 짧은 코드로 나옵니다. 세 가지 모두 눈으로만 읽으면 틀리기 쉽습니다. 비트 연산은 2진수를, static은 호출할 때마다의 값을, 재귀는 호출 순서를 종이에 적어야 풀립니다.",
  "parts": [
   {
    "title": "비트 연산 &, |, ^",
    "text": [
     "컴퓨터는 수를 0과 1만 쓰는 2진수로 저장합니다. 이 0과 1 한 자리를 비트라고 합니다. 비트 연산은 두 수를 2진수로 바꿔 같은 자리끼리 계산합니다.",
     "`&`는 두 자리가 모두 1일 때만 1, `|`는 하나라도 1이면 1, `^`는 두 자리가 서로 다를 때 1입니다. 12는 2진수로 1100, 10은 1010입니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a = 12, b = 10;\n    printf(\"%d %d %d\", a & b, a | b, a ^ b);\n    return 0;\n}",
    "output": "8 14 6",
    "walk": [
     {
      "line": 4,
      "text": "a는 12(1100), b는 10(1010)이다."
     },
     {
      "line": 5,
      "text": "1100 & 1010은 둘 다 1인 자리만 남아 1000, 곧 8이다."
     },
     {
      "line": 5,
      "text": "1100 | 1010은 하나라도 1인 자리가 남아 1110, 곧 14다."
     },
     {
      "line": 5,
      "text": "1100 ^ 1010은 서로 다른 자리만 남아 0110, 곧 6이다."
     }
    ],
    "check": {
     "question": "두 수를 바꾸었습니다. 9는 2진수로 1001, 5는 0101입니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a = 9, b = 5;\n    printf(\"%d %d %d\", a & b, a | b, a ^ b);\n    return 0;\n}",
     "answer": [
      "1 13 12"
     ],
     "explain": "1001 & 0101 = 0001로 1입니다. 1001 | 0101 = 1101로 13입니다. 1001 ^ 0101 = 1100으로 12입니다."
    }
   },
   {
    "title": "비트를 옮기는 <<, >>",
    "text": [
     "`<<`는 비트를 왼쪽으로 옮깁니다. 한 칸 옮길 때마다 값이 2배가 됩니다. `a << 2`는 a에 2를 두 번 곱한 값입니다.",
     "`>>`는 비트를 오른쪽으로 옮깁니다. 양수에서는 한 칸 옮길 때마다 2로 나눈 몫이 됩니다. 밀려난 오른쪽 끝 비트는 버려집니다. 두 연산 모두 a 자체를 바꾸지는 않습니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a = 5;\n    printf(\"%d %d\", a << 2, a >> 1);\n    return 0;\n}",
    "output": "20 2",
    "walk": [
     {
      "line": 4,
      "text": "a는 5, 2진수로 101이다."
     },
     {
      "line": 5,
      "text": "101을 왼쪽으로 두 칸 옮기면 10100, 곧 20이다. 5 × 2 × 2와 같다."
     },
     {
      "line": 5,
      "text": "101을 오른쪽으로 한 칸 옮기면 10, 곧 2다. 5를 2로 나눈 몫과 같다."
     }
    ],
    "check": {
     "question": "이번에는 옮긴 결과를 a에 다시 넣습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a = 3;\n    a = a << 3;\n    a = a >> 2;\n    printf(\"%d\", a + (1 << 4));\n    return 0;\n}",
     "answer": [
      "22"
     ],
     "explain": "3 << 3은 3 × 8 = 24입니다. 24 >> 2는 24를 4로 나눈 몫 6입니다. 1 << 4는 16이므로 6 + 16 = 22입니다."
    }
   },
   {
    "title": "static 변수는 값이 남는다",
    "text": [
     "함수 안에서 만든 보통 변수는 함수가 불릴 때마다 새로 만들어지고, 함수가 끝나면 사라집니다.",
     "앞에 `static`을 붙인 변수는 처음 한 번만 만들어져 초기화되고, 함수가 끝나도 값이 남습니다. 다음에 함수를 부르면 남아 있던 값에서 이어집니다."
    ],
    "code": "#include <stdio.h>\n\nint count() {\n    static int n = 0;\n    n += 2;\n    return n;\n}\n\nint main() {\n    count();\n    count();\n    printf(\"%d\", count());\n    return 0;\n}",
    "output": "6",
    "walk": [
     {
      "line": 4,
      "text": "n은 첫 호출 때 한 번만 0이 된다. 그 뒤 호출에서는 이 줄이 n을 다시 0으로 만들지 않는다."
     },
     {
      "line": 10,
      "text": "첫 호출: n은 0에서 2가 된다. 돌려준 값은 쓰지 않는다."
     },
     {
      "line": 11,
      "text": "둘째 호출: 남아 있던 2에서 4가 된다."
     },
     {
      "line": 12,
      "text": "셋째 호출: 4에서 6이 되고, 돌려받은 6을 출력한다."
     }
    ],
    "check": {
     "question": "보통 변수 a와 static 변수 s가 함께 있습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint f() {\n    int a = 1;\n    static int s = 1;\n    a += 1;\n    s += a;\n    return s;\n}\n\nint main() {\n    int r = 0;\n    for (int i = 0; i < 3; i++)\n        r = f();\n    printf(\"%d\", r);\n    return 0;\n}",
     "answer": [
      "7"
     ],
     "explain": "a는 호출할 때마다 1로 새로 만들어져 항상 2가 됩니다. s는 값이 남아 1 → 3 → 5 → 7로 커집니다. 세 번째 호출이 돌려준 7이 r에 들어갑니다."
    }
   },
   {
    "title": "재귀 함수는 내려갔다가 올라온다",
    "text": [
     "재귀 함수는 자기 자신을 다시 부르는 함수입니다. 더 부르지 않고 값을 바로 돌려주는 조건을 종료 조건이라고 합니다.",
     "재귀는 종료 조건에 닿을 때까지 호출이 쌓이며 내려가고, 닿은 뒤에는 거꾸로 올라오며 계산합니다. 호출을 한 줄씩 아래로 적은 다음, 맨 아래부터 값을 채워 올라오면 됩니다."
    ],
    "code": "#include <stdio.h>\n\nint f(int n) {\n    if (n <= 1)\n        return 1;\n    return n * f(n - 1);\n}\n\nint main() {\n    printf(\"%d\", f(4));\n    return 0;\n}",
    "output": "24",
    "walk": [
     {
      "line": 10,
      "text": "f(4)를 부른다."
     },
     {
      "line": 6,
      "text": "f(4)는 4 * f(3), f(3)은 3 * f(2), f(2)는 2 * f(1)을 계산해야 해서 차례로 내려간다."
     },
     {
      "line": 5,
      "text": "f(1)은 종료 조건에 닿아 1을 돌려준다."
     },
     {
      "line": 6,
      "text": "올라오며 계산한다. f(2)=2*1=2, f(3)=3*2=6, f(4)=4*6=24."
     },
     {
      "line": 10,
      "text": "24를 출력한다."
     }
    ],
    "check": {
     "question": "자릿수를 다루는 재귀 함수입니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint f(int n) {\n    if (n == 0)\n        return 0;\n    return n % 10 + f(n / 10);\n}\n\nint main() {\n    printf(\"%d\", f(529));\n    return 0;\n}",
     "answer": [
      "16"
     ],
     "explain": "f(529) = 9 + f(52), f(52) = 2 + f(5), f(5) = 5 + f(0), f(0) = 0입니다. 올라오며 더하면 5, 7, 16입니다. 각 자릿수를 더하는 함수입니다."
    }
   }
  ]
 },
 {
  "topic": "c-struct",
  "exam": "구조체는 여러 값을 하나로 묶어 다루는 문제로 나옵니다. 점(.)과 화살표(->)로 안쪽 값을 꺼내는 법, 구조체 배열을 반복문으로 도는 법, 함수에 넘겼을 때 원래 값이 바뀌는지를 묻습니다.",
  "parts": [
   {
    "title": "구조체와 멤버",
    "text": [
     "구조체는 여러 값을 하나로 묶은 자료형입니다. `struct Point`는 x와 y 두 값을 묶은 틀이고, 묶인 값 하나하나를 멤버라고 합니다.",
     "구조체 변수의 멤버는 `p.x`처럼 점으로 꺼냅니다. 중괄호 안의 값은 멤버를 적은 순서대로 들어갑니다."
    ],
    "code": "#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main() {\n    struct Point p = {3, 4};\n    p.x += 10;\n    printf(\"%d %d\", p.x, p.y);\n    return 0;\n}",
    "output": "13 4",
    "walk": [
     {
      "line": 3,
      "text": "x와 y를 묶은 구조체 Point를 정한다. 아직 변수가 만들어진 것은 아니다."
     },
     {
      "line": 9,
      "text": "변수 p를 만든다. 적은 순서대로 p.x는 3, p.y는 4가 된다."
     },
     {
      "line": 10,
      "text": "p.x만 13으로 바뀐다. p.y는 그대로다."
     },
     {
      "line": 11,
      "text": "13과 4를 출력한다."
     }
    ],
    "check": {
     "question": "구조체 변수를 다른 변수에 넣으면 멤버가 모두 복사됩니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nstruct Score {\n    int kor;\n    int eng;\n};\n\nint main() {\n    struct Score a = {80, 90};\n    struct Score b = a;\n    b.kor = 50;\n    printf(\"%d %d\", a.kor + a.eng, b.kor + b.eng);\n    return 0;\n}",
     "answer": [
      "170 140"
     ],
     "explain": "b는 a의 복사본이어서 b.kor을 바꿔도 a는 그대로입니다. a는 80 + 90 = 170, b는 50 + 90 = 140입니다."
    }
   },
   {
    "title": "구조체 배열",
    "text": [
     "구조체도 배열로 만들 수 있습니다. `a[i].price`는 i번 칸에 있는 구조체의 price 멤버입니다. 칸 번호를 먼저 고르고, 그 다음에 점으로 멤버를 고릅니다."
    ],
    "code": "#include <stdio.h>\n\nstruct Item {\n    int price;\n    int qty;\n};\n\nint main() {\n    struct Item a[3] = {{100, 2}, {300, 1}, {50, 4}};\n    int total = 0;\n    for (int i = 0; i < 3; i++)\n        total += a[i].price * a[i].qty;\n    printf(\"%d\", total);\n    return 0;\n}",
    "output": "700",
    "walk": [
     {
      "line": 9,
      "text": "세 칸짜리 구조체 배열이다. 안쪽 중괄호 하나가 한 칸이다."
     },
     {
      "line": 12,
      "text": "i=0: 100 * 2 = 200을 더한다. total은 200."
     },
     {
      "line": 12,
      "text": "i=1: 300 * 1 = 300을 더한다. total은 500."
     },
     {
      "line": 12,
      "text": "i=2: 50 * 4 = 200을 더한다. total은 700."
     },
     {
      "line": 13,
      "text": "700을 출력한다."
     }
    ],
    "check": {
     "question": "수량(qty)이 가장 큰 칸의 번호를 찾습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nstruct Item {\n    int price;\n    int qty;\n};\n\nint main() {\n    struct Item a[4] = {{100, 2}, {300, 5}, {50, 4}, {200, 5}};\n    int k = 0;\n    for (int i = 1; i < 4; i++) {\n        if (a[i].qty > a[k].qty)\n            k = i;\n    }\n    printf(\"%d %d\", k, a[k].price);\n    return 0;\n}",
     "answer": [
      "1 300"
     ],
     "explain": "수량은 2, 5, 4, 5입니다. i=1에서 5 > 2이므로 k는 1이 됩니다. i=3의 5는 5보다 크지 않아 k가 바뀌지 않습니다. 같은 값이면 먼저 나온 칸이 남습니다."
    }
   },
   {
    "title": "구조체 포인터와 ->",
    "text": [
     "포인터는 값이 있는 위치를 담는 변수입니다. `&p`는 변수 p의 위치이고, `struct Point *q = &p`는 q가 p를 가리키게 합니다.",
     "포인터로 구조체의 멤버를 꺼낼 때는 점 대신 화살표 `->`를 씁니다. q가 p를 가리키고 있으면 `q->x`와 `p.x`는 같은 칸입니다. 포인터에 1을 더하면 배열의 다음 칸을 가리킵니다."
    ],
    "code": "#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main() {\n    struct Point p = {1, 2};\n    struct Point *q = &p;\n    q->x = 7;\n    q->y += p.x;\n    printf(\"%d %d\", p.x, p.y);\n    return 0;\n}",
    "output": "7 9",
    "walk": [
     {
      "line": 10,
      "text": "q는 p의 위치를 담는다. 이제 q->x는 p.x와 같은 칸이다."
     },
     {
      "line": 11,
      "text": "p.x가 7이 된다."
     },
     {
      "line": 12,
      "text": "p.y에 p.x의 값 7을 더한다. 2 + 7 = 9."
     },
     {
      "line": 13,
      "text": "7과 9를 출력한다."
     }
    ],
    "check": {
     "question": "배열 이름은 첫 칸의 위치로 쓰입니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main() {\n    struct Point a[3] = {{1, 2}, {3, 4}, {5, 6}};\n    struct Point *q = a;\n    q++;\n    printf(\"%d %d\", q->x, (q + 1)->y);\n    return 0;\n}",
     "answer": [
      "3 6"
     ],
     "explain": "q는 a[0]을 가리키다가 q++로 a[1]을 가리킵니다. q->x는 a[1].x인 3입니다. q + 1은 a[2]의 위치이므로 (q + 1)->y는 6입니다. q + 1은 q 자체를 옮기지 않습니다."
    }
   },
   {
    "title": "함수에 구조체 넘기기",
    "text": [
     "함수에 구조체 변수를 그대로 넘기면 복사본이 전달됩니다. 함수 안에서 바꿔도 원래 변수는 그대로입니다.",
     "위치(`&a`)를 넘기면 함수가 그 위치로 찾아가 원래 변수를 직접 바꿉니다. 함수 이름 앞의 `void`는 돌려주는 값이 없다는 뜻입니다."
    ],
    "code": "#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nvoid moveA(struct Point p) {\n    p.x += 10;\n}\n\nvoid moveB(struct Point *p) {\n    p->x += 10;\n}\n\nint main() {\n    struct Point a = {1, 1};\n    moveA(a);\n    printf(\"%d \", a.x);\n    moveB(&a);\n    printf(\"%d\", a.x);\n    return 0;\n}",
    "output": "1 11",
    "walk": [
     {
      "line": 18,
      "text": "a의 복사본이 moveA로 넘어간다."
     },
     {
      "line": 9,
      "text": "복사본의 x만 11이 된다. 함수가 끝나면 복사본은 사라진다."
     },
     {
      "line": 19,
      "text": "main의 a.x는 그대로 1이다."
     },
     {
      "line": 20,
      "text": "이번에는 a의 위치를 넘긴다."
     },
     {
      "line": 13,
      "text": "p가 가리키는 a의 x가 11이 된다."
     },
     {
      "line": 21,
      "text": "a.x는 11이다."
     }
    ],
    "check": {
     "question": "값을 넘기는 함수와 위치를 넘기는 함수를 차례로 부릅니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nstruct Box {\n    int w;\n    int h;\n};\n\nint area(struct Box b) {\n    b.w *= 2;\n    return b.w * b.h;\n}\n\nvoid grow(struct Box *b) {\n    b->h += 1;\n}\n\nint main() {\n    struct Box x = {2, 3};\n    grow(&x);\n    int r = area(x);\n    printf(\"%d %d %d\", x.w, x.h, r);\n    return 0;\n}",
     "answer": [
      "2 4 16"
     ],
     "explain": "grow는 위치를 받아 x.h를 4로 바꿉니다. area는 복사본을 받아 그 안에서만 w를 4로 만들고 4 * 4 = 16을 돌려줍니다. x.w는 2 그대로입니다."
    }
   }
  ]
 },
 {
  "topic": "c-pointer",
  "exam": "포인터는 C에서 가장 많이 나오는 항목입니다. 변수의 위치를 넘겨 원래 값을 바꾸는 함수, 배열을 포인터로 훑는 코드, 문자열의 끝을 알리는 널 문자, *p++ 같은 표현의 계산 순서를 묻습니다. 변수마다 상자를 그리고 포인터는 화살표로 그려 가며 풀어야 합니다.",
  "parts": [
   {
    "title": "위치를 담는 변수와 *",
    "text": [
     "변수는 값을 담는 상자이고, 상자마다 메모리 안에서의 위치가 있습니다. 이 위치를 주소라고 합니다. `&a`는 변수 a의 주소입니다.",
     "포인터는 주소를 담는 변수입니다. `int *p = &a`라고 쓰면 p가 a를 가리킵니다. 그 뒤로 `*p`는 'p가 가리키는 상자', 곧 a 자체를 뜻합니다. 선언할 때의 `*`는 포인터라는 표시이고, 그 뒤에 쓰는 `*p`의 `*`는 가리키는 곳으로 찾아가라는 뜻입니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a = 5;\n    int *p = &a;\n    *p = *p + 3;\n    printf(\"%d %d\", a, *p);\n    return 0;\n}",
    "output": "8 8",
    "walk": [
     {
      "line": 5,
      "text": "p는 a의 주소를 담는다. p가 a를 가리킨다."
     },
     {
      "line": 6,
      "text": "오른쪽의 *p는 a의 값 5다. 5 + 3 = 8을 p가 가리키는 a에 넣는다."
     },
     {
      "line": 7,
      "text": "a와 *p는 같은 상자이므로 둘 다 8이다."
     }
    ],
    "check": {
     "question": "포인터가 가리키는 곳을 도중에 바꿉니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a = 2, b = 7;\n    int *p = &a;\n    int *q = &b;\n    *p = *q + 1;\n    q = p;\n    *q += 10;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
     "answer": [
      "18 7"
     ],
     "explain": "*p = *q + 1은 a에 7 + 1 = 8을 넣습니다. q = p는 값을 옮기는 것이 아니라 q도 a를 가리키게 합니다. 그래서 *q += 10은 a를 18로 만듭니다. b는 7 그대로입니다."
    }
   },
   {
    "title": "주소를 넘겨야 원래 변수가 바뀐다",
    "text": [
     "함수에 변수를 넘기면 값의 복사본이 전달됩니다. 함수 안에서 복사본을 바꿔도 원래 변수는 그대로입니다.",
     "원래 변수를 바꾸려면 `&a`처럼 주소를 넘기고, 함수는 `*x`로 그 주소에 찾아가 값을 바꿉니다. 두 변수의 값을 맞바꾸는 함수가 대표적인 예입니다."
    ],
    "code": "#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    int t = *x;\n    *x = *y;\n    *y = t;\n}\n\nint main() {\n    int a = 3, b = 9;\n    swap(&a, &b);\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
    "output": "9 3",
    "walk": [
     {
      "line": 11,
      "text": "a와 b의 주소를 넘긴다. 함수 안에서 x는 a를, y는 b를 가리킨다."
     },
     {
      "line": 4,
      "text": "a의 값 3을 t에 옮겨 둔다."
     },
     {
      "line": 5,
      "text": "a에 b의 값 9를 넣는다."
     },
     {
      "line": 6,
      "text": "b에 옮겨 둔 3을 넣는다."
     },
     {
      "line": 12,
      "text": "a는 9, b는 3이다."
     }
    ],
    "check": {
     "question": "첫째 인수는 값으로, 둘째 인수는 주소로 받는 함수입니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nvoid f(int x, int *y) {\n    x += 5;\n    *y += x;\n}\n\nint main() {\n    int a = 1, b = 2;\n    f(a, &b);\n    f(b, &a);\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
     "answer": [
      "14 8"
     ],
     "explain": "f(a, &b): x는 1의 복사본이어서 6이 되고, b는 2 + 6 = 8이 됩니다. a는 그대로 1입니다. f(b, &a): x는 8의 복사본이어서 13이 되고, a는 1 + 13 = 14가 됩니다."
    }
   },
   {
    "title": "포인터로 배열 훑기",
    "text": [
     "배열 이름은 첫 칸의 주소로 쓰입니다. `int *p = a`라고 쓰면 p가 a[0]을 가리킵니다.",
     "포인터에 수를 더하면 그만큼 뒤 칸의 주소가 됩니다. `*(p + 2)`는 p에서 두 칸 뒤의 값이고, `p[2]`라고 써도 같습니다. `p + 2`는 p를 옮기지 않지만 `p += 2`는 p 자체를 옮깁니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a[4] = {10, 20, 30, 40};\n    int *p = a;\n    printf(\"%d %d %d\", *p, *(p + 2), p[3]);\n    return 0;\n}",
    "output": "10 30 40",
    "walk": [
     {
      "line": 5,
      "text": "p는 첫 칸 a[0]을 가리킨다."
     },
     {
      "line": 6,
      "text": "*p는 a[0]인 10이다."
     },
     {
      "line": 6,
      "text": "*(p + 2)는 두 칸 뒤 a[2]인 30이다."
     },
     {
      "line": 6,
      "text": "p[3]은 *(p + 3)과 같아 a[3]인 40이다."
     }
    ],
    "check": {
     "question": "포인터가 둘째 칸에서 시작합니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {1, 3, 5, 7, 9};\n    int *p = a + 1;\n    int sum = 0;\n    for (int i = 0; i < 3; i++)\n        sum += *(p + i);\n    p += 2;\n    printf(\"%d %d\", sum, *p);\n    return 0;\n}",
     "answer": [
      "15 7"
     ],
     "explain": "p는 a[1]을 가리킵니다. *(p + 0), *(p + 1), *(p + 2)는 3, 5, 7이어서 sum은 15입니다. 반복문은 p를 옮기지 않았으므로 p += 2 뒤에 p는 a[3]을 가리키고 *p는 7입니다."
    }
   },
   {
    "title": "문자열과 널 문자",
    "text": [
     "C의 문자열은 글자(char)를 담은 배열입니다. 글자 하나는 작은따옴표로, 문자열은 큰따옴표로 씁니다.",
     "문자열 끝에는 '끝'을 알리는 널 문자 `'\\0'`이 자동으로 들어갑니다. \"hello\"는 글자 5개와 널 문자를 합쳐 6칸을 씁니다. 문자열을 다루는 코드는 널 문자를 만날 때까지 한 칸씩 나아갑니다. printf에서 `%c`는 글자 하나, `%s`는 주어진 위치부터 널 문자 앞까지를 출력합니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"hello\";\n    int n = 0;\n    while (s[n] != '\\0')\n        n++;\n    printf(\"%d %c\", n, s[1]);\n    return 0;\n}",
    "output": "5 e",
    "walk": [
     {
      "line": 4,
      "text": "s[0]부터 차례로 h, e, l, l, o가 들어가고 s[5]에는 널 문자가 들어간다."
     },
     {
      "line": 6,
      "text": "s[n]이 널 문자가 아닌 동안 반복한다."
     },
     {
      "line": 7,
      "text": "n은 1, 2, 3, 4, 5로 커진다. s[5]가 널 문자여서 5에서 멈춘다."
     },
     {
      "line": 8,
      "text": "글자 수 5와 s[1]의 글자 e를 출력한다."
     }
    ],
    "check": {
     "question": "포인터로 문자열을 한 글자씩 훑습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"korea\";\n    char *p = s;\n    int count = 0;\n    while (*p != '\\0') {\n        if (*p == 'a' || *p == 'e' || *p == 'o')\n            count++;\n        p++;\n    }\n    printf(\"%d %s\", count, s + 2);\n    return 0;\n}",
     "answer": [
      "3 rea"
     ],
     "explain": "k, o, r, e, a 가운데 조건에 맞는 글자는 o, e, a 세 개입니다. `||`는 '또는'이라는 뜻입니다. s + 2는 s[2]의 주소이므로 %s는 거기서부터 널 문자 앞까지인 rea를 출력합니다."
    }
   },
   {
    "title": "*p++ 와 (*p)++",
    "text": [
     "`*p++`는 p가 가리키는 값을 먼저 꺼낸 다음, 포인터 p를 한 칸 뒤로 옮깁니다. 값은 바뀌지 않고 포인터가 움직입니다.",
     "`(*p)++`는 p가 가리키는 값을 먼저 꺼낸 다음, 그 값을 1 늘립니다. 포인터는 그대로이고 값이 바뀝니다. `*++p`는 포인터를 먼저 한 칸 옮긴 다음 그곳의 값을 꺼냅니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int a[3] = {5, 6, 7};\n    int *p = a;\n    int x = *p++;\n    int y = (*p)++;\n    printf(\"%d %d %d %d\", x, y, a[1], *p);\n    return 0;\n}",
    "output": "5 6 7 7",
    "walk": [
     {
      "line": 6,
      "text": "a[0]의 값 5를 꺼내 x에 넣고, p는 a[1]로 옮겨 간다."
     },
     {
      "line": 7,
      "text": "a[1]의 값 6을 꺼내 y에 넣고, a[1]을 7로 늘린다. p는 a[1]에 그대로 있다."
     },
     {
      "line": 8,
      "text": "x는 5, y는 6이다. a[1]은 7이고, p가 a[1]을 가리키므로 *p도 7이다."
     }
    ],
    "check": {
     "question": "세 가지 표현이 한 줄씩 나옵니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int a[4] = {1, 2, 3, 4};\n    int *p = a;\n    int s = 0;\n    s += *p++;\n    s += *++p;\n    s += (*p)++;\n    printf(\"%d %d %d\", s, a[2], *p);\n    return 0;\n}",
     "answer": [
      "7 4 4"
     ],
     "explain": "*p++는 a[0]의 1을 더하고 p를 a[1]로 옮깁니다. *++p는 p를 먼저 a[2]로 옮기고 3을 더해 s는 4입니다. (*p)++는 a[2]의 3을 더해 s는 7이 되고 a[2]는 4가 됩니다. p는 a[2]에 있으므로 *p도 4입니다."
    }
   }
  ]
 },
 {
  "topic": "c-ds",
  "exam": "자료구조 문제는 구조체와 포인터를 묶어 냅니다. 연결 리스트를 next로 따라가는 코드, 배열로 만든 스택과 큐, 재귀로 도는 이진 트리가 나옵니다. 코드에 적힌 순서가 아니라 포인터가 가리키는 순서로 따라가야 하므로 그림을 그리는 것이 가장 빠릅니다.",
  "parts": [
   {
    "title": "연결 리스트는 next를 따라간다",
    "text": [
     "연결 리스트는 값과 함께 '다음 칸의 주소'를 가진 칸들이 줄줄이 이어진 자료구조입니다. 이 칸 하나를 노드라고 합니다.",
     "다음 노드가 없으면 next에 `NULL`을 넣습니다. NULL은 '아무것도 가리키지 않는다'는 표시입니다. 리스트를 훑을 때는 포인터 p를 첫 노드에 두고, p가 NULL이 될 때까지 `p = p->next`로 옮겨 갑니다."
    ],
    "code": "#include <stdio.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nint main() {\n    struct Node c = {30, NULL};\n    struct Node b = {20, &c};\n    struct Node a = {10, &b};\n    int sum = 0;\n    for (struct Node *p = &a; p != NULL; p = p->next)\n        sum += p->data;\n    printf(\"%d\", sum);\n    return 0;\n}",
    "output": "60",
    "walk": [
     {
      "line": 9,
      "text": "c는 값 30, 다음 노드 없음이다."
     },
     {
      "line": 10,
      "text": "b는 값 20이고 다음 노드는 c다."
     },
     {
      "line": 11,
      "text": "a는 값 10이고 다음 노드는 b다. 리스트는 a → b → c 순서다."
     },
     {
      "line": 13,
      "text": "p는 a에서 시작해 b, c로 옮겨 가고, c의 next가 NULL이어서 끝난다."
     },
     {
      "line": 14,
      "text": "10, 20, 30을 차례로 더해 sum은 60이 된다."
     },
     {
      "line": 15,
      "text": "60을 출력한다."
     }
    ],
    "check": {
     "question": "노드를 만든 뒤에 next를 따로 이었습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nint main() {\n    struct Node a = {1, NULL}, b = {2, NULL}, c = {3, NULL};\n    a.next = &c;\n    c.next = &b;\n    struct Node *p = &a;\n    while (p != NULL) {\n        printf(\"%d \", p->data);\n        p = p->next;\n    }\n    return 0;\n}",
     "answer": [
      "1 3 2"
     ],
     "explain": "변수를 만든 순서는 a, b, c이지만 이어진 순서는 a → c → b입니다. b의 next는 NULL이어서 거기서 끝납니다. 따라가는 순서대로 1 3 2가 출력됩니다."
    }
   },
   {
    "title": "스택: 나중에 넣은 것이 먼저 나온다",
    "text": [
     "스택은 나중에 넣은 값을 먼저 꺼내는 자료구조입니다. 넣는 것을 push, 꺼내는 것을 pop이라고 합니다.",
     "배열로 만들 때는 맨 위 칸의 번호를 top에 둡니다. 비어 있을 때 top은 -1입니다. `stack[++top] = 값`은 top을 먼저 1 늘린 뒤 그 칸에 넣고, `stack[top--]`는 지금 top 칸의 값을 먼저 꺼낸 뒤 top을 1 줄입니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int stack[5];\n    int top = -1;\n    stack[++top] = 3;\n    stack[++top] = 8;\n    stack[++top] = 5;\n    int x = stack[top--];\n    printf(\"%d %d\", x, stack[top]);\n    return 0;\n}",
    "output": "5 8",
    "walk": [
     {
      "line": 6,
      "text": "top이 0이 되고 stack[0]에 3을 넣는다."
     },
     {
      "line": 7,
      "text": "top이 1이 되고 stack[1]에 8을 넣는다."
     },
     {
      "line": 8,
      "text": "top이 2가 되고 stack[2]에 5를 넣는다."
     },
     {
      "line": 9,
      "text": "stack[2]의 5를 꺼내 x에 넣고 top은 1이 된다."
     },
     {
      "line": 10,
      "text": "x는 5, 지금 맨 위인 stack[1]은 8이다."
     }
    ],
    "check": {
     "question": "꺼내는 도중에 새 값을 넣습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int stack[5];\n    int top = -1;\n    for (int i = 1; i <= 3; i++)\n        stack[++top] = i * 10;\n    int a = stack[top--];\n    stack[++top] = 99;\n    int b = stack[top--];\n    int c = stack[top--];\n    printf(\"%d %d %d\", a, b, c);\n    return 0;\n}",
     "answer": [
      "30 99 20"
     ],
     "explain": "10, 20, 30을 넣은 뒤 맨 위의 30을 꺼내 a에 넣습니다. 그 자리에 99를 넣고 바로 꺼내 b는 99입니다. 다음으로 맨 위에 있는 20이 c입니다."
    }
   },
   {
    "title": "큐: 먼저 넣은 것이 먼저 나온다",
    "text": [
     "큐는 먼저 넣은 값을 먼저 꺼내는 자료구조입니다. 줄을 서는 것과 같습니다.",
     "배열로 만들 때는 꺼낼 칸의 번호 front와 다음에 넣을 칸의 번호 rear를 둡니다. `queue[rear++] = 값`으로 넣고 `queue[front++]`로 꺼냅니다. 들어 있는 개수는 rear - front입니다."
    ],
    "code": "#include <stdio.h>\n\nint main() {\n    int queue[5];\n    int front = 0, rear = 0;\n    queue[rear++] = 4;\n    queue[rear++] = 9;\n    queue[rear++] = 6;\n    int x = queue[front++];\n    printf(\"%d %d %d\", x, queue[front], rear - front);\n    return 0;\n}",
    "output": "4 9 2",
    "walk": [
     {
      "line": 6,
      "text": "queue[0]에 4를 넣고 rear는 1이 된다."
     },
     {
      "line": 8,
      "text": "9와 6도 차례로 넣어 rear는 3이 된다."
     },
     {
      "line": 9,
      "text": "가장 먼저 넣은 queue[0]의 4를 꺼내고 front는 1이 된다."
     },
     {
      "line": 10,
      "text": "x는 4, 다음에 나올 queue[1]은 9, 남은 개수는 3 - 1 = 2다."
     }
    ],
    "check": {
     "question": "두 개를 꺼내 더한 값을 다시 넣는 일을 되풀이합니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nint main() {\n    int queue[6];\n    int front = 0, rear = 0;\n    for (int i = 1; i <= 3; i++)\n        queue[rear++] = i;\n    while (rear - front > 1) {\n        int a = queue[front++];\n        int b = queue[front++];\n        queue[rear++] = a + b;\n    }\n    printf(\"%d\", queue[front]);\n    return 0;\n}",
     "answer": [
      "6"
     ],
     "explain": "큐에는 1, 2, 3이 있습니다. 1과 2를 꺼내 3을 넣으면 3, 3이 남습니다. 다시 3과 3을 꺼내 6을 넣으면 하나만 남아 반복이 끝납니다. 남은 값은 6입니다."
    }
   },
   {
    "title": "이진 트리와 재귀 순회",
    "text": [
     "이진 트리는 각 노드가 왼쪽 자식과 오른쪽 자식을 최대 하나씩 가지는 자료구조입니다. 맨 위 노드를 루트라고 합니다.",
     "트리의 모든 노드를 한 번씩 방문하는 것을 순회라고 하며 재귀 함수로 씁니다. 자기 자신을 먼저 처리하고 왼쪽, 오른쪽으로 가면 전위 순회, 왼쪽과 오른쪽을 모두 끝낸 뒤 자기 자신을 처리하면 후위 순회입니다. printf가 재귀 호출의 앞에 있는지 뒤에 있는지를 보면 됩니다."
    ],
    "code": "#include <stdio.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n};\n\nvoid visit(struct Node *n) {\n    if (n == NULL)\n        return;\n    printf(\"%d \", n->data);\n    visit(n->left);\n    visit(n->right);\n}\n\nint main() {\n    struct Node d = {4, NULL, NULL};\n    struct Node c = {3, NULL, NULL};\n    struct Node b = {2, &d, NULL};\n    struct Node a = {1, &b, &c};\n    visit(&a);\n    return 0;\n}",
    "output": "1 2 4 3",
    "walk": [
     {
      "line": 21,
      "text": "루트 1의 왼쪽은 2, 오른쪽은 3이다. 2의 왼쪽에 4가 달려 있다."
     },
     {
      "line": 22,
      "text": "루트에서 순회를 시작한다."
     },
     {
      "line": 12,
      "text": "자기 자신을 먼저 출력한다. 1을 출력한다."
     },
     {
      "line": 13,
      "text": "왼쪽으로 내려가 2를 출력하고, 다시 왼쪽으로 내려가 4를 출력한다. 4의 자식은 NULL이어서 바로 돌아온다."
     },
     {
      "line": 14,
      "text": "2의 오른쪽은 NULL이다. 루트로 돌아와 오른쪽의 3을 출력한다."
     }
    ],
    "check": {
     "question": "printf의 위치를 재귀 호출 뒤로 옮기고 노드를 하나 늘렸습니다. 출력 결과를 쓰세요.",
     "code": "#include <stdio.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n};\n\nvoid visit(struct Node *n) {\n    if (n == NULL)\n        return;\n    visit(n->left);\n    visit(n->right);\n    printf(\"%d \", n->data);\n}\n\nint main() {\n    struct Node e = {5, NULL, NULL};\n    struct Node d = {4, NULL, NULL};\n    struct Node c = {3, NULL, &e};\n    struct Node b = {2, &d, NULL};\n    struct Node a = {1, &b, &c};\n    visit(&a);\n    return 0;\n}",
     "answer": [
      "4 2 5 3 1"
     ],
     "explain": "후위 순회입니다. 루트 1은 왼쪽과 오른쪽이 모두 끝난 뒤에 출력됩니다. 왼쪽에서는 4, 2 순서로, 오른쪽에서는 3의 오른쪽 자식 5가 먼저 나오고 3이 나옵니다. 마지막에 1이 출력됩니다."
    }
   }
  ]
 },
 {
  "topic": "java-basic",
  "exam": "Java의 기본 문법 문제는 출력문과 연산의 순서를 묻습니다. print와 println의 줄바꿈, 숫자와 문자열을 +로 이을 때의 결과, ++의 위치, break가 빠진 switch가 단골입니다. 출력이 여러 줄이면 줄바꿈까지 그대로 써야 합니다.",
  "parts": [
   {
    "title": "print와 println, 문자열 잇기",
    "text": [
     "`System.out.println`은 값을 출력한 뒤 줄을 바꿉니다. `System.out.print`는 줄을 바꾸지 않아서 다음 출력이 바로 뒤에 붙습니다.",
     "`+`는 왼쪽부터 차례로 계산합니다. 양쪽이 모두 숫자이면 더하고, 한쪽이라도 문자열이면 글자로 이어 붙입니다. 그래서 `\" \" + a + b`는 덧셈이 아니라 이어 붙이기가 됩니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 3, b = 4;\n        System.out.print(a + b);\n        System.out.println(\" \" + a + b);\n        System.out.println(\"end\");\n    }\n}",
    "output": "7 34\nend",
    "walk": [
     {
      "line": 4,
      "text": "둘 다 숫자이므로 3 + 4 = 7을 출력한다. 줄은 바꾸지 않는다."
     },
     {
      "line": 5,
      "text": "빈칸 문자열에 3을 이어 \" 3\"이 되고, 다시 4를 이어 \" 34\"가 된다. 앞의 7 뒤에 붙어 첫 줄은 7 34다. println이므로 줄을 바꾼다."
     },
     {
      "line": 6,
      "text": "둘째 줄에 end를 출력한다."
     }
    ],
    "check": {
     "question": "숫자와 문자열의 순서를 바꾸었습니다. 출력 결과를 줄을 바꿔 가며 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 5, y = 2;\n        System.out.println(x + y + \"a\");\n        System.out.println(\"a\" + x + y);\n        System.out.print(x / y);\n    }\n}",
     "answer": [
      "7a\na52\n2"
     ],
     "explain": "첫 줄은 5 + 2를 먼저 더해 7이 된 뒤 a가 붙습니다. 둘째 줄은 문자열 a에 5와 2가 차례로 붙어 a52입니다. 정수끼리 나누면 소수점 아래를 버리므로 5 / 2는 2입니다."
    }
   },
   {
    "title": "i++와 ++i",
    "text": [
     "`i++`와 `++i`는 둘 다 i를 1 늘립니다. 다른 점은 그 자리에서 쓰이는 값입니다.",
     "`i++`는 늘리기 전의 값을 먼저 쓰고 나서 늘립니다. `++i`는 먼저 늘린 뒤의 값을 씁니다. 식이 길면 왼쪽부터 하나씩 계산하며 i의 값을 적어 갑니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 5;\n        int a = i++;\n        int b = ++i;\n        System.out.println(a + \" \" + b + \" \" + i);\n    }\n}",
    "output": "5 7 7",
    "walk": [
     {
      "line": 4,
      "text": "늘리기 전의 값 5가 a에 들어가고, i는 6이 된다."
     },
     {
      "line": 5,
      "text": "i를 먼저 7로 늘리고, 그 값 7이 b에 들어간다."
     },
     {
      "line": 6,
      "text": "a는 5, b는 7, i는 7이다."
     }
    ],
    "check": {
     "question": "한 식 안에 두 가지가 함께 있습니다. 왼쪽부터 계산합니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 3;\n        int r = n++ + ++n;\n        System.out.println(r + \" \" + n);\n    }\n}",
     "answer": [
      "8 5"
     ],
     "explain": "n++는 3을 쓰고 n을 4로 만듭니다. 이어서 ++n은 n을 5로 만들고 5를 씁니다. r은 3 + 5 = 8이고 n은 5입니다."
    }
   },
   {
    "title": "switch와 break",
    "text": [
     "switch는 괄호 안의 값과 같은 case로 건너뛰어 그 아래 문장을 실행합니다.",
     "break를 만나야 switch를 빠져나옵니다. break가 없으면 다음 case의 문장까지 그대로 이어서 실행합니다. 맞는 case가 하나도 없으면 default로 갑니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 2;\n        int r = 0;\n        switch (n) {\n            case 1:\n                r += 1;\n            case 2:\n                r += 2;\n            case 3:\n                r += 3;\n                break;\n            default:\n                r += 10;\n        }\n        System.out.println(r);\n    }\n}",
    "output": "5",
    "walk": [
     {
      "line": 5,
      "text": "n이 2이므로 case 2로 건너뛴다. case 1의 문장은 실행하지 않는다."
     },
     {
      "line": 9,
      "text": "r은 2가 된다. 뒤에 break가 없다."
     },
     {
      "line": 11,
      "text": "case 3의 문장까지 이어서 실행해 r은 5가 된다."
     },
     {
      "line": 12,
      "text": "여기서 switch를 빠져나온다. default는 실행하지 않는다."
     },
     {
      "line": 16,
      "text": "5를 출력한다."
     }
    ],
    "check": {
     "question": "반복문 안에 switch가 있습니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        int r = 0;\n        for (int i = 1; i <= 3; i++) {\n            switch (i) {\n                case 1:\n                    r += 1;\n                    break;\n                case 2:\n                    r += 10;\n                default:\n                    r += 100;\n            }\n        }\n        System.out.println(r);\n    }\n}",
     "answer": [
      "211"
     ],
     "explain": "i=1이면 1을 더하고 break로 나옵니다. i=2이면 10을 더한 뒤 break가 없어 default의 100도 더합니다. i=3은 맞는 case가 없어 default로 가서 100을 더합니다. 1 + 110 + 100 = 211입니다."
    }
   },
   {
    "title": "while과 조건 연산자",
    "text": [
     "while문은 괄호 안의 조건이 참인 동안 반복합니다.",
     "`조건 ? 값1 : 값2`는 조건 연산자입니다. 조건이 참이면 값1, 거짓이면 값2가 그 자리의 값이 됩니다. `%`는 나눗셈의 나머지입니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 10;\n        int count = 0;\n        while (n > 1) {\n            n = (n % 2 == 0) ? n / 2 : n + 1;\n            count++;\n        }\n        System.out.println(count);\n    }\n}",
    "output": "6",
    "walk": [
     {
      "line": 5,
      "text": "n이 1보다 큰 동안 반복한다."
     },
     {
      "line": 6,
      "text": "n이 짝수이면 반으로 줄이고, 홀수이면 1을 더한다. n은 10 → 5 → 6 → 3 → 4 → 2 → 1로 바뀐다."
     },
     {
      "line": 7,
      "text": "n이 바뀔 때마다 1씩 늘어 6이 된다."
     },
     {
      "line": 9,
      "text": "6을 출력한다."
     }
    ],
    "check": {
     "question": "조건 연산자를 두 번 씁니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 7, b = 4;\n        int max = (a > b) ? a : b;\n        int r = (max % 2 == 0) ? max * 2 : max - 1;\n        System.out.println(max + \" \" + r);\n    }\n}",
     "answer": [
      "7 6"
     ],
     "explain": "7 > 4가 참이므로 max는 7입니다. 7은 홀수여서 둘째 조건이 거짓이고 r은 7 - 1 = 6입니다."
    }
   }
  ]
 },
 {
  "topic": "java-static",
  "exam": "static, 오버로딩, 재귀는 Java에서 자주 나오는 묶음입니다. 객체마다 따로 있는 변수와 모든 객체가 함께 쓰는 static 변수를 구분하는지, 이름이 같은 메서드 중 어느 것이 불리는지, 재귀 호출의 순서를 따라갈 수 있는지를 묻습니다.",
  "parts": [
   {
    "title": "클래스와 객체",
    "text": [
     "클래스는 변수와 메서드를 묶어 놓은 설계도입니다. 메서드는 클래스 안에 있는 함수입니다. `new Counter()`는 그 설계도로 실제 물건인 객체를 하나 만듭니다.",
     "클래스 안에 그냥 적은 변수는 객체마다 따로 생깁니다. 이것을 인스턴스 변수라고 합니다. `a.add()`는 a라는 객체의 add를 부르므로 a의 n만 바뀝니다."
    ],
    "code": "class Counter {\n    int n = 0;\n\n    void add() {\n        n++;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Counter a = new Counter();\n        Counter b = new Counter();\n        a.add();\n        a.add();\n        b.add();\n        System.out.println(a.n + \" \" + b.n);\n    }\n}",
    "output": "2 1",
    "walk": [
     {
      "line": 11,
      "text": "객체 a를 만든다. a의 n은 0이다."
     },
     {
      "line": 12,
      "text": "객체 b를 따로 만든다. b의 n도 0이다."
     },
     {
      "line": 14,
      "text": "a의 add를 두 번 불러 a의 n은 2가 된다."
     },
     {
      "line": 15,
      "text": "b의 n은 1이 된다."
     },
     {
      "line": 16,
      "text": "2와 1을 출력한다."
     }
    ],
    "check": {
     "question": "생성자는 객체를 만들 때 한 번 실행되는 메서드로, 클래스와 이름이 같습니다. 출력 결과를 쓰세요.",
     "code": "class Box {\n    int size;\n\n    Box(int s) {\n        size = s;\n    }\n\n    void grow() {\n        size *= 2;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box a = new Box(3);\n        Box b = new Box(5);\n        a.grow();\n        a.grow();\n        b.grow();\n        System.out.println(a.size + b.size);\n    }\n}",
     "answer": [
      "22"
     ],
     "explain": "a의 size는 3에서 두 번 두 배가 되어 12, b의 size는 5에서 한 번 두 배가 되어 10입니다. 둘 다 숫자이므로 더해서 22를 출력합니다."
    }
   },
   {
    "title": "static 변수는 모든 객체가 함께 쓴다",
    "text": [
     "변수 앞에 `static`을 붙이면 객체마다 생기지 않고 클래스에 하나만 생깁니다. 모든 객체가 그 하나를 함께 씁니다.",
     "static 변수는 `Counter.total`처럼 클래스 이름으로 꺼냅니다. 어느 객체에서 바꾸든 같은 변수가 바뀝니다."
    ],
    "code": "class Counter {\n    static int total = 0;\n    int n = 0;\n\n    void add() {\n        total++;\n        n++;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Counter a = new Counter();\n        Counter b = new Counter();\n        a.add();\n        a.add();\n        b.add();\n        System.out.println(a.n + \" \" + b.n + \" \" + Counter.total);\n    }\n}",
    "output": "2 1 3",
    "walk": [
     {
      "line": 2,
      "text": "total은 클래스에 하나만 있다."
     },
     {
      "line": 3,
      "text": "n은 객체마다 따로 있다."
     },
     {
      "line": 16,
      "text": "a의 n은 2가 되고, 함께 쓰는 total도 2가 된다."
     },
     {
      "line": 17,
      "text": "b의 n은 1이 되고, total은 3이 된다."
     },
     {
      "line": 18,
      "text": "2, 1, 3을 출력한다."
     }
    ],
    "check": {
     "question": "생성자에서 static 변수를 늘립니다. 출력 결과를 쓰세요.",
     "code": "class Item {\n    static int count = 0;\n    int id;\n\n    Item() {\n        count++;\n        id = count * 10;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Item a = new Item();\n        Item b = new Item();\n        Item c = new Item();\n        System.out.println(a.id + \" \" + c.id + \" \" + Item.count);\n    }\n}",
     "answer": [
      "10 30 3"
     ],
     "explain": "객체를 만들 때마다 count가 1씩 늘어 1, 2, 3이 됩니다. id는 그때의 count에 10을 곱한 값이어서 a는 10, c는 30입니다. id는 객체마다 따로 남고 count는 하나뿐이라 3입니다."
    }
   },
   {
    "title": "오버로딩: 이름은 같고 매개변수가 다르다",
    "text": [
     "한 클래스 안에 이름이 같은 메서드를 여러 개 만드는 것을 오버로딩이라고 합니다. 매개변수(메서드가 받는 값)의 개수나 종류가 달라야 합니다.",
     "어느 메서드가 불릴지는 넘겨준 값의 개수와 종류로 정해집니다. `3`은 int, `3.0`은 double, `'3'`은 char, `\"3\"`은 String입니다."
    ],
    "code": "public class Main {\n    static int f(int a) {\n        return a * 2;\n    }\n\n    static int f(int a, int b) {\n        return a + b;\n    }\n\n    static String f(String s) {\n        return s + \"!\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(f(3) + \" \" + f(3, 4) + \" \" + f(\"hi\"));\n    }\n}",
    "output": "6 7 hi!",
    "walk": [
     {
      "line": 2,
      "text": "int 하나를 받는 f다. f(3)이 여기로 와서 6을 돌려준다."
     },
     {
      "line": 6,
      "text": "int 둘을 받는 f다. f(3, 4)가 여기로 와서 7을 돌려준다."
     },
     {
      "line": 10,
      "text": "문자열을 받는 f다. f(\"hi\")가 여기로 와서 hi!를 돌려준다."
     },
     {
      "line": 15,
      "text": "세 결과를 빈칸으로 이어 출력한다."
     }
    ],
    "check": {
     "question": "넘겨주는 값의 종류만 다릅니다. int와 double을 더하면 double이 됩니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    static String f(int a) {\n        return \"int\";\n    }\n\n    static String f(double a) {\n        return \"double\";\n    }\n\n    static String f(char a) {\n        return \"char\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(f(1) + \" \" + f(1.0) + \" \" + f('1') + \" \" + f(1 + 1.0));\n    }\n}",
     "answer": [
      "int double char double"
     ],
     "explain": "1은 int, 1.0은 double, '1'은 글자 하나인 char입니다. 1 + 1.0은 결과가 2.0인 double이어서 double을 받는 f가 불립니다."
    }
   },
   {
    "title": "재귀 메서드",
    "text": [
     "재귀 메서드는 자기 자신을 다시 부르는 메서드입니다. 더 부르지 않고 바로 돌아가는 조건을 종료 조건이라고 합니다.",
     "호출은 종료 조건에 닿을 때까지 내려가고, 닿은 뒤에 거꾸로 올라오며 계산합니다. 재귀 호출 앞에 있는 문장은 내려가면서, 뒤에 있는 문장은 올라오면서 실행됩니다."
    ],
    "code": "public class Main {\n    static int f(int n) {\n        if (n <= 0)\n            return 0;\n        return n + f(n - 2);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(f(7));\n    }\n}",
    "output": "16",
    "walk": [
     {
      "line": 9,
      "text": "f(7)을 부른다."
     },
     {
      "line": 5,
      "text": "f(7) = 7 + f(5), f(5) = 5 + f(3), f(3) = 3 + f(1), f(1) = 1 + f(-1)로 내려간다."
     },
     {
      "line": 4,
      "text": "f(-1)은 종료 조건에 닿아 0을 돌려준다."
     },
     {
      "line": 5,
      "text": "올라오며 더한다. 1, 4, 9, 16."
     },
     {
      "line": 9,
      "text": "16을 출력한다."
     }
    ],
    "check": {
     "question": "재귀 호출의 앞과 뒤에 출력문이 하나씩 있습니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    static void f(int n) {\n        if (n == 0)\n            return;\n        System.out.print(n);\n        f(n - 1);\n        System.out.print(n);\n    }\n\n    public static void main(String[] args) {\n        f(3);\n    }\n}",
     "answer": [
      "321123"
     ],
     "explain": "내려가면서 앞의 출력문이 3, 2, 1을 출력합니다. f(0)에서 돌아온 뒤 올라오면서 뒤의 출력문이 1, 2, 3을 출력합니다."
    }
   }
  ]
 },
 {
  "topic": "java-ref",
  "exam": "배열과 문자열은 변수에 값 자체가 아니라 '어디에 있는지'가 들어갑니다. 이 점을 묻는 문제가 나옵니다. 배열을 다른 변수에 넣거나 메서드에 넘긴 뒤 원래 배열이 바뀌는지, 문자열을 ==와 equals로 비교한 결과가 어떻게 다른지를 구분해야 합니다.",
  "parts": [
   {
    "title": "배열과 length",
    "text": [
     "배열은 같은 종류의 값을 줄지어 담습니다. `int[] a = {4, 7, 1, 8}`은 정수 네 칸짜리 배열입니다. 칸 번호는 0부터 시작합니다.",
     "`a.length`는 칸의 개수입니다. 마지막 칸의 번호는 `a.length - 1`입니다. `for (int v : a)`는 배열의 값을 앞에서부터 하나씩 v에 넣어 가며 반복합니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 7, 1, 8};\n        int sum = 0;\n        for (int i = 0; i < a.length; i++)\n            sum += a[i];\n        System.out.println(sum + \" \" + a.length);\n    }\n}",
    "output": "20 4",
    "walk": [
     {
      "line": 3,
      "text": "a[0]=4, a[1]=7, a[2]=1, a[3]=8이다."
     },
     {
      "line": 5,
      "text": "a.length가 4이므로 i는 0부터 3까지 돈다."
     },
     {
      "line": 6,
      "text": "4, 7, 1, 8을 차례로 더해 20이 된다."
     },
     {
      "line": 7,
      "text": "합계 20과 칸 수 4를 출력한다."
     }
    ],
    "check": {
     "question": "값을 하나씩 꺼내는 for문입니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 6, 2, 9, 5};\n        int count = 0;\n        for (int v : a) {\n            if (v > a[0])\n                count++;\n        }\n        System.out.println(count + \" \" + a[a.length - 1]);\n    }\n}",
     "answer": [
      "3 5"
     ],
     "explain": "a[0]은 3입니다. 3보다 큰 값은 6, 9, 5 세 개입니다. a.length는 5이므로 a[a.length - 1]은 마지막 칸 a[4]의 5입니다."
    }
   },
   {
    "title": "배열 변수에는 참조가 들어 있다",
    "text": [
     "배열 변수에는 배열 자체가 아니라 배열이 있는 곳을 가리키는 값이 들어 있습니다. 이것을 참조라고 합니다.",
     "`int[] b = a`는 배열을 복사하지 않습니다. b가 a와 같은 배열을 가리키게 될 뿐입니다. 그래서 b로 바꾼 값이 a에서도 보입니다. 배열 변수끼리의 `==`는 내용이 아니라 같은 배열을 가리키는지를 비교합니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] b = a;\n        b[0] = 9;\n        System.out.println(a[0] + \" \" + b[0]);\n    }\n}",
    "output": "9 9",
    "walk": [
     {
      "line": 4,
      "text": "b는 a와 같은 배열을 가리킨다. 배열은 하나뿐이다."
     },
     {
      "line": 5,
      "text": "그 하나뿐인 배열의 첫 칸이 9가 된다."
     },
     {
      "line": 6,
      "text": "a[0]과 b[0]은 같은 칸이므로 둘 다 9다."
     }
    ],
    "check": {
     "question": "내용이 같은 배열을 하나 더 만들었습니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] b = a;\n        int[] c = {1, 2, 3};\n        b[1] = 20;\n        c[2] = 30;\n        System.out.println(a[1] + \" \" + a[2] + \" \" + (a == b) + \" \" + (a == c));\n    }\n}",
     "answer": [
      "20 3 true false"
     ],
     "explain": "b는 a와 같은 배열이므로 a[1]도 20이 됩니다. c는 따로 만든 배열이어서 c[2]를 바꿔도 a[2]는 3입니다. a와 b는 같은 배열을 가리켜 true, a와 c는 다른 배열이어서 false입니다."
    }
   },
   {
    "title": "메서드에 넘길 때",
    "text": [
     "메서드에 int 같은 값을 넘기면 복사본이 전달됩니다. 메서드 안에서 바꿔도 원래 변수는 그대로입니다.",
     "배열을 넘기면 참조가 복사됩니다. 메서드 안의 변수도 같은 배열을 가리키므로, 칸의 값을 바꾸면 원래 배열이 바뀝니다. 다만 메서드 안에서 그 변수에 새 배열을 넣으면, 그때부터는 다른 배열을 가리킬 뿐 원래 배열과는 상관이 없어집니다."
    ],
    "code": "public class Main {\n    static void change(int x, int[] arr) {\n        x = 100;\n        arr[0] = 100;\n    }\n\n    public static void main(String[] args) {\n        int n = 1;\n        int[] a = {1, 2};\n        change(n, a);\n        System.out.println(n + \" \" + a[0]);\n    }\n}",
    "output": "1 100",
    "walk": [
     {
      "line": 10,
      "text": "n의 값 1과 배열 a의 참조를 넘긴다."
     },
     {
      "line": 3,
      "text": "x는 복사본이어서 main의 n은 바뀌지 않는다."
     },
     {
      "line": 4,
      "text": "arr는 a와 같은 배열을 가리키므로 a[0]이 100이 된다."
     },
     {
      "line": 11,
      "text": "n은 1, a[0]은 100이다."
     }
    ],
    "check": {
     "question": "메서드 안에서 변수에 새 배열을 넣습니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    static void f(int[] arr) {\n        arr[0] += 5;\n        arr = new int[]{7, 7};\n        arr[1] = 9;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2};\n        f(a);\n        System.out.println(a[0] + \" \" + a[1]);\n    }\n}",
     "answer": [
      "6 2"
     ],
     "explain": "arr[0] += 5는 원래 배열의 첫 칸을 6으로 만듭니다. 그 다음 줄에서 arr는 새 배열을 가리키게 되므로, arr[1] = 9는 새 배열만 바꿉니다. main의 a는 6, 2입니다."
    }
   },
   {
    "title": "문자열 비교: ==와 equals",
    "text": [
     "문자열(String)도 변수에 참조가 들어갑니다. `==`는 두 변수가 같은 객체를 가리키는지를, `equals`는 글자 내용이 같은지를 비교합니다.",
     "큰따옴표로 바로 쓴 같은 내용의 문자열은 하나를 함께 씁니다. `new String(\"java\")`는 내용이 같아도 새 객체를 따로 만듭니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"java\";\n        String b = \"java\";\n        String c = new String(\"java\");\n        System.out.println(a == b);\n        System.out.println(a == c);\n        System.out.println(a.equals(c));\n    }\n}",
    "output": "true\nfalse\ntrue",
    "walk": [
     {
      "line": 4,
      "text": "a와 b는 같은 문자열 객체를 함께 가리킨다."
     },
     {
      "line": 5,
      "text": "c는 내용이 같은 새 객체를 가리킨다."
     },
     {
      "line": 6,
      "text": "같은 객체이므로 true다."
     },
     {
      "line": 7,
      "text": "내용은 같지만 다른 객체이므로 false다."
     },
     {
      "line": 8,
      "text": "글자 내용이 같으므로 true다."
     }
    ],
    "check": {
     "question": "조건이 참일 때마다 r에 다른 수를 더합니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        String a = \"ab\";\n        String b = new String(\"ab\");\n        String c = b;\n        int r = 0;\n        if (a == b)\n            r += 1;\n        if (a.equals(b))\n            r += 2;\n        if (b == c)\n            r += 4;\n        System.out.println(r);\n    }\n}",
     "answer": [
      "6"
     ],
     "explain": "a와 b는 다른 객체여서 첫 조건은 거짓입니다. 내용은 같으므로 둘째 조건은 참이어서 2를 더합니다. c는 b와 같은 객체를 가리키므로 셋째 조건도 참이어서 4를 더합니다."
    }
   }
  ]
 },
 {
  "topic": "java-exception",
  "exam": "예외 처리 문제는 try, catch, finally 안에 출력문을 흩어 놓고 어떤 순서로 출력되는지 묻습니다. 예외가 난 줄의 아래는 건너뛴다는 점과 finally는 항상 실행된다는 점만 지키면 풀립니다.",
  "parts": [
   {
    "title": "try와 catch",
    "text": [
     "예외는 프로그램을 실행하는 도중에 생기는 오류입니다. 0으로 나누거나 배열에 없는 칸을 쓰면 예외가 생깁니다.",
     "try 안에서 예외가 생기면 그 줄에서 멈추고, try의 남은 줄은 건너뜁니다. 그리고 예외의 종류가 맞는 catch로 가서 그 안을 실행합니다. catch가 끝나면 그 아래 문장으로 이어집니다. 예외가 생기지 않으면 catch는 실행하지 않습니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        try {\n            int a = 10 / 0;\n            System.out.print(\"A\");\n        } catch (ArithmeticException e) {\n            System.out.print(\"B\");\n        }\n        System.out.print(\"C\");\n    }\n}",
    "output": "BC",
    "walk": [
     {
      "line": 4,
      "text": "0으로 나누어 ArithmeticException이 생긴다."
     },
     {
      "line": 5,
      "text": "예외가 난 줄의 아래이므로 건너뛴다."
     },
     {
      "line": 7,
      "text": "catch로 와서 B를 출력한다."
     },
     {
      "line": 9,
      "text": "try-catch가 끝난 뒤 C를 출력한다."
     }
    ],
    "check": {
     "question": "배열에 없는 칸을 씁니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        try {\n            System.out.print(a[1]);\n            System.out.print(a[3]);\n            System.out.print(a[2]);\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.print(\"X\");\n        }\n        System.out.print(\"Y\");\n    }\n}",
     "answer": [
      "2XY"
     ],
     "explain": "a[1]의 2는 정상으로 출력됩니다. 세 칸짜리 배열에는 a[3]이 없어 예외가 생기고, 그 아래의 a[2] 출력은 건너뜁니다. catch에서 X, 그 뒤에 Y가 출력됩니다."
    }
   },
   {
    "title": "finally는 항상 실행된다",
    "text": [
     "finally 안의 문장은 예외가 생기든 생기지 않든 마지막에 반드시 실행됩니다.",
     "try나 catch 안에서 return으로 메서드를 끝내려 할 때도, 돌아가기 직전에 finally를 먼저 실행합니다."
    ],
    "code": "public class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.print(\"A\");\n            int[] a = new int[2];\n            a[2] = 1;\n            System.out.print(\"B\");\n        } catch (Exception e) {\n            System.out.print(\"C\");\n        } finally {\n            System.out.print(\"D\");\n        }\n        System.out.print(\"E\");\n    }\n}",
    "output": "ACDE",
    "walk": [
     {
      "line": 4,
      "text": "A를 출력한다."
     },
     {
      "line": 6,
      "text": "두 칸짜리 배열에는 a[2]가 없어 예외가 생긴다. B는 건너뛴다."
     },
     {
      "line": 9,
      "text": "Exception은 모든 예외를 받는 종류여서 이 catch로 온다."
     },
     {
      "line": 11,
      "text": "finally는 항상 실행된다."
     },
     {
      "line": 13,
      "text": "마지막으로 E를 출력한다."
     }
    ],
    "check": {
     "question": "try와 catch 안에 return이 있습니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    static int f(int n) {\n        try {\n            if (n == 0)\n                throw new Exception();\n            System.out.print(\"A\");\n            return n;\n        } catch (Exception e) {\n            System.out.print(\"B\");\n            return -1;\n        } finally {\n            System.out.print(\"C\");\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.print(f(1));\n        System.out.print(f(0));\n    }\n}",
     "answer": [
      "AC1BC-1"
     ],
     "explain": "f(1)은 A를 출력하고 return하려 하지만 그 전에 finally의 C가 출력됩니다. 돌아온 1을 main이 출력합니다. f(0)은 throw로 예외를 일으켜 catch의 B, finally의 C가 차례로 출력되고, 돌아온 -1을 main이 출력합니다."
    }
   },
   {
    "title": "throw와 여러 개의 catch",
    "text": [
     "`throw`는 예외를 직접 일으킵니다. 메서드 안에서 일어난 예외를 그 메서드가 잡지 않으면, 그 메서드를 부른 쪽의 catch로 넘어갑니다.",
     "catch가 여러 개이면 위에서부터 차례로 보아 종류가 맞는 첫 번째 하나만 실행합니다. `e.getMessage()`는 예외를 만들 때 넣은 글을 돌려줍니다."
    ],
    "code": "public class Main {\n    static void check(int n) throws Exception {\n        if (n < 0)\n            throw new Exception(\"minus\");\n        System.out.print(n);\n    }\n\n    public static void main(String[] args) {\n        try {\n            check(3);\n            check(-1);\n            check(5);\n        } catch (Exception e) {\n            System.out.print(e.getMessage());\n        }\n    }\n}",
    "output": "3minus",
    "walk": [
     {
      "line": 10,
      "text": "음수가 아니므로 3을 출력한다."
     },
     {
      "line": 11,
      "text": "음수이므로 메서드 안에서 예외가 일어난다."
     },
     {
      "line": 4,
      "text": "예외가 일어나면 check의 남은 줄을 건너뛰고 부른 쪽으로 넘어간다."
     },
     {
      "line": 12,
      "text": "try의 남은 줄이므로 건너뛴다."
     },
     {
      "line": 14,
      "text": "예외에 넣어 둔 글 minus를 출력한다."
     }
    ],
    "check": {
     "question": "catch가 세 개 있습니다. null은 아무 객체도 가리키지 않는다는 뜻이고, 그 상태로 메서드를 부르면 NullPointerException이 생깁니다. 출력 결과를 쓰세요.",
     "code": "public class Main {\n    public static void main(String[] args) {\n        try {\n            String s = null;\n            System.out.print(\"A\");\n            System.out.print(s.length());\n            System.out.print(\"B\");\n        } catch (ArithmeticException e) {\n            System.out.print(\"C\");\n        } catch (NullPointerException e) {\n            System.out.print(\"D\");\n        } catch (Exception e) {\n            System.out.print(\"E\");\n        } finally {\n            System.out.print(\"F\");\n        }\n    }\n}",
     "answer": [
      "ADF"
     ],
     "explain": "A를 출력한 뒤 s.length()에서 NullPointerException이 생겨 B는 건너뜁니다. 첫 catch는 종류가 달라 지나가고, 둘째 catch가 맞아 D를 출력합니다. 맞는 catch 하나만 실행하므로 E는 출력되지 않습니다. finally의 F는 항상 출력됩니다."
    }
   }
  ]
 },
 {
  "topic": "java-inherit",
  "exam": "상속은 Java에서 가장 많이 나오는 항목입니다. 부모 타입의 변수에 자식 객체를 넣고 메서드를 불렀을 때 누구의 메서드가 실행되는지, 생성자가 어떤 순서로 불리는지, super가 무엇을 가리키는지를 묻습니다. 변수의 타입과 실제 객체를 나누어 적어 두는 것이 요령입니다.",
  "parts": [
   {
    "title": "상속과 extends",
    "text": [
     "상속은 이미 있는 클래스의 변수와 메서드를 물려받아 새 클래스를 만드는 것입니다. `class Dog extends Animal`이라고 쓰면 Dog가 Animal을 물려받습니다. 물려주는 쪽을 부모 클래스, 받는 쪽을 자식 클래스라고 합니다.",
     "자식 객체는 부모에게서 받은 것과 자기가 새로 만든 것을 모두 쓸 수 있습니다."
    ],
    "code": "class Animal {\n    String name = \"animal\";\n\n    void hello() {\n        System.out.print(\"A\");\n    }\n}\n\nclass Dog extends Animal {\n    void bark() {\n        System.out.print(\"B\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog();\n        d.hello();\n        d.bark();\n        System.out.print(d.name);\n    }\n}",
    "output": "ABanimal",
    "walk": [
     {
      "line": 9,
      "text": "Dog는 Animal의 name과 hello를 물려받는다."
     },
     {
      "line": 18,
      "text": "물려받은 hello가 A를 출력한다."
     },
     {
      "line": 19,
      "text": "Dog에서 만든 bark가 B를 출력한다."
     },
     {
      "line": 20,
      "text": "물려받은 변수 name의 값 animal을 출력한다."
     }
    ],
    "check": {
     "question": "자식 클래스의 메서드가 물려받은 변수와 메서드를 씁니다. 출력 결과를 쓰세요.",
     "code": "class A {\n    int x = 1;\n\n    int twice() {\n        return x * 2;\n    }\n}\n\nclass B extends A {\n    int y = 5;\n\n    int sum() {\n        return x + y + twice();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        B b = new B();\n        b.x = 3;\n        System.out.println(b.sum());\n    }\n}",
     "answer": [
      "14"
     ],
     "explain": "b.x를 3으로 바꾼 뒤이므로 x는 3, y는 5, twice()는 3 * 2 = 6입니다. 3 + 5 + 6 = 14입니다."
    }
   },
   {
    "title": "오버라이딩: 실제 객체의 메서드가 실행된다",
    "text": [
     "자식 클래스가 부모에게서 받은 메서드를 같은 이름, 같은 매개변수로 다시 쓰는 것을 오버라이딩이라고 합니다.",
     "부모 타입의 변수에 자식 객체를 넣을 수 있습니다. 이때 메서드를 부르면 변수의 타입이 아니라 실제로 들어 있는 객체의 메서드가 실행됩니다. `A b = new B()`에서 변수의 타입은 A이고 실제 객체는 B입니다."
    ],
    "code": "class A {\n    void show() {\n        System.out.print(\"A\");\n    }\n}\n\nclass B extends A {\n    void show() {\n        System.out.print(\"B\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A a = new A();\n        A b = new B();\n        a.show();\n        b.show();\n    }\n}",
    "output": "AB",
    "walk": [
     {
      "line": 15,
      "text": "변수 타입도 A, 실제 객체도 A다."
     },
     {
      "line": 16,
      "text": "변수 타입은 A지만 실제 객체는 B다."
     },
     {
      "line": 17,
      "text": "실제 객체가 A이므로 A의 show가 A를 출력한다."
     },
     {
      "line": 18,
      "text": "실제 객체가 B이므로 B가 다시 쓴 show가 B를 출력한다."
     }
    ],
    "check": {
     "question": "부모의 메서드 g가 안에서 f를 부릅니다. 출력 결과를 쓰세요.",
     "code": "class A {\n    int f() {\n        return 1;\n    }\n\n    int g() {\n        return f() + 10;\n    }\n}\n\nclass B extends A {\n    int f() {\n        return 2;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A a = new B();\n        System.out.println(a.g());\n    }\n}",
     "answer": [
      "12"
     ],
     "explain": "B는 g를 다시 쓰지 않았으므로 A의 g가 실행됩니다. 그 안의 f()도 실제 객체인 B의 f가 불려 2를 돌려줍니다. 2 + 10 = 12입니다."
    }
   },
   {
    "title": "생성자는 부모부터 실행된다",
    "text": [
     "자식 객체를 만들면 부모의 생성자가 먼저 실행되고 그 다음에 자식의 생성자가 실행됩니다. 자식 생성자의 첫 줄에 아무것도 적지 않으면, 매개변수가 없는 부모 생성자를 부르는 `super()`가 자동으로 들어갑니다.",
     "`super(5)`처럼 직접 적으면 그 값에 맞는 부모 생성자가 불립니다."
    ],
    "code": "class A {\n    A() {\n        System.out.print(\"A\");\n    }\n}\n\nclass B extends A {\n    B() {\n        System.out.print(\"B\");\n    }\n}\n\nclass C extends B {\n    C() {\n        System.out.print(\"C\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new C();\n    }\n}",
    "output": "ABC",
    "walk": [
     {
      "line": 21,
      "text": "C의 생성자를 부른다."
     },
     {
      "line": 14,
      "text": "첫 줄에 숨어 있는 super()가 먼저 B의 생성자를 부른다."
     },
     {
      "line": 8,
      "text": "B의 생성자도 먼저 A의 생성자를 부른다."
     },
     {
      "line": 3,
      "text": "맨 위 부모인 A의 생성자가 가장 먼저 A를 출력한다."
     },
     {
      "line": 9,
      "text": "돌아와서 B를 출력한다."
     },
     {
      "line": 15,
      "text": "마지막으로 C를 출력한다."
     }
    ],
    "check": {
     "question": "생성자가 두 개씩 있습니다. 출력 결과를 쓰세요.",
     "code": "class A {\n    A() {\n        System.out.print(\"1\");\n    }\n\n    A(int n) {\n        System.out.print(\"2\");\n    }\n}\n\nclass B extends A {\n    B() {\n        super(5);\n        System.out.print(\"3\");\n    }\n\n    B(int n) {\n        System.out.print(\"4\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new B();\n        new B(7);\n    }\n}",
     "answer": [
      "2314"
     ],
     "explain": "new B()는 super(5)로 int를 받는 부모 생성자를 불러 2를 출력하고 3을 출력합니다. new B(7)의 생성자에는 super가 적혀 있지 않아, 매개변수 없는 부모 생성자가 자동으로 불려 1을 출력하고 4를 출력합니다."
    }
   },
   {
    "title": "super로 부모의 메서드 부르기",
    "text": [
     "오버라이딩한 메서드 안에서 `super.f()`라고 쓰면 부모 클래스의 f를 부릅니다. 부모가 하던 일에 조금 덧붙일 때 씁니다.",
     "상속이 여러 단계이면 super는 바로 위의 부모를 뜻합니다. 안쪽 호출부터 값을 구해 바깥으로 나오며 계산합니다."
    ],
    "code": "class A {\n    int f() {\n        return 3;\n    }\n}\n\nclass B extends A {\n    int f() {\n        return super.f() * 2;\n    }\n}\n\nclass C extends B {\n    int f() {\n        return super.f() + 1;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A a = new C();\n        System.out.println(a.f());\n    }\n}",
    "output": "7",
    "walk": [
     {
      "line": 21,
      "text": "실제 객체는 C다."
     },
     {
      "line": 22,
      "text": "C의 f가 실행된다."
     },
     {
      "line": 15,
      "text": "C의 부모인 B의 f를 먼저 부른다."
     },
     {
      "line": 9,
      "text": "B의 부모인 A의 f가 3을 돌려준다. B의 f는 3 * 2 = 6을 돌려준다."
     },
     {
      "line": 15,
      "text": "C의 f는 6 + 1 = 7을 돌려준다."
     }
    ],
    "check": {
     "question": "부모의 say가 안에서 name을 부릅니다. 출력 결과를 쓰세요.",
     "code": "class A {\n    String name() {\n        return \"A\";\n    }\n\n    String say() {\n        return \"I am \" + name();\n    }\n}\n\nclass B extends A {\n    String name() {\n        return \"B\";\n    }\n\n    String say() {\n        return super.say() + \"!\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A x = new B();\n        System.out.println(x.say());\n    }\n}",
     "answer": [
      "I am B!"
     ],
     "explain": "실제 객체가 B이므로 B의 say가 실행되고, super.say()로 A의 say를 부릅니다. A의 say 안에서 부르는 name()도 실제 객체인 B의 name이어서 B를 돌려줍니다. I am B에 !가 붙습니다."
    }
   },
   {
    "title": "변수는 선언한 타입을, 메서드는 실제 객체를 따른다",
    "text": [
     "자식 클래스가 부모와 같은 이름의 변수를 또 만들면, 객체 안에 두 변수가 따로 있게 됩니다. 메서드와 달리 변수는 오버라이딩되지 않습니다.",
     "`a.x`처럼 변수를 꺼낼 때는 변수 a를 선언한 타입의 것이 나옵니다. `a.get()`처럼 메서드를 부를 때는 실제 객체의 것이 실행됩니다. 메서드 안에서 쓰는 x는 그 메서드가 적혀 있는 클래스의 x입니다."
    ],
    "code": "class A {\n    int x = 1;\n\n    int get() {\n        return x;\n    }\n}\n\nclass B extends A {\n    int x = 2;\n\n    int get() {\n        return x;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A a = new B();\n        System.out.println(a.x + \" \" + a.get());\n    }\n}",
    "output": "1 2",
    "walk": [
     {
      "line": 19,
      "text": "변수의 타입은 A, 실제 객체는 B다."
     },
     {
      "line": 20,
      "text": "변수는 선언한 타입 A의 것을 꺼낸다. 1이다."
     },
     {
      "line": 20,
      "text": "메서드는 실제 객체 B의 것이 실행된다. B의 get 안의 x는 B의 x인 2다."
     }
    ],
    "check": {
     "question": "이번에는 자식 클래스가 get을 다시 쓰지 않았습니다. 출력 결과를 쓰세요.",
     "code": "class A {\n    int x = 10;\n\n    int get() {\n        return x;\n    }\n}\n\nclass B extends A {\n    int x = 20;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A a = new B();\n        B b = new B();\n        System.out.println(a.x + \" \" + b.x + \" \" + b.get());\n    }\n}",
     "answer": [
      "10 20 10"
     ],
     "explain": "a는 A 타입으로 선언했으므로 a.x는 10입니다. b는 B 타입이어서 b.x는 20입니다. get은 A에만 적혀 있으므로 그 안의 x는 A의 x이고, b.get()은 10을 돌려줍니다."
    }
   }
  ]
 },
 {
  "topic": "py-slice",
  "exam": "Python 문제에서 가장 자주 나오는 것이 슬라이싱입니다. 대괄호 안의 시작, 끝, 간격 세 숫자가 어떤 칸을 고르는지와, 음수 번호와 간격 -1의 뜻을 묻습니다. 끝 번호의 칸은 포함되지 않는다는 점에서 많이 틀립니다.",
  "parts": [
   {
    "title": "번호로 한 글자 꺼내기",
    "text": [
     "문자열은 글자가 줄지어 있는 값입니다. 대괄호 안에 칸 번호(인덱스)를 적어 한 글자를 꺼냅니다. 번호는 0부터 시작합니다.",
     "음수 번호는 뒤에서부터 셉니다. `s[-1]`은 마지막 글자, `s[-2]`는 뒤에서 둘째 글자입니다. `len(s)`는 글자 수입니다. print에 값을 쉼표로 여러 개 넣으면 사이에 빈칸을 하나씩 두고 출력합니다."
    ],
    "code": "s = \"python\"\nprint(s[0], s[-1], s[2])",
    "output": "p n t",
    "walk": [
     {
      "line": 1,
      "text": "s[0]부터 차례로 p, y, t, h, o, n이다."
     },
     {
      "line": 2,
      "text": "s[0]은 p, s[-1]은 마지막 글자 n, s[2]는 t다. 빈칸으로 띄어 출력한다."
     }
    ],
    "check": {
     "question": "문자열끼리 +로 더하면 이어 붙습니다. 출력 결과를 쓰세요.",
     "code": "s = \"korea\"\nprint(s[1] + s[-2], len(s))",
     "answer": [
      "oe 5"
     ],
     "explain": "s[1]은 o이고, s[-2]는 뒤에서 둘째 글자 e입니다. 둘을 이으면 oe입니다. 글자 수는 5입니다."
    }
   },
   {
    "title": "슬라이싱 [시작:끝]",
    "text": [
     "`s[시작:끝]`은 시작 번호의 칸부터 끝 번호의 바로 앞 칸까지를 잘라 냅니다. 끝 번호의 칸은 들어가지 않습니다. 이렇게 잘라 내는 것을 슬라이싱이라고 합니다.",
     "시작을 비우면 맨 앞부터, 끝을 비우면 맨 뒤까지입니다. 리스트(값을 대괄호로 묶어 줄지어 담은 것)도 같은 방법으로 자릅니다."
    ],
    "code": "s = \"abcdefg\"\nprint(s[1:4])\nprint(s[:3])\nprint(s[4:])",
    "output": "bcd\nabc\nefg",
    "walk": [
     {
      "line": 2,
      "text": "1번 칸부터 3번 칸까지다. b, c, d."
     },
     {
      "line": 3,
      "text": "맨 앞부터 2번 칸까지다. a, b, c."
     },
     {
      "line": 4,
      "text": "4번 칸부터 맨 뒤까지다. e, f, g."
     }
    ],
    "check": {
     "question": "리스트를 자릅니다. 리스트는 대괄호와 쉼표까지 그대로 출력됩니다. 출력 결과를 쓰세요.",
     "code": "a = [10, 20, 30, 40, 50]\nprint(a[1:3], a[-2:])",
     "answer": [
      "[20, 30] [40, 50]"
     ],
     "explain": "a[1:3]은 1번, 2번 칸인 20, 30입니다. a[-2:]는 뒤에서 둘째 칸부터 끝까지인 40, 50입니다. 쉼표 뒤에는 빈칸이 하나 있습니다."
    }
   },
   {
    "title": "간격과 뒤집기 [시작:끝:간격]",
    "text": [
     "셋째 숫자는 간격입니다. `s[::2]`는 처음부터 끝까지 두 칸마다 하나씩 고릅니다.",
     "간격이 음수이면 뒤에서 앞으로 갑니다. `s[::-1]`은 전체를 거꾸로 뒤집은 것입니다. 간격이 음수일 때도 끝 번호의 칸은 들어가지 않습니다."
    ],
    "code": "s = \"abcdefg\"\nprint(s[::2])\nprint(s[::-1])\nprint(s[5:1:-2])",
    "output": "aceg\ngfedcba\nfd",
    "walk": [
     {
      "line": 2,
      "text": "0, 2, 4, 6번 칸을 고른다. a, c, e, g."
     },
     {
      "line": 3,
      "text": "맨 뒤에서 앞으로 한 칸씩 간다. 전체가 뒤집힌다."
     },
     {
      "line": 4,
      "text": "5번 칸 f에서 시작해 두 칸씩 앞으로 간다. 3번 칸 d까지 고르고, 1번 칸은 끝이라 들어가지 않는다."
     }
    ],
    "check": {
     "question": "리스트에 간격을 줍니다. 출력 결과를 쓰세요.",
     "code": "a = [1, 2, 3, 4, 5, 6]\nprint(a[1::2], a[::-2])",
     "answer": [
      "[2, 4, 6] [6, 4, 2]"
     ],
     "explain": "a[1::2]는 1번 칸부터 두 칸마다 고르므로 2, 4, 6입니다. a[::-2]는 맨 뒤 6에서 시작해 두 칸씩 앞으로 가므로 6, 4, 2입니다."
    }
   },
   {
    "title": "문자열을 다루는 메서드",
    "text": [
     "문자열 뒤에 점을 찍고 부르는 기능을 메서드라고 합니다. `upper()`는 대문자로 바꾼 새 문자열을, `replace(a, b)`는 a를 모두 b로 바꾼 새 문자열을 돌려줍니다. 원래 문자열은 바뀌지 않습니다.",
     "`split()`은 문자열을 빈칸에서 잘라 리스트로 만듭니다. 괄호 안에 글자를 넣으면 그 글자에서 자릅니다. `\"+\".join(리스트)`는 리스트의 문자열들을 + 로 이어 하나로 만듭니다."
    ],
    "code": "s = \"Hello World\"\nprint(s.upper())\nprint(s.replace(\"o\", \"0\"))\nprint(s.split())",
    "output": "HELLO WORLD\nHell0 W0rld\n['Hello', 'World']",
    "walk": [
     {
      "line": 2,
      "text": "모두 대문자로 바꾼 문자열이다."
     },
     {
      "line": 3,
      "text": "글자 o 두 개가 숫자 0으로 바뀐다."
     },
     {
      "line": 4,
      "text": "빈칸에서 잘라 두 문자열을 담은 리스트가 된다. 리스트 안의 문자열은 작은따옴표와 함께 출력된다."
     }
    ],
    "check": {
     "question": "자르고, 뒤집고, 다시 잇습니다. 출력 결과를 쓰세요.",
     "code": "s = \"a-b-c\"\nt = s.split(\"-\")\nprint(len(t), \"+\".join(t[::-1]))",
     "answer": [
      "3 c+b+a"
     ],
     "explain": "- 에서 자르면 a, b, c 세 문자열의 리스트가 됩니다. t[::-1]은 c, b, a 순서이고, 이것을 + 로 이으면 c+b+a입니다."
    }
   },
   {
    "title": "for로 글자 하나씩 보기",
    "text": [
     "`for ch in s:`는 문자열 s의 글자를 앞에서부터 하나씩 ch에 넣어 가며 아래 줄을 반복합니다. Python은 들여쓰기로 어디까지가 반복되는 부분인지 정합니다.",
     "`s.count(\"an\")`은 s 안에 an이 몇 번 나오는지 셉니다. 문자열에 숫자를 곱하면 그 횟수만큼 되풀이한 문자열이 됩니다."
    ],
    "code": "s = \"banana\"\ncount = 0\nfor ch in s:\n    if ch == \"a\":\n        count += 1\nprint(count, s.count(\"an\"), \"ab\" * 2)",
    "output": "3 2 abab",
    "walk": [
     {
      "line": 3,
      "text": "ch는 b, a, n, a, n, a 순서로 바뀐다."
     },
     {
      "line": 5,
      "text": "ch가 a일 때만 실행된다. 세 번 실행되어 count는 3이다."
     },
     {
      "line": 6,
      "text": "a의 개수 3, an이 나오는 횟수 2, ab를 두 번 되풀이한 abab를 출력한다."
     }
    ],
    "check": {
     "question": "enumerate는 번호와 글자를 함께 꺼냅니다. i가 번호, ch가 글자입니다. 출력 결과를 쓰세요.",
     "code": "r = \"\"\nfor i, ch in enumerate(\"abcd\"):\n    if i % 2 == 0:\n        r += ch.upper()\n    else:\n        r = ch + r\nprint(r)",
     "answer": [
      "dbAC"
     ],
     "explain": "번호가 짝수이면 대문자로 바꿔 뒤에 붙이고, 홀수이면 앞에 붙입니다. r은 A → bA → bAC → dbAC로 바뀝니다."
    }
   }
  ]
 },
 {
  "topic": "py-list",
  "exam": "리스트 문제는 값을 넣고 빼는 메서드의 결과와, 두 변수가 같은 리스트를 가리킬 때 생기는 일을 묻습니다. 리스트를 그대로 다른 변수에 넣은 것인지, 복사해서 넣은 것인지를 먼저 확인해야 합니다.",
  "parts": [
   {
    "title": "값을 넣고 빼는 메서드",
    "text": [
     "리스트는 값을 대괄호로 묶어 줄지어 담은 것입니다. `append(x)`는 맨 뒤에 x를 붙이고, `insert(i, x)`는 i번 칸에 x를 끼워 넣습니다.",
     "`pop()`은 맨 뒤의 값을 꺼내 돌려주고 리스트에서 없앱니다. `pop(0)`처럼 번호를 주면 그 칸의 값을 꺼냅니다. `remove(x)`는 값이 x인 첫 칸을 지웁니다."
    ],
    "code": "a = [3, 1, 2]\na.append(5)\na.insert(1, 9)\nx = a.pop()\nprint(a, x)",
    "output": "[3, 9, 1, 2] 5",
    "walk": [
     {
      "line": 2,
      "text": "맨 뒤에 5를 붙인다. [3, 1, 2, 5]."
     },
     {
      "line": 3,
      "text": "1번 칸에 9를 끼운다. [3, 9, 1, 2, 5]."
     },
     {
      "line": 4,
      "text": "맨 뒤의 5를 꺼내 x에 넣는다. 리스트는 [3, 9, 1, 2]가 된다."
     },
     {
      "line": 5,
      "text": "리스트와 x를 출력한다."
     }
    ],
    "check": {
     "question": "꺼내고, 붙이고, 지웁니다. 출력 결과를 쓰세요.",
     "code": "a = [1, 2, 3, 4]\na.pop(0)\na.append(a[0] * 10)\na.remove(3)\nprint(a, len(a))",
     "answer": [
      "[2, 4, 20] 3"
     ],
     "explain": "pop(0)으로 맨 앞의 1이 빠져 [2, 3, 4]가 됩니다. 이때 a[0]은 2이므로 20을 붙여 [2, 3, 4, 20]입니다. 값 3을 지우면 [2, 4, 20]이고 길이는 3입니다."
    }
   },
   {
    "title": "두 변수가 같은 리스트를 가리킬 때",
    "text": [
     "`b = a`는 리스트를 복사하지 않습니다. b가 a와 같은 리스트를 가리키게 될 뿐입니다. 그래서 b로 바꾼 것이 a에서도 보입니다.",
     "`a[:]`는 처음부터 끝까지 잘라 낸 새 리스트입니다. 내용은 같지만 다른 리스트이므로 한쪽을 바꿔도 다른 쪽은 그대로입니다. `a + [3]`도 새 리스트를 만듭니다."
    ],
    "code": "a = [1, 2, 3]\nb = a\nc = a[:]\nb.append(4)\nprint(a, c)",
    "output": "[1, 2, 3, 4] [1, 2, 3]",
    "walk": [
     {
      "line": 2,
      "text": "b는 a와 같은 리스트를 가리킨다."
     },
     {
      "line": 3,
      "text": "c는 내용을 복사한 새 리스트다."
     },
     {
      "line": 4,
      "text": "a와 b가 함께 가리키는 리스트에 4가 붙는다."
     },
     {
      "line": 5,
      "text": "a에는 4가 보이고, 따로 복사한 c는 그대로다."
     }
    ],
    "check": {
     "question": "a에 새 리스트를 다시 넣습니다. 출력 결과를 쓰세요.",
     "code": "a = [1, 2]\nb = a\na = a + [3]\nb.append(9)\nprint(a, b)",
     "answer": [
      "[1, 2, 3] [1, 2, 9]"
     ],
     "explain": "a + [3]은 새 리스트 [1, 2, 3]을 만들고 a가 그것을 가리키게 됩니다. b는 여전히 처음의 리스트를 가리키므로 b.append(9)는 그 리스트를 [1, 2, 9]로 만듭니다."
    }
   },
   {
    "title": "정렬: sort와 sorted",
    "text": [
     "`a.sort()`는 리스트 a 자체를 작은 값부터 순서대로 바꿉니다. 돌려주는 값은 없습니다. 값이 없다는 표시가 None입니다.",
     "`sorted(a)`는 a는 그대로 두고, 정렬한 새 리스트를 돌려줍니다. 둘 다 `reverse=True`를 주면 큰 값부터 놓습니다."
    ],
    "code": "a = [3, 1, 2]\nb = sorted(a)\na.sort(reverse=True)\nprint(a, b)",
    "output": "[3, 2, 1] [1, 2, 3]",
    "walk": [
     {
      "line": 2,
      "text": "a는 그대로이고, b는 정렬한 새 리스트 [1, 2, 3]이다."
     },
     {
      "line": 3,
      "text": "a 자체가 큰 값부터 놓여 [3, 2, 1]이 된다."
     },
     {
      "line": 4,
      "text": "a와 b를 출력한다."
     }
    ],
    "check": {
     "question": "sort()가 돌려준 값을 변수에 넣었습니다. 출력 결과를 쓰세요.",
     "code": "a = [5, 2, 8]\nb = a.sort()\nprint(a, b, sorted(a, reverse=True)[0])",
     "answer": [
      "[2, 5, 8] None 8"
     ],
     "explain": "a.sort()는 a를 [2, 5, 8]로 바꾸고 아무것도 돌려주지 않으므로 b는 None입니다. sorted(a, reverse=True)는 [8, 5, 2]이고 그 0번 칸은 8입니다."
    }
   },
   {
    "title": "리스트 컴프리헨션",
    "text": [
     "`[식 for x in 리스트]`는 리스트의 값을 하나씩 x에 넣어 식을 계산하고, 그 결과들로 새 리스트를 만듭니다. 이것을 리스트 컴프리헨션이라고 합니다.",
     "뒤에 `if 조건`을 붙이면 조건이 참인 값만 씁니다. for가 두 번 나오면 앞의 for가 바깥 반복, 뒤의 for가 안쪽 반복입니다. `sum(리스트)`는 값을 모두 더합니다."
    ],
    "code": "a = [1, 2, 3, 4, 5]\nb = [x * x for x in a if x % 2 == 1]\nprint(b, sum(b))",
    "output": "[1, 9, 25] 35",
    "walk": [
     {
      "line": 2,
      "text": "a에서 홀수인 1, 3, 5만 고른다. 각각 제곱해 1, 9, 25가 된다."
     },
     {
      "line": 3,
      "text": "리스트와 그 합 35를 출력한다."
     }
    ],
    "check": {
     "question": "for가 두 번 나옵니다. 출력 결과를 쓰세요.",
     "code": "a = [x + y for x in [1, 2] for y in [10, 20]]\nprint(a, len(a))",
     "answer": [
      "[11, 21, 12, 22] 4"
     ],
     "explain": "x가 1일 때 y가 10, 20으로 바뀌어 11, 21이 나오고, x가 2일 때 12, 22가 나옵니다. 앞의 for가 바깥 반복입니다."
    }
   }
  ]
 },
 {
  "topic": "py-dict",
  "exam": "딕셔너리와 집합은 짧은 코드로 나옵니다. 딕셔너리는 키로 값을 꺼내고 바꾸는 법과 반복문으로 도는 법을, 집합은 중복이 사라진다는 점과 교집합·합집합·차집합 기호를 묻습니다.",
  "parts": [
   {
    "title": "딕셔너리: 키로 값을 찾는다",
    "text": [
     "딕셔너리는 이름표(키)와 값을 짝지어 담습니다. `d[\"a\"]`처럼 키를 적어 값을 꺼냅니다. 없는 키에 값을 넣으면 새 짝이 생깁니다.",
     "`len(d)`는 짝의 개수이고, `\"b\" in d`는 그 키가 있는지를 True나 False로 알려 줍니다. `d.get(키, 기본값)`은 키가 없을 때 오류 대신 기본값을 돌려줍니다."
    ],
    "code": "d = {\"a\": 1, \"b\": 2}\nd[\"c\"] = 3\nd[\"a\"] += 10\nprint(d[\"a\"], len(d), \"b\" in d)",
    "output": "11 3 True",
    "walk": [
     {
      "line": 2,
      "text": "키 c가 없으므로 새 짝이 생긴다. 짝은 세 개가 된다."
     },
     {
      "line": 3,
      "text": "키 a의 값이 1에서 11이 된다."
     },
     {
      "line": 4,
      "text": "a의 값 11, 짝의 개수 3, 키 b가 있으므로 True를 출력한다."
     }
    ],
    "check": {
     "question": "딕셔너리를 그대로 출력하면 중괄호와 작은따옴표까지 나옵니다. 출력 결과를 쓰세요.",
     "code": "d = {\"x\": 5}\nd[\"y\"] = d[\"x\"] * 2\nd[\"x\"] = 1\nprint(d, d.get(\"z\", 0))",
     "answer": [
      "{'x': 1, 'y': 10} 0"
     ],
     "explain": "y에는 그때의 x 값 5의 두 배인 10이 들어갑니다. 그 뒤에 x를 1로 바꿔도 y는 10 그대로입니다. 키 z는 없으므로 get은 기본값 0을 돌려줍니다."
    }
   },
   {
    "title": "딕셔너리를 반복문으로 돌기",
    "text": [
     "`for name in d:`는 딕셔너리의 키를 넣은 순서대로 하나씩 꺼냅니다. 값은 `d[name]`으로 꺼냅니다.",
     "`d.items()`를 쓰면 키와 값을 한꺼번에 꺼낼 수 있습니다. `d.keys()`는 키만, `d.values()`는 값만 모은 것입니다."
    ],
    "code": "d = {\"kim\": 80, \"lee\": 95, \"park\": 70}\ntotal = 0\nfor name in d:\n    if d[name] >= 80:\n        total += d[name]\nprint(total, list(d.keys())[0])",
    "output": "175 kim",
    "walk": [
     {
      "line": 3,
      "text": "name은 kim, lee, park 순서로 바뀐다."
     },
     {
      "line": 5,
      "text": "값이 80 이상인 80과 95만 더해 175가 된다."
     },
     {
      "line": 6,
      "text": "합계 175와 첫 번째 키 kim을 출력한다."
     }
    ],
    "check": {
     "question": "키와 값을 함께 꺼냅니다. 문자열에 숫자를 곱하면 그만큼 되풀이됩니다. 출력 결과를 쓰세요.",
     "code": "d = {\"a\": 3, \"b\": 1, \"c\": 2}\nr = \"\"\nfor k, v in d.items():\n    r += k * v\nprint(r)",
     "answer": [
      "aaabcc"
     ],
     "explain": "a는 3번, b는 1번, c는 2번 되풀이해 차례로 이어 붙입니다."
    }
   },
   {
    "title": "집합: 중복이 없다",
    "text": [
     "집합은 중괄호 안에 값만 담은 것으로, 같은 값은 하나만 남습니다. 순서도 없습니다. `set(\"hello\")`처럼 문자열을 넣으면 글자들의 집합이 됩니다.",
     "`&`는 양쪽에 모두 있는 값(교집합), `|`는 어느 한쪽에라도 있는 값(합집합), `-`는 앞에만 있는 값(차집합)입니다. 집합은 순서가 없으므로 `sorted`로 정렬한 리스트로 바꿔 출력했습니다."
    ],
    "code": "a = {1, 2, 3, 3, 2}\nb = {3, 4}\nprint(len(a), sorted(a & b), sorted(a | b))",
    "output": "3 [3] [1, 2, 3, 4]",
    "walk": [
     {
      "line": 1,
      "text": "중복이 사라져 a는 1, 2, 3 세 개다."
     },
     {
      "line": 3,
      "text": "a의 개수는 3이다. 양쪽에 모두 있는 값은 3뿐이다. 한쪽에라도 있는 값은 1, 2, 3, 4다."
     }
    ],
    "check": {
     "question": "문자열로 집합을 만듭니다. 출력 결과를 쓰세요.",
     "code": "s = set(\"hello\")\nprint(len(s), sorted(s - {\"l\"}))",
     "answer": [
      "4 ['e', 'h', 'o']"
     ],
     "explain": "hello의 글자에서 중복된 l이 하나로 줄어 h, e, l, o 네 개입니다. 여기서 l을 빼면 e, h, o가 남고, 정렬하면 알파벳 순서가 됩니다."
    }
   }
  ]
 },
 {
  "topic": "py-func",
  "exam": "함수와 클래스 문제는 값이 어디에 저장되고 어디서 바뀌는지를 묻습니다. return이 없는 함수가 돌려주는 값, 함수 안팎의 같은 이름 변수, lambda로 만든 짧은 함수, 객체마다 따로 있는 변수와 클래스가 함께 쓰는 변수가 나옵니다.",
  "parts": [
   {
    "title": "함수와 return",
    "text": [
     "함수는 `def 이름(받는 값):`으로 만들고, `return`으로 값을 돌려줍니다. return이 없는 함수는 None을 돌려줍니다. None은 값이 없다는 표시입니다.",
     "`def f(a, b=10)`처럼 기본값을 적어 두면, 부를 때 b를 주지 않았을 때 10이 쓰입니다. `f(b=1, a=3)`처럼 이름을 붙여 넘기면 순서와 상관없이 들어갑니다."
    ],
    "code": "def add(a, b):\n    return a + b\n\ndef show(a):\n    print(a)\n\nx = add(2, 3)\ny = show(x)\nprint(y)",
    "output": "5\nNone",
    "walk": [
     {
      "line": 7,
      "text": "add가 5를 돌려주어 x는 5가 된다."
     },
     {
      "line": 8,
      "text": "show 안의 print가 5를 출력한다. show에는 return이 없어 y는 None이 된다."
     },
     {
      "line": 9,
      "text": "None을 출력한다."
     }
    ],
    "check": {
     "question": "기본값이 있는 함수입니다. 출력 결과를 쓰세요.",
     "code": "def f(a, b=10):\n    return a * 2 + b\n\nprint(f(1), f(1, 2), f(b=1, a=3))",
     "answer": [
      "12 4 7"
     ],
     "explain": "f(1)은 b가 기본값 10이어서 2 + 10 = 12입니다. f(1, 2)는 2 + 2 = 4입니다. f(b=1, a=3)은 6 + 1 = 7입니다."
    }
   },
   {
    "title": "함수 안의 변수와 밖의 변수",
    "text": [
     "함수 안에서 값을 넣어 만든 변수는 그 함수 안에서만 쓰이는 지역 변수입니다. 함수 밖에 같은 이름의 변수(전역 변수)가 있어도 서로 다른 변수입니다.",
     "함수 안에서 밖의 변수를 바꾸려면 `global n`이라고 먼저 적어야 합니다."
    ],
    "code": "x = 10\n\ndef f():\n    x = 5\n    return x + 1\n\nprint(f(), x)",
    "output": "6 10",
    "walk": [
     {
      "line": 1,
      "text": "함수 밖의 변수 x는 10이다."
     },
     {
      "line": 4,
      "text": "함수 안에 새 변수 x가 생긴다. 밖의 x와는 다른 변수다."
     },
     {
      "line": 5,
      "text": "함수 안의 x로 계산해 6을 돌려준다."
     },
     {
      "line": 7,
      "text": "f()는 6이고, 밖의 x는 그대로 10이다."
     }
    ],
    "check": {
     "question": "global을 쓴 함수와 쓰지 않은 함수가 있습니다. 출력 결과를 쓰세요.",
     "code": "n = 1\n\ndef up():\n    global n\n    n += 1\n\ndef fake():\n    n = 100\n\nup()\nfake()\nup()\nprint(n)",
     "answer": [
      "3"
     ],
     "explain": "up은 global n이라고 적었으므로 밖의 n을 1씩 늘립니다. fake의 n은 함수 안에서만 쓰이는 다른 변수여서 밖의 n에 영향이 없습니다. up을 두 번 불렀으므로 n은 3입니다."
    }
   },
   {
    "title": "lambda: 한 줄짜리 함수",
    "text": [
     "`lambda x: x * 3`은 x를 받아 x * 3을 돌려주는 이름 없는 함수입니다. 변수에 넣어 두고 함수처럼 부를 수 있습니다.",
     "`map(함수, 리스트)`는 리스트의 값마다 함수를 적용하고, `filter(함수, 리스트)`는 함수의 결과가 참인 값만 남깁니다. 둘 다 `list()`로 감싸야 리스트가 됩니다. `sorted`에 `key=함수`를 주면 그 함수의 결과를 기준으로 정렬합니다."
    ],
    "code": "f = lambda x: x * 3\na = [1, 2, 3]\nb = list(map(f, a))\nprint(f(5), b)",
    "output": "15 [3, 6, 9]",
    "walk": [
     {
      "line": 1,
      "text": "f는 받은 값에 3을 곱해 돌려주는 함수다."
     },
     {
      "line": 3,
      "text": "1, 2, 3에 각각 f를 적용해 [3, 6, 9]가 된다."
     },
     {
      "line": 4,
      "text": "f(5)는 15다."
     }
    ],
    "check": {
     "question": "filter와 정렬 기준에 lambda를 씁니다. 출력 결과를 쓰세요.",
     "code": "a = [5, 2, 8, 1]\nb = list(filter(lambda x: x > 2, a))\nc = sorted(a, key=lambda x: -x)\nprint(b, c[0])",
     "answer": [
      "[5, 8] 8"
     ],
     "explain": "2보다 큰 값만 남기면 원래 순서대로 5, 8입니다. -x를 기준으로 작은 것부터 놓으면 원래 값은 큰 것부터 놓이므로 c는 [8, 5, 2, 1]이고 c[0]은 8입니다."
    }
   },
   {
    "title": "클래스와 self",
    "text": [
     "클래스는 변수와 함수를 묶은 설계도이고, `Counter(5)`처럼 불러 만든 실제 물건을 객체라고 합니다. `__init__`은 객체를 만들 때 자동으로 한 번 실행됩니다.",
     "`self`는 지금 다루고 있는 객체 자신입니다. `self.n`은 객체마다 따로 있는 변수입니다. 반면 클래스 바로 아래에 적은 변수는 모든 객체가 함께 쓰는 클래스 변수이고 `Item.count`처럼 클래스 이름으로 씁니다."
    ],
    "code": "class Counter:\n    def __init__(self, start):\n        self.n = start\n\n    def add(self):\n        self.n += 1\n        return self.n\n\na = Counter(5)\nb = Counter(0)\na.add()\nprint(a.add(), b.n)",
    "output": "7 0",
    "walk": [
     {
      "line": 9,
      "text": "객체 a를 만든다. a의 n은 5다."
     },
     {
      "line": 10,
      "text": "객체 b를 따로 만든다. b의 n은 0이다."
     },
     {
      "line": 11,
      "text": "a의 n이 6이 된다."
     },
     {
      "line": 12,
      "text": "a.add()를 한 번 더 불러 7을 돌려받는다. b의 n은 그대로 0이다."
     }
    ],
    "check": {
     "question": "클래스 변수 count가 있습니다. 출력 결과를 쓰세요.",
     "code": "class Item:\n    count = 0\n\n    def __init__(self, name):\n        self.name = name\n        Item.count += 1\n\na = Item(\"x\")\nb = Item(\"y\")\nprint(a.name + b.name, Item.count)",
     "answer": [
      "xy 2"
     ],
     "explain": "name은 객체마다 따로 있어 a는 x, b는 y입니다. count는 클래스에 하나만 있고 객체를 만들 때마다 1씩 늘어 2가 됩니다."
    }
   }
  ]
 },
 {
  "topic": "sql-agg",
  "exam": "집계 함수와 NULL은 SQL에서 가장 자주 나오는 묶음입니다. COUNT(*)와 COUNT(열)의 차이, 평균을 낼 때 NULL이 빠진다는 점, GROUP BY로 묶은 뒤 HAVING으로 거르는 순서를 묻습니다. 표의 행을 직접 세어 가며 풀어야 합니다.",
  "parts": [
   {
    "title": "집계 함수와 NULL",
    "text": [
     "표에서 가로줄 하나를 행, 세로줄 하나를 열이라고 합니다. NULL은 값이 비어 있다는 표시입니다. 0이나 빈 문자열과는 다릅니다.",
     "집계 함수는 여러 행을 모아 값 하나로 만듭니다. `COUNT(*)`는 행의 수를 셉니다. `COUNT(pay)`는 pay가 NULL이 아닌 행만 셉니다. `SUM`, `AVG`, `MAX`, `MIN`도 NULL인 행은 빼고 계산합니다."
    ],
    "code": "SELECT COUNT(*), COUNT(pay), SUM(pay)\nFROM emp;",
    "output": "5 4 1150",
    "walk": [
     {
      "line": 2,
      "text": "emp 표의 다섯 행을 모두 본다."
     },
     {
      "line": 1,
      "text": "COUNT(*)는 행의 수 5다. Choi의 pay가 NULL이어서 COUNT(pay)는 4다. SUM(pay)는 300 + 200 + 400 + 250 = 1150이다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT AVG(pay), MAX(pay), MIN(pay)\nFROM emp;",
     "answer": [
      "287.5 400 200"
     ],
     "explain": "AVG는 NULL인 행을 빼고 계산하므로 1150을 5가 아니라 4로 나눕니다. 287.5입니다. 가장 큰 값은 400, 가장 작은 값은 200입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "WHERE와 NULL 비교",
    "text": [
     "`WHERE`는 조건에 맞는 행만 남깁니다.",
     "NULL은 `=`로 비교할 수 없습니다. 비어 있는지는 `IS NULL`, 비어 있지 않은지는 `IS NOT NULL`로 묻습니다. `pay >= 250` 같은 비교에서도 pay가 NULL인 행은 참이 되지 않아 빠집니다."
    ],
    "code": "SELECT name\nFROM emp\nWHERE pay IS NULL;",
    "output": "Choi",
    "walk": [
     {
      "line": 3,
      "text": "pay가 비어 있는 행은 Choi 하나다."
     },
     {
      "line": 1,
      "text": "그 행의 name을 보여 준다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT COUNT(*)\nFROM emp\nWHERE pay >= 250;",
     "answer": [
      "3"
     ],
     "explain": "pay가 250 이상인 행은 Kim(300), Park(400), Jung(250)입니다. Choi는 pay가 NULL이어서 조건이 참이 되지 않습니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "GROUP BY: 같은 값끼리 묶기",
    "text": [
     "`GROUP BY dept`는 dept 값이 같은 행끼리 한 묶음으로 만듭니다. 집계 함수는 묶음마다 따로 계산되어, 결과는 묶음마다 한 행이 됩니다.",
     "`ORDER BY dept`는 결과를 dept 순서로 정렬합니다."
    ],
    "code": "SELECT dept, COUNT(*), SUM(pay)\nFROM emp\nGROUP BY dept\nORDER BY dept;",
    "output": "A 2 500\nB 2 400\nC 1 250",
    "walk": [
     {
      "line": 3,
      "text": "A 묶음(Kim, Lee), B 묶음(Park, Choi), C 묶음(Jung)이 생긴다."
     },
     {
      "line": 1,
      "text": "A는 2명에 500이다. B는 2명이지만 Choi의 pay가 NULL이어서 합은 400이다. C는 1명에 250이다."
     },
     {
      "line": 4,
      "text": "A, B, C 순서로 보여 준다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT dept, MAX(pay)\nFROM emp\nGROUP BY dept\nORDER BY dept;",
     "answer": [
      "A 300\nB 400\nC 250"
     ],
     "explain": "묶음마다 가장 큰 pay를 구합니다. A는 300과 200 중 300, B는 NULL을 빼고 400, C는 250입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "HAVING: 묶은 뒤에 거르기",
    "text": [
     "`HAVING`은 GROUP BY로 묶은 뒤, 묶음에 대한 조건으로 거릅니다. 집계 함수를 조건에 쓸 수 있습니다.",
     "WHERE는 묶기 전에 행을 거르고, HAVING은 묶은 뒤에 묶음을 거릅니다. 실행되는 순서는 FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY입니다."
    ],
    "code": "SELECT dept, COUNT(*)\nFROM emp\nGROUP BY dept\nHAVING COUNT(*) >= 2\nORDER BY dept;",
    "output": "A 2\nB 2",
    "walk": [
     {
      "line": 3,
      "text": "A는 2행, B는 2행, C는 1행으로 묶인다."
     },
     {
      "line": 4,
      "text": "행이 2개 이상인 묶음만 남긴다. C가 빠진다."
     },
     {
      "line": 5,
      "text": "A, B 순서로 보여 준다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT dept, SUM(pay)\nFROM emp\nWHERE pay >= 250\nGROUP BY dept\nHAVING SUM(pay) >= 300\nORDER BY dept;",
     "answer": [
      "A 300\nB 400"
     ],
     "explain": "먼저 WHERE로 Kim(A, 300), Park(B, 400), Jung(C, 250)만 남깁니다. 묶으면 A 300, B 400, C 250이고, HAVING으로 합이 300 이상인 A와 B만 남습니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "topic": "sql-order",
  "exam": "정렬과 검색 조건은 결과 행의 순서와 개수를 정확히 쓰게 하는 문제로 나옵니다. ORDER BY의 오름차순과 내림차순, LIKE의 %와 _, 중복을 없애는 DISTINCT, 두 조회 결과를 합치는 UNION과 UNION ALL의 차이를 묻습니다.",
  "parts": [
   {
    "title": "ORDER BY: 정렬",
    "text": [
     "`ORDER BY 열`은 결과를 그 열의 작은 값부터 정렬합니다. 이것을 오름차순(ASC)이라고 하며, 아무것도 적지 않으면 오름차순입니다. `DESC`를 붙이면 큰 값부터 놓는 내림차순입니다.",
     "열을 쉼표로 여러 개 적으면 앞의 열로 먼저 정렬하고, 값이 같은 행끼리는 다음 열로 정렬합니다. DESC는 바로 앞의 열 하나에만 적용됩니다."
    ],
    "code": "SELECT name, pay\nFROM emp\nWHERE pay IS NOT NULL\nORDER BY pay DESC;",
    "output": "Park 400\nKim 300\nJung 250\nLee 200",
    "walk": [
     {
      "line": 3,
      "text": "pay가 비어 있는 Choi를 뺀다."
     },
     {
      "line": 4,
      "text": "pay가 큰 행부터 놓는다. 400, 300, 250, 200 순서다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT name\nFROM emp\nORDER BY dept DESC, name;",
     "answer": [
      "Jung\nChoi\nPark\nKim\nLee"
     ],
     "explain": "dept는 내림차순이어서 C, B, A 순서입니다. DESC는 dept에만 적용되고 name은 오름차순입니다. B 안에서는 Choi, Park 순서, A 안에서는 Kim, Lee 순서입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "LIKE: 글자 모양으로 찾기",
    "text": [
     "`LIKE`는 문자열이 어떤 모양인지로 찾습니다. `%`는 글자가 몇 개든(없어도) 된다는 뜻이고, `_`는 글자 딱 하나를 뜻합니다.",
     "`'K%'`는 K로 시작하는 것, `'%g'`는 g로 끝나는 것, `'_i%'`는 둘째 글자가 i인 것입니다. `OR`는 두 조건 중 하나만 참이어도 된다는 뜻입니다."
    ],
    "code": "SELECT name\nFROM emp\nWHERE name LIKE 'K%';",
    "output": "Kim",
    "walk": [
     {
      "line": 3,
      "text": "K로 시작하는 이름은 Kim 하나다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT name\nFROM emp\nWHERE name LIKE '_i%' OR name LIKE '%g'\nORDER BY name;",
     "answer": [
      "Jung\nKim"
     ],
     "explain": "둘째 글자가 i인 이름은 Kim입니다. Choi는 i가 넷째 글자여서 맞지 않습니다. g로 끝나는 이름은 Jung입니다. 이름 순서로 정렬하면 Jung, Kim입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "DISTINCT, BETWEEN, IN",
    "text": [
     "`DISTINCT`는 결과에서 똑같은 행을 하나만 남깁니다. `COUNT(DISTINCT dept)`는 서로 다른 dept 값이 몇 가지인지 셉니다.",
     "`BETWEEN 200 AND 300`은 200 이상 300 이하로, 양 끝 값을 포함합니다. `IN ('A', 'B')`는 괄호 안의 값 중 하나와 같다는 뜻입니다."
    ],
    "code": "SELECT DISTINCT dept\nFROM emp\nWHERE pay BETWEEN 200 AND 300\nORDER BY dept;",
    "output": "A\nC",
    "walk": [
     {
      "line": 3,
      "text": "pay가 200 이상 300 이하인 행은 Kim(A), Lee(A), Jung(C)이다."
     },
     {
      "line": 1,
      "text": "dept는 A, A, C인데 같은 값은 하나만 남겨 A, C가 된다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT COUNT(DISTINCT dept)\nFROM emp\nWHERE dept IN ('A', 'B');",
     "answer": [
      "2"
     ],
     "explain": "dept가 A이거나 B인 행은 네 개입니다. 그 행들의 dept 값은 A와 B 두 가지뿐이므로 2입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "UNION과 UNION ALL",
    "text": [
     "`UNION`은 두 조회 결과를 위아래로 합치고, 똑같은 행은 하나만 남깁니다. `UNION ALL`은 중복을 없애지 않고 그대로 모두 합칩니다.",
     "맨 끝의 ORDER BY는 합친 결과 전체를 정렬합니다."
    ],
    "code": "SELECT dept FROM emp WHERE pay >= 300\nUNION\nSELECT dept FROM emp WHERE pay <= 250\nORDER BY dept;",
    "output": "A\nB\nC",
    "walk": [
     {
      "line": 1,
      "text": "첫 조회의 결과는 Kim의 A, Park의 B다."
     },
     {
      "line": 3,
      "text": "둘째 조회의 결과는 Lee의 A, Jung의 C다."
     },
     {
      "line": 2,
      "text": "합치면 A, B, A, C이고, 겹치는 A를 하나만 남겨 A, B, C가 된다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT dept FROM emp WHERE pay >= 300\nUNION ALL\nSELECT dept FROM emp WHERE pay <= 250\nORDER BY dept;",
     "answer": [
      "A\nA\nB\nC"
     ],
     "explain": "UNION ALL은 중복을 없애지 않습니다. 첫 조회의 A, B와 둘째 조회의 A, C가 모두 남아 네 행이고, 정렬하면 A, A, B, C입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "topic": "sql-join",
  "exam": "조인은 두 표를 이어 붙여 조회하는 문제로 나옵니다. 짝이 맞는 행만 남기는 JOIN과, 왼쪽 표의 행을 모두 남기는 LEFT JOIN의 결과 행 수가 어떻게 다른지를 묻습니다. 짝이 없는 행이 어느 표에 있는지부터 찾아야 합니다.",
  "parts": [
   {
    "title": "JOIN: 짝이 맞는 행만 잇는다",
    "text": [
     "조인은 두 표의 행을 조건에 맞춰 옆으로 이어 붙이는 것입니다. `JOIN dept d ON e.dept = d.code`는 emp의 dept와 dept 표의 code가 같은 행끼리 잇습니다.",
     "`emp e`처럼 표 이름 뒤에 적은 e는 그 표를 짧게 부르는 별명입니다. 그냥 JOIN(INNER JOIN)은 짝이 맞는 행만 결과에 남깁니다."
    ],
    "code": "SELECT e.name, d.dname\nFROM emp e\nJOIN dept d ON e.dept = d.code\nORDER BY e.name;",
    "output": "Choi Dev\nKim Sales\nLee Sales\nPark Dev",
    "walk": [
     {
      "line": 3,
      "text": "emp의 dept가 A이면 Sales, B이면 Dev와 이어진다."
     },
     {
      "line": 2,
      "text": "Jung의 dept C는 dept 표에 없어 짝이 없다. 결과에서 빠진다."
     },
     {
      "line": 4,
      "text": "남은 네 행을 이름 순서로 보여 준다. dept 표의 HR도 짝이 없어 나오지 않는다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT d.dname, COUNT(*)\nFROM emp e\nJOIN dept d ON e.dept = d.code\nGROUP BY d.dname\nORDER BY d.dname;",
     "answer": [
      "Dev 2\nSales 2"
     ],
     "explain": "짝이 맞는 행은 Kim과 Lee(Sales), Park과 Choi(Dev)입니다. 부서 이름으로 묶으면 Dev 2, Sales 2입니다. 짝이 없는 Jung과 HR은 결과에 없습니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\nCREATE TABLE dept (code TEXT, dname TEXT);\nINSERT INTO dept VALUES ('A', 'Sales');\nINSERT INTO dept VALUES ('B', 'Dev');\nINSERT INTO dept VALUES ('D', 'HR');\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     },
     {
      "name": "dept",
      "columns": [
       "code",
       "dname"
      ],
      "rows": [
       [
        "A",
        "Sales"
       ],
       [
        "B",
        "Dev"
       ],
       [
        "D",
        "HR"
       ]
      ]
     }
    ]
   },
   {
    "title": "LEFT JOIN: 왼쪽 표는 모두 남긴다",
    "text": [
     "`A LEFT JOIN B`는 왼쪽 표 A의 행을 모두 남깁니다. 오른쪽 표 B에 짝이 없으면 B 쪽의 열은 NULL로 채웁니다.",
     "어느 표가 왼쪽인지는 FROM 바로 뒤에 적은 표로 정해집니다. 집계 함수는 NULL을 빼고 계산하므로, 짝이 없는 행의 SUM은 NULL이 되고 COUNT(열)은 0이 됩니다."
    ],
    "code": "SELECT e.name, d.dname\nFROM emp e\nLEFT JOIN dept d ON e.dept = d.code\nWHERE e.pay <= 250\nORDER BY e.name;",
    "output": "Jung NULL\nLee Sales",
    "walk": [
     {
      "line": 3,
      "text": "왼쪽 표 emp의 다섯 행이 모두 남는다. Jung은 짝이 없어 dname이 NULL이다."
     },
     {
      "line": 4,
      "text": "pay가 250 이하인 Lee(200)와 Jung(250)만 남긴다."
     },
     {
      "line": 5,
      "text": "Jung, Lee 순서로 보여 준다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT d.dname, SUM(e.pay)\nFROM dept d\nLEFT JOIN emp e ON e.dept = d.code\nGROUP BY d.dname\nORDER BY d.dname;",
     "answer": [
      "Dev 400\nHR NULL\nSales 500"
     ],
     "explain": "이번에는 dept가 왼쪽 표여서 세 부서가 모두 남습니다. Dev는 Park의 400과 Choi의 NULL을 더해 400, Sales는 300 + 200 = 500입니다. HR은 짝이 되는 사원이 없어 더할 값이 없으므로 NULL입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\nCREATE TABLE dept (code TEXT, dname TEXT);\nINSERT INTO dept VALUES ('A', 'Sales');\nINSERT INTO dept VALUES ('B', 'Dev');\nINSERT INTO dept VALUES ('D', 'HR');\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     },
     {
      "name": "dept",
      "columns": [
       "code",
       "dname"
      ],
      "rows": [
       [
        "A",
        "Sales"
       ],
       [
        "B",
        "Dev"
       ],
       [
        "D",
        "HR"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "topic": "sql-sub",
  "exam": "서브쿼리는 조회문 안에 들어 있는 또 하나의 조회문입니다. 괄호 안의 조회문을 먼저 계산해 그 결과를 바깥 조건에 넣는 순서로 풉니다. 값 하나를 돌려주는 경우, 여러 값을 돌려주어 IN과 함께 쓰는 경우, EXISTS로 있는지만 묻는 경우가 나옵니다.",
  "parts": [
   {
    "title": "값 하나를 돌려주는 서브쿼리",
    "text": [
     "괄호 안에 들어 있는 조회문을 서브쿼리라고 합니다. 괄호 안을 먼저 계산하고, 그 결과를 바깥 조회문의 조건에 넣어 읽습니다.",
     "서브쿼리가 값 하나를 돌려주면 `=`, `<`, `>` 같은 비교에 바로 쓸 수 있습니다."
    ],
    "code": "SELECT name\nFROM emp\nWHERE pay = (SELECT MAX(pay) FROM emp);",
    "output": "Park",
    "walk": [
     {
      "line": 3,
      "text": "괄호 안을 먼저 계산한다. 가장 큰 pay는 400이다."
     },
     {
      "line": 3,
      "text": "조건은 pay = 400이 된다. 맞는 행은 Park이다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT COUNT(*)\nFROM emp\nWHERE pay < (SELECT AVG(pay) FROM emp);",
     "answer": [
      "2"
     ],
     "explain": "괄호 안의 평균은 NULL을 빼고 1150 / 4 = 287.5입니다. pay가 이보다 작은 행은 Lee(200)와 Jung(250)입니다. Choi는 pay가 NULL이어서 비교가 참이 되지 않습니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\nCREATE TABLE dept (code TEXT, dname TEXT);\nINSERT INTO dept VALUES ('A', 'Sales');\nINSERT INTO dept VALUES ('B', 'Dev');\nINSERT INTO dept VALUES ('D', 'HR');\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     },
     {
      "name": "dept",
      "columns": [
       "code",
       "dname"
      ],
      "rows": [
       [
        "A",
        "Sales"
       ],
       [
        "B",
        "Dev"
       ],
       [
        "D",
        "HR"
       ]
      ]
     }
    ]
   },
   {
    "title": "IN과 함께 쓰는 서브쿼리",
    "text": [
     "서브쿼리가 값을 여러 개 돌려주면 `IN`과 함께 씁니다. `dept IN (서브쿼리)`는 dept가 서브쿼리 결과 중 하나와 같다는 뜻입니다.",
     "`NOT IN`은 그 결과 어느 것과도 같지 않다는 뜻입니다."
    ],
    "code": "SELECT name\nFROM emp\nWHERE dept IN (SELECT dept FROM emp WHERE pay >= 300)\nORDER BY name;",
    "output": "Choi\nKim\nLee\nPark",
    "walk": [
     {
      "line": 3,
      "text": "괄호 안을 먼저 계산한다. pay가 300 이상인 Kim과 Park의 dept는 A와 B다."
     },
     {
      "line": 3,
      "text": "조건은 dept가 A 또는 B인 행이 된다. Jung(C)만 빠진다."
     },
     {
      "line": 4,
      "text": "네 행을 이름 순서로 보여 준다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT name\nFROM emp\nWHERE dept NOT IN (SELECT code FROM dept);",
     "answer": [
      "Jung"
     ],
     "explain": "괄호 안의 결과는 dept 표의 code인 A, B, D입니다. dept가 이 가운데 어느 것도 아닌 사원은 C인 Jung뿐입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\nCREATE TABLE dept (code TEXT, dname TEXT);\nINSERT INTO dept VALUES ('A', 'Sales');\nINSERT INTO dept VALUES ('B', 'Dev');\nINSERT INTO dept VALUES ('D', 'HR');\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     },
     {
      "name": "dept",
      "columns": [
       "code",
       "dname"
      ],
      "rows": [
       [
        "A",
        "Sales"
       ],
       [
        "B",
        "Dev"
       ],
       [
        "D",
        "HR"
       ]
      ]
     }
    ]
   },
   {
    "title": "EXISTS: 있는지만 묻는다",
    "text": [
     "`EXISTS (서브쿼리)`는 서브쿼리의 결과가 한 행이라도 있으면 참입니다. 어떤 값이 나오는지는 상관없고 있는지만 봅니다.",
     "서브쿼리 안에서 바깥 표의 열(`d.code`)을 쓰면, 바깥 표의 행 하나하나마다 서브쿼리를 다시 계산합니다. `NOT EXISTS`는 결과가 한 행도 없을 때 참입니다."
    ],
    "code": "SELECT d.dname\nFROM dept d\nWHERE EXISTS (SELECT 1 FROM emp e WHERE e.dept = d.code)\nORDER BY d.dname;",
    "output": "Dev\nSales",
    "walk": [
     {
      "line": 2,
      "text": "dept 표의 세 행을 하나씩 본다."
     },
     {
      "line": 3,
      "text": "Sales(A)와 Dev(B)는 그 부서의 사원이 있어 참이다. HR(D)은 사원이 없어 거짓이다."
     },
     {
      "line": 4,
      "text": "Dev, Sales 순서로 보여 준다."
     }
    ],
    "check": {
     "question": "이 조회문의 결과를 쓰세요. 한 행을 한 줄에 쓰고 값 사이는 빈칸으로 띄웁니다.",
     "code": "SELECT d.dname\nFROM dept d\nWHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.dept = d.code);",
     "answer": [
      "HR"
     ],
     "explain": "부서 코드가 D인 사원은 없습니다. 서브쿼리의 결과가 한 행도 없는 부서는 HR뿐입니다."
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\nCREATE TABLE dept (code TEXT, dname TEXT);\nINSERT INTO dept VALUES ('A', 'Sales');\nINSERT INTO dept VALUES ('B', 'Dev');\nINSERT INTO dept VALUES ('D', 'HR');\n",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     },
     {
      "name": "dept",
      "columns": [
       "code",
       "dname"
      ],
      "rows": [
       [
        "A",
        "Sales"
       ],
       [
        "B",
        "Dev"
       ],
       [
        "D",
        "HR"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "topic": "sql-ddl",
  "exam": "표의 내용이나 구조를 바꾸는 문장은 빈칸 채우기로 자주 나옵니다. 행을 넣고 고치고 지우는 INSERT, UPDATE, DELETE, 표를 만들고 고치는 CREATE와 ALTER, 권한을 주고 빼앗는 GRANT와 REVOKE, 작업을 확정하거나 되돌리는 COMMIT과 ROLLBACK의 문장 모양을 외워 두어야 합니다.",
  "parts": [
   {
    "title": "UPDATE와 DELETE",
    "text": [
     "`UPDATE 표 SET 열 = 값 WHERE 조건`은 조건에 맞는 행의 값을 고칩니다. `DELETE FROM 표 WHERE 조건`은 조건에 맞는 행을 지웁니다.",
     "WHERE를 빼면 모든 행이 고쳐지거나 지워집니다. 이 문장들은 결과 표를 돌려주지 않으므로, 실행한 뒤에 조회문으로 바뀐 내용을 확인합니다. 이렇게 행의 내용을 다루는 문장을 DML이라고 합니다."
    ],
    "code": "UPDATE emp\nSET pay = pay + 100\nWHERE dept = 'A';",
    "output": "Kim 400\nLee 300",
    "walk": [
     {
      "line": 3,
      "text": "dept가 A인 Kim과 Lee만 고른다."
     },
     {
      "line": 2,
      "text": "두 행의 pay가 100씩 늘어 400과 300이 된다. 다른 행은 그대로다."
     }
    ],
    "check": {
     "question": "아래 문장을 실행한 뒤 조회문의 결과를 쓰세요.",
     "code": "DELETE FROM emp\nWHERE pay IS NULL OR pay < 250;",
     "answer": [
      "3"
     ],
     "explain": "pay가 NULL인 Choi와 250보다 작은 Lee(200)가 지워집니다. Jung은 250이어서 250보다 작지 않으므로 남습니다. 다섯 행에서 두 행이 지워져 3입니다.",
     "after": "SELECT COUNT(*) FROM emp;"
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "after": "SELECT name, pay FROM emp WHERE dept = 'A' ORDER BY name;",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "INSERT",
    "text": [
     "`INSERT INTO 표 (열, 열) VALUES (값, 값)`은 새 행을 넣습니다. 열 이름을 적은 순서대로 값이 들어갑니다. 적지 않은 열은 NULL이 됩니다.",
     "열 이름을 아예 적지 않으면, 표를 만들 때 정한 열 순서대로 모든 열의 값을 적어야 합니다."
    ],
    "code": "INSERT INTO emp (id, name, dept)\nVALUES (6, 'Han', 'C');",
    "output": "Jung 250\nHan NULL",
    "walk": [
     {
      "line": 1,
      "text": "id, name, dept 세 열에만 값을 넣는다."
     },
     {
      "line": 2,
      "text": "id는 6, name은 Han, dept는 C가 된다. 적지 않은 pay는 NULL이다."
     }
    ],
    "check": {
     "question": "아래 문장을 실행한 뒤 조회문의 결과를 쓰세요.",
     "code": "INSERT INTO emp\nVALUES (6, 'Han', 'A', 500);",
     "answer": [
      "A 1000\nB 400\nC 250"
     ],
     "explain": "열 이름을 적지 않았으므로 id, name, dept, pay 순서로 들어갑니다. A 부서에 500이 더해져 300 + 200 + 500 = 1000입니다. B는 NULL을 빼고 400, C는 250입니다.",
     "after": "SELECT dept, SUM(pay) FROM emp GROUP BY dept ORDER BY dept;"
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "after": "SELECT name, pay FROM emp WHERE dept = 'C' ORDER BY id;",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "CREATE TABLE과 ALTER TABLE",
    "text": [
     "`CREATE TABLE`은 새 표를 만듭니다. 열마다 이름과 자료형을 적고, 뒤에 지켜야 할 규칙(제약 조건)을 붙일 수 있습니다. `PRIMARY KEY`는 행을 구별하는 열로 값이 겹치거나 비어 있을 수 없고, `NOT NULL`은 비워 둘 수 없으며, `DEFAULT 100`은 값을 주지 않았을 때 100이 들어간다는 뜻입니다.",
     "`ALTER TABLE 표 ADD COLUMN 열 자료형`은 이미 있는 표에 열을 더합니다. `DROP TABLE 표`는 표를 없앱니다. 이렇게 표의 구조를 다루는 문장을 DDL이라고 합니다."
    ],
    "code": "CREATE TABLE item (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    price INTEGER DEFAULT 100\n);\nINSERT INTO item (id, name) VALUES (1, 'pen');",
    "output": "1 pen 100",
    "walk": [
     {
      "line": 1,
      "text": "열이 세 개인 item 표를 만든다."
     },
     {
      "line": 4,
      "text": "price에 값을 주지 않으면 100이 들어간다."
     },
     {
      "line": 6,
      "text": "id와 name만 넣었으므로 price는 기본값 100이 된다."
     }
    ],
    "check": {
     "question": "아래 두 문장을 차례로 실행한 뒤 조회문의 결과를 쓰세요.",
     "code": "ALTER TABLE emp ADD COLUMN bonus INTEGER DEFAULT 10;\nUPDATE emp SET bonus = 50 WHERE dept = 'B';",
     "answer": [
      "130"
     ],
     "explain": "새 열 bonus는 모든 행에서 기본값 10입니다. B 부서의 두 행만 50으로 바뀝니다. 10이 세 행, 50이 두 행이므로 30 + 100 = 130입니다.",
     "after": "SELECT SUM(bonus) FROM emp;"
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "after": "SELECT id, name, price FROM item;",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   },
   {
    "title": "GRANT와 REVOKE, COMMIT과 ROLLBACK",
    "text": [
     "권한을 다루는 문장을 DCL이라고 합니다. `GRANT SELECT ON emp TO kim;`은 사용자 kim에게 emp 표를 조회할 권한을 줍니다. `REVOKE SELECT ON emp FROM kim;`은 그 권한을 빼앗습니다. 줄 때는 TO, 빼앗을 때는 FROM을 씁니다.",
     "여러 문장을 하나의 작업으로 묶은 것을 트랜잭션이라고 합니다. `COMMIT`은 그동안 바꾼 내용을 확정하고, `ROLLBACK`은 바꾼 내용을 모두 되돌립니다. 아래 예제의 BEGIN은 트랜잭션을 시작한다는 뜻입니다."
    ],
    "code": "BEGIN;\nUPDATE emp SET pay = 0;\nROLLBACK;",
    "output": "1150",
    "walk": [
     {
      "line": 1,
      "text": "트랜잭션을 시작한다."
     },
     {
      "line": 2,
      "text": "WHERE가 없으므로 모든 행의 pay가 0이 된다."
     },
     {
      "line": 3,
      "text": "바꾼 내용을 되돌린다. pay는 처음 값으로 돌아가 합이 1150이다."
     }
    ],
    "check": {
     "question": "트랜잭션이 두 번 나옵니다. 모두 실행한 뒤 조회문의 결과를 쓰세요.",
     "code": "BEGIN;\nDELETE FROM emp WHERE dept = 'A';\nCOMMIT;\nBEGIN;\nDELETE FROM emp;\nROLLBACK;",
     "answer": [
      "3"
     ],
     "explain": "첫 트랜잭션은 A 부서의 두 행을 지우고 COMMIT으로 확정합니다. 둘째 트랜잭션은 남은 행을 모두 지우지만 ROLLBACK으로 되돌립니다. 확정된 것만 남아 5 - 2 = 3행입니다.",
     "after": "SELECT COUNT(*) FROM emp;"
    },
    "setup": "CREATE TABLE emp (id INTEGER, name TEXT, dept TEXT, pay INTEGER);\nINSERT INTO emp VALUES (1, 'Kim', 'A', 300);\nINSERT INTO emp VALUES (2, 'Lee', 'A', 200);\nINSERT INTO emp VALUES (3, 'Park', 'B', 400);\nINSERT INTO emp VALUES (4, 'Choi', 'B', NULL);\nINSERT INTO emp VALUES (5, 'Jung', 'C', 250);\n",
    "after": "SELECT SUM(pay) FROM emp;",
    "tables": [
     {
      "name": "emp",
      "columns": [
       "id",
       "name",
       "dept",
       "pay"
      ],
      "rows": [
       [
        1,
        "Kim",
        "A",
        300
       ],
       [
        2,
        "Lee",
        "A",
        200
       ],
       [
        3,
        "Park",
        "B",
        400
       ],
       [
        4,
        "Choi",
        "B",
        "NULL"
       ],
       [
        5,
        "Jung",
        "C",
        250
       ]
      ]
     }
    ]
   }
  ]
 }
];
