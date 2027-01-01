// Ethereum 업그레이드 데이터. 필드 설명은 ../data.js 맨 위 주석에 있다.
const ETHEREUM = {
  id: 'ethereum',
  name: 'Ethereum',
  repo: 'ethereum/go-ethereum',
  specs: [
    ['ethereum/execution-specs', 'https://github.com/ethereum/execution-specs/tree/forks/bogota/src/ethereum/forks'],
    ['ethereum/consensus-specs', 'https://github.com/ethereum/consensus-specs/tree/master/specs']
  ],
  refs: 'eip',
  refUrls: { 8562: 'https://forkcast.org/eips/8562/' },
  sources: [
    ['Roadmap', 'https://ethereum.org/roadmap/'],
    ['Forkcast', 'https://forkcast.org/upgrades/'],
    ['Ethereum forks', 'https://ethereum.org/ethereum-forks/'],
    ['All EIPs', 'https://eips.ethereum.org/all']
  ],
  status: [
    '최신 Geth v1.17.12 (2026-12-23), Glamsterdam mainnet 일정 포함',
    'Attester slashing 임시 중단(EIP-8560)은 Glamsterdam보다 먼저 2027-01-07 06:27:35 UTC에 mainnet 적용 예정. Node 운영자는 그 전에 consensus client 업데이트 필요',
    '0x00 validator는 Izar 전에 0x01로 전환 필요. Izar에서 전환 기능이 제거되고, 남은 0x00 validator는 종료되며 ETH가 묶일 예정',
    'Hegotá는 2026-12-29에 Heze와 Bogotá로 나뉨. 순서는 Heze → Izar → Bogotá',
    'Forkcast 목표 시점: Heze와 Izar 2027년 1분기, Bogotá 2분기. 모두 미확정'
  ],
  releases: [
    {
      v: 'Bogotá', title: 'Bogotá Upgrade', names: 'Bogotá (EL) + TBD (CL)', d: 'Q2 2027', dl: 'planning', kind: 'plan', tag: '', factsTop: true,
      tags: [['up', '계획 단계'], ['', 'Bogotá(EL) + CL 이름 미정']],
      facts: [['Mainnet (planned)', 'TBD (forkcast target: Q2 2027)'], ['Deployment', 'TBD (no testnet dates set)'], ['Fork ID', 'TBD'], ['Geth', 'TBD (no release schedules it)', 1]],
      sum: 'Izar 다음 upgrade. Headliner는 transaction 검증 방식을 contract로 정할 수 있게 하는 Frame Transaction(EIP-8141). 2026-12-29 개발자 회의(ACDE 252)에서 Hegotá가 Heze와 Bogotá로 나뉘면서 execution layer EIP가 이쪽으로 옮겨짐. Consensus layer 쪽 이름은 아직 정해지지 않음.\n\n같은 회의에서 SELFDESTRUCT 비활성화(EIP-4758)는 제외됨. 아래 상태는 2027-01-01 forkcast 기준이고, Considered 단계인 EIP는 없음. ethereum.org와 Meta EIP-8081은 아직 나뉘기 전의 Hegotá로 표기하며, ethereum.org의 Hegotá 예상 시점은 2027년 2분기.',
      groups: [
        ['EIPs', [
          ['Code-Controlled EOA Delegation', [7851],
            'EIP-7702로 위임한 EOA가 코드로 위임 대상을 바꾸고 기존 ECDSA 키의 권한을 영구히 끌 수 있게 함', 'EL', {
              problem: 'EIP-7702로 EOA를 smart contract 지갑으로 써도 기존 ECDSA 키가 모든 권한을 계속 가짐. 키가 유출되거나 양자 컴퓨터로 깨지면 계정을 빼앗길 수 있음.',
              fix: '지갑 코드가 위임 대상을 직접 바꾸는 SETSELFDELEGATE opcode를 추가. 실행하면 위임 표시가 0xef0101로 바뀌고, 기존 키로는 transaction과 위임 서명을 할 수 없게 됨.',
              pros: '주소와 자산을 옮기지 않고 기존 키의 권한을 없앨 수 있음. 이후에도 지갑 코드로 위임 대상을 바꿀 수 있음.',
              cons: '되돌릴 수 없음. 코드가 없는 주소 등 잘못된 대상을 지정하면 계정을 영구히 쓸 수 없음. ERC-20 permit처럼 contract가 직접 확인하는 서명은 기존 키로도 계속 통과될 수 있음.'
            }],
          ['Frame Transaction', [8141],
            'Transaction을 여러 frame으로 나눠 검증, 실행, gas 지불 방식을 contract로 정할 수 있는 새 transaction 유형', 'EL', {
              problem: 'Transaction 인증 방식이 ECDSA 서명으로 고정돼 있음. 키 교체, 다른 서명 방식, gas 대납을 프로토콜에서 직접 지원하지 않음.',
              fix: 'Transaction을 여러 frame으로 나누는 새 유형을 추가. 검증, gas 지불 승인, 실행을 각각 contract 호출로 처리.',
              pros: 'Post-quantum 서명으로 옮길 수 있고, 키 교체와 여러 호출의 일괄 처리가 가능해짐. 중앙화된 relayer 없이 gas를 대신 내줄 수 있음.',
              cons: '검증 코드를 자유롭게 정할 수 있어 mempool에 새로운 DoS 위험이 생기며, 전파 규칙으로 이를 제한. ORIGIN과 GASPRICE의 의미가 달라지고, 지갑은 frame마다 실행 gas와 state gas를 따로 추정해야 함.'
            }],
          ['Account Code Restricted ecRecover', [8151],
            '복구한 주소의 코드가 비어 있거나 EIP-7702 위임 표시일 때만 ecRecover가 주소를 반환', 'EL', {
              problem: '계정을 post-quantum 방식으로 옮겨도 ecRecover는 계정 상태를 보지 않음. ERC-20 permit처럼 ecRecover를 쓰는 contract에서는 기존 ECDSA 키의 서명이 계속 통과됨.',
              fix: 'ecRecover가 복구한 주소의 코드를 확인. 코드가 비어 있거나 EIP-7702 위임 표시일 때만 주소를 반환하고, 그 외에는 빈 값을 반환.',
              pros: '수정할 수 없는 기존 contract도 자동으로 보호됨.',
              cons: '처음 접근하는 주소는 비용이 3,000에서 5,900 gas로 올라, gas를 3,000으로 고정한 호출은 실패할 수 있음. Contract가 자체 코드로 하는 ECDSA 검증은 막지 못함. ecRecover가 state와 무관하다고 가정한 L2 fault proof는 수정이 필요할 수 있음.'
            }],
          ['Reserve EXTENSION (0xae) opcode', [8163],
            '0xae를 이더리움 L1에서 쓰지 않는 opcode로 예약해 다른 EVM 체인이 확장 opcode용으로 쓰게 함', 'EL', {
              problem: '다른 EVM chain이 자체 opcode를 추가하면, 나중에 이더리움이 같은 번호를 다른 기능에 쓸 때 충돌할 수 있음.',
              fix: '0xae를 이더리움 L1에서 앞으로도 쓰지 않을 확장용 opcode(EXTENSION)로 예약.',
              pros: '다른 chain이 충돌 걱정 없이 0xae로 기능을 확장할 수 있음. L1 client는 바꿀 것이 없음.',
              cons: 'L1에서 쓸 수 있는 opcode 하나가 영구히 줄어듦. 0xae 뒤의 형식은 정하지 않아 chain끼리 따로 조율해야 함.'
            }]], 'Scheduled 4'],
        ['', [
          ['Replace cumulative receipt fields', [8116],
            'Receipt의 누적 gas 사용량을 transaction별 gas 사용량으로 교체', 'EL', {
              problem: 'Receipt에는 block 안에서 누적된 gas 사용량만 들어 있음. Transaction 하나의 사용량을 검증하려면 앞 receipt도 필요하고, receipt를 병렬로 만들기도 어려움.',
              fix: 'Receipt에 transaction별 gas 사용량을 기록. RPC의 logIndex도 block 전체가 아닌 receipt 안의 순서로 바꿈.',
              pros: 'Receipt 하나만으로 gas 사용량을 검증할 수 있고, 병렬 처리도 쉬워짐.',
              cons: 'cumulativeGasUsed나 block 단위 logIndex를 쓰는 앱은 수정해야 함.'
            }],
          ['SLH-DSA protocol verifiers for proof frames', [8562],
            'Frame Transaction의 증명 frame에서 post-quantum 서명 SLH-DSA를 검증하는 기능 추가', 'EL', {
              problem: '규제를 받는 기관은 NIST 표준을 지원하는 보안 장비에 키를 보관해야 하는데, EIP-8141이 직접 검증하는 post-quantum 서명(leanSPHINCS)은 NIST 표준이 아님. NIST 표준인 SLH-DSA를 contract로 검증하면 가장 작은 유형도 약 800,000 gas가 듦.',
              fix: 'Frame Transaction의 증명 frame에서 SLH-DSA-SHAKE-256s와 256f 서명을 client가 직접 검증. 비용은 각각 215,700 gas와 447,500 gas.',
              pros: '이미 FIPS 205를 지원하는 보안 장비와 키 관리 서비스로 transaction을 승인할 수 있음. Hash 기반 서명이라 새로운 암호학적 가정도 추가되지 않음.',
              cons: '서명이 29,792바이트와 49,856바이트로 큼. 검증 비용이 EIP-8141의 public mempool 한도(100,000 gas)를 넘어, 한도가 오르기 전에는 public mempool로 전파할 수 없음. EIP 문서가 아직 정식 등록되지 않은 초안임.'
            }]], 'Proposed 2']
      ]
    },
    {
      v: 'Izar', title: 'Izar Upgrade', names: 'Izar (CL)', d: 'Q1 2027', dl: 'planning', kind: 'plan', tag: '', factsTop: true,
      tags: [['up', '계획 단계'], ['', 'Izar(CL)']],
      facts: [['Mainnet (planned)', 'TBD (forkcast target: Q1 2027)'], ['Deployment', 'TBD (no testnet dates set)'], ['Fork ID', 'TBD'], ['Geth', 'TBD (no release schedules it)', 1]],
      sum: 'Heze 다음 upgrade. Validator 서명을 BLS에서 post-quantum 서명으로 바꿈. Headliner는 PQ-Orbit(EIP-8558)으로, 서명 합산 기술이 준비될 때까지 쓰는 중간 단계.\n\nHeze에서 post-quantum 키를 등록하지 않은 validator는 Izar 활성화 시점에 종료됨. 0x00 자격 증명을 쓰는 validator는 키를 등록할 수 없어, 그 전에 0x01로 전환하지 않으면 종료된 뒤 ETH를 출금할 수 없게 될 예정(EF blog, 2026-12-31). 2026-12-29 개발자 회의(ACDE 252)에서 가장 빠른 일정으로 1월 말~2월 초가 제시됐지만 확정되지 않음. 아래 상태는 2027-01-01 forkcast 기준.',
      groups: [
        ['EIPs', [
          ['Post-Quantum Orbit Consensus', [8558],
            'Epoch마다 투표하는 validator 수를 제한해 post-quantum 서명(XMSS)을 합산하지 않고 block에 직접 담음', 'CL', {
              problem: 'Validator가 쓰는 BLS 서명은 양자 컴퓨터에 안전하지 않음. 대체할 XMSS 서명은 1,894바이트이고 자체적으로 합산할 수 없어, 수십만 validator의 서명을 매 epoch block에 담을 수 없음. 합산용 STARK 증명 시스템은 아직 준비되지 않음.',
              fix: 'Epoch마다 유효 잔고가 큰 validator 최대 6,144개(core)와 나머지 중 무작위로 뽑은 최대 2,048개(orbit)만 투표하고, block이 서명을 직접 담음. Finality와 fork choice는 core의 투표만 계산. 최대 유효 잔고는 8,192 ETH까지 올릴 수 있음. 수치는 잠정값.',
              pros: '증명 합산 기술을 기다리지 않고 post-quantum 서명으로 전환할 수 있음. 최소 32 ETH는 그대로이고, 활성 validator는 모두 block을 제안할 수 있음. Core 밖 validator의 투표 보상도 기대값은 같음.',
              cons: 'Finality를 뒷받침하는 stake가 줄고 큰 운영자의 비중이 커짐. Core 밖 validator는 보상 변동이 커짐. Fork 전에 EIP-8483으로 키를 등록하지 않은 validator는 종료되고, 0x00 validator는 자금이 묶임. 합산 기술이 준비되면 교체할 임시 설계임.'
            }]], 'Scheduled 1']
      ]
    },
    {
      v: 'Heze', title: 'Heze Upgrade', names: 'Heze (CL) + TBD (EL)', d: 'Q1 2027', dl: 'planning', kind: 'plan', tag: '', factsTop: true,
      tags: [['up', '계획 단계'], ['', 'Heze(CL) + EL 이름 미정']],
      facts: [['Mainnet (planned)', 'TBD (forkcast target: Q1 2027)'], ['Deployment', 'TBD (no testnet dates set)'], ['Fork ID', 'TBD'], ['Geth', 'TBD (no release schedules it)', 1]],
      sum: 'Glamsterdam 다음 upgrade로, 이전 이름은 Hegotá. Validator가 post-quantum 키를 미리 등록할 수 있게 함(EIP-8483). 2026-12-29 개발자 회의(ACDE 252)에서 Hegotá가 Heze와 Bogotá로 나뉘고 그 사이에 Izar가 들어감. 키 등록에 필요한 작은 execution layer upgrade가 함께 적용되며 이름은 아직 정해지지 않음.\n\n같은 회의에서 mainnet 날짜로 2027-01-27이 잠정 제시됐지만 확정되지 않음. 아래 상태는 2027-01-01 forkcast 기준. ethereum.org와 Meta EIP-8081은 아직 나뉘기 전의 Hegotá로 표기.',
      groups: [
        ['EIPs', [
          ['Remove deposit and eth1data fields', [8015],
            'EIP-6110 전환 이후 쓰지 않는 예전 입금·Eth1 데이터 필드를 beacon block과 상태에서 제거', 'CL', {
              problem: 'Pectra의 EIP-6110 이후 쓰지 않는 예전 입금 필드와 Eth1 데이터 필드가 beacon block과 state에 남아 있음.',
              fix: '이 필드들과 Eth1 투표 절차를 제거.',
              pros: 'Block 검증과 client 코드가 단순해짐. ProgressiveContainer 덕분에 다른 필드의 Merkle 증명 위치는 바뀌지 않음.',
              cons: '과거 block과 state는 예전 구조를 유지하므로 client가 두 구조를 모두 처리해야 함.'
            }],
          ['Disallow new 0x00 validators', [8365],
            '0x00 출금 자격 증명으로 새 validator를 만드는 입금을 처리하지 않음. 기존 0x00 validator는 Heze에서는 영향 없음', 'CL', {
              problem: 'BLS 자격 증명(0x00)을 쓰는 validator는 2026년 8월 기준 약 9,200개로 줄었지만, 2026년에도 58개가 새로 생김. 이들은 execution layer에서 종료를 요청할 수 없고, 키를 잃으면 자금을 찾을 수 없음.',
              fix: '0x00 자격 증명으로 새 validator를 만드는 입금을 처리하지 않음. 기존 0x00 validator와 0x01로의 전환은 그대로 유지.',
              pros: '0x00 validator가 더 늘지 않아, 이후 이 유형을 완전히 정리하기 쉬워짐.',
              cons: '처리되지 않은 입금의 ETH는 되찾을 수 없음. 활성화 시점에 대기 중이던 입금도 해당됨. 기존 0x00 validator 문제는 해결하지 않으며, 이들은 Izar에서 종료되고 ETH가 묶일 예정.'
            }],
          ['Post-Quantum Material Registration', [8483],
            'Validator와 빌더의 실행 주소가 post-quantum 공개키 등의 자료를 미리 등록하는 요청 유형과 contract 추가', 'CL', {
              problem: 'Validator와 빌더가 쓰는 BLS 서명은 양자 컴퓨터에 안전하지 않음. BLS가 깨진 뒤에는 새 키를 알리는 메시지도 믿을 수 없어, 그 전에 키를 등록해야 함.',
              fix: 'Execution 주소가 post-quantum 공개키(leanXMSS)를 미리 등록하는 요청 유형과 contract를 추가. Validator는 80바이트, 빌더는 40바이트를 등록하고, 키를 실제로 가졌다는 증명이 필요함.',
              pros: '실제 전환보다 훨씬 앞서 키를 등록할 수 있음. 이후 전환 fork의 설계는 정해 두지 않아 선택지가 남음.',
              cons: '등록한 키의 사용 방법은 이후 fork에서 정해야 함. 0x00 validator는 먼저 자격 증명을 바꿔야 등록할 수 있음. 등록 수수료가 없어, 대량의 spam 요청으로 정상 등록이 늦어질 수 있음. Consensus layer가 무시한 요청에 쓴 gas는 돌려받지 못함.'
            }]], 'Scheduled 3']
      ]
    },
    {
      v: 'Glamsterdam', title: 'Glamsterdam Upgrade', names: 'Gloas (CL) + Amsterdam (EL)', d: '2027-01-26', dl: 'mainnet target', kind: 'up', tag: '', factsTop: true,
      tags: [['up', '예정 · testnet 단계'], ['', 'Amsterdam(EL) + Gloas(CL)']],
      at: [['Block', 'TBD'], ['Epoch', '505,600'], ['Slot', '16,179,200']],
      facts: [['Mainnet (planned)', '2027-01-26 14:40:23 UTC'], ['Deployment', 'Sepolia 2026-10-06 → Hoodi 2026-12-15 → Mainnet 2027-01-26 (planned)'], ['Fork ID', '0xb58019c7'], ['Geth', 'v1.17.12 (2026-12-23)', 1]],
      sum: 'Block 생성과 검증 방식을 바꿔 이더리움 L1의 처리량을 늘리는 upgrade. headliner는 block 제안자와 빌더의 분리를 프로토콜에 넣는 ePBS(EIP-7732)와, block이 접근한 상태를 기록해 병렬 처리를 가능하게 하는 Block-Level Access Lists(EIP-7928).\n\nMainnet epoch 505,600은 consensus layer 스펙 v1.7.0의 mainnet 설정에 들어 있고 forkcast도 1월 26일로 표기. 다만 Meta EIP-7773은 mainnet 칸이 비어 있고, ethereum.org는 "Date not yet confirmed"로 표기. forkcast 안내: 새 주소로 가는 첫 전송은 EIP-2780에 따라 204,600 gas, contract 작성자는 EIP-8037/8038 영향 확인 필요.',
      groups: [
        ['EIPs', [
          ['Resource-Based Intrinsic Transaction Gas', [2780],
            'Transaction 기본 비용 21,000 gas를 실제 쓰는 자원별 항목으로 분해. 기존 계정으로의 단순 전송은 21,000 유지, 새 계정을 만들면 추가 비용', 'EL', {
              problem: '모든 transaction이 하는 일과 관계없이 기본 비용 21,000 gas를 냄. 새 계정을 만들어 state를 영구히 늘리는 전송도 단순 전송과 같은 비용임.',
              fix: '기본 비용을 서명 복구, 계정 접근, 잔액 기록, state 생성 등 항목별로 나눔. State에 따라 달라지는 비용은 block 포함 여부를 정할 때가 아니라 실행 단계에서 부과.',
              pros: '비용이 실제 쓰는 자원에 맞춰짐. 다른 EIP가 항목별 가격을 바꾸면 기본 비용에도 자동으로 반영됨. 기존 계정으로의 단순 전송은 21,000 gas를 유지.',
              cons: 'Forkcast 기준으로 새 주소로의 첫 전송은 약 204,600 gas로 일반 전송의 약 10배. 이때 gas가 부족하면 수수료만 내고 전송은 실패함. 기본 비용을 21,000으로 가정한 지갑과 도구는 수정해야 함.'
            }],
          ['SSZ ProgressiveContainer', [7495],
            '필드가 추가되거나 빠져도 각 필드의 Merkle tree 위치가 바뀌지 않는 SSZ 컨테이너 타입', 'CL', {
              problem: 'SSZ 컨테이너는 필드 수가 2의 거듭제곱을 넘거나 필드가 바뀌면 Merkle tree 모양이 달라짐. 이때 관련 없는 필드를 검증하던 contract나 기기도 수정해야 함.',
              fix: '필드가 추가되거나 빠져도 각 필드의 위치(gindex)가 고정되는 ProgressiveContainer 타입을 정의. 어떤 필드가 있는지는 active_fields로 표시.',
              pros: 'Upgrade로 다른 필드가 바뀌어도 기존 증명 검증 코드를 계속 쓸 수 있음. 빠진 필드는 직렬화할 때 공간을 차지하지 않음.',
              cons: '없어진 필드를 포함해 컨테이너당 필드는 최대 256개. 비활성 위치에 대한 증명도 0 값으로 검증을 통과할 수 있음.'
            }],
          ['Forward Compatible Consensus Data Structures', [7688],
            'Consensus layer 데이터 구조에 EIP-7495와 EIP-7916의 타입을 적용. Merkleization 방식만 바뀌고 직렬화는 그대로', 'CL', {
              problem: 'Hard fork로 consensus layer 데이터 구조가 바뀔 때마다 Merkle 증명 위치가 달라져, staking pool contract나 하드웨어 지갑 등의 검증 코드도 수정해야 함.',
              fix: 'Consensus layer 데이터 구조를 ProgressiveContainer(EIP-7495)와 ProgressiveList(EIP-7916)로 전환. 직렬화 형식은 그대로 유지.',
              pros: '검증하는 기능 자체가 바뀌지 않으면 이후 hard fork에도 검증 코드를 고칠 필요가 없음. 리스트 최대 길이도 증명을 깨지 않고 조정할 수 있음.',
              cons: '적용 시점에는 기존 검증 코드를 한 번 수정해야 하고, 이전 데이터를 검증하려면 예전 방식도 계속 지원해야 함. Hash 부담 때문에 Validator 구조는 전환하지 않음.'
            }],
          ['ETH Transfers Emit a Log', [7708],
            '모든 ETH 전송이 로그를 남기게 함', 'EL', {
              problem: 'ERC-20 전송은 로그로 추적할 수 있지만 ETH 전송은 로그가 남지 않음. 이 때문에 smart contract 지갑에서 보낸 입금을 거래소가 인식하지 못하거나 늦게 처리하는 문제가 있음.',
              fix: 'Transaction, CALL, SELFDESTRUCT로 ETH가 전송될 때마다 ERC-20 전송과 호환되는 형식의 로그를 자동으로 남김.',
              pros: '지갑, 거래소, explorer가 모든 ETH 전송을 한 가지 방식으로 추적할 수 있음.',
              cons: '평균 로그 수가 다소 늘어남. 수수료 지급, base fee 소각, validator 출금은 로그 대상이 아님.'
            }],
          ['Enshrined Proposer-Builder Separation', [7732],
            'Block 제안자와 빌더의 분리를 프로토콜에 넣고, 합의 검증과 실행 검증을 분리', 'CL', {
              problem: '대부분의 block 제안자가 execution payload 제작을 외부 빌더에게 맡기는데, 이 거래에 신뢰가 필요한 중개자가 있어야 함. Validator는 slot의 첫 1/3 안에 합의, 실행, blob 검증을 모두 끝내야 함.',
              fix: '빌더를 프로토콜에 등록하고, 제안자는 빌더가 서명한 입찰만 block에 넣음. 빌더는 이후 payload를 공개하고, 위원회(PTC)가 제때 공개됐는지 투표함. 실행 검증은 다음 block 검증 때까지 미룸.',
              pros: '신뢰하는 중개자 없이 제안자는 대금을, 빌더는 payload 포함을 보장받음. Forkcast는 데이터 전파와 실행에 쓸 수 있는 시간이 약 2초에서 약 9초로 늘어난다고 설명.',
              cons: '빌더가 유리할 때만 payload를 공개하지 않는 선택(free option)을 할 수 있어, 실행 내용이 빠진 slot이 생길 수 있음. 전체 stake의 20%를 넘게 가진 공모 세력이 연속된 block을 맡으면 payload를 reorg하면서 빌더에게 대금을 물릴 수 있음.'
            }],
          ['Block Gas Accounting without Refunds', [7778],
            'Gas 환불을 block gas 한도 계산에서 빼지 않음. 사용자가 받는 환불은 그대로', 'EL', {
              problem: 'Storage를 비우면 받는 gas 환불이 block의 gas 사용량에서도 빠져, 실제 연산량이 한도를 넘을 수 있음. 예를 들어 block 20,878,522는 28.5M gas로 기록됐지만 환불 전 사용량은 32.51M이었음.',
              fix: 'Block gas 한도를 계산할 때는 환불 전 gas를 사용. 사용자가 받는 환불은 그대로 유지.',
              pros: '환불을 이용해 block 한도를 넘기는 DoS를 막고, block 처리 시간을 예측하기 쉬워짐.',
              cons: '하위 호환되지 않는 변경임. Block을 만드는 쪽은 새 계산 방식에 맞게 transaction 선택 방식을 바꿔야 함.'
            }],
          ['SLOTNUM Opcode', [7843],
            '현재 block의 slot 번호를 반환하는 opcode', 'EL', {
              problem: 'Contract가 현재 slot 번호를 알려면 timestamp로 계산하거나 beacon block root로 증명해야 함. 앞의 방법은 slot 길이가 바뀌면 깨지고, 뒤의 방법은 gas가 많이 듦.',
              fix: '현재 slot 번호를 반환하는 SLOTNUM opcode(0x4b)를 추가. 값은 consensus layer가 계산해 block header에 넣음.',
              pros: 'Contract에 slot 길이를 고정해 둘 필요가 없어, 나중에 slot 길이를 바꾸기 쉬워짐.',
              cons: 'EIP에 명시된 한계 없음.'
            }],
          ['SSZ ProgressiveList', [7916],
            '짧은 리스트의 해시 횟수를 줄이고 최대 길이 제한이 없는 SSZ 리스트 타입', 'CL', {
              problem: 'SSZ 리스트는 최대 길이를 미리 정해야 함. 짧은 리스트도 불필요한 hash 계산이 많고, 최대 길이를 바꾸면 Merkle 증명 위치가 달라져 검증 코드가 깨짐.',
              fix: '실제 길이에 맞춰 tree가 점점 커지는 ProgressiveList와 ProgressiveBitlist 타입을 정의.',
              pros: '짧은 리스트의 hash 계산이 줄고, 길이가 달라져도 각 항목의 증명 위치가 그대로임.',
              cons: '뒤쪽 항목은 증명 크기가 커질 수 있음. 최대 길이가 타입에 없어 구현체가 상황별로 한도를 정해야 하고, 길이를 벗어난 위치의 증명도 검증을 통과할 수 있음.'
            }],
          ['Block-Level Access Lists', [7928],
            'Block 실행 중 접근한 계정과 저장소 위치, 실행 후 값을 기록해 병렬 디스크 읽기와 병렬 검증을 지원', 'EL', {
              problem: '실행 전에는 transaction이 어떤 주소와 storage를 쓸지 알 수 없어 병렬로 처리할 수 없음. 기존 access list(EIP-2930)는 선택 사항이라 이 용도로 쓸 수 없음.',
              fix: 'Block에서 접근한 모든 계정과 storage 위치, 실행 후 값을 담은 목록(BAL)을 만들고, block 단위로 강제.',
              pros: '디스크 읽기, transaction 검증, state root 계산을 병렬로 할 수 있음. Transaction을 다시 실행하지 않고 state를 갱신할 수도 있음.',
              cons: 'Block당 데이터가 평균 약 92 KiB(압축 기준) 늘어나고 검증 작업이 추가됨. 악의적인 제안자가 실제로 쓰지 않는 읽기 항목을 넣어 불필요한 디스크 작업을 유발할 수 있음.'
            }],
          ['Increase Maximum Contract Size', [7954],
            'Contract 코드 최대 크기를 24 KiB에서 64 KiB로, initcode를 48 KiB에서 128 KiB로 상향', 'EL', {
              problem: 'Contract 코드가 24 KiB로 제한돼 기능이 복잡한 contract를 만들기 어려움.',
              fix: '코드 최대 크기를 65,536바이트, initcode 최대 크기를 131,072바이트로 올림.',
              pros: '더 많은 기능을 contract 하나에 담을 수 있음. 기존 contract에는 영향 없음.',
              cons: '큰 contract를 이용한 DoS 위험이 약간 커질 수 있음. EIP는 새 한도도 보수적인 수준이라고 설명.'
            }],
          ['Increase Calldata Floor Cost', [7976],
            'calldata 최소 비용을 바이트당 10/40에서 64/64 gas로 올려 최대 block 크기를 축소', 'EL', {
              problem: 'Pectra의 EIP-7623으로 calldata 최소 비용을 올렸지만, gas 한도가 계속 오르면서 데이터 위주의 큰 block을 여전히 만들 수 있음.',
              fix: 'Calldata 비중이 높은 transaction의 최소 비용을 바이트 값과 관계없이 64 gas로 인상. 실행 비중이 높은 transaction은 기존 4/16 gas를 유지.',
              pros: '데이터 위주 transaction의 최대 payload가 약 37% 줄어(gas 한도 45M 기준 약 1.07 MB에서 0.67 MB), gas 한도를 더 올릴 여유가 생김.',
              cons: 'Calldata로 데이터를 올리는 transaction의 비용이 늘어남. EIP가 2024년 9월부터 1년간을 분석한 결과 transaction의 1.5%가 영향을 받음. 지갑과 RPC는 gas 추정 방식을 바꿔야 함.'
            }],
          ['Increase Access List Cost', [7981],
            'Access list의 데이터 크기에도 비용을 매겨 calldata 최소 비용 우회를 막음', 'EL', {
              problem: 'Access list는 storage 접근 비용만 내고 데이터 크기에 대한 비용은 내지 않음. Calldata와 섞으면 EIP-7623의 최소 비용을 피해 큰 block을 만들 수 있음.',
              fix: 'Access list의 데이터에도 항상 calldata 최소 비용과 같은 요율을 부과하고, 최소 비용 계산에도 포함.',
              pros: '최소 비용을 우회하는 방법이 없어져, 최악의 경우 block 크기가 약 21% 줄어듦.',
              cons: 'Access list를 쓰는 transaction의 비용이 늘어남. 지갑과 node는 gas 추정 방식을 바꿔야 함.'
            }],
          ['Deterministic Factory Contract', [7997],
            '여러 EVM 체인에서 같은 주소로 배포할 수 있도록 공용 CREATE2 factory contract를 정식 요건으로 지정', 'EL', {
              problem: '여러 chain에서 같은 주소로 contract를 배포하려면 모든 chain에 같은 factory가 있어야 함. 흔히 쓰는 keyless transaction 방식은 gas 가격과 한도가 고정돼 있어, 일부 chain에서는 배포할 수 없음.',
              fix: '이미 널리 쓰이는 CREATE2 factory(0x4e59b44847b379578588920cA78FbF26c0B4956C)가 EVM chain에 있어야 한다는 것을 정식 요건으로 정함.',
              pros: 'Contract와 smart account를 여러 chain에서 같은 주소로 배포할 수 있음. Mainnet에는 이미 배포돼 있어 바뀌는 것이 없음.',
              cons: '배포가 실패해도 factory가 원인을 알려 주지 않아 trace로 확인해야 할 수 있음. 실행 환경 값을 읽는 contract는 다른 사람이 먼저 배포해 값을 바꿀 수 있어, 결과가 항상 같은 contract에만 쓰도록 권고.'
            }],
          ['Backward Compatible SWAPN, DUPN, EXCHANGE', [8024],
            'Stack 깊이 16 제한을 넘어 더 깊은 위치에 접근하는 opcode 3개 추가', 'EL', {
              problem: 'Stack에는 1,024개까지 쌓을 수 있지만 DUP과 SWAP은 위에서 16~17번째까지만 닿음. 변수가 많은 코드는 컴파일러가 메모리를 쓰거나 복잡한 코드로 우회해야 함.',
              fix: '더 깊은 위치를 다루는 opcode DUPN(0xe6), SWAPN(0xe7), EXCHANGE(0xe8)를 추가. 위치는 opcode 바로 뒤 1바이트 값으로 지정하며, DUPN과 SWAPN은 17~235번째에 접근.',
              pros: '컴파일러가 깊은 stack을 바로 쓸 수 있음. 위치가 코드에 고정돼 있어 정적 분석이 가능하고, 기존 contract의 jump 위치도 그대로 유지됨.',
              cons: '뒤에 오는 값 중 일부(0x5b, 0x60~0x7f 등)는 쓸 수 없음. EIP 작성자들은 알려진 추가 위험이 없다고 설명.'
            }],
          ['State Creation Gas Cost Increase', [8037],
            '새 상태를 만드는 작업의 gas 비용을 올리고 별도로 계량해 상태 증가를 억제', 'EL', {
              problem: '새 state를 만드는 비용이 작업마다 다름(바이트당 contract 배포 약 200 gas, 새 storage slot 약 313 gas). Block gas 한도가 30M에서 60M으로 오르면서 하루에 늘어나는 state도 약 105 MiB에서 약 326 MiB로 증가.',
              fix: '새 state 비용을 바이트당 같은 값(CPSB)으로 통일해 인상. State 생성에 쓰는 gas는 일반 실행 gas와 따로 계산.',
              pros: 'Gas 한도 150M을 기준으로 state 증가를 연간 약 120 GiB로 억제하는 것이 목표. State gas는 transaction당 gas 상한에 걸리지 않아 큰 contract도 배포할 수 있음.',
              cons: '새 계정을 만드는 비용이 183,600 gas로 오르고, 지갑과 RPC는 gas 추정 방식을 바꿔야 함. Gas를 두 종류로 관리해 block 제작도 복잡해짐. 앱에 미치는 영향은 추가 분석이 필요하다고 EIP가 밝힘.'
            }],
          ['State-Access Gas Cost Update', [8038],
            '커진 상태 크기에 맞춰 계정과 저장소 접근 작업의 gas 비용을 상향', 'EL', {
              problem: 'State 접근 비용은 2021년 Berlin upgrade 이후 그대로인데 state는 계속 커져, gas 비용이 실제 처리 시간보다 낮아짐.',
              fix: '2026년 3월 mainnet 크기의 state로 client를 측정해, 가장 느린 client 기준으로 비용을 다시 정함. 처음 접근하는 계정은 2,600에서 3,000 gas로, storage 쓰기는 2,800에서 10,000 gas로 인상.',
              pros: '비용이 실제 부하와 맞아, state 접근이 많은 block도 정해진 시간 안에 처리하기 쉬워짐. Gas 한도를 올릴 때의 병목도 줄어듦.',
              cons: 'State에 많이 접근하는 transaction의 비용이 늘어남. 지갑과 RPC는 gas 추정 방식을 바꿔야 함. 일부 앱에 미치는 영향은 추가 분석이 필요하다고 EIP가 밝힘.'
            }],
          ['Exclude Slashed Validators from Proposing', [8045],
            'Slashed validator를 block 제안자 선정에서 제외', 'CL', {
              problem: 'Slashed validator도 block 제안자로 뽑힐 수 있지만, 이들이 만든 block은 무효라서 slot이 비게 됨. 많은 validator가 한꺼번에 slashing되면 빈 slot이 크게 늘어남.',
              fix: '제안자를 뽑기 전에 slashed validator를 후보에서 제외. 제안자 순서를 미리 확정하는 EIP-7917이 Fusaka에 적용돼 가능해짐.',
              pros: '대규모 slashing이 일어나도 정상 validator가 block을 계속 제안할 수 있음. 나머지 validator의 선정 확률과 공정성에는 영향 없음.',
              cons: '이미 확정된 제안자 순서는 바뀌지 않아, 그 안에 있는 slashed validator의 slot은 여전히 빌 수 있음.'
            }],
          ['Increase Exit and Consolidation Churn', [8061],
            'Validator 종료 처리 한도를 약 4배, 통합 처리 한도를 약 2배로 상향', 'CL', {
              problem: 'Validator 종료 한도가 epoch당 256 ETH로 고정돼 전체 stake가 늘어도 커지지 않음. 종료 대기 기간이 40일을 넘은 적도 있음.',
              fix: '종료 한도를 다시 전체 stake에 비례하게 바꿈(36M ETH 기준 epoch당 약 1,098 ETH). 통합 한도도 종료와 분리해 약 549 ETH로 늘림. 신규 활성화 한도는 256 ETH를 유지.',
              pros: '종료는 약 4배, 통합은 약 2배 빨라짐. 종료 대기가 줄어 stake를 더 빨리 회수할 수 있음.',
              cons: '오래 꺼져 있던 node가 안전하게 다시 동기화할 수 있는 기간(weak subjectivity period)이 약 15.7일에서 약 7일로 줄어듦. 신규 활성화 대기는 줄지 않음.'
            }],
          ['Remove SELFDESTRUCT Burn', [8246],
            'SELFDESTRUCT로 ETH가 소각되던 남은 경우를 없애고 잔액을 보존', 'EL', {
              problem: 'Dencun의 EIP-6780 이후에도, 같은 transaction에서 만든 contract가 SELFDESTRUCT를 실행하면 ETH가 소각되는 경우가 남아 있음. 드문 경우인데도 client가 따로 처리해야 함.',
              fix: '이런 경우에도 잔액을 남기고 코드, storage, nonce만 지움.',
              pros: 'EVM에서 ETH가 사라지는 마지막 경로가 없어져, 총 공급량 추적과 client 구현이 단순해짐.',
              cons: '코드 없이 잔액만 있는 계정이 남을 수 있음. 누구나 쓸 수 있는 factory로 배포한 주소라면 다른 사람이 CREATE2로 다시 배포해 잔액을 가져갈 수 있음. SELFDESTRUCT 소각을 쓰는 OP Stack 계열 L2는 별도 전환 계획이 필요함.'
            }],
          ['Builder Execution Requests', [8282],
            'EIP-7732 빌더의 입금과 종료를 요청하는 전용 contract와 요청 유형 추가', 'CL', {
              problem: 'EIP-7732의 빌더는 validator용 입금 경로를 함께 쓰고, 종료는 항상 온라인에 두는 BLS 키로 요청함.',
              fix: '빌더 전용 입금 contract와 종료 contract, 요청 유형을 추가. 종료는 빌더의 execution 주소만 요청할 수 있음.',
              pros: '빌더와 validator의 입금 처리가 분리되고, 자금 소유자가 직접 종료할 수 있음. Block당 서명 검증 수에도 상한을 둠.',
              cons: '처리 대기 중인 대금이 있으면 종료할 수 없음. 운영자가 따로 있으면 계속 입찰에 이겨 소유자의 종료를 막을 수 있음. 자격 증명이나 서명을 잘못 넣은 입금은 contract에 영구히 묶임.'
            }],
          ['Temporarily Disable Attester Slashings', [8560],
            'Attester slashing이 든 block을 무효로 처리하는 임시 규칙. Glamsterdam보다 먼저 mainnet epoch 501,248(2027-01-07 06:27:35 UTC)부터 적용', 'CL', {
              problem: 'Attester slashing 하나로 최대 131,072개 validator를 slashing할 수 있는데, 증거는 BLS 합산 서명으로 확인함. BLS가 약해지면 합산 공개키의 개인키 하나만 복구해도 정직한 validator를 대량으로 slashing할 수 있음.',
              fix: '적용 epoch부터 Izar upgrade까지 attester slashing이 든 block을 무효로 처리하고, block 밖에서 받은 것은 무시. State transition과 데이터 구조는 바꾸지 않는 soft fork이며, client에서 기본으로 켜짐. Proposer slashing은 그대로 유지.',
              pros: '복구한 합산 키로 validator를 대량 slashing하는 공격을 막음. Hard fork와 별개로 적용할 수 있고, slashing 탐지 소프트웨어를 고칠 필요가 없음.',
              cons: '적용 기간에는 서로 충돌하는 투표에 서명해도 자동으로 처벌되지 않음. 전체 stake의 과반이 규칙을 적용해야 안전함. 위조한 proposer slashing은 막지 못함.'
            }]], 'Scheduled 21'],
        ['', [
          ['eth/70 - Partial Block Receipt Lists', [7975],
            'P2P 프로토콜에서 block receipt 목록을 나눠 요청할 수 있게 함', 'EL', {
              problem: 'P2P 메시지는 10 MiB로 제한되지만 receipt 목록은 block 단위로만 보낼 수 있음. Block gas 한도가 약 83M을 넘으면 목록이 제한보다 커져 동기화가 실패할 수 있음.',
              fix: '새 프로토콜 버전 eth/70에서 한 block의 receipt 목록을 여러 번에 나눠 요청할 수 있게 함.',
              pros: 'Gas 한도를 올려도 receipt를 동기화할 수 있음. Hard fork가 필요 없고, 예전 node는 eth/69를 계속 쓸 수 있음.',
              cons: '목록을 모두 받을 때까지 receipt root를 검증할 수 없어, 검증 전 데이터를 10 MiB 넘게 보관해야 할 수 있음.'
            }],
          ['eth/72 - Sparse Blobpool', [8070],
            'Execution node가 blob 전체를 15% 확률로만 받고 나머지는 샘플링해 대역폭을 평균 약 4분의 1로 줄임', 'EL', {
              problem: 'Consensus layer는 PeerDAS로 blob 일부만 받지만, execution layer의 blobpool은 여전히 blob 전체를 받음. Blob이 늘어나면 이 bandwidth가 병목이 됨.',
              fix: '새 프로토콜 버전 eth/72에서 각 node가 15% 확률로만 blob 전체를 받고, 나머지는 128개 열 중 1/8만 받아 확인.',
              pros: 'Blobpool의 평균 bandwidth가 약 1/4로 줄어, blob을 더 늘릴 여유가 생김.',
              cons: 'Peer가 50개일 때 전체 데이터를 가진 peer가 하나도 없을 확률이 약 0.03% 있음. 데이터를 일부만 공개하거나 숨기는 공격이 가능해, 다양한 peer를 유지하고 연결을 주기적으로 바꿔야 함.'
            }],
          ['Cell-Level Deltas for Data Column Broadcast', [8136],
            'PeerDAS에서 데이터 열 전체 대신 필요한 셀만 주고받음. hard fork 없이 적용 가능', 'CL', {
              problem: 'Blob 하나만 로컬에 없어도 consensus client는 데이터 열 전체를 받아야 함. 이미 가진 데이터까지 다시 받게 됨.',
              fix: 'Peer끼리 가진 cell을 알리고, 없는 cell만 주고받음.',
              pros: '대부분의 blob을 이미 가진 node의 bandwidth가 줄어듦. Hard fork 없이 적용할 수 있고 기존 node와도 호환됨.',
              cons: '기본 설정에서는 요청한 뒤 받는 방식이라 전파가 약간 늦어질 수 있음. 양쪽 peer가 모두 지원해야 효과가 있음.'
            }],
          ['eth/71 - Block Access List Exchange', [8159],
            'Node끼리 Block-Level Access Lists를 주고받는 P2P 메시지 추가', 'EL', {
              problem: 'EIP-7928의 BAL은 평소에 Engine API로 전달되지만, 동기화 중이거나 뒤처진 node가 지난 BAL을 peer에게서 받을 방법은 없음.',
              fix: '새 프로토콜 버전 eth/71에 BAL을 요청하고 응답하는 메시지(GetBlockAccessLists, BlockAccessLists)를 추가. 받은 BAL은 block header의 hash로 검증.',
              pros: '동기화하거나 따라잡는 node도 BAL을 이용해 병렬 실행과 state 갱신을 할 수 있음.',
              cons: 'Glamsterdam 이후 block에만 쓸 수 있고, peer가 오래된 BAL을 지웠을 수 있음. 작은 요청으로 큰 응답을 유발할 수 있어 요청 횟수 제한이 필요함.'
            }],
          ['snap/2 - BAL-Based State Healing', [8189],
            'Snap sync의 상태 복구를 trie node 대신 Block-Level Access Lists로 수행', 'EL', {
              problem: 'Snap sync는 state를 받는 동안 바뀐 부분을 trie node 단위로 여러 번 요청해 고침. 요청이 반복되고, 언제 끝날지 미리 알 수 없음.',
              fix: '새 프로토콜 버전 snap/2에서 trie node 요청을 없애고, 그 사이 block의 BAL을 받아 순서대로 적용.',
              pros: '받아야 할 block 범위를 미리 알 수 있고, 반복 요청이 줄어듦.',
              cons: 'Glamsterdam 이후 block과 peer가 BAL을 보관하는 기간에만 쓸 수 있음. BAL은 반드시 block 순서대로 적용해야 함(MUST). 큰 응답을 유발하는 공격에 대비해 요청 횟수 제한도 필요함.'
            }]], 'Networking 5'],
        ['', [
          ['Compute Gas Cost Analysis', [7904],
            '연산 opcode의 실행 시간을 측정한 분석 문서. 초당 1억 gas 기준에서 gas 비용 변경이 필요 없다고 결론', 'EL', {
              problem: 'Gas 한도를 올리려면 연산 비용이 실제 실행 시간과 맞는지 확인해야 함. 초기 초안은 일부 연산의 gas 비용을 올리려 했음.',
              fix: 'BAL을 이용한 최적화를 반영해 연산 opcode와 precompile의 실행 시간을 다시 측정. 모두 초당 1억 gas 기준을 충족해 비용을 바꾸지 않는 것으로 결론.',
              pros: '기존 contract와 도구에 영향이 없음. 측정 방법과 데이터가 공개돼 이후 비용 조정의 근거로 쓸 수 있음.',
              cons: '결론은 측정 당시 client 성능을 기준으로 함. 성능이 달라지면 다시 측정해야 함.'
            }],
          ['Gas Limit Schedule', [8261],
            '합의 클라이언트가 epoch별 권장 gas 한도를 설정 파일에서 읽도록 권고. 스펙 v1.7.0의 mainnet 값은 epoch 505,600부터 200M', 'CL', {
              problem: 'Gas 한도 기본값이 client release에 들어 있어, 먼저 update한 node부터 한도를 올리기 시작함. 전체 network가 올릴 시점을 맞추기 어려움.',
              fix: 'Consensus client 설정 파일에 epoch별 기본값과 권장 최대값을 담는 GAS_LIMIT_SCHEDULE을 추가.',
              pros: '새 값을 미리 배포하고, 정한 epoch에 함께 적용할 수 있음. 합의 규칙은 바뀌지 않음.',
              cons: '권고일 뿐이라 validator가 다른 값을 쓸 수 있고, 따르는 client가 많을수록 효과가 있음. 값이 잘못되면 여러 node에 한꺼번에 퍼질 수 있음.'
            }]], 'Informational 2']
      ]
    },
    {
      v: 'BPO2', title: 'BPO2 Upgrade', names: 'Blob Parameter Only', d: '2026-01-07', dl: 'mainnet activation', kind: 'bpo', tag: '', factsTop: true,
      tags: [['major', 'Mainnet 활성화 완료'], ['', 'Blob Parameter Only']],
      at: [['Block', '24,179,383'], ['Epoch', '419,072'], ['Slot', '13,410,304']],
      facts: [['Live on mainnet', '2026-01-07 01:01:11 UTC'], ['Deployment', 'Holešky 2025-10-13 → Sepolia 2025-10-27 → Hoodi 2025-11-12 → Mainnet 2026-01-07'], ['Fork ID', '0x07c9462e'], ['Geth', 'v1.16.7 (2025-11-04)', 1]],
      sum: 'blob 설정값만 바꾸는 두 번째 BPO(Blob Parameter Only) fork. block당 blob 목표가 10개에서 14개로, 최대가 15개에서 21개로 늘어남. 다른 프로토콜 동작은 바뀌지 않음.\n\nblob 수수료 조정 계수(Base Fee Update Fraction)는 8,346,193에서 11,684,671로 변경.',
      groups: [
        ['EIPs', [
          ['Blob Parameter Only Hardforks', [7892],
            'blob 목표·최대 개수와 수수료 조정 계수만 바꾸는 소규모 fork 방식. Fusaka에서 도입', 'EL', {
              problem: 'Blob 개수를 바꾸려면 많은 조율과 테스트가 필요한 일반 hard fork를 기다려야 해서, 빠르게 늘어나는 L2의 데이터 수요를 따라가기 어려웠음.',
              fix: 'Blob 목표 개수, 최대 개수, 수수료 조정 계수(baseFeeUpdateFraction)만 바꾸는 BPO fork를 정의. Client 코드를 고치지 않고 설정값으로 정해진 시각에 적용됨.',
              pros: 'Blob 용량을 더 자주, 조금씩 늘릴 수 있음. Mainnet의 성능과 안정성을 확인한 뒤 올릴 수 있고, L2는 용량 증가를 예측하기 쉬워짐.',
              cons: 'Blob 관련 값 세 가지 외에는 바꿀 수 없음. execution client와 consensus client의 fork 일정과 blob 최대 개수가 반드시 일치해야 함(MUST).'
            }],
          ['Hardfork Meta - BPO2', [8135],
            'BPO2의 활성화 시각과 blob 설정값을 기록한 문서', '', {
              problem: 'BPO1처럼 BPO2의 활성화 시각과 값을 기록한 기준 문서가 필요했음. BPO1 이후 네트워크가 늘어난 blob을 감당했지만, 더 넓은 범위의 데이터는 부족했음.',
              fix: 'BPO2의 활성화 시각과 적용된 blob 설정값을 문서 하나에 기록.',
              pros: 'Blob 용량이 늘어난 과정을 추적할 수 있음. BPO2로 더 높은 blob 부하에서의 네트워크 동작을 관찰할 수 있음.',
              cons: '기록용 문서로, 동작을 새로 정하지 않음. EIP는 BPO2가 확인된 수요가 아니라 시스템의 한계를 평가하기 위한 것이라고 명시.'
            }]], 'Reference 2']
      ]
    },
    {
      v: 'BPO1', title: 'BPO1 Upgrade', names: 'Blob Parameter Only', d: '2025-12-09', dl: 'mainnet activation', kind: 'bpo', tag: '', factsTop: true,
      tags: [['major', 'Mainnet 활성화 완료'], ['', 'Blob Parameter Only']],
      at: [['Block', '23,975,778'], ['Epoch', '412,672'], ['Slot', '13,205,504']],
      facts: [['Live on mainnet', '2025-12-09 14:21:11 UTC'], ['Deployment', 'Holešky 2025-10-07 → Sepolia 2025-10-21 → Hoodi 2025-11-05 → Mainnet 2025-12-09'], ['Fork ID', '0xcba2a1c0'], ['Geth', 'v1.16.7 (2025-11-04)', 1]],
      sum: 'Mainnet에 적용된 첫 BPO(Blob Parameter Only) fork. Fusaka 이후 block당 blob 목표가 6개에서 10개로, 최대가 9개에서 15개로 늘어남. 다른 프로토콜 동작은 바뀌지 않음.\n\nblob 수수료 조정 계수(Base Fee Update Fraction)는 5,007,716에서 8,346,193으로 변경.',
      groups: [
        ['EIPs', [
          ['Blob Parameter Only Hardforks', [7892],
            'blob 목표·최대 개수와 수수료 조정 계수만 바꾸는 소규모 fork 방식. Fusaka에서 도입', 'EL', {
              problem: 'Blob 개수를 바꾸려면 많은 조율과 테스트가 필요한 일반 hard fork를 기다려야 해서, 빠르게 늘어나는 L2의 데이터 수요를 따라가기 어려웠음.',
              fix: 'Blob 목표 개수, 최대 개수, 수수료 조정 계수(baseFeeUpdateFraction)만 바꾸는 BPO fork를 정의. Client 코드를 고치지 않고 설정값으로 정해진 시각에 적용됨.',
              pros: 'Blob 용량을 더 자주, 조금씩 늘릴 수 있음. Mainnet의 성능과 안정성을 확인한 뒤 올릴 수 있고, L2는 용량 증가를 예측하기 쉬워짐.',
              cons: 'Blob 관련 값 세 가지 외에는 바꿀 수 없음. execution client와 consensus client의 fork 일정과 blob 최대 개수가 반드시 일치해야 함(MUST).'
            }],
          ['Hardfork Meta - BPO1', [8134],
            'BPO1의 활성화 시각과 blob 설정값을 기록한 문서', '', {
              problem: 'EIP-7892는 BPO 방식만 정하고 개별 BPO는 기록하지 않음. BPO1의 활성화 시각과 값은 client 저장소와 회의 기록 등에 흩어져 있었음.',
              fix: 'BPO1의 활성화 시각과 적용된 blob 설정값을 문서 하나에 기록.',
              pros: 'BPO1에서 무엇이 언제 바뀌었는지 기준이 되는 문서로 확인할 수 있음.',
              cons: '기록용 문서로, 동작을 새로 정하지 않음. BPO 자체는 네트워크 부하에 영향을 줄 수 있어 모니터링이 필요하다고 설명.'
            }]], 'Reference 2']
      ]
    },
    {
      v: 'Fusaka', title: 'Fusaka Upgrade', names: 'Fulu (CL) + Osaka (EL)', d: '2025-12-03', dl: 'mainnet activation', kind: 'fork', tag: '', factsTop: true,
      tags: [['major', 'Mainnet 활성화 완료'], ['', 'Fulu(CL) + Osaka(EL)']],
      at: [['Block', '23,935,694'], ['Epoch', '411,392'], ['Slot', '13,164,544']],
      facts: [['Live on mainnet', '2025-12-03 21:49:11 UTC'], ['Deployment', 'Holešky 2025-10-01 → Sepolia 2025-10-14 → Hoodi 2025-10-28 → Mainnet 2025-12-03'], ['Fork ID', '0x5167e2a6'], ['Geth', 'v1.16.7 (2025-11-04)', 1]],
      sum: '이더리움의 확장성과 사용자 경험을 크게 개선한 upgrade. headliner PeerDAS(EIP-7594)로 각 node가 blob 데이터의 일부만 저장하면서도 전체 데이터의 가용성을 검증할 수 있어, L2가 쓰는 데이터 용량을 늘릴 수 있음.\n\nTransaction당 gas 상한, 기본 gas 한도 60M, BPO fork 메커니즘 도입.',
      groups: [
        ['EIPs', [
          ['PeerDAS - Peer Data Availability Sampling', [7594],
            'Node가 blob 데이터 전체 대신 일부만 받아 샘플링으로 가용성을 확인', 'CL', {
              problem: 'EIP-4844에서는 모든 node가 blob 데이터 전체를 내려받아야 해서, blob을 늘리면 node의 bandwidth와 저장 부담도 함께 커졌음. L2 rollup의 가장 큰 병목은 L1의 데이터 가용성이었음.',
              fix: 'Blob을 erasure coding으로 확장해 column으로 나누고, 각 node는 맡은 column만 보관하면서 매 slot 다른 column을 peer에게서 샘플링함. Column이 50% 이상 모이면 전체 데이터를 복원할 수 있음. Transaction당 blob은 최대 6개로 제한.',
              pros: '현재 설정에서 node가 내려받는 데이터는 전체의 1/8. Node의 bandwidth와 저장 요구량을 늘리지 않고 blob 처리량을 늘릴 수 있음.',
              cons: '데이터를 숨기는 공격을 확률로 막는 방식임. EIP 계산(node 10,000개 기준)에서 node의 2%를 속일 확률은 최대 10⁻²⁰이지만, 1%를 속일 확률은 상한이 1이라 막는다고 보장하지 못함. Validator가 많은 node는 더 많은 column을 보관해야 함.'
            }],
          ['eth/69 - history expiry and simpler receipts', [7642],
            'Node가 보유한 block 범위를 알리고, P2P 메시지에서 총 난이도와 receipt의 Bloom 필드를 제거', 'EL', {
              problem: 'Client는 receipt의 Bloom 필드를 저장하지 않는데도 P2P로는 보내야 해서, node가 동기화할 때마다 약 530GB가 불필요하게 전송됐음. The Merge 이후 의미가 없어진 총 난이도도 메시지에 남아 있었음. 오래된 기록을 지운 peer인지는 요청이 실패해야 알 수 있었음.',
              fix: '새 프로토콜 버전 eth/69에서 Bloom과 총 난이도를 빼고, 보유한 block 범위를 Status 메시지에 넣음. 범위가 바뀌면 알리는 BlockRangeUpdate 메시지도 추가. Client는 Fusaka 활성화까지 지원 필수(MUST).',
              pros: '동기화에 드는 bandwidth가 크게 줄고(snappy 압축 기준으로도 최소 95GiB 절감), 데이터를 보내는 node의 CPU 부하도 줄어듦. 과거 기록을 가진 peer를 찾기 쉬워짐.',
              cons: '받는 node가 receipt hash를 검증하려면 Bloom을 다시 계산해야 함. EIP는 이 계산의 CPU 부담이 크지 않다고 설명.'
            }],
          ['Set upper bounds for MODEXP', [7823],
            'MODEXP 입력값의 길이를 각각 최대 8192비트(1024바이트)로 제한', 'EL', {
              problem: 'MODEXP precompile은 입력 길이에 제한이 없어 테스트할 범위가 무한했고, 비현실적인 길이의 입력 등으로 consensus bug가 여러 번 발생했음.',
              fix: 'Base, exponent, modulus의 길이를 각각 1024바이트까지만 허용. 하나라도 넘으면 실행을 멈추고 오류를 반환하며, gas를 모두 소모함.',
              pros: '테스트 범위가 유한해져 bug 가능성이 줄고, 나중에 MODEXP를 EVM 코드로 대체하기 쉬워짐. 8192비트 키까지의 RSA 검증은 그대로 쓸 수 있음.',
              cons: '1024바이트를 넘는 입력은 쓸 수 없게 되어 하위 호환되지 않음. 다만 2018년 4월부터 2025년 1월까지의 호출을 분석한 결과, 성공한 호출 중 입력이 513바이트를 넘은 경우는 없었음.'
            }],
          ['Transaction Gas Limit Cap', [7825],
            'Transaction 하나의 gas 한도를 16,777,216(2^24)으로 제한', 'EL', {
              problem: 'Transaction 하나가 block의 gas 한도 전체를 쓸 수 있어 DoS 공격, state 증가, block 검증 지연의 위험이 있었음.',
              fix: 'Gas 한도를 16,777,216보다 높게 지정한 transaction은 txpool에서 거부하고, 그런 transaction이 든 block은 무효로 처리. Block gas 한도와 별개로 적용됨.',
              pros: 'Transaction 하나로 일으키는 DoS 위험이 줄고, block 검증 시간을 예측하기 쉬워짐. Block의 gas가 여러 transaction에 더 고르게 나뉨.',
              cons: '상한을 넘는 transaction은 여러 개로 나눠야 하고, 대형 contract 배포 등은 구조를 바꿔야 할 수 있음. EIP가 6개월치 mainnet 데이터를 분석한 결과 영향받는 transaction은 0.0383%(96,564건)였음.'
            }],
          ['ModExp Gas Cost Increase', [7883],
            'MODEXP precompile의 gas 비용을 실제 연산량에 맞게 인상', 'EL', {
              problem: 'MODEXP의 gas 비용이 일부 입력에서 실제 연산량보다 크게 낮아, block gas 한도를 올리는 데 걸림돌이었음.',
              fix: '최소 비용을 200에서 500 gas로, 일반 비용을 3배로 인상. Exponent가 32바이트를 넘으면 초과 길이에 곱하는 값을 8에서 16으로 올리고, base나 modulus가 32바이트를 넘으면 곱셈 복잡도를 2배로 계산.',
              pros: '낮게 책정된 연산을 악용하는 DoS 위험이 줄고, MODEXP가 block gas 한도 인상을 막지 않게 됨.',
              cons: 'MODEXP를 쓰는 contract의 비용이 오름. 과거 호출의 약 99.69%는 150% 또는 200% 인상에 해당하고, EIP의 테스트 사례 중에는 9,105% 오르는 입력도 있음. EIP는 일부 입력의 비용이 지나치게 높아질 가능성을 주요 고려 사항으로 꼽음.'
            }],
          ['Blob Parameter Only Hardforks', [7892],
            'blob 목표·최대 개수와 수수료 조정 계수만 바꾸는 소규모 fork 방식 도입', 'EL', {
              problem: 'Blob 개수를 바꾸려면 많은 조율과 테스트가 필요한 일반 hard fork를 기다려야 해서, 빠르게 늘어나는 L2의 데이터 수요를 따라가기 어려웠음.',
              fix: 'Blob 목표 개수, 최대 개수, 수수료 조정 계수(baseFeeUpdateFraction)만 바꾸는 BPO fork를 정의. Client 코드를 고치지 않고 설정값으로 정해진 시각에 적용됨.',
              pros: 'Blob 용량을 더 자주, 조금씩 늘릴 수 있음. Mainnet의 성능과 안정성을 확인한 뒤 올릴 수 있고, L2는 용량 증가를 예측하기 쉬워짐.',
              cons: 'Blob 관련 값 세 가지 외에는 바꿀 수 없음. execution client와 consensus client의 fork 일정과 blob 최대 개수가 반드시 일치해야 함(MUST).'
            }],
          ['eth_config JSON-RPC Method', [7910],
            'Client에 설정된 현재, 다음, 마지막 fork의 정보를 조회하는 RPC 메서드', 'EL', {
              problem: 'Client 설정이 잘못된 채 hard fork를 맞아 합의에서 이탈한 사례가 여러 번 있었음. Holešky의 Pectra 활성화 때는 client 6개 중 4개의 deposit contract 설정이 틀려, 잘못된 chain이 justified 상태가 됐음.',
              fix: 'eth_config 메서드가 fork별 활성화 시각, blob 설정, chain ID, fork ID, precompile과 system contract 주소를 반환. Client는 Fusaka 활성화까지 지원 필수(MUST).',
              pros: 'Hard fork 전에 여러 node의 설정을 비교해 오류를 미리 찾을 수 있고, 이 검사를 자동화할 수 있음.',
              cons: 'Node가 잘못된 설정을 보고할 수 있어 spec이나 다른 node의 응답과 대조해야 함. 운영 정보가 노출될 수 있어, EIP는 신뢰할 수 있는 interface에서만 접근하도록 제한할 것을 권고(SHOULD).'
            }],
          ['Deterministic proposer lookahead', [7917],
            '다음 epoch까지의 block 제안자 순서를 미리 계산해 beacon 상태에 저장', 'CL', {
              problem: '제안자 선정에 쓰는 validator의 유효 잔액이 epoch 도중 바뀔 수 있어, 다음 epoch의 제안자 순서를 미리 확정할 수 없었음. Validator의 최대 유효 잔액을 늘린 EIP-7251 이후 불확실성이 더 커졌음.',
              fix: 'Epoch이 바뀔 때마다 다음 epoch의 제안자 순서를 계산해 beacon state의 proposer_lookahead 필드에 저장하고, 이후에는 저장된 순서를 그대로 사용.',
              pros: '제안자 순서가 미리 확정되어야 하는 based preconfirmation을 구현하기 쉬워짐. Contract에서도 beacon root와 Merkle proof로 순서를 확인할 수 있음. 유효 잔액을 조정해 다음 epoch의 순서를 조작할 수 없게 됨.',
              cons: 'Slot마다 제안자 한 명만 계산하던 client가 epoch이 바뀔 때 한 epoch 전체를 계산해야 함. EIP는 계산이 가볍다고 보면서도 성능 병목이 없는지 테스트가 필요하다고 명시.'
            }],
          ['Blob base fee bounded by execution cost', [7918],
            'Blob 가격이 실행 gas 비용에 연동된 기준보다 낮으면 더 내려가지 않게 하는 하한 설정', 'EL', {
              problem: 'Blob 이용 비용의 대부분을 실행 gas가 차지하면 blob 수수료를 내려도 수요가 늘지 않아, 수수료가 1 wei까지 떨어지곤 했음. 이후 수요가 늘면 거의 가득 찬 block이 1시간 넘게 이어져야 적정 가격으로 돌아왔음.',
              fix: 'Blob 하나의 가격이 실행 gas 8,192(2^13)만큼의 가격보다 낮으면 blob 수수료를 내리지 않음. 하한은 실행 base fee의 1/16에 해당.',
              pros: '수수료로 blob 수요를 조절하는 기능이 유지됨. Blob 사용자가 KZG proof 검증 등 node에 주는 연산 부담의 일부를 비용으로 내게 됨.',
              cons: '실행 base fee가 급등하면 blob 수수료가 하한을 따라잡는 데 몇 block이 걸릴 수 있음. 실행 용량은 그대로인데 blob 용량만 수백 배 이상 늘면 하한이 지나치게 높아질 수 있음.'
            }],
          ['RLP Execution Block Size Limit', [7934],
            'RLP 인코딩된 execution block의 크기를 최대 8 MiB로 제한', 'EL', {
              problem: 'Block 크기에 엄격한 상한이 없어, 지나치게 큰 block이 전파를 늦추고 일시적인 fork와 reorg, DoS의 위험을 높일 수 있었음. consensus layer의 gossip 프로토콜은 10 MiB를 넘는 block을 전파하지 않아 네트워크가 갈라질 위험도 있었음.',
              fix: 'RLP 인코딩 크기가 8 MiB를 넘는 block을 무효로 처리. 8 MiB는 gossip 한도 10 MiB에서 beacon block을 위한 여유분 2 MiB를 뺀 값.',
              pros: '지나치게 큰 block을 이용한 공격을 막고, block 크기를 consensus layer의 전파 한도 안으로 유지함.',
              cons: '하위 호환되지 않는 변경임. Block을 만들 때 gas 한도와 별도로 크기 한도도 지켜야 함.'
            }],
          ['Set default gas limit to 60M', [7935],
            '실행 클라이언트의 block gas 한도 기본 설정값을 60M으로 상향', 'EL', {
              problem: 'EIP 작성 당시 mainnet의 gas 한도는 36M이었음. 과거에는 여러 execution client의 기본값을 함께 올리도록 조율하기가 어려웠음.',
              fix: '모든 execution client의 기본 gas 한도 설정을 60M으로 올리고, 이를 Fusaka release에 묶어 함께 적용.',
              pros: '새 기능을 추가하지 않고 L1의 block당 처리량을 늘릴 수 있음. EIP는 기존 contract에 문제가 생기지 않을 것으로 봄.',
              cons: '기본값에 대한 권고이며 실제 gas 한도는 validator가 정함. 한도가 높아지면 client bug가 드러날 수 있어 사전 테스트가 필요함. Forkcast는 validator의 하드웨어 요구 사양이 높아질 수 있다고 설명.'
            }],
          ['Count leading zeros (CLZ) opcode', [7939],
            '256비트 값의 앞쪽에 연속된 0비트 개수를 세는 opcode', 'EL', {
              problem: 'EVM에 이 연산이 없어 contract 코드로 직접 구현해야 했음. EIP가 가장 빠르다고 소개한 Solidity 구현도 약 184 gas가 들고, bytecode가 커지며 ZK proving 비용이 높았음.',
              fix: 'CLZ opcode(0x1e)를 5 gas로 추가. 입력이 0이면 256을 반환.',
              pros: '수학 함수, 데이터 압축, bitmap 등에 쓰이는 연산이 저렴해짐. Bytecode 크기와 ZK proving 비용도 줄어듦.',
              cons: 'EIP와 Forkcast에 명시된 한계 없음.'
            }],
          ['Precompile for secp256r1 Curve Support', [7951],
            '패스키와 스마트폰 보안 칩이 쓰는 secp256r1(P-256) 서명을 검증하는 precompile', 'EL', {
              problem: 'Apple Secure Enclave, Android Keystore, 패스키(WebAuthn) 등은 secp256r1로 서명하지만, 이를 검증하는 precompile이 없어 contract에서 쓰기 어렵거나 비용이 지나치게 높았음. 앞서 나온 RIP-7212에는 보안 취약점 두 가지가 있었음.',
              fix: '주소 0x100에 서명 검증 precompile P256VERIFY를 6,900 gas로 추가. 무한원점(point at infinity) 검사를 넣고 서명 비교 방식을 바로잡아 RIP-7212의 취약점을 해결.',
              pros: '스마트폰의 보안 칩이나 패스키로 서명하는 account를 만들 수 있음. RIP-7212와 interface가 같아 L2에서 쓰던 contract bytecode가 그대로 동작함.',
              cons: 'Gas 비용이 RIP-7212(3,450 gas)의 2배. 같은 서명을 다른 형태로 바꿀 수 있는 malleability를 막지 않으므로, 필요한 app은 직접 검사해야 함.'
            }]], 'Included 13']
      ]
    },
    {
      v: 'Pectra', title: 'Pectra Upgrade', names: 'Electra (CL) + Prague (EL)', d: '2025-05-07', dl: 'mainnet activation', kind: 'fork', tag: '', factsTop: true,
      tags: [['major', 'Mainnet 활성화 완료'], ['', 'Prague(EL) + Electra(CL)']],
      at: [['Block', '22,431,084'], ['Epoch', '364,032'], ['Slot', '11,649,024']],
      facts: [['Live on mainnet', '2025-05-07 10:05:11 UTC'], ['Deployment', 'Holešky 2025-02-24 → Sepolia 2025-03-05 → Hoodi 2025-03-26 → Mainnet 2025-05-07'], ['Fork ID', '0xc376cf8b'], ['Geth', 'v1.15.9 (2025-04-21) or later', 1]],
      sum: '계정 추상화, validator 운영 개선, blob 확장을 도입한 upgrade. 일반 계정(EOA)이 smart contract 기능을 쓸 수 있고(EIP-7702), validator의 최대 유효 잔고가 2,048 ETH로 늘고(EIP-7251) 입금과 출금 처리가 개선됨(EIP-6110, EIP-7002). L2 데이터용 blob은 block당 목표 3개에서 6개, 최대 6개에서 9개로 늘어남(EIP-7691).',
      groups: [
        ['EIPs', [
          ['Precompile for BLS12-381 curve operations', [2537],
            'BLS12-381 곡선 연산과 BLS 서명 검증을 효율적으로 처리하는 precompile', 'EL', {
              problem: '기존 BN254 곡선용 precompile의 보안 수준은 80비트에 그쳤음.',
              fix: '보안 수준이 120비트 이상인 BLS12-381 곡선의 덧셈, 다중 스칼라 곱셈(MSM), pairing 등을 처리하는 precompile 7개를 추가.',
              pros: 'Contract에서 BLS 서명을 효율적으로 검증하고, 여러 공개키나 서명을 한 번에 집계할 수 있음.',
              cons: '상수 시간(constant-time) 실행을 요구하지 않음.'
            }],
          ['Serve historical block hashes from state', [2935],
            '최근 8,191개 block 해시를 시스템 contract 저장소에 보관', 'EL', {
              problem: 'EVM은 client가 최근 block hash를 갖고 있다고 가정하는데, state를 저장하지 않는 stateless client에서는 이 가정이 성립하지 않음.',
              fix: 'Block을 처리할 때마다 직전 block의 hash를 system contract에 저장해, 최근 8,191개를 보관. BLOCKHASH opcode의 동작은 바뀌지 않음.',
              pros: 'Stateless client에 전달하는 증명 데이터에 block hash를 넣을 수 있음. Rollup은 더 긴 범위의 block hash를 contract에서 직접 조회할 수 있음.',
              cons: '보관 범위는 약 하루치임. 활성화 이전의 hash는 채우지 않아, 전체 범위가 차는 데 약 하루가 걸렸음.'
            }],
          ['Supply validator deposits on chain', [6110],
            'Validator 입금 목록을 execution block에 직접 포함해 consensus layer의 입금 투표를 없앰', 'EL', {
              problem: 'Validator 입금은 consensus layer의 block 제안자들이 투표로 확인해, 반영까지 약 12시간이 걸렸음. 이 과정이 JSON-RPC API 조회에 의존해 장애가 생기기 쉬웠음.',
              fix: 'Execution layer가 입금 contract의 로그에서 입금 목록을 추출해 consensus layer에 직접 전달하고, 제안자 투표를 없앰.',
              pros: '입금 반영 시간이 약 13분으로 줄어듦. Stake의 2/3 이상이 악의적이어도 정직한 node가 가짜 입금을 처리하지 않음. Client 구조도 단순해짐.',
              cons: 'Block 구조와 검증 규칙이 바뀌어 하위 호환되지 않음. 입금 데이터가 매년 약 84 MB 늘어나지만, EIP는 무시할 수 있는 수준으로 봄.'
            }],
          ['Execution layer triggerable withdrawals', [7002],
            '출금 자격 증명(0x01) 소유자가 validator 키 없이 execution layer에서 출금과 validator 종료를 요청', 'EL', {
              problem: 'Validator 종료는 서명용 active key로만 시작할 수 있었음. Active key를 다른 사람이 관리하거나 잃어버리면, 자금 소유자가 스스로 종료하고 출금할 수 없었음.',
              fix: '0x01 출금 자격 증명의 주소가 system contract를 호출해 종료나 출금을 요청할 수 있게 함. 요청은 block당 최대 16개이고, 요청이 몰리면 수수료가 올라감.',
              pros: '자금 소유자가 active key 관리자를 믿지 않아도 stake를 회수할 수 있음. Contract도 validator를 직접 종료할 수 있음.',
              cons: '더 낸 수수료는 돌려받지 못함. 필요한 수수료를 미리 정확히 알 수 없어, EOA로 요청하면 항상 필요한 금액보다 더 내게 됨.'
            }],
          ['Increase the MAX_EFFECTIVE_BALANCE', [7251],
            'Validator 최대 유효 잔고를 32 ETH에서 2,048 ETH로 상향하고 최소 스테이킹 32 ETH는 유지', 'CL', {
              problem: 'Validator의 최대 유효 잔액이 32 ETH여서 대형 운영자는 validator를 여러 개로 나눠 운영해야 했음. 2023년 10월 기준 validator는 83만 개가 넘었고, 그만큼 P2P 메시지와 서명 집계 부담이 커졌음.',
              fix: '최대 유효 잔액을 2,048 ETH로 올리고 최소 활성화 잔액은 32 ETH로 유지. 여러 validator를 종료 없이 하나로 합치는 통합(consolidation) 기능도 추가.',
              pros: 'Validator 수가 줄면 네트워크 부담도 줄어듦. 개인 staker는 40 ETH처럼 32의 배수가 아닌 금액도 staking하고, 보상을 복리로 쌓을 수 있음.',
              cons: '통합은 운영자의 선택이고 처리 속도도 제한돼, validator 수가 바로 줄지는 않음. 잔액이 큰 validator는 slashing 시 벌금 액수도 커짐.'
            }],
          ['Move committee index outside Attestation', [7549],
            '서명 대상 메시지에서 위원회 인덱스를 빼 같은 내용의 합의 투표를 묶어 집계', 'CL', {
              problem: 'Attestation의 서명 대상에 위원회 번호가 들어 있어, 투표 내용이 같아도 위원회가 다르면 서명을 합칠 수 없었음. 2/3에 도달하려면 최소 1,366개의 attestation을 검증해야 했음.',
              fix: '위원회 번호를 서명 대상 밖으로 옮겨, 내용이 같은 투표를 위원회와 관계없이 합칠 수 있게 함.',
              pros: '검증해야 하는 최소 attestation 수가 22개로 약 62분의 1로 줄어, consensus를 증명하는 ZK circuit에 특히 유리함. Block 하나에 최대 8 slot 분량의 투표를 담을 수 있음(기존 2 slot).',
              cons: '이전 형식의 attestation을 새 block에 넣을 수 없어, fork 직전 slot의 attester가 한 epoch 분량의 미참여 벌점을 받을 수 있었음.'
            }],
          ['Increase calldata cost', [7623],
            '데이터 위주 transaction의 calldata 비용을 바이트당 4/16에서 10/40 gas로 올려 최대 block 크기를 축소', 'EL', {
              problem: 'Calldata가 저렴해 평균 block은 약 100 KB인데도 최대 7.15 MB짜리 execution payload를 만들 수 있었음. 이 차이 때문에 blob 개수나 gas 한도를 올리기 어려웠음.',
              fix: 'Calldata 비중이 높은 transaction에는 바이트당 10/40 gas(0인 바이트/그 외)의 최소 비용을 적용. 실행 비중이 높은 transaction은 기존 4/16 gas를 유지.',
              pros: '데이터 위주 transaction으로 만들 수 있는 최대 payload가 약 0.72 MB로 줄어, blob이나 gas 한도를 늘릴 여유가 생김. ETH나 token 전송 같은 일반 사용은 영향받지 않을 수 있음.',
              cons: 'Calldata로 데이터를 올리는 transaction의 비용이 늘어남. 지갑과 RPC가 새 계산식을 반영하지 않으면 gas를 적게 추정해 transaction이 실패할 수 있음. 다른 방식으로는 여전히 약 1.26 MiB의 payload를 만들 수 있음.'
            }],
          ['eth/69 - history expiry and simpler receipts', [7642],
            'Node가 보유한 block 범위를 알리고, P2P 메시지에서 총 난이도와 receipt의 Bloom 필드를 제거', 'EL', {
              problem: 'Client는 receipt의 Bloom 필드를 저장하지 않는데도 P2P로는 보내야 해서, node가 동기화할 때마다 약 530GB가 불필요하게 전송됐음. The Merge 이후 의미가 없어진 총 난이도도 메시지에 남아 있었음. 오래된 기록을 지운 peer인지는 요청이 실패해야 알 수 있었음.',
              fix: '새 프로토콜 버전 eth/69에서 Bloom과 총 난이도를 빼고, 보유한 block 범위를 Status 메시지에 넣음. 범위가 바뀌면 알리는 BlockRangeUpdate 메시지도 추가. Pectra에서는 선택(MAY), 다음 upgrade까지 지원 필수(MUST).',
              pros: '동기화에 드는 bandwidth가 크게 줄고(snappy 압축 기준으로도 최소 95GiB 절감), 데이터를 보내는 node의 CPU 부하도 줄어듦. 과거 기록을 가진 peer를 찾기 쉬워짐.',
              cons: '받는 node가 receipt hash를 검증하려면 Bloom을 다시 계산해야 함. EIP는 이 계산의 CPU 부담이 크지 않다고 설명.'
            }],
          ['General purpose execution layer requests', [7685],
            'Contract가 만든 요청을 execution layer에서 consensus layer로 전달하는 공통 형식', 'EL', {
              problem: 'Execution layer의 contract가 consensus layer에 요청을 보내는 공통 방식이 없어, 요청 종류를 추가할 때마다 block 구조를 바꿔야 했음.',
              fix: '종류 번호와 데이터로 이뤄진 공통 요청 형식을 정하고, block의 모든 요청을 header의 requests_hash 필드 하나로 기록.',
              pros: 'Block 구조를 바꾸지 않고 새 요청 유형을 추가할 수 있음. Contract로 관리하는 validator가 중개인 없이 작업을 요청할 수 있음.',
              cons: '형식만 정하며, 요청의 출처와 검증 방법은 요청 유형별로 따로 정해야 함. EIP 문서의 보안 항목은 "Needs discussion"으로 남아 있음.'
            }],
          ['Blob throughput increase', [7691],
            'Block당 blob 목표를 3개에서 6개, 최대를 6개에서 9개로 상향', 'EL', {
              problem: 'Dencun의 blob 한도(목표 3개, 최대 6개)는 네트워크 영향을 예측하기 어려워 보수적으로 정한 값이었음.',
              fix: 'Block당 blob 목표를 6개, 최대를 9개로 올리고 수수료 조정 계수도 이에 맞게 변경.',
              pros: 'PeerDAS 같은 해결책이 나오기 전에 L2의 데이터 용량을 빠르게 늘릴 수 있음. 변경 범위가 작아 구현과 테스트 부담도 적음.',
              cons: '단기적인 절충안으로, 최적의 한도가 아닐 수 있음. 수수료가 blob이 가득 찼을 때는 약 8.2%만 오르고 비었을 때는 약 14.5% 내려, 수요 변화에 비대칭으로 반응함.'
            }],
          ['Set Code for EOAs', [7702],
            'EOA가 기존 smart contract 코드에 실행을 위임하도록 설정하는 transaction 유형', 'EL', {
              problem: 'EOA는 여러 작업을 한 transaction으로 묶거나, 다른 사람이 gas를 대신 내거나, 권한이 제한된 키를 쓰는 기능이 없었음. Smart contract 지갑이 발전했지만 EOA가 이런 UX 개선의 확산을 막고 있었음.',
              fix: 'EOA가 서명으로 smart contract 주소를 지정하면 그 코드를 실행하도록 위임하는 transaction 유형을 추가. 위임은 바꾸거나 해제할 때까지 유지됨.',
              pros: '주소를 바꾸지 않고 ERC-20 승인과 사용을 한 번에 처리하거나, gas 대납과 제한된 권한의 키를 쓸 수 있음.',
              cons: '위임한 contract가 허술하면 공격자가 EOA를 거의 완전히 장악할 수 있음. 위임할 때 초기화 코드를 실행할 수 없어, 지갑은 초기 설정값에 EOA 서명이 있는지 확인해야 함.'
            }],
          ['Add blob schedule to EL config files', [7840],
            'Fork별 blob 목표·최대 개수와 수수료 조정 계수를 실행 클라이언트 설정 파일에 추가', 'EL', {
              problem: 'Execution client도 eth_feeHistory 응답 등에 blob 최대 개수가 필요하지만, 이를 매 block Engine API로 전달받는 것은 과했음.',
              fix: 'Client 설정 파일에 fork별 blob 목표 개수, 최대 개수, 수수료 조정 계수를 담는 blobSchedule 항목을 추가.',
              pros: 'Blob 관련 값을 설정으로 조정할 수 있고, Engine API가 복잡해지지 않음.',
              cons: 'EIP에 명시된 한계 없음.'
            }]], 'Included 12']
      ]
    },
    {
      v: 'Dencun', title: 'Dencun Upgrade', names: 'Deneb (CL) + Cancun (EL)', d: '2024-03-13', dl: 'mainnet activation', kind: 'fork', tag: '', factsTop: true,
      tags: [['major', 'Mainnet 활성화 완료'], ['', 'Deneb(CL) + Cancun(EL)']],
      at: [['Block', '19,426,587'], ['Epoch', '269,568'], ['Slot', '8,626,176']],
      facts: [['Live on mainnet', '2024-03-13 13:55:35 UTC'], ['Deployment', 'Goerli 2024-01-17 → Sepolia 2024-01-30 → Holešky 2024-02-07 → Mainnet 2024-03-13'], ['Fork ID', '0x9f3d2254'], ['Geth', 'v1.13.12 (2024-02-09)', 1]],
      sum: 'L2 확장을 위해 blob transaction을 도입한 upgrade. headliner Proto-danksharding(EIP-4844)으로 L2가 데이터를 blob에 담아 올릴 수 있게 됐고, block당 blob은 목표 3개, 최대 6개로 시작.',
      groups: [
        ['EIPs', [
          ['Transient storage opcodes', [1153],
            'Transaction이 끝나면 지워지는 임시 저장소를 읽고 쓰는 opcode(TLOAD, TSTORE)', 'EL', {
              problem: '한 transaction 안에서 같은 contract가 여러 번 호출될 때 값을 공유하려면 storage를 써야 했는데, 비용이 컸음. Storage 환불도 transaction gas의 20%까지만 인정돼, 재진입 방지 잠금 같은 용도에 불리했음.',
              fix: 'Transaction이 끝나면 지워지는 transient storage와 이를 읽고 쓰는 TLOAD, TSTORE를 추가. 디스크에 접근하지 않아 storage보다 저렴함.',
              pros: '재진입 방지 잠금이나 한 transaction에서만 유효한 ERC-20 승인을 적은 gas로 구현할 수 있음. 환불 계산이 필요 없어 gas 규칙도 단순함.',
              cons: '이미 배포된 contract에는 효과가 없음. 값이 호출 종료 후에도 transaction이 끝날 때까지 남으므로, 지우지 않으면 같은 transaction의 다음 호출에서 bug가 생길 수 있음.'
            }],
          ['Beacon block root in the EVM', [4788],
            'Beacon 체인 block root를 contract에 저장해 EVM에서 읽을 수 있게 함', 'EL+CL', {
              problem: 'EVM에서 beacon chain의 block root를 직접 읽을 수 없어, contract가 consensus layer의 상태를 확인하려면 별도의 신뢰가 필요했음.',
              fix: 'Execution block header에 부모 beacon block의 root를 넣고, 최근 8,191개를 system contract에 저장.',
              pros: 'Contract가 validator 상태 등을 증명으로 확인할 수 있음. Staking pool, restaking, bridge가 외부에 맡기던 신뢰를 줄일 수 있음.',
              cons: '보관 범위는 약 하루치(8,191개)로, 그보다 오래된 root는 contract에서 바로 조회할 수 없음. State root가 아닌 block root라서 증명에 node가 몇 개 더 필요함.'
            }],
          ['Shard Blob Transactions', [4844],
            '대용량 데이터를 blob으로 담는 transaction 유형. EVM은 데이터 자체가 아닌 commitment만 읽을 수 있음', 'EL+CL', {
              problem: 'L2 rollup은 데이터를 calldata로 올려야 했고, 이 비용 때문에 L2 수수료도 많은 사용자에게 여전히 비쌌음. 근본 해결책인 data sharding은 구현에 오랜 시간이 필요했음.',
              fix: 'Blob을 담는 새 transaction 유형과 blob 전용 수수료 시장을 추가. Block당 목표는 약 0.375 MB(3개), 최대는 약 0.75 MB(6개). Blob은 약 18일이 지나면 삭제할 수 있음.',
              pros: 'Rollup이 calldata보다 저렴하게 데이터를 올릴 수 있음. Full sharding에서 쓸 형식을 미리 도입해, rollup은 데이터 처리 방식을 한 번만 바꾸면 됨.',
              cons: 'Sharding 전의 임시 방안이라 모든 consensus node가 blob 전체를 내려받아야 하고, beacon block당 bandwidth가 최대 약 0.75 MB 늘어남. EVM은 blob의 내용을 읽을 수 없음.'
            }],
          ['MCOPY - Memory copying instruction', [5656],
            '메모리 영역을 효율적으로 복사하는 opcode', 'EL', {
              problem: '메모리 복사 전용 opcode가 없어 MLOAD와 MSTORE를 반복하거나 identity precompile을 호출해야 했음. 256바이트를 복사하는 데 각각 최소 96 gas, 157 gas가 들었음.',
              fix: '메모리 영역을 한 번에 복사하는 MCOPY opcode를 추가.',
              pros: '256바이트 복사 비용이 27 gas로 줄어듦. Solidity나 Vyper 같은 언어에서 데이터 구조를 더 효율적으로 다룰 수 있음.',
              cons: 'Client가 중간 버퍼를 쓰는 방식으로 구현하면 DoS에 취약해질 수 있어 구현에 주의가 필요함.'
            }],
          ['SELFDESTRUCT only in same transaction', [6780],
            'SELFDESTRUCT가 잔액만 보내고 계정은 지우지 않게 변경. contract를 생성한 transaction 안에서 호출하면 기존대로 동작', 'EL', {
              problem: 'SELFDESTRUCT는 계정의 코드와 storage를 모두 지워 state를 크게 바꿈. 계정 데이터가 여러 key에 나뉘어 저장되는 Verkle tree에서는 이런 삭제를 지원할 수 없음.',
              fix: 'SELFDESTRUCT가 ETH 잔액만 보내고 코드와 storage는 지우지 않게 함. Contract를 만든 transaction 안에서 호출할 때만 기존처럼 삭제.',
              pros: 'Verkle tree 도입의 걸림돌을 줄임. 자금 회수 용도나, 생성과 삭제를 한 transaction에서 처리하는 용도는 그대로 동작함.',
              cons: 'SELFDESTRUCT 후 CREATE2로 같은 주소에 다시 배포하는 upgrade 방식은 더 이상 쓸 수 없음. 기존 contract가 자신을 수취인으로 지정해 ETH를 소각하던 방식도 동작하지 않음.'
            }],
          ['Perpetually Valid Signed Voluntary Exits', [7044],
            '서명한 자발적 종료 메시지가 이후 upgrade에서도 계속 유효하게 함', 'CL', {
              problem: '서명한 자발적 종료 메시지가 upgrade 두 번까지만 유효했음. Staking 운영자와 자금 소유자가 다르면 종료 메시지를 upgrade마다 새로 서명해 전달해야 했음.',
              fix: '종료 메시지의 서명 domain을 Capella fork 버전으로 고정해, 이후 upgrade에서도 계속 유효하게 함.',
              pros: 'Staking 운영 구조가 단순해지고, 관련 도구가 fork 버전 정보를 갱신하지 않아도 됨.',
              cons: 'Deneb domain으로 미리 서명한 종료 메시지는 인정되지 않음. Chain이 둘로 갈라지면 종료 메시지가 양쪽에서 모두 실행될 수 있으나, EIP는 자금이 위험해지지는 않는다고 설명.'
            }],
          ['Increase Max Attestation Inclusion Slot', [7045],
            '합의 투표를 block에 넣을 수 있는 기한을 다음 epoch의 마지막 slot까지로 연장', 'CL', {
              problem: 'Attestation은 만들어진 뒤 32 slot 안에만 block에 넣을 수 있었음. 이후 이 제한이 LMD-GHOST의 보안 증명과 빠른 확정 규칙에 맞지 않는다는 점이 확인됐음.',
              fix: 'Attestation을 다음 epoch의 마지막 slot까지 block에 넣을 수 있게 함. 이 기간에 들어간 attestation은 target이 맞으면 기본 보상을 받음.',
              pros: 'LMD-GHOST의 보안성이 높아지고, 일반적인 mainnet 조건에서 약 3~4 slot 만에 block을 확인하는 규칙을 쓸 수 있게 됨.',
              cons: 'Epoch 초반에 만든 attestation이 후반에 만든 것보다 block에 들어갈 기회가 많음. EIP는 보안에 미치는 알려진 부정적 영향은 없다고 설명.'
            }],
          ['Add Max Epoch Churn Limit', [7514],
            'epoch당 새로 활성화되는 validator 수의 상한을 8로 제한', 'CL', {
              problem: 'Validator 수에 비례해 epoch당 활성화 한도도 커져 validator가 지수적으로 늘 수 있었음. Validator가 늘면 P2P 메시지와 beacon state가 커져 consensus layer의 부담이 늘어남.',
              fix: 'Epoch당 활성화되는 validator 수를 최대 8로 제한해, 증가 속도를 지수적에서 선형으로 낮춤.',
              pros: 'Staking 비율이 급증하는 시점을 늦춰, 보상 구조 등 근본적인 해결책을 논의할 시간을 확보함.',
              cons: '증가 속도만 늦추는 조치로, 보상 구조 자체는 바꾸지 않음. 활성화에만 상한이 적용돼 진입 대기열과 종료 대기열의 처리 속도가 달라짐.'
            }],
          ['BLOBBASEFEE opcode', [7516],
            '현재 block의 blob 기본 수수료를 반환하는 opcode', 'EL', {
              problem: 'Contract가 현재 blob base fee를 읽을 방법이 없어, rollup이 blob 비용을 정산하려면 외부 정보를 믿어야 했음.',
              fix: '현재 block의 blob base fee를 반환하는 BLOBBASEFEE opcode(0x4a)를 2 gas로 추가.',
              pros: 'Rollup contract가 blob 비용을 외부 신뢰 없이 계산할 수 있음. Blob 비용 변동에 대비하는 gas futures도 구현할 수 있음.',
              cons: 'EIP에 명시된 한계 없음.'
            }]], 'Included 9']
      ]
    },
    {
      v: 'Shapella', title: 'Shapella Upgrade', names: 'Capella (CL) + Shanghai (EL)', d: '2023-04-12', dl: 'mainnet activation', kind: 'fork', tag: '', factsTop: true,
      tags: [['major', 'Mainnet 활성화 완료'], ['', 'Capella(CL) + Shanghai(EL)']],
      at: [['Block', '17,034,870'], ['Epoch', '194,048'], ['Slot', '6,209,536']],
      facts: [['Live on mainnet', '2023-04-12 22:27:35 UTC'], ['Deployment', 'Sepolia 2023-02-28 → Goerli 2023-03-14 → Mainnet 2023-04-12'], ['Fork ID', '0xdce96c2d'], ['Geth', 'v1.11.5 (2023-03-21)', 1]],
      sum: 'Staking한 ETH의 출금을 가능하게 한 upgrade. validator가 beacon chain에 예치한 ETH와 보상을 execution layer 주소로 출금할 수 있게 됨(EIP-4895). 두 layer가 동시에 활성화된 첫 upgrade이고, execution layer의 활성화 기준이 block 번호에서 timestamp로 바뀜.\n\nCapella(CL)는 전액 출금과 부분 출금, 출금 자격 증명을 BLS에서 execution layer 주소로 바꾸는 메시지(BLSToExecutionChange)를 추가.',
      groups: [
        ['EIPs', [
          ['Warm COINBASE', [3651],
            'Transaction 시작 시 COINBASE(block 수수료를 받는 주소)를 이미 접근한 주소로 처리해 접근 gas를 낮춤', 'EL', {
              problem: 'COINBASE 주소는 transaction 수수료를 받기 때문에 항상 읽히는데도, 처음 접근하는 주소(cold)로 취급돼 비용이 지나치게 높았음. 이 때문에 ETH 대신 ERC-20으로 지급할 유인이 있었음.',
              fix: 'Transaction을 시작할 때 COINBASE 주소를 이미 접근한 주소(warm)로 처리.',
              pros: 'COINBASE에 직접 지급하는 비용이 낮아짐. 실패한 transaction에는 지급하지 않는 조건부 지급을 더 저렴하게 쓸 수 있음.',
              cons: 'EIP에 명시된 한계 없음.'
            }],
          ['PUSH0 instruction', [3855],
            '상수 0을 스택에 넣는 opcode', 'EL', {
              problem: '0을 stack에 넣으려면 PUSH1 0을 써야 해서 실행에 3 gas, 코드에 2바이트가 들었음. 이를 아끼려고 상황에 따라 값이 달라질 수 있는 다른 opcode를 대신 쓰는 경우도 있었음.',
              fix: '0을 stack에 넣는 1바이트 opcode PUSH0(0x5f)을 2 gas로 추가.',
              pros: 'Contract 코드 크기와 배포 비용이 줄어듦. EIP 분석에서는 실행된 PUSH 명령의 약 11.5%가 0을 넣는 데 쓰였음.',
              cons: '배포된 contract 중 0x5f를 사용하던 것이 있으면 동작이 달라질 수 있음.'
            }],
          ['Limit and meter initcode', [3860],
            'Contract 생성 코드(initcode)의 최대 크기를 49,152바이트로 제한하고 32바이트마다 gas 2를 부과', 'EL', {
              problem: 'Client는 contract를 만들기 전에 initcode 전체를 분석해야 하지만, 이 작업에는 gas가 부과되지 않았고 initcode 크기에도 상한이 없었음.',
              fix: 'Initcode를 최대 49,152바이트(contract 코드 최대 크기의 2배)로 제한하고, 32바이트마다 2 gas를 부과.',
              pros: 'Initcode 분석을 악용하는 공격의 비용이 높아짐. 코드 크기와 위치 값이 16비트 안에 들어가 EVM 구현이 단순해짐.',
              cons: '상한을 넘는 initcode를 쓰는 생성은 실패함. 한 번에 여러 contract를 배포하는 factory가 상한에 걸릴 수 있음.'
            }],
          ['Beacon chain push withdrawals as operations', [4895],
            'Beacon chain의 validator 출금을 execution layer 주소의 잔액 증가로 반영. gas 비용 없음', 'EL', {
              problem: 'Beacon chain의 validator 출금을 EVM으로 보내는 방법이 없었음.',
              fix: 'Consensus layer가 처리한 출금을 block에 넣고, 지정된 주소의 잔액을 바로 늘림. 일반 transaction과 분리된 system 작업이며 gas가 들지 않음.',
              pros: '출금이 사용자의 transaction과 섞이지 않아 테스트와 보안 검토가 단순해짐. Block당 처리 개수가 제한돼 execution layer의 부담도 작음.',
              cons: '잔액만 늘리고 EVM 코드는 실행하지 않아, 출금받는 contract의 코드가 호출되지 않음. EIP는 프로토콜 구조가 사용자가 직접 찾아가는(pull) 방식보다 복잡하다고 설명.'
            }],
          ['Deprecate SELFDESTRUCT', [6049],
            'SELFDESTRUCT를 사용 중단 예정으로 공지. 이 upgrade에서 동작은 바뀌지 않음', 'EL', {
              problem: 'SELFDESTRUCT의 동작을 바꾸기로 의견이 모였지만, 개발자에게 이를 알리는 공식 경고가 없었음.',
              fix: 'SELFDESTRUCT를 사용 중단 예정(deprecated)으로 지정하고, 앞으로 동작이 바뀔 수 있으니 쓰지 말라고 경고.',
              pros: '호환되지 않는 변경이 적용되기 전에 개발자가 대비할 수 있음.',
              cons: '공지일 뿐 client 동작은 바뀌지 않음. 실제 변경은 Dencun의 EIP-6780에서 적용됨.'
            }]], 'Included 5']
      ]
    },
    {
      v: 'The Merge', title: 'The Merge', names: 'Bellatrix (CL) + Paris (EL)', d: '2022-09-15', dl: 'mainnet activation', kind: 'fork', tag: '', factsTop: true,
      tags: [['major', 'Mainnet 활성화 완료'], ['', 'Bellatrix(CL) + Paris(EL)']],
      at: [['Block', '15,537,394'], ['Epoch', '146,875'], ['Slot', '4,700,013']],
      facts: [['Live on mainnet', 'Paris (EL) 2022-09-15 06:42:59 UTC'], ['Bellatrix (CL)', '2022-09-06 11:34:47 UTC, Epoch 144,896'], ['Deployment', 'Ropsten 2022-06-08 → Sepolia 2022-07-06 → Goerli 2022-08-11 → Mainnet 2022-09-15'], ['Fork ID', '0xf0afd0e3 (Gray Glacier와 동일)'], ['Geth', 'v1.10.23 (2022-08-24)', 1]],
      sum: 'Ethereum의 합의 방식을 proof-of-work에서 proof-of-stake로 바꾼 upgrade. 기존 mainnet(execution layer)과 2020-12-01부터 따로 운영되던 beacon chain(consensus layer)이 합쳐짐. 채굴이 없어지고 validator가 block을 생성하며, 에너지 소비는 약 99.95% 감소.\n\n두 단계로 활성화됨. Bellatrix(CL)가 정해진 epoch에 먼저 활성화됐고, Paris(EL)는 정해진 시각이나 block 번호가 아니라 누적 난이도(Terminal Total Difficulty) 58750000000000000000000 도달로 활성화됨. 마지막 proof-of-work block은 15,537,393, 첫 proof-of-stake block은 15,537,394.\n\nNode 운영에 execution client와 consensus client가 모두 필요해짐.',
      groups: [
        ['EIPs', [
          ['Upgrade consensus to Proof-of-Stake', [3675],
            'Proof-of-work를 폐지하고 beacon chain 기반 proof-of-stake로 교체. block 구조, block 처리, fork choice 규칙을 이에 맞게 변경', 'EL', {
              problem: 'Ethereum mainnet은 proof-of-work로 합의했고, 2020년 12월부터 안정적으로 운영된 proof-of-stake beacon chain은 mainnet과 분리돼 있었음.',
              fix: 'Proof-of-work를 폐지하고 beacon chain이 합의를 맡게 함. 특정 block 번호 대신 누적 난이도(total difficulty)에 도달하면 전환하고, 난이도 등 필요 없어진 block 필드는 상수로 고정.',
              pros: '변경을 최소화해 대부분의 contract와 서비스가 전환 후에도 그대로 동작함. 누적 난이도를 기준으로 삼아, 소수의 hash power로 만든 chain이 전환을 가로채는 공격을 막음.',
              cons: 'Block 검증, 보상, fork choice 규칙이 하위 호환되지 않음. BLOCKHASH로 얻는 의사 난수는 이전보다 안전하지 않게 됨.'
            }],
          ['Supplant DIFFICULTY opcode with PREVRANDAO', [4399],
            'DIFFICULTY opcode(0x44)가 난이도 대신 beacon chain의 난수 값(RANDAO)을 반환하게 하고 이름을 PREVRANDAO로 변경', 'EL', {
              problem: 'Proof-of-stake로 전환하면 난이도가 0이 되어 DIFFICULTY opcode의 의미가 없어지고, 이 값을 난수처럼 쓰던 contract가 영향을 받게 됨.',
              fix: '같은 opcode(0x44)가 beacon chain의 RANDAO 난수를 반환하게 하고, 이름을 PREVRANDAO로 변경.',
              pros: 'DIFFICULTY로 난수를 얻던 contract가 수정 없이 동작함. 반환값이 2^64보다 크면 proof-of-stake로 전환됐다고 판단할 수 있음.',
              cons: 'Block 제안자가 일부러 block을 만들지 않는 방법으로 난수에 slot당 1비트만큼 영향을 줄 수 있음. 미래의 난수도 어느 정도 예측할 수 있음. DIFFICULTY 값이 작다고 가정한 contract는 문제가 생길 수 있음.'
            }]], 'Included 2']
      ]
    }
  ]
};
