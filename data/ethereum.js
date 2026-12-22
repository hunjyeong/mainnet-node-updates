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
    '최신 Geth v1.17.11 (2026-12-03)',
    'Geth에 들어간 Glamsterdam 일정은 Sepolia와 Hoodi뿐',
    'Hegotá mainnet은 2027년 2분기 예상, 미확정',
    'Hegotá 범위 논의 중'
  ],
  releases: [
    {
      v: 'Hegotá', title: 'Hegotá Upgrade', names: 'Heze (CL) + Bogotá (EL)', d: '2027', dl: 'planning', kind: 'plan', tag: '', factsTop: true,
      tags: [['up', '계획 단계'], ['', 'Bogotá(EL) + Heze(CL)']],
      facts: [['Mainnet (planned)', 'TBD (ethereum.org: Q2 2027, not yet confirmed)'], ['Deployment', 'TBD (no testnet dates set)'], ['Fork ID', 'TBD'], ['Geth', 'TBD (no release schedules it)', 1]],
      sum: '범위를 조정 중인 다음 upgrade. forkcast에 따르면 post-quantum 전환을 우선하기 위해 범위를 크게 줄였고, FOCIL(EIP-7805)이 제외되면서 Frame Transaction(EIP-8141)이 유일한 headliner로 남음.\n\n아래 상태는 2026-12-22 forkcast 기준이고, Considered 단계인 EIP는 없음. Meta EIP-8081의 목록은 2026-12-17 개발자 회의(ACDE 251) 결과가 반영되지 않아 forkcast와 다름.',
      groups: [
        ['EIPs', [
          ['Code-Controlled EOA Delegation', [7851],
            'EIP-7702로 위임한 EOA가 코드로 위임 대상을 바꾸고 기존 ECDSA 키의 권한을 영구히 끌 수 있게 함', 'EL'],
          ['Remove deposit and eth1data fields', [8015],
            'EIP-6110 전환 이후 쓰지 않는 예전 입금·Eth1 데이터 필드를 beacon block과 상태에서 제거', 'CL'],
          ['Frame Transaction', [8141],
            'Transaction을 여러 frame으로 나눠 검증, 실행, gas 지불 방식을 contract로 정할 수 있는 새 transaction 유형', 'EL'],
          ['Account Code Restricted ecRecover', [8151],
            '복구한 주소의 코드가 비어 있거나 EIP-7702 위임 표시일 때만 ecRecover가 주소를 반환', 'EL'],
          ['Reserve EXTENSION (0xae) opcode', [8163],
            '0xae를 이더리움 L1에서 쓰지 않는 opcode로 예약해 다른 EVM 체인이 확장 opcode용으로 쓰게 함', 'EL'],
          ['Disallow new 0x00 validators', [8365],
            '0x00 출금 자격 증명으로 새 validator를 만드는 입금을 처리하지 않음. 기존 0x00 validator는 영향 없음', 'CL'],
          ['Post-Quantum Material Registration', [8483],
            'Validator와 빌더의 실행 주소가 post-quantum 공개키 등의 자료를 미리 등록하는 요청 유형과 contract 추가', 'CL']], 'Scheduled 7'],
        ['', [
          ['Deactivate SELFDESTRUCT', [4758],
            'SELFDESTRUCT를 SENDALL로 바꿔 잔액만 보내고 코드와 저장소는 지우지 않음', 'EL'],
          ['Replace cumulative receipt fields', [8116],
            'Receipt의 누적 gas 사용량을 transaction별 gas 사용량으로 교체', 'EL'],
          ['SLH-DSA protocol verifiers for proof frames', [8562],
            'Frame Transaction의 증명 frame에서 post-quantum 서명 SLH-DSA를 검증하는 기능 추가', 'EL']], 'Proposed 3']
      ]
    },
    {
      v: 'Glamsterdam', title: 'Glamsterdam Upgrade', names: 'Gloas (CL) + Amsterdam (EL)', d: '2027-01-26', dl: 'mainnet target', kind: 'up', tag: '', factsTop: true,
      tags: [['up', '예정 · testnet 단계'], ['', 'Amsterdam(EL) + Gloas(CL)']],
      at: [['Block', 'TBD'], ['Epoch', '505,600'], ['Slot', '16,179,200']],
      facts: [['Mainnet (planned)', '2027-01-26 14:40:23 UTC'], ['Deployment', 'Sepolia 2026-10-06 → Hoodi 2026-12-15 → Mainnet 2027-01-26 (planned)'], ['Fork ID', 'TBD'], ['Geth', 'TBD (v1.17.11 schedules Sepolia and Hoodi only)', 1]],
      sum: 'Block 생성과 검증 방식을 바꿔 이더리움 L1의 처리량을 늘리는 upgrade. headliner는 block 제안자와 빌더의 분리를 프로토콜에 넣는 ePBS(EIP-7732)와, block이 접근한 상태를 기록해 병렬 처리를 가능하게 하는 Block-Level Access Lists(EIP-7928).\n\nMainnet epoch 505,600은 consensus layer 스펙 v1.7.0의 mainnet 설정에 들어 있고 forkcast도 1월 26일로 표기. 다만 Meta EIP-7773의 mainnet 칸은 비어 있고 ethereum.org는 "Date not yet confirmed"로 표기. forkcast 안내: 새 주소로 가는 첫 전송은 EIP-2780에 따라 204,600 gas, contract 작성자는 EIP-8037/8038 영향 확인 필요.',
      groups: [
        ['EIPs', [
          ['Resource-Based Intrinsic Transaction Gas', [2780],
            'Transaction 기본 비용 21,000 gas를 실제 쓰는 자원별 항목으로 분해. 기존 계정으로의 단순 전송은 21,000 유지, 새 계정을 만들면 추가 비용', 'EL'],
          ['SSZ ProgressiveContainer', [7495],
            '필드가 추가되거나 빠져도 각 필드의 Merkle tree 위치가 바뀌지 않는 SSZ 컨테이너 타입', 'CL'],
          ['Forward Compatible Consensus Data Structures', [7688],
            'Consensus layer 데이터 구조에 EIP-7495와 EIP-7916의 타입을 적용. Merkleization 방식만 바뀌고 직렬화는 그대로', 'CL'],
          ['ETH Transfers Emit a Log', [7708],
            '모든 ETH 전송이 로그를 남기게 함', 'EL'],
          ['Enshrined Proposer-Builder Separation', [7732],
            'Block 제안자와 빌더의 분리를 프로토콜에 넣고, 합의 검증과 실행 검증을 분리', 'CL'],
          ['Block Gas Accounting without Refunds', [7778],
            'Gas 환불을 block gas 한도 계산에서 빼지 않음. 사용자가 받는 환불은 그대로', 'EL'],
          ['SLOTNUM Opcode', [7843],
            '현재 block의 slot 번호를 반환하는 opcode', 'EL'],
          ['SSZ ProgressiveList', [7916],
            '짧은 리스트의 해시 횟수를 줄이고 최대 길이 제한이 없는 SSZ 리스트 타입', 'CL'],
          ['Block-Level Access Lists', [7928],
            'Block 실행 중 접근한 계정과 저장소 위치, 실행 후 값을 기록해 병렬 디스크 읽기와 병렬 검증을 지원', 'EL'],
          ['Increase Maximum Contract Size', [7954],
            'Contract 코드 최대 크기를 24 KiB에서 64 KiB로, initcode를 48 KiB에서 128 KiB로 상향', 'EL'],
          ['Increase Calldata Floor Cost', [7976],
            'calldata 최소 비용을 바이트당 10/40에서 64/64 gas로 올려 최대 block 크기를 축소', 'EL'],
          ['Increase Access List Cost', [7981],
            'Access list의 데이터 크기에도 비용을 매겨 calldata 최소 비용 우회를 막음', 'EL'],
          ['Deterministic Factory Contract', [7997],
            '여러 EVM 체인에서 같은 주소로 배포할 수 있도록 공용 CREATE2 factory contract를 정식 요건으로 지정', 'EL'],
          ['Backward Compatible SWAPN, DUPN, EXCHANGE', [8024],
            'Stack 깊이 16 제한을 넘어 더 깊은 위치에 접근하는 opcode 3개 추가', 'EL'],
          ['State Creation Gas Cost Increase', [8037],
            '새 상태를 만드는 작업의 gas 비용을 올리고 별도로 계량해 상태 증가를 억제', 'EL'],
          ['State-Access Gas Cost Update', [8038],
            '커진 상태 크기에 맞춰 계정과 저장소 접근 작업의 gas 비용을 상향', 'EL'],
          ['Exclude Slashed Validators from Proposing', [8045],
            'Slashed validator를 block 제안자 선정에서 제외', 'CL'],
          ['Increase Exit and Consolidation Churn', [8061],
            'Validator 종료 처리 한도를 약 4배, 통합 처리 한도를 약 2배로 상향', 'CL'],
          ['Remove SELFDESTRUCT Burn', [8246],
            'SELFDESTRUCT로 ETH가 소각되던 남은 경우를 없애고 잔액을 보존', 'EL'],
          ['Builder Execution Requests', [8282],
            'EIP-7732 빌더의 입금과 종료를 요청하는 전용 contract와 요청 유형 추가', 'CL']], 'Scheduled 20'],
        ['', [
          ['eth/70 - Partial Block Receipt Lists', [7975],
            'P2P 프로토콜에서 block receipt 목록을 나눠 요청할 수 있게 함', 'EL'],
          ['eth/72 - Sparse Blobpool', [8070],
            'Execution node가 blob 전체를 15% 확률로만 받고 나머지는 샘플링해 대역폭을 평균 약 4분의 1로 줄임', 'EL'],
          ['Cell-Level Deltas for Data Column Broadcast', [8136],
            'PeerDAS에서 데이터 열 전체 대신 필요한 셀만 주고받음. hard fork 없이 적용 가능', 'CL'],
          ['eth/71 - Block Access List Exchange', [8159],
            'Node끼리 Block-Level Access Lists를 주고받는 P2P 메시지 추가', 'EL'],
          ['snap/2 - BAL-Based State Healing', [8189],
            'Snap sync의 상태 복구를 trie node 대신 Block-Level Access Lists로 수행', 'EL']], 'Networking 5'],
        ['', [
          ['Compute Gas Cost Analysis', [7904],
            '연산 opcode의 실행 시간을 측정한 분석 문서. 초당 1억 gas 기준에서 gas 비용 변경이 필요 없다고 결론', 'EL'],
          ['Gas Limit Schedule', [8261],
            '합의 클라이언트가 epoch별 권장 gas 한도를 설정 파일에서 읽도록 권고. 스펙 v1.7.0의 mainnet 값은 epoch 505,600부터 200M', 'CL']], 'Informational 2']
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
            'blob 목표·최대 개수와 수수료 조정 계수만 바꾸는 소규모 fork 방식. Fusaka에서 도입', 'EL'],
          ['Hardfork Meta - BPO2', [8135],
            'BPO2의 활성화 시각과 blob 설정값을 기록한 문서']], 'Reference 2']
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
            'blob 목표·최대 개수와 수수료 조정 계수만 바꾸는 소규모 fork 방식. Fusaka에서 도입', 'EL'],
          ['Hardfork Meta - BPO1', [8134],
            'BPO1의 활성화 시각과 blob 설정값을 기록한 문서']], 'Reference 2']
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
            'BLS12-381 곡선 연산과 BLS 서명 검증을 효율적으로 처리하는 precompile', 'EL'],
          ['Serve historical block hashes from state', [2935],
            '최근 8,191개 block 해시를 시스템 contract 저장소에 보관', 'EL'],
          ['Supply validator deposits on chain', [6110],
            'Validator 입금 목록을 execution block에 직접 포함해 consensus layer의 입금 투표를 없앰', 'EL'],
          ['Execution layer triggerable withdrawals', [7002],
            '출금 자격 증명(0x01) 소유자가 validator 키 없이 execution layer에서 출금과 validator 종료를 요청', 'EL'],
          ['Increase the MAX_EFFECTIVE_BALANCE', [7251],
            'Validator 최대 유효 잔고를 32 ETH에서 2,048 ETH로 상향하고 최소 스테이킹 32 ETH는 유지', 'CL'],
          ['Move committee index outside Attestation', [7549],
            '서명 대상 메시지에서 위원회 인덱스를 빼 같은 내용의 합의 투표를 묶어 집계', 'CL'],
          ['Increase calldata cost', [7623],
            '데이터 위주 transaction의 calldata 비용을 바이트당 4/16에서 10/40 gas로 올려 최대 block 크기를 축소', 'EL'],
          ['eth/69 - history expiry and simpler receipts', [7642],
            'Node가 보유한 block 범위를 알리고, P2P 메시지에서 총 난이도와 receipt의 Bloom 필드를 제거. Pectra에서는 선택(MAY), 다음 upgrade까지 지원 필수(MUST)', 'EL'],
          ['General purpose execution layer requests', [7685],
            'Contract가 만든 요청을 execution layer에서 consensus layer로 전달하는 공통 형식', 'EL'],
          ['Blob throughput increase', [7691],
            'Block당 blob 목표를 3개에서 6개, 최대를 6개에서 9개로 상향', 'EL'],
          ['Set Code for EOAs', [7702],
            'EOA가 기존 smart contract 코드에 실행을 위임하도록 설정하는 transaction 유형', 'EL'],
          ['Add blob schedule to EL config files', [7840],
            'Fork별 blob 목표·최대 개수와 수수료 조정 계수를 실행 클라이언트 설정 파일에 추가', 'EL']], 'Included 12']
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
            'Transaction이 끝나면 지워지는 임시 저장소를 읽고 쓰는 opcode(TLOAD, TSTORE)', 'EL'],
          ['Beacon block root in the EVM', [4788],
            'Beacon 체인 block root를 contract에 저장해 EVM에서 읽을 수 있게 함', 'EL+CL'],
          ['Shard Blob Transactions', [4844],
            '대용량 데이터를 blob으로 담는 transaction 유형. EVM은 데이터 자체가 아닌 commitment만 읽을 수 있음', 'EL+CL'],
          ['MCOPY - Memory copying instruction', [5656],
            '메모리 영역을 효율적으로 복사하는 opcode', 'EL'],
          ['SELFDESTRUCT only in same transaction', [6780],
            'SELFDESTRUCT가 잔액만 보내고 계정은 지우지 않게 변경. contract를 생성한 transaction 안에서 호출하면 기존대로 동작', 'EL'],
          ['Perpetually Valid Signed Voluntary Exits', [7044],
            '서명한 자발적 종료 메시지가 이후 upgrade에서도 계속 유효하게 함', 'CL'],
          ['Increase Max Attestation Inclusion Slot', [7045],
            '합의 투표를 block에 넣을 수 있는 기한을 다음 epoch의 마지막 slot까지로 연장', 'CL'],
          ['Add Max Epoch Churn Limit', [7514],
            'epoch당 새로 활성화되는 validator 수의 상한을 8로 제한', 'CL'],
          ['BLOBBASEFEE opcode', [7516],
            '현재 block의 blob 기본 수수료를 반환하는 opcode', 'EL']], 'Included 9']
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
            'Transaction 시작 시 COINBASE(block 수수료를 받는 주소)를 이미 접근한 주소로 처리해 접근 gas를 낮춤', 'EL'],
          ['PUSH0 instruction', [3855],
            '상수 0을 스택에 넣는 opcode', 'EL'],
          ['Limit and meter initcode', [3860],
            'Contract 생성 코드(initcode)의 최대 크기를 49,152바이트로 제한하고 32바이트마다 gas 2를 부과', 'EL'],
          ['Beacon chain push withdrawals as operations', [4895],
            'Beacon chain의 validator 출금을 execution layer 주소의 잔액 증가로 반영. gas 비용 없음', 'EL'],
          ['Deprecate SELFDESTRUCT', [6049],
            'SELFDESTRUCT를 사용 중단 예정으로 공지. 이 upgrade에서 동작은 바뀌지 않음', 'EL']], 'Included 5']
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
            'Proof-of-work를 폐지하고 beacon chain 기반 proof-of-stake로 교체. block 구조, block 처리, fork choice 규칙을 이에 맞게 변경', 'EL'],
          ['Supplant DIFFICULTY opcode with PREVRANDAO', [4399],
            'DIFFICULTY opcode(0x44)가 난이도 대신 beacon chain의 난수 값(RANDAO)을 반환하게 하고 이름을 PREVRANDAO로 변경', 'EL']], 'Included 2']
      ]
    }
  ]
};
