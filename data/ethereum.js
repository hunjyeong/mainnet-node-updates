// Ethereum 업그레이드 데이터. 필드 설명은 ../data.js 맨 위 주석에 있다.
const ETHEREUM = {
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
      live: 'Live on mainnet since Dec 3, 2025.',
      at: [['Block', '23,935,694'], ['Epoch', '411,392'], ['Slot', '13,164,544']],
      facts: [['Activation', '2025-12-03 21:49:11 UTC'], ['Deployment', 'Holešky 2025-10-01 → Sepolia 2025-10-14 → Hoodi 2025-10-28 → Mainnet 2025-12-03'], ['Fork ID', '0x5167e2a6'], ['Geth', 'v1.16.7 (2025-11-04)', 1], ['Warning', 'Do not use v1.16.6 (missing security fix)']],
      sum: '이더리움의 확장성과 사용자 경험을 크게 개선한 업그레이드. 헤드라이너 PeerDAS(EIP-7594)로 각 노드가 blob 데이터의 일부만 저장하면서도 전체 데이터의 가용성을 검증할 수 있어, 레이어 2가 쓰는 데이터 용량을 늘릴 수 있음.\n\n트랜잭션당 가스 상한, 기본 가스 한도 60M, BPO 포크 메커니즘 도입. Geth v1.16.7이 메인넷 Fusaka와 BPO1·BPO2 일정을 함께 넣었고, 노트에 "v1.16.6은 쓰지 말고 v1.16.7을 쓰라"고 명시.',
      groups: [
        ['EIPs', [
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
            '패스키와 스마트폰 보안 칩이 쓰는 secp256r1(P-256) 서명을 검증하는 프리컴파일', 'EL']], 'Included 13']
      ]
    },
    {
      v: 'Pectra', title: 'Pectra Upgrade', d: '2025-05-07', dl: 'mainnet activation', kind: 'fork', tag: '', factsTop: true,
      links: [['Forkcast', 'https://forkcast.org/upgrade/pectra/'], ['EIP-7600 (Meta)', 'https://eips.ethereum.org/EIPS/eip-7600'], ['Geth v1.15.9', 'https://github.com/ethereum/go-ethereum/releases/tag/v1.15.9']],
      tags: [['major', '메인넷 활성화 완료'], ['', 'Prague(EL) + Electra(CL)']],
      live: 'Live on mainnet since May 7, 2025.',
      at: [['Block', '22,431,084'], ['Epoch', '364,032'], ['Slot', '11,649,024']],
      facts: [['Activation', '2025-05-07 10:05:11 UTC'], ['Deployment', 'Holešky 2025-02-24 → Sepolia 2025-03-05 → Hoodi 2025-03-26 → Mainnet 2025-05-07'], ['Fork ID', '0xc376cf8b'], ['Geth', 'v1.15.9 (2025-04-21) or later', 1], ['Blob target · max', '6 · 9 (EIP-7691)']],
      sum: '계정 추상화, 검증자 운영 개선, blob 확장을 도입한 업그레이드. 일반 계정(EOA)이 스마트 컨트랙트 기능을 쓸 수 있고(EIP-7702), 검증자의 최대 유효 잔고가 2,048 ETH로 늘고(EIP-7251) 입금과 출금 처리가 개선됨(EIP-6110, EIP-7002). 레이어 2 데이터용 blob은 블록당 목표 3개에서 6개, 최대 6개에서 9개로 늘어남(EIP-7691).\n\nGeth v1.15.9가 메인넷 Prague 일정을 넣었고, v1.15.10도 Pectra 추종에 적합하다고 명시. v1.15.11은 Pectra 추종에 필수 아님.',
      groups: [
        ['EIPs', [
          ['Precompile for BLS12-381 curve operations', [2537],
            'BLS12-381 곡선 연산과 BLS 서명 검증을 효율적으로 처리하는 프리컴파일', 'EL'],
          ['Serve historical block hashes from state', [2935],
            '최근 8,191개 블록 해시를 시스템 컨트랙트 저장소에 보관', 'EL'],
          ['Supply validator deposits on chain', [6110],
            '검증자 입금 목록을 실행 블록에 직접 포함해 합의 레이어의 입금 투표를 없앰', 'EL'],
          ['Execution layer triggerable withdrawals', [7002],
            '출금 자격 증명(0x01) 소유자가 검증자 키 없이 실행 레이어에서 출금과 검증자 종료를 요청', 'EL'],
          ['Increase the MAX_EFFECTIVE_BALANCE', [7251],
            '검증자 최대 유효 잔고를 32 ETH에서 2,048 ETH로 상향하고 최소 스테이킹 32 ETH는 유지', 'CL'],
          ['Move committee index outside Attestation', [7549],
            '서명 대상 메시지에서 위원회 인덱스를 빼 같은 내용의 합의 투표를 묶어 집계', 'CL'],
          ['Increase calldata cost', [7623],
            '데이터 위주 트랜잭션의 calldata 비용을 바이트당 4/16에서 10/40 gas로 올려 최대 블록 크기를 축소', 'EL'],
          ['eth/69 - history expiry and simpler receipts', [7642],
            '노드가 보유한 블록 범위를 알리고, P2P 메시지에서 총 난이도와 영수증의 Bloom 필드를 제거. Pectra에서는 선택(MAY), 다음 업그레이드까지 지원 필수(MUST)', 'EL'],
          ['General purpose execution layer requests', [7685],
            '컨트랙트가 만든 요청을 실행 레이어에서 합의 레이어로 전달하는 공통 형식', 'EL'],
          ['Blob throughput increase', [7691],
            '블록당 blob 목표를 3개에서 6개, 최대를 6개에서 9개로 상향', 'EL'],
          ['Set Code for EOAs', [7702],
            'EOA가 기존 스마트 컨트랙트 코드에 실행을 위임하도록 설정하는 트랜잭션 유형', 'EL'],
          ['Add blob schedule to EL config files', [7840],
            '포크별 blob 목표·최대 개수와 수수료 조정 계수를 실행 클라이언트 설정 파일에 추가', 'EL']], 'Included 12']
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
};
