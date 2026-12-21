# 메인넷 노드 업데이트

체인별 노드 클라이언트의 메인넷 릴리스를 버전 칩으로 고르고, 선택한 버전의 요약(게시일, 권장 범위, 운영자 조치, 주요 변경, PR 링크)을 보는 정적 페이지.

## 파일

- `index.html` 페이지 뼈대
- `style.css` 스타일 (라이트/다크 자동)
- `data.js` 체인·릴리스 데이터 (`CHAINS` 배열). 내용 갱신은 이 파일만 고치면 된다.
- `app.js` 렌더링과 버전 칩 동작

빌드 과정 없음. `index.html`을 브라우저로 열거나 GitHub Pages에 그대로 올리면 된다.

## 체인 추가

`data.js`의 `CHAINS`에 객체를 하나 추가한다. 필드 설명은 파일 맨 위 주석에 있다. 배열 순서가 화면 순서다.

## 데이터 출처 (2026-12-21 확인)

- Solana: github.com/anza-xyz/agave 릴리스와 CHANGELOG.md, solana.com/upgrades, status.solana.com
- Aptos: github.com/aptos-labs/aptos-core 릴리스 (aptos-node)
