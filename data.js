// 체인별 메인넷 노드 릴리스 데이터.
// 새 체인은 CHAINS 배열에 객체를 하나 더 추가하면 페이지에 섹션이 생긴다.
// releases는 최신순. 화면에서 처음 선택되는 버전은 kind가 'pre'가 아닌 첫 항목.
//
// chain 필드 clientUrl: 체인 이름 옆 클라이언트 이름(예: aptos-node)에 거는 링크
//            refs: 'eip'면 항목 번호를 PR 대신 EIP로 링크 (Ethereum)
// release 선택 필드 dl: 날짜 뒤 문구(기본 'published'), links: [[문구, URL]] 기본 Release notes 링크 대신 사용
//              factsTop: true면 제목 아래 날짜·tags 대신 facts를 표시하고 요약을 전체 너비로 표시
//              title: 상세 제목(기본은 v)
// release 필드
//   v      버전 (태그 이름)
//   d      GitHub 릴리스 게시일 (YYYY-MM-DD)
//   kind   'up' 예정 업그레이드 | 'fork' 하드포크 | 'bpo' BPO 포크 | 'major' 정기·마이너 릴리스 | 'patch' 패치 | 'hot' 비공개 핫픽스 | 'oss' 핫픽스 공개본 | 'rc' 메인넷 업그레이드 후보 | 'pre' 프리릴리스
//   tags   [[class, 텍스트]]  class 'inf'는 추정 표시
//   facts  [[항목, 값, 강조여부]]  운영자에게 필요한 사실
//   sum    요약. 문단을 나누려면 \n\n
//   groups [[제목, [[내용, [PR 번호...], 한 줄 설명(선택), 'EL'|'CL'(선택)]...]]]  한 줄 설명은 항목 아래, EL/CL은 제목 옆 박스로 표시
//   tag    릴리스 태그 (링크용)
//   cmp    비교 범위 'a...b' (선택)

