# Mainnet Node Updates

- Live site: https://hunjyeong.github.io/mainnet-node-updates/
- Repository: https://github.com/hunjyeong/mainnet-node-updates

체인별 노드 클라이언트의 메인넷 릴리스를 버전 칩으로 고르고, 선택한 버전의 요약(게시일, 권장 범위, 운영자 조치, 주요 변경, PR 링크)을 보는 정적 페이지.

## 파일

- `index.html` 페이지 뼈대
- `style.css` 스타일 (라이트 테마 고정, 글꼴 Pretendard)
- `data.js` 체인·릴리스 데이터 (`CHAINS` 배열). 내용 갱신은 이 파일만 고치면 된다.
- `app.js` 렌더링과 버전 칩 동작

빌드 과정 없음. `style.css`, `data.js`, `app.js`를 고치면 `index.html`의 `?v=` 값도 바꿔야 브라우저 캐시에 이전 파일이 남지 않는다. `index.html`을 브라우저로 열거나 GitHub Pages에 그대로 올리면 된다.

## 체인 추가

`data.js`의 `CHAINS`에 객체를 하나 추가한다. 필드 설명은 파일 맨 위 주석에 있다. 배열 순서가 화면 순서다.

## 데이터 출처 (2026-12-21 확인)

- Ethereum
  - go-ethereum releases: https://github.com/ethereum/go-ethereum/releases
  - Roadmap: https://ethereum.org/roadmap/
  - Forkcast: https://forkcast.org/upgrades/ · https://forkcast.org/upgrade/glamsterdam/
  - Hardfork Meta EIPs: https://eips.ethereum.org/EIPS/eip-7773 (Glamsterdam), https://eips.ethereum.org/EIPS/eip-7607 (Fusaka), https://eips.ethereum.org/EIPS/eip-7600 (Pectra), https://eips.ethereum.org/EIPS/eip-7569 (Dencun), https://eips.ethereum.org/EIPS/eip-8134 (BPO1), https://eips.ethereum.org/EIPS/eip-8135 (BPO2)
  - EF Blog protocol announcements: https://blog.ethereum.org/category/protocol
- Solana
  - Agave releases: https://github.com/anza-xyz/agave/releases
  - Agave CHANGELOG (v4.5): https://github.com/anza-xyz/agave/blob/v4.5/CHANGELOG.md
  - Solana Upgrades: https://solana.com/upgrades
  - Solana Status: https://status.solana.com/
  - Solana Changelog: https://solana.com/changelog
- Aptos
  - aptos-node releases: https://github.com/aptos-labs/aptos-core/releases?q=aptos-node
