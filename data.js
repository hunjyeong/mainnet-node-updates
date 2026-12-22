// 체인 목록과 데이터 필드 설명. 체인별 내용은 data/ 폴더의 파일에 있다.
// 새 체인은 data/에 파일을 만들고, index.html에 script 태그를, 아래 CHAINS에 이름을 추가한다. CHAINS 순서가 화면 순서다.
// releases는 최신순으로 적는다. 화면에서는 왼쪽 사이드바의 맨 위가 최신이고, 폭 900px 미만에서는 가로 줄의 오른쪽이 최신이다. 화면에서 처음 선택되는 버전은 kind가 'pre'나 'plan'이 아닌 첫 항목.
//
// chain 필드 clientUrl: 체인 이름 아래 첫 링크 줄의 클라이언트 이름에 거는 링크. specs가 있으면 쓰지 않음
//            specs: [[이름, URL]] 체인 이름 아래 첫 링크 줄에 client 대신 표시하는 저장소 링크 (Ethereum, Solana, Aptos)
//            specsLabel: specs 줄 앞에 붙이는 이름. 있으면 링크를 쉼표로 구분 (Solana, Aptos: 'Node client')
//            sources: [[이름, URL]] 그 아래 줄에 회색으로 표시하는 관련 사이트 링크
//            status: 카드 위 안내 문구. 문자열이면 문단, 배열이면 목록으로 표시
//            refs: 항목 번호를 PR 대신 'eip'면 EIP(Ethereum), 'simd'면 SIMD(Solana upgrades)로 링크
//            upgrades: { title, refs, refUrls, note, releases } 릴리스 목록 위에 따로 표시하는 네트워크 업그레이드 목록 (Solana). releases 형식은 아래와 같음
//            topLinks: true면 상세 맨 아래 링크 줄 대신 버전 제목 아래에 GitHub release 링크를 표시 (Solana)
//            releasesTitle: upgrades가 있을 때 릴리스 목록의 제목
//            refUrls: { 번호: URL } eips.ethereum.org에 아직 없는 EIP의 링크. SIMD는 모두 여기에 적음
// release 선택 필드 dl: 날짜 뒤 문구(기본 'published')
//              relTags: ['v4.3.0', ...] topLinks 체인에서 여러 release를 묶은 항목일 때 링크할 태그 목록
//              factsTop: true면 제목 아래 날짜·tags 대신 facts를 표로 표시하고 요약을 전체 너비로 표시
//              title: 상세 제목(기본은 v)
//              refs: 이 릴리스에만 적용하는 refs (Agave v4.1~v4.3: 'simd')
//              names: factsTop일 때 제목 아래 회색으로 표시하는 CL·EL 업그레이드 이름
//              at: factsTop일 때 표 첫 행의 값 아래에 한 줄로 표시하는 [이름, 값] 목록 (Block, Epoch, Slot)
// release 필드
//   v      버전 (태그 이름)
//   d      GitHub 릴리스 게시일 (YYYY-MM-DD). 일자가 없으면 YYYY-MM
//   kind   'plan' 계획 단계 업그레이드 | 'up' 예정 업그레이드 | 'fork' 하드포크 | 'bpo' BPO 포크 | 'major' 정기·마이너 릴리스 | 'patch' 패치 | 'hot' 비공개 핫픽스 | 'oss' 핫픽스 공개본 | 'rc' 메인넷 업그레이드 후보 | 'pre' 프리릴리스 | 'live' 출시된 Solana 업그레이드
//   tags   [[class, 텍스트]]  class 'inf'는 추정 표시
//   facts  [[항목, 값, 강조여부]]  운영자에게 필요한 사실
//   sum    요약. 문단을 나누려면 \n\n
//   groups [[제목, [[내용, [PR 번호...], 한 줄 설명(선택), 'EL'|'CL'|'EL+CL' 또는 SIMD 상태(선택), 상세 설명(선택)]...], 제목 아래 작은 글씨(선택)]]  제목이 ''면 작은 글씨만 표시. 한 줄 설명은 항목 아래, EL/CL은 제목 옆 박스로 표시
//          상세 설명은 { problem: 기존 문제, fix: 해결한 사항, pros: 장점, cons: 한계 }. 한 줄 설명 아래에 이 순서로 표시
//   tag    릴리스 태그 (링크용)
//   cmp    비교 범위 'a...b' (선택)

const CHAINS = [ETHEREUM, SOLANA, APTOS];