const CHAINS = [
  {
    id: 'ethereum',
    name: 'Ethereum',
    client: 'go-ethereum',
    repo: 'ethereum/go-ethereum',
    clientUrl: 'https://github.com/ethereum/go-ethereum/releases',
    refs: 'eip',
    sources: [
      ['Roadmap', 'https://ethereum.org/roadmap/'],
      ['Forkcast', 'https://forkcast.org/upgrades/']
    ],
    status: '2026-12-21 기준 최신 Geth는 v1.17.11(2026-12-03)이고, 이 버전에 들어간 Glamsterdam 일정은 Hoodi 테스트넷뿐입니다. 메인넷 Glamsterdam 일정이 들어간 Geth 릴리스는 아직 없습니다. 그다음 업그레이드 Hegotá는 ethereum.org 기준 메인넷 2027년 2분기 예상(미확정), 범위 논의 중.',
    scope: '버전 칩은 네트워크 업그레이드 단위입니다. 날짜는 메인넷 활성화일(UTC)이고, Glamsterdam만 목표일입니다. EIP 목록과 상태는 forkcast와 각 하드포크 Meta EIP(EIP-7773, 7607, 7600, 7569, 8134, 8135)를 대조했고, 제목은 forkcast 표기를 따랐습니다. Geth 버전은 각 GitHub 릴리스 노트에서 확인했습니다.',
    releases: [
      {
        v: 'Glamsterdam', d: '2027-01-26', dl: 'mainnet target (unconfirmed)', kind: 'up', tag: '',
        links: [['Forkcast', 'https://forkcast.org/upgrade/glamsterdam/'], ['EIP-7773 (Meta)', 'https://eips.ethereum.org/EIPS/eip-7773'], ['Roadmap', 'https://ethereum.org/roadmap/glamsterdam/'], ['Hoodi announcement', 'https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule'], ['Geth v1.17.11', 'https://github.com/ethereum/go-ethereum/releases/tag/v1.17.11']],
        tags: [['up', '예정 · 테스트넷 단계'], ['', 'Amsterdam(EL) + Gloas(CL)']],
        facts: [['메인넷', '2027-01-26 목표, 미확정', 1], ['메인넷 epoch·시각', '미정 (EIP-7773 표 비어 있음)'], ['Hoodi', '2026-12-15 19:12:24 UTC · epoch 143,616'], ['Sepolia', '2026-10-06 13:53:36 UTC · epoch 353,024'], ['Geth', '메인넷용 릴리스 아직 없음 (Hoodi는 v1.17.11)', 1]],
        sum: '헤드라이너는 ePBS(EIP-7732)와 Block-Level Access Lists(EIP-7928). forkcast는 "Mainnet on January 26", ethereum.org는 "January 26, 2027 · Date not yet confirmed"로 표기하고, EF 블로그 Hoodi 공지(12-01)는 메인넷 활성화 시점이 아직 정해지지 않았다고 적음. Hoodi 공지 기준 EL·CL 클라이언트를 모두 업데이트해야 함. forkcast 안내: 새 주소로 가는 첫 전송은 EIP-2780에 따라 204,600 gas, 컨트랙트 작성자는 EIP-8037/8038 영향 확인 필요.',
        groups: [
          ['Scheduled · 20개', [
            ['Resource-Based Intrinsic Transaction Gas (EL)', [2780]],
            ['SSZ ProgressiveContainer (CL)', [7495]],
            ['Forward Compatible Consensus Data Structures (CL)', [7688]],
            ['ETH Transfers Emit a Log (EL)', [7708]],
            ['Enshrined Proposer-Builder Separation (CL) · 헤드라이너', [7732]],
            ['Block Gas Accounting without Refunds (EL)', [7778]],
            ['SLOTNUM Opcode (EL)', [7843]],
            ['SSZ ProgressiveList (CL)', [7916]],
            ['Block-Level Access Lists (EL) · 헤드라이너', [7928]],
            ['Increase Maximum Contract Size (EL)', [7954]],
            ['Increase Calldata Floor Cost (EL)', [7976]],
            ['Increase Access List Cost (EL)', [7981]],
            ['Deterministic Factory Contract (EL)', [7997]],
            ['Backward Compatible SWAPN, DUPN, EXCHANGE (EL)', [8024]],
            ['State Creation Gas Cost Increase (EL)', [8037]],
            ['State-Access Gas Cost Update (EL)', [8038]],
            ['Exclude Slashed Validators from Proposing (CL)', [8045]],
            ['Increase Exit and Consolidation Churn (CL)', [8061]],
            ['Remove SELFDESTRUCT Burn (EL)', [8246]],
            ['Builder Execution Requests (CL)', [8282]]]],
          ['Networking · 5개', [
            ['eth/70 - Partial Block Receipt Lists (EL)', [7975]],
            ['eth/72 - Sparse Blobpool (EL)', [8070]],
            ['Cell-Level Deltas for Data Column Broadcast (CL)', [8136]],
            ['eth/71 - Block Access List Exchange (EL)', [8159]],
            ['snap/2 - BAL-Based State Healing (EL)', [8189]]]],
          ['Informational · 2개', [
            ['Compute Gas Cost Analysis (EL)', [7904]],
            ['Gas Limit Schedule (CL) · Hoodi는 활성화 시 가스 한도 200M', [8261]]]],
          ['참고', [
            ['forkcast 표기 "27 of 64 EIPs": 위 27개가 표에 나온 전부. FOCIL과 EOF는 forkcast 데이터에서 Glamsterdam Declined', [7805, 7692]],
            ['EF 블로그 Hoodi 공지의 Scheduled 목록은 EIP-7495, EIP-7916이 빠진 18개. EIP-7773·forkcast·ethereum.org("20 protocol changes scheduled")는 20개', []],
            ['Geth: v1.17.6(2026-09-23) Sepolia 일정, v1.17.10(10-23) Hoodi 일정 연기, v1.17.11(12-03) Hoodi 일정', []]]]
        ]
      },
      {
        v: 'BPO2', d: '2026-01-07', dl: 'mainnet activation', kind: 'bpo', tag: '',
        links: [['EIP-8135 (Meta)', 'https://eips.ethereum.org/EIPS/eip-8135'], ['Geth v1.16.7', 'https://github.com/ethereum/go-ethereum/releases/tag/v1.16.7']],
        tags: [['major', '메인넷 활성화 완료'], ['', 'Blob Parameter Only']],
        facts: [['활성화', '2026-01-07 01:01:11 UTC'], ['epoch', '419,072'], ['blob target·max', '10 → 14 · 15 → 21', 1], ['Geth', 'v1.16.7에 포함 (Fusaka와 함께)']],
        sum: 'blob 파라미터만 바꾸는 두 번째 BPO 포크. 다른 프로토콜 동작은 바뀌지 않음. Base fee update fraction 11,684,671.',
        groups: [['EIP', [['Hardfork Meta - BPO2', [8135]], ['Blob Parameter Only Hardforks', [7892]]]]]
      },
      {
        v: 'BPO1', d: '2025-12-09', dl: 'mainnet activation', kind: 'bpo', tag: '',
        links: [['EIP-8134 (Meta)', 'https://eips.ethereum.org/EIPS/eip-8134'], ['Geth v1.16.7', 'https://github.com/ethereum/go-ethereum/releases/tag/v1.16.7']],
        tags: [['major', '메인넷 활성화 완료'], ['', 'Blob Parameter Only']],
        facts: [['활성화', '2025-12-09 14:21:11 UTC'], ['epoch', '412,672'], ['blob target·max', '6 → 10 · 9 → 15', 1], ['Geth', 'v1.16.7에 포함 (Fusaka와 함께)']],
        sum: '첫 BPO 포크. Fusaka 이후 blob 용량만 올림. Base fee update fraction 8,346,193.',
        groups: [['EIP', [['Hardfork Meta - BPO1', [8134]], ['Blob Parameter Only Hardforks', [7892]]]]]
      },
      {
        v: 'Fusaka', title: 'Fusaka Upgrade', d: '2025-12-03', dl: 'mainnet activation', kind: 'fork', tag: '', factsTop: true,
        links: [['Forkcast', 'https://forkcast.org/upgrade/fusaka/'], ['EIP-7607 (Meta)', 'https://eips.ethereum.org/EIPS/eip-7607'], ['Mainnet announcement', 'https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement'], ['Geth v1.16.7', 'https://github.com/ethereum/go-ethereum/releases/tag/v1.16.7']],
        tags: [['major', '메인넷 활성화 완료'], ['', 'Fulu(CL) + Osaka(EL)']],
        facts: [['활성화', '2025-12-03 21:49:11 UTC'], ['epoch · block', '411,392 · 23,935,694'], ['Fork ID', '0x5167e2a6'], ['Geth', 'v1.16.7 (2025-11-04)', 1], ['주의', 'v1.16.6 사용 금지 (보안 수정 누락)']],
        sum: '이더리움의 확장성과 사용자 경험을 크게 개선한 업그레이드. 헤드라이너 PeerDAS(EIP-7594)로 각 노드가 blob 데이터의 일부만 저장하면서도 전체 데이터의 가용성을 검증할 수 있어, 레이어 2가 쓰는 데이터 용량을 늘릴 수 있음.\n\n트랜잭션당 가스 상한, 기본 가스 한도 60M, BPO 포크 메커니즘 도입. Geth v1.16.7이 메인넷 Fusaka와 BPO1·BPO2 일정을 함께 넣었고, 노트에 "v1.16.6은 쓰지 말고 v1.16.7을 쓰라"고 명시. EIP 13개.',
        groups: [
          ['EIP (Included 13)', [
            ['PeerDAS - Peer Data Availability Sampling', [7594],
              '노드가 blob 데이터 전체 대신 일부만 받아 샘플링으로 가용성을 확인', 'CL'],
            ['eth/69 - history expiry and simpler receipts', [7642],
              '노드가 보유한 블록 범위를 알리고, P2P 메시지에서 총 난이도와 영수증의 Bloom 필드를 제거. Fusaka 활성화까지 지원 필수(MUST)', 'EL'],
            ['Set upper bounds for MODEXP', [7823],
              'MODEXP 입력값의 길이를 각각 최대 8192비트(1024바이트)로 제한', 'EL'],
            ['Transaction Gas Limit Cap', [7825],
              '트랜잭션 하나의 가스 한도를 16,777,216(2^24)으로 제한', 'EL'],
            ['ModExp Gas Cost Increase', [7883],
              'MODEXP 최소 비용을 200에서 500 gas로, 일반 비용을 3배로 인상하고 32바이트를 넘는 입력은 더 크게 인상', 'EL'],
            ['Blob Parameter Only Hardforks', [7892],
              'blob 목표·최대 개수와 수수료 조정 계수만 바꾸는 소규모 포크 방식 도입', 'EL'],
            ['eth_config JSON-RPC Method', [7910],
              '현재, 다음, 마지막 포크의 설정을 조회하는 RPC 메서드. Fusaka 활성화까지 지원 필수(MUST)', 'EL'],
            ['Deterministic proposer lookahead', [7917],
              '다음 epoch까지의 블록 제안자 순서를 미리 계산해 비콘 상태에 저장', 'CL'],
            ['Blob base fee bounded by execution cost', [7918],
              'blob 가격이 실행 가스 비용에 연동된 기준보다 낮으면 더 내려가지 않게 하는 하한 설정', 'EL'],
            ['RLP Execution Block Size Limit', [7934],
              'RLP 인코딩된 실행 블록의 크기를 8 MiB(10 MiB에서 여유분 2 MiB 제외)로 제한', 'EL'],
            ['Set default gas limit to 60M', [7935],
              '실행 클라이언트의 블록 가스 한도 기본 설정값을 60M으로 상향', 'EL'],
            ['Count leading zeros (CLZ) opcode', [7939],
              '256비트 값의 앞쪽에 연속된 0비트 개수를 세는 명령어', 'EL'],
            ['Precompile for secp256r1 Curve Support', [7951],
              '패스키와 스마트폰 보안 칩이 쓰는 secp256r1(P-256) 서명을 검증하는 프리컴파일', 'EL']]]
        ]
      },
      {
        v: 'Pectra', d: '2025-05-07', dl: 'mainnet activation', kind: 'fork', tag: '',
        links: [['Forkcast', 'https://forkcast.org/upgrade/pectra/'], ['EIP-7600 (Meta)', 'https://eips.ethereum.org/EIPS/eip-7600'], ['Geth v1.15.9', 'https://github.com/ethereum/go-ethereum/releases/tag/v1.15.9']],
        tags: [['major', '메인넷 활성화 완료'], ['', 'Prague(EL) + Electra(CL)']],
        facts: [['활성화', '2025-05-07 10:05:11 UTC'], ['epoch · block', '364,032 · 22,431,084'], ['Geth', 'v1.15.9 (2025-04-21) 이상', 1], ['blob target·max', '6 · 9 (EIP-7691)']],
        sum: 'EOA에 코드 설정(EIP-7702), 검증자 최대 유효 잔고 상향(EIP-7251), blob 처리량 증가(EIP-7691) 포함. Geth v1.15.9가 메인넷 Prague 일정을 넣었고, v1.15.10도 Pectra 추종에 적합하다고 명시. v1.15.11은 Pectra 추종에 필수 아님. EIP 12개.',
        groups: [
          ['Core · 10개', [
            ['Precompile for BLS12-381 curve operations', [2537]],
            ['Serve historical block hashes from state', [2935]],
            ['Supply validator deposits on chain', [6110]],
            ['Execution layer triggerable withdrawals', [7002]],
            ['Increase the MAX_EFFECTIVE_BALANCE', [7251]],
            ['Move committee index outside Attestation', [7549]],
            ['Increase calldata cost', [7623]],
            ['General purpose execution layer requests', [7685]],
            ['Blob throughput increase', [7691]],
            ['Set Code for EOAs', [7702]]]],
          ['Other · 2개', [
            ['Add blob schedule to EL config files', [7840]],
            ['eth/69 - history expiry and simpler receipts · Pectra에서는 선택(MAY), 다음 업그레이드까지 지원 필수(MUST)', [7642]]]]
        ]
      },
      {
        v: 'Dencun', d: '2024-03-13', dl: 'mainnet activation', kind: 'fork', tag: '',
        links: [['EIP-7569 (Meta)', 'https://eips.ethereum.org/EIPS/eip-7569'], ['Roadmap', 'https://ethereum.org/roadmap/dencun/'], ['Geth v1.13.12', 'https://github.com/ethereum/go-ethereum/releases/tag/v1.13.12']],
        tags: [['major', '메인넷 활성화 완료'], ['', 'Deneb(CL) + Cancun(EL)']],
        facts: [['활성화', '2024-03-13 13:55:35 UTC'], ['epoch', '269,568'], ['Geth', 'v1.13.12 (2024-02-09)', 1], ['blob target·max', '3 · 6']],
        sum: 'Proto-danksharding(EIP-4844)으로 blob 트랜잭션 도입. Geth v1.13.12가 메인넷 Cancun 일정을 넣음. EIP 9개.',
        groups: [['Included · 9개', [
          ['Transient storage opcodes', [1153]],
          ['Beacon block root in the EVM', [4788]],
          ['Shard Blob Transactions', [4844]],
          ['MCOPY - Memory copying instruction', [5656]],
          ['SELFDESTRUCT only in same transaction', [6780]],
          ['Perpetually Valid Signed Voluntary Exits', [7044]],
          ['Increase Max Attestation Inclusion Slot', [7045]],
          ['Add Max Epoch Churn Limit', [7514]],
          ['BLOBBASEFEE opcode', [7516]]]]]
      }
    ]
  },
  {
    id: 'solana',
    name: 'Solana',
    client: 'Agave',
    repo: 'anza-xyz/agave',
    clientUrl: 'https://github.com/anza-xyz/agave/releases',
    sources: [
      ['Agave CHANGELOG (v4.5)', 'https://github.com/anza-xyz/agave/blob/v4.5/CHANGELOG.md'],
      ['Solana Upgrades', 'https://solana.com/upgrades'],
      ['Solana Status', 'https://status.solana.com/'],
      ['Solana Changelog', 'https://solana.com/changelog']
    ],
    status: 'status.solana.com 기준 2026-12-21 Mainnet Beta 클러스터와 RPC 노드 정상(All Systems Operational), 최근 15일 장애 보고 없음.',
    scope: '메인넷 권장 문구가 있는 릴리스(stable, Mainnet-beta 업그레이드 후보)와 최신 프리릴리스만 넣었습니다. alpha·beta, 그리고 "Testnet·Devnet 권장"만 적힌 v4.5.0-rc.0은 뺐습니다.',
    releases: [
      {
        v: 'v4.5.1', d: '2026-12-16', kind: 'pre', tag: 'v4.5.1', cmp: 'v4.5.0...v4.5.1',
        tags: [['pre', '프리릴리스'], ['', '메인넷 권장 문구 없음']],
        facts: [['GitHub 표시', 'Pre-release'], ['권장 범위', '노트에 없음']],
        sum: 'v4.5.0 이후 백포트 묶음. 슬롯당 entry 바이트 예산을 절반으로 줄이는 런타임 변경이 들어 있음. 아직 메인넷 채택 권장 대상이 아님.',
        groups: [['변경', [
          ['런타임: 슬롯당 entry 바이트 예산 절반으로 축소', [17424]],
          ['런타임 성능: 수정된 계정의 lt hash 계산 지연', [17373]],
          ['스냅샷: 매니페스트의 stakes 필드 더 이상 채우지 않음', [17367]],
          ['accounts-db: 쓰기 캐시 사용량 추적 정확도 개선', [17454]]]]]
      },
      {
        v: 'v4.5.0', d: '2026-12-08', kind: 'major', tag: 'v4.5.0', cmp: 'v4.5.0-rc.1...v4.5.0',
        tags: [['major', '안정 릴리스 · 4.5 첫 버전'], ['', 'GitHub Latest']],
        facts: [['권장 범위', '메인넷 일반 채택 권장 (general adoption)', 1], ['테스트넷·데브넷', '권장']],
        sum: '4.5 계열 첫 안정판. solana.com/upgrades는 2026년 12월 예정인 "Solana 2.0" 업그레이드의 지원 클라이언트를 Agave v4.5로 표기. 검증자 플래그와 CLI에 호환성이 깨지는 변경이 있음.',
        groups: [
          ['운영자 조치 필요 (Breaking)', [
            ['repair-shred-from-peer에 --pubkey 필수 (Alpenglow 전환 때문)', []],
            ['cargo-build-sbf·cargo-test-sbf가 릴리스에 더는 포함되지 않음, 별도 설치 필요', []],
            ['solana CLI가 v1 트랜잭션(txv1) 생성, 미지원 하드웨어 지갑은 동작 안 할 수 있음', []],
            ['program deploy가 임시 keypair를 기본 생성하지 않음', []],
            ['macOS x86-64, Windows 사전 빌드 바이너리 제공 중단', []]]],
          ['검증자 변경', [
            ['기본 전체 스냅샷 간격 200,000 슬롯', []],
            ['banking trace 제거, 기존 banking_trace 디렉터리 삭제 가능', []],
            ['폐기 예정 플래그: --vote-use-quic, --enable-banking-trace, --tpu-max-connections-per-peer, --require-tower', []],
            ['root 슬롯보다 100분 넘게 앞선 shred 거부 (turbine)', [17321]],
            ['feature-set 멀티시그 키 갱신', [17335]]]],
          ['RPC', [
            ['폐기 예정: getProgramAccounts, getLargestAccounts, getSupply, getTokenLargestAccounts, getTokenAccountsByOwner, getTokenAccountsByDelegate, /v0/circulating-supply', []],
            ['getAccountInfo, getMultipleAccounts를 --full-rpc-api 없이도 제공', []],
            ['getFeeForMessage가 메시지만으로 수수료 계산', []],
            ['블록 수익 공유가 켜지면 getBlock, getInflationReward에 블록 보상 별도 표기', []]]],
          ['Solana 2.0에 묶인 기능 (solana.com/upgrades)', [
            ['Reduced Rent 4~5단계: 바이트당 696 lamports, 기능 활성화 대기', []],
            ['CPI 비용 절감, SOL 디스인플레이션 가속, 패스키·RSA 검증 등은 개발 중', []]]]
        ]
      },
      {
        v: 'v4.5.0-rc.1', d: '2026-11-27', kind: 'rc', tag: 'v4.5.0-rc.1', cmp: 'v4.5.0-rc.0...v4.5.0-rc.1',
        tags: [['', '메인넷 업그레이드 후보']],
        facts: [['권장 범위', 'Mainnet-beta 20% 채택 권장', 1], ['테스트넷·데브넷', '권장']],
        sum: '4.5 메인넷 업그레이드 후보. 스테이크 기준 20%까지만 먼저 올리도록 안내된 버전.',
        groups: [['변경', [
          ['votor: 각 투표를 3회 재전송', [17098]],
          ['BLS 서명 검증: 압축 서명으로 검증자를 차단하지 않음', [17109]],
          ['AccessViolationHandler 수정', [17083]],
          ['vendored quinn 크레이트 갱신', [17132]]]]]
      },
      {
        v: 'v4.4.2', d: '2026-11-27', kind: 'patch', tag: 'v4.4.2', cmp: 'v4.4.1...v4.4.2',
        tags: [['', '패치']],
        facts: [['권장 범위', '메인넷 일반 채택 권장', 1]],
        sum: '4.4 계열 패치. RPC 엔드포인트 하나가 --full-rpc-api 필요로 바뀜.',
        groups: [['변경', [
          ['RPC: /v0/circulating-supply에 --full-rpc-api 필요 (Breaking)', [16999]],
          ['tpu-client-next: 쓰지 않는 TLS early data 끔', [17070]],
          ['vendored quinn 크레이트 갱신', [17131]]]]]
      },
      {
        v: 'v4.4.1', d: '2026-11-05', kind: 'patch', tag: 'v4.4.1', cmp: 'v4.4.0...v4.4.1',
        tags: [['', '패치'], ['', 'Solana 1.0 지원 클라이언트']],
        facts: [['권장 범위', '메인넷 일반 채택 권장', 1], ['테스트넷·데브넷', '권장']],
        sum: 'solana.com/upgrades가 2026년 11월 출시된 "Solana 1.0"의 지원 클라이언트로 표기한 버전. 그 묶음의 Account Data Direct Mapping은 메인넷 적용, sBPFv3 프로그램 의무화는 기능 활성화 대기.',
        groups: [
          ['변경', [['SVM: 계정 로딩 시 ProgramData 크기 하한 적용', [16775]]]],
          ['Solana 1.0에 묶인 기능 (solana.com/upgrades)', [
            ['Account Data Direct Mapping: 검증자가 계정 데이터를 복사하지 않음, 메인넷 적용', []],
            ['sBPFv3: 새 프로그램 배포는 sBPFv3만 허용, 기존 프로그램은 계속 동작, 활성화 대기', []]]]
        ]
      },
      {
        v: 'v4.4.0', d: '2026-10-28', kind: 'major', tag: 'v4.4.0', cmp: 'v4.4.0-rc.1...v4.4.0',
        tags: [['major', '안정 릴리스 · 4.4 첫 버전']],
        facts: [['권장 범위', '메인넷 일반 채택 권장', 1], ['테스트넷·데브넷', '권장']],
        sum: '4.4 계열 첫 안정판. 외부 스케줄러 인터페이스 버전이 올라가 연결된 스케줄러는 갱신이 필요함.',
        groups: [
          ['운영자 조치 필요 (Breaking)', [
            ['scheduler-bindings 버전 5, 외부 스케줄러 갱신 필요', []],
            ['--experimental-retransmit-xdp-* 플래그 제거, --xdp-interface 등으로 대체', []]]],
          ['변경', [
            ['투표 보상: 패딩된 vote state 인코딩으로 vote 계정 구성', [16386]],
            ['SIMD-550 기능 키 재지정', [16503]],
            ['Windows 사전 빌드 중단', [16469]],
            ['RPC: getTransaction, getSignatureStatuses에 minContextSlot 지원', []],
            ['CLI: vote-update-commission-bps, vote-update-commission-collector 추가', []]]]
        ]
      }
    ]
  },
  {
    id: 'aptos',
    name: 'Aptos',
    client: 'aptos-node',
    repo: 'aptos-labs/aptos-core',
    clientUrl: 'https://github.com/aptos-labs/aptos-core/releases?q=aptos-node',
    sources: [],
    scope: '제목에 [Mainnet]이 붙은 릴리스만 넣었습니다. 테스트넷용 -rc, CLI 릴리스는 뺐습니다. "비공개 핫픽스"는 소스가 공개되지 않은 릴리스이고, 며칠 뒤 같은 번호의 공개본에서 변경 내용이 드러납니다.',
    releases: [
      {
        v: 'v1.50.2-hotfix', d: '2026-12-16', kind: 'hot', tag: 'aptos-node-v1.50.2-hotfix',
        tags: [['hot', '비공개 핫픽스'], ['inf', '메인넷용 (추정)']],
        facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended']],
        sum: '소스 미공개, 바이너리·도커 이미지로 배포. 핫픽스 커밋 60d1bfb. 제목에 [Mainnet] 표기가 없지만 -rc가 아닌 태그이고 v1.50.2-hotfix-rc(12-14)가 먼저 나온 패턴이라 메인넷용으로 추정.',
        groups: []
      },
      {
        v: 'v1.50.1', d: '2026-11-13', kind: 'major', tag: 'aptos-node-v1.50.1', cmp: 'aptos-node-v1.49.8...aptos-node-v1.50.1',
        tags: [['major', '정기 릴리스'], ['', 'v1.49.8 → v1.50.1']],
        facts: [['Validator', 'YES', 1], ['Fullnode', 'YES', 1]],
        sum: 'v1.50 계열 첫 메인넷 릴리스. 핫 스테이트 스냅샷 동기화, 합의 안정성 수정, VM 가스·보안 강화 포함. 노드 운영과 관련된 항목만 추림.',
        groups: [
          ['핫 스테이트 · 상태 동기화', [
            ['핫 스테이트 스냅샷 제공·요청·빠른 동기화', [20365, 20480, 20640]],
            ['복원한 핫 스테이트 스냅샷 저장·활성화', [20486, 20479]],
            ['핫 스테이트 온체인 설정 추가, 샤드별 값 크기 상한', [20849, 20864]],
            ['블록 경계 단위로 체인 재생·백업·복원', [20757, 20774, 20812]]]],
          ['합의', [
            ['커밋 투표를 전체 LedgerInfo와 대조', [20335]],
            ['복구용 secret share 저장', [20469]],
            ['에포크 종료 블록을 종료 전에 커밋', [20350]],
            ['buffer manager 유입 backpressure 제거', [20738]],
            ['잘못된 자기 랜덤 share로 인한 크래시 수정', [20852]]]],
          ['Move VM · 가스', [
            ['BCS 역직렬화 값 노드 과금', [20433]],
            ['클로저 type tag 과금, type tag 캐시 크기 추적', [20581, 20683]],
            ['high-limit 초과분 가스 가격 과금', [20929]],
            ['참조 aliasing 강화', [20439]],
            ['온체인 최소 바이트코드 버전으로 모듈 배포 제한', [20721]],
            ['permissioned signer VM 로직 제거', [20203]]]],
          ['기능 플래그 · 프레임워크', [
            ['CHECK_FUNCTION_TYPE_ABILITIES 플래그로 함수 타입 ability 검사 제어', [20506]],
            ['eager 모듈 초기화 끄는 플래그 추가', [20635]],
            ['Ethereum DAA의 SIWE 필드 검증', [20589]],
            ['lazy 모듈 초기화 감사 지적사항 수정', [20516]]]],
          ['멤풀 · 기타', [
            ['잘못된 암호화 트랜잭션 제출 거부', [20762]],
            ['리소스 계정 재생성 수정', [20356]],
            ['trading-native(네이티브 주문장·담보) 모듈 개발 진행, 활성화 여부는 노트에 없음', [20821, 20855]]]]
        ]
      },
      {
        v: 'v1.49.8', d: '2026-11-04', kind: 'oss', tag: 'aptos-node-v1.49.8', cmp: 'aptos-node-v1.49.6...aptos-node-v1.49.8',
        tags: [['', '핫픽스 공개본']], facts: [],
        sum: 'v1.49.8-hotfix의 오픈소스 공개본.',
        groups: [['변경', [['합의: buffer manager 유입 backpressure 제거', [20871]], ['VM: 1.49.8 수정사항 반영', [20870]]]]]
      },
      {
        v: 'v1.49.8-hotfix', d: '2026-10-29', kind: 'hot', tag: 'aptos-node-v1.49.8-hotfix',
        tags: [['hot', '비공개 핫픽스']],
        facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended'], ['입출금', 'No impact']],
        sum: '소스 미공개. 핫픽스 커밋 771cd05. 내용은 이후 v1.49.8에서 공개됨.', groups: []
      },
      {
        v: 'v1.49.6', d: '2026-10-16', kind: 'oss', tag: 'aptos-node-v1.49.6', cmp: 'aptos-node-v1.49.5...aptos-node-v1.49.6',
        tags: [['', '핫픽스 공개본']], facts: [],
        sum: 'v1.49.6-hotfix의 오픈소스 공개본.', groups: [['변경', [['멤풀 수정', [20767]]]]]
      },
      {
        v: 'v1.49.6-hotfix', d: '2026-10-12', kind: 'hot', tag: 'aptos-node-v1.49.6-hotfix',
        tags: [['hot', '비공개 핫픽스']],
        facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended'], ['입출금', 'No impact']],
        sum: '소스 미공개. 내용은 이후 v1.49.6에서 공개됨(멤풀 수정).', groups: []
      },
      {
        v: 'v1.49.5', d: '2026-10-07', kind: 'patch', tag: 'aptos-node-v1.49.5', cmp: 'aptos-node-v1.49.4...aptos-node-v1.49.5',
        tags: [['', '패치']], facts: [],
        sum: 'DKG(분산 키 생성) 재시도 버그 수정.', groups: [['변경', [['Chunky DKG transcript 가져오기 재시도 수정', [20708]]]]]
      },
      {
        v: 'v1.49.4', d: '2026-10-07', kind: 'patch', tag: 'aptos-node-v1.49.4', cmp: 'aptos-node-v1.49.2...aptos-node-v1.49.4',
        tags: [['', '패치']], facts: [],
        sum: 'DKG 관련 수정 2건. v1.49.5와 같은 날 게시.',
        groups: [['변경', [['Chunky DKG의 validator set 변경 처리 수정', [20694]], ['재시작 시 현재 에포크 DKG 상태 복구', [20701]]]]]
      },
      {
        v: 'v1.49.2', d: '2026-10-06', kind: 'oss', tag: 'aptos-node-v1.49.2', cmp: 'aptos-node-v1.49.1...aptos-node-v1.49.2',
        tags: [['', '핫픽스 공개본']], facts: [],
        sum: 'v1.49.2-hotfix의 오픈소스 공개본.', groups: [['변경', [['VM: type tag 캐시 크기 추적', [20687]]]]]
      },
      {
        v: 'v1.49.2-hotfix', d: '2026-10-02', kind: 'hot', tag: 'aptos-node-v1.49.2-hotfix',
        tags: [['hot', '비공개 핫픽스']],
        facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended'], ['입출금', 'No impact']],
        sum: '소스 미공개. 핫픽스 커밋 9769b10. 내용은 이후 v1.49.2에서 공개됨.', groups: []
      },
      {
        v: 'v1.49.1', d: '2026-09-23', kind: 'major', tag: 'aptos-node-v1.49.1',
        tags: [['major', '정기 릴리스'], ['', 'v1.48.6 → v1.49.1']],
        facts: [['업그레이드 대상', '노트에 표시 없음']],
        sum: 'v1.49 계열 첫 메인넷 릴리스이자 v1.49.1-hotfix의 공개본. 가스 스케줄 v49, Block-STM v2 기본 활성화, 암호화 트랜잭션 관련 합의 변경 포함.',
        groups: [
          ['실행 · 가스', [['가스 스케줄 버전 v49', [20050]], ['Block-STM v2 기본 활성화', [20116]], ['핫 스테이트 승격의 비결정성 수정', [20057]], ['가스 환불을 APT FA(MintRef)로 지급', [20132]]]],
          ['합의', [['암호화 라운드와 합의 라운드 분리', [20065]], ['재시도 가능한 암호화 트랜잭션을 실행에서 제외', [20115]], ['ProposalMsg 수신 단계에서 opt block 거부', [20161]]]],
          ['프레임워크 · VM', [['federated JWK 한도 상향', [20105]], ['AIP-133 함수 리플렉션 강화', [20147]], ['permissioned signer 프레임워크에서 제거', [20198]], ['multisig script 기능 플래그 복원', [20142]], ['std::result::Result 공개', [20150]]]],
          ['스토리지', [['DB 병렬 오픈', [20036]], ['핫 스테이트 스냅샷 읽기 API 추가', [20092]]]]
        ]
      }
    ]
  }
];
