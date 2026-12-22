# Mainnet Node Updates

- Live site: https://hunjyeong.github.io/mainnet-node-updates/

체인별 노드 클라이언트의 메인넷 릴리스를 버전 칩으로 고르고, 선택한 버전의 요약(게시일, 권장 범위, 운영자 조치, 주요 변경, PR 링크)을 보는 정적 페이지.

## 파일

- `index.html` 페이지 뼈대
- `style.css` 스타일 (라이트·다크 테마 색상, 글꼴 Pretendard)
- `data/ethereum.js`, `data/solana.js`, `data/aptos.js` 체인별 릴리스 데이터. 내용 갱신은 해당 체인 파일만 고치면 된다.
- `data.js` 체인 목록과 화면 순서(`CHAINS` 배열), 데이터 필드 설명
- `app.js` 렌더링, 버전 칩, 테마·언어 버튼 동작

빌드 과정 없음. `style.css`, `data/*.js`, `data.js`, `app.js`를 고치면 `index.html`의 `?v=` 값도 바꿔야 브라우저 캐시에 이전 파일이 남지 않는다. `index.html`을 브라우저로 열거나 GitHub Pages에 그대로 올리면 된다.

## 체인별 페이지

체인 버튼을 누르면 그 체인만 표시된다. 주소는 `#ethereum`, `#solana`, `#aptos`이고, `#`이 없으면 `CHAINS`의 첫 체인이 열린다.

## 테마와 언어

- 기본값은 라이트 모드와 영어이고, 오른쪽 위 버튼으로 고른 값은 브라우저에 저장된다.
- 언어 버튼은 소개 문단, 확인일 문구, 버전 종류 같은 고정 문구만 바꾼다. `data/`의 내용은 두 언어에서 똑같이 표시된다.
- 고정 문구는 `index.html`의 `data-l="en"`, `data-l="ko"` 문단과 `app.js`의 `tr()`, `KIND`에 두 언어로 적는다.

## 체인 추가

1. `data/`에 체인 파일을 만든다. 형식은 기존 파일과 같고, 필드 설명은 `data.js` 맨 위 주석에 있다.
2. `index.html`에서 `data.js`보다 앞에 그 파일의 `<script>` 태그를 추가한다.
3. `data.js`의 `CHAINS`에 이름을 추가한다. 배열 순서가 화면 순서다.
