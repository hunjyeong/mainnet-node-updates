// Solana 업그레이드(upgrades)와 Agave 릴리스(releases) 데이터. 필드 설명은 ../data.js 맨 위 주석에 있다.
const SIMD = 'https://github.com/solana-foundation/solana-improvement-documents/';
// SIMD 번호별 문서 링크
const SIMD_URLS = {
  266: SIMD + 'blob/main/proposals/0266-efficient-token-program.md',
  268: SIMD + 'blob/main/proposals/0268-raise-cpi-nesting-limit.md',
  286: SIMD + 'blob/main/proposals/0286-raise-block-limits-to-100M.md',
  290: SIMD + 'blob/main/proposals/0290-relax-fee-payer-constraint.md',
  296: SIMD + 'blob/main/proposals/0296-larger-transactions.md',
  302: SIMD + 'blob/main/proposals/0302-bn254-g2-syscalls.md',
  326: SIMD + 'blob/main/proposals/0326-alpenglow.md',
  357: SIMD + 'blob/main/proposals/0357-alpenglow_validator_admission_ticket.md',
  384: SIMD + 'blob/main/proposals/0384-alpenglow-migration.md',
  385: SIMD + 'blob/main/proposals/0385-transaction-v1.md',
  387: SIMD + 'blob/main/proposals/0387-bls-pubkey-management-in-vote-account.md',
  388: SIMD + 'blob/main/proposals/0388-bls12-381-syscalls.md',
  437: SIMD + 'blob/main/proposals/0437-incremental-rent-reduction.md',
  460: SIMD + 'blob/main/proposals/0460-virtual-address-space-adjustments.md',
  500: SIMD + 'blob/main/proposals/0500-disable-deployment-of-sbpf-v0-v1-v2.md',
  504: SIMD + 'blob/main/proposals/0504-stricter-shred-validation.md',
  529: SIMD + 'blob/main/proposals/0529-big-integer-modexp-syscall.md',
  550: SIMD + 'blob/main/proposals/0550-double-disinflation.md',
  525: SIMD + 'pull/525',
  565: SIMD + 'blob/main/proposals/0565-secp256r1-syscalls.md',
  567: SIMD + 'blob/main/proposals/0567-cu-optimized-ata-program.md',
  582: SIMD + 'blob/main/proposals/0582-instruction-cpi-limit.md',
  596: SIMD + 'blob/main/proposals/0596-increase-txv1-account-lock-limit-to-96.md',
  607: SIMD + 'blob/main/proposals/0607-remove-runtime-float-ops.md',
  648: SIMD + 'blob/main/proposals/0648-loaderv3-unbounded-instruction-data.md',
  670: SIMD + 'blob/main/proposals/0670-abiv1-invoke-signed-v2.md',
  683: SIMD + 'blob/main/proposals/0683-input-metadata-vm-registers-r3-r5.md',
  684: SIMD + 'blob/main/proposals/0684-loader-v3-allow-prefunded-programdata.md',
  685: SIMD + 'blob/main/proposals/0685-loader-v3-remove-extend-program.md',
  688: SIMD + 'blob/main/proposals/0688-single-program-runtime-environment.md',
  690: SIMD + 'blob/main/proposals/0690-hash-validation-in-program-upgrades.md',
  743: SIMD + 'blob/main/proposals/0743-increase-txv1-account-lock-limit-to-128.md',
  759: SIMD + 'blob/main/proposals/0759-typed-transaction-signers.md'
};
// Agave Releases 기준: Mainnet 권장 또는 사용 가능 문구가 있는 release, GitHub Latest로 지정된 release, 최신 pre-release만 넣는다. alpha·beta와 "Testnet·Devnet 권장"만 적힌 release는 뺀다.
// v4.3, v4.2, v4.1의 날짜는 release schedule의 mainnet 일반 채택 권장일, Breaking 항목은 CHANGELOG 기준이다.
const SOLANA = {
  id: 'solana',
  name: 'Solana',
  client: 'Agave',
  repo: 'anza-xyz/agave',
  specsLabel: 'Node client',
  specs: [
    ['Agave', 'https://github.com/anza-xyz/agave/releases'],
    ['Firedancer', 'https://github.com/firedancer-io/firedancer/releases']
  ],
  sources: [
    ['Agave CHANGELOG (v4.5)', 'https://github.com/anza-xyz/agave/blob/v4.5/CHANGELOG.md'],
    ['Solana Upgrades', 'https://solana.com/upgrades'],
    ['Feature Gate Tracker', 'https://github.com/anza-xyz/agave/wiki/Feature-Gate-Tracker-Schedule'],
    ['SIMDs', 'https://github.com/solana-foundation/solana-improvement-documents'],
    ['Solana Status', 'https://status.solana.com/'],
    ['Solana Changelog', 'https://solana.com/changelog']
  ],
  status: 'status.solana.com 기준 2026-12-26 Mainnet Beta 클러스터와 RPC node 정상(All Systems Operational), 최근 15일 장애 보고 없음.',
  upgrades: {
    title: 'Network Upgrades',
    refs: 'simd',
    refUrls: SIMD_URLS,
    releases: [
      {
        v: 'Solana 3.0', title: 'Solana 3.0 Upgrade', d: '2027-02', dl: 'expected', kind: 'plan', tag: '', factsTop: true, tags: [],
        facts: [['Mainnet (planned)', 'Feb 2027'], ['Agave', 'v5.0 (no release candidate yet, general adoption target 2027-01-25)'], ['Firedancer', 'v27.01']],
        sum: 'Agave에서 읽기용 RPC를 떼어내고 post-quantum 서명 transaction을 추가하는 upgrade. 모두 개발 중.',
        groups: [
        ['Features', [
          ['Typed Transaction Signers', [759], '새 v2 transaction 형식으로 Ed25519 외의 서명 방식을 허용. 첫 방식은 post-quantum 서명 ML-DSA-44', 'Not scheduled'],
          ['128 Accounts per V1 Transaction', [743], 'V1 transaction의 계정 한도를 96개에서 128개로 확대. SIMD-0596이 먼저 활성화돼야 함', 'Not scheduled'],
          ['RPC 2.0 and Agave RPC Removal', [], 'Agave v5.0이 읽기 method 31개의 제공을 중단하고 RPC 2.0(Cloudbreak, Superbank)이 대신 제공할 계획. 자체 RPC node 운영자는 v5.0으로 올리기 전에 이전 필요. Feature gate 없이 node upgrade 시점에 적용', 'No feature gate']], 'Planned 3']
        ]
      },
      {
        v: 'Solana 2.0', title: 'Solana 2.0 Upgrade', d: '2026-12', dl: 'expected', kind: 'up', tag: '', factsTop: true, tags: [],
        facts: [['Mainnet (planned)', 'Dec 2026 (feature activation not before 2026-12-14)'], ['Agave', 'v4.5 (recommended for general adoption 2026-12-08)'], ['Firedancer', 'v26.12']],
        sum: 'Rent 인하, CPI 비용 절감, SOL 인플레이션 감소 가속, 프로그램 배포 간소화를 묶은 upgrade. 이 upgrade의 기능 중 mainnet에서 활성화된 것은 아직 없음.\n\nTestnet queue는 Feature Gate Tracker의 testnet 활성화 대기 목록에 있다는 뜻이고, Not scheduled는 그 목록에 아직 없다는 뜻.',
        groups: [
        ['SIMDs', [
          ['Raise CPI Nesting Limit', [268], '프로그램 간 중첩 호출(CPI) 깊이를 4단계에서 8단계로 확대', 'Not scheduled'],
          ['Relax Fee-Payer Constraint', [290], '수수료 지불 계정이 유효하지 않은 blockhash transaction이 있어도 block 전체를 거부하지 않고 그 transaction만 실행하지 않음', 'Testnet queue'],
          ['Alpenglow Fast Leader Handover', [326], 'Leader가 부모 block의 인증을 기다리지 않고 block 생성을 시작. 한 slot에 bank가 둘 이상 생길 수 있어 Geyser 수신 측은 slot과 bank_id로 구분해야 함', 'Not scheduled'],
          ['Incremental Rent Reduction (step 4)', [437], '바이트당 rent를 2,575에서 1,322 lamports로 인하', 'Testnet queue'],
          ['Incremental Rent Reduction (step 5)', [437], '바이트당 rent를 1,322에서 696 lamports로 인하. 최초 6,960 대비 90% 감소', 'Not scheduled'],
          ['Stricter Shred Validation', [504], '유효하지 않은 shred를 거르는 규칙을 명문화해 client 간 동작을 통일', 'Testnet queue'],
          ['Big Integer ModExp Syscall', [529], '큰 정수의 모듈러 거듭제곱 syscall 추가. 프로그램에서 RSA 서명을 검증할 수 있음', 'Testnet queue'],
          ['Double Disinflation Rate', [550], 'SOL 인플레이션율의 연간 감소 폭을 15%에서 30%로 확대', 'Testnet queue'],
          ['secp256r1 Curve Syscalls', [565], 'secp256r1 곡선 연산 syscall 추가. 프로그램에서 passkey 서명을 직접 검증할 수 있음', 'Testnet queue'],
          ['CU-optimized ATA Program', [567], 'Associated Token Account 프로그램을 같은 주소에서 compute unit을 평균 81% 덜 쓰는 구현으로 교체', 'Testnet queue'],
          ['Early Detection of Instruction Trace Overflow', [582], 'CPI를 포함해 instruction 64개 한도를 넘는 transaction을 더 일찍 실패 처리', 'Not scheduled'],
          ['Increase V1 Transaction Account Limit to 96', [596], 'V1 transaction의 계정 한도를 64개에서 96개로 확대. Legacy와 v0은 64개 유지', 'Not scheduled'],
          ['Remove Floating Point from Runtime', [607], '인플레이션과 rent 계산을 부동소수점에서 정수 연산으로 교체', 'Testnet queue'],
          ['Unbound LoaderV3 Instruction Data', [648], '프로그램 배포 instruction의 1,232 바이트 제한을 없애 배포에 필요한 transaction 수를 줄임', 'Not scheduled'],
          ['ABIv1 invoke_signed V2 Syscall', [670], '계정 정보 전달 방식을 개선한 새 CPI syscall로 메모리 부담을 줄임', 'Not scheduled'],
          ['Pass ABIv1 Input Metadata in Registers r3-r5', [683], '입력 정보를 VM register로 넘겨 프로그램이 위치를 계산하거나 길이를 읽지 않게 함', 'Not scheduled'],
          ['Loader V3: Allow Prefunded ProgramData', [684], 'ProgramData 주소에 미리 입금된 SOL이 있어도 배포를 허용', 'Not scheduled'],
          ['Loader V3: Remove ExtendProgram', [685], 'ExtendProgram instruction 제거. 활성화 후 호출하면 실패하며, Upgrade가 크기를 자동 조정', 'Testnet queue'],
          ['Single Program Runtime Environment', [688], '배포 검증 기준을 다음 slot이 아닌 현재 slot의 runtime 환경으로 변경', 'Not scheduled'],
          ['Hash Validation in Program Upgrades', [690], 'Core BPF 프로그램의 이전과 upgrade에 hash 검증 단계 추가', 'Testnet queue']], 'SIMDs 19 (SIMD-0437 has two steps)']
        ]
      },
      {
        v: 'Solana 1.0', title: 'Solana 1.0 Upgrade', d: '2026-11', dl: 'shipped', kind: 'live', tag: '', factsTop: true, tags: [],
        facts: [['Mainnet', 'Shipped Nov 2026, all features active since 2026-12-10'], ['Agave', 'v4.4.1'], ['Firedancer', 'v26.10.8']],
        sum: '계정 데이터 복사를 없애고 새 프로그램 배포를 sBPFv3로 통일한 upgrade.',
        groups: [
        ['Features', [
          ['Virtual Address Space Adjustments', [460], '프로그램의 모든 메모리 접근을 검사. 계정 범위를 벗어난 읽기 등 규칙을 어긴 instruction은 실패. Epoch 1096 (2026-11-24) 활성화', 'Live'],
          ['Account Data Direct Mapping', [], '계정 데이터를 복사하지 않고 VM에 직접 연결해 instruction당 최대 4번의 복사를 제거. SIMD-0219에서 나온 변경이며 자체 SIMD 번호는 없음. Epoch 1097 (2026-11-25) 활성화', 'Live'],
          ['sBPFv3 Programs', [500], '새 배포와 upgrade는 sBPFv3로 빌드한 프로그램만 허용. 이미 배포된 프로그램은 계속 동작. Epoch 1111 (2026-12-10) 활성화', 'Live']], 'Live 3']
        ]
      }
    ]
  },
  releasesTitle: 'Agave Releases',
  refUrls: SIMD_URLS,
  releases: [
    {
      v: 'v4.5.2', d: '2026-12-22', kind: 'patch', tag: 'v4.5.2',
      tags: [['', 'Patch'], ['', 'GitHub Latest'], ['', 'Mainnet 사용 가능']],
      facts: [['GitHub 표시', 'Latest'], ['사용 범위', 'Testnet, Devnet, Mainnet Beta에 적합한 안정 release']],
      sum: 'v4.5.1 이후 backport 3건을 묶은 patch. 중단된 block에서 생기는 메모리 누수를 수정. Pre-release로 게시됐다가 정식 release로 바뀌어 GitHub Latest로 지정됨.',
      groups: [['변경', [
        ['Scheduler: 중단된 block에서 해제되지 않던 메모리를 해제', [17564]],
        ['Vendored quinn, quinn-proto crate 갱신', [17562]],
        ['Feature set: 어디에도 활성화되지 않은 inflation feature(full_inflation::devnet_and_testnet) 제거', [17544]]]]]
    },
    {
      v: 'v4.5.1', d: '2026-12-16', kind: 'patch', tag: 'v4.5.1',
      tags: [['', 'Patch'], ['', 'Mainnet 사용 가능']],
      facts: [['사용 범위', 'Testnet, Devnet, Mainnet Beta에 적합한 안정 release']],
      sum: 'v4.5.0 이후 backport 묶음. Slot당 entry 바이트 예산을 절반으로 줄이는 runtime 변경이 들어 있음.',
      groups: [['변경', [
        ['Runtime: slot당 entry 바이트 예산을 절반으로 축소 (block 크기 목표 20MiB에서 10MiB로)', [17424]],
        ['Runtime 성능: 수정된 계정의 lt hash를 slot 끝에 최종 상태로 한 번만 계산', [17373]],
        ['Snapshot: 더 이상 읽지 않는 manifest의 stakes 필드를 비워 크기 축소', [17367]],
        ['accounts-db: write cache 메모리 사용량 metric을 더 정확하게 집계, metric 이름 변경', [17454]]]]]
    },
    {
      v: 'v4.5.0', d: '2026-12-08', kind: 'major', tag: 'v4.5.0',
      tags: [['major', '안정 release · 4.5 첫 버전']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장 (general adoption)', 1], ['Testnet·devnet', '권장']],
      sum: '4.5 계열 첫 안정판. solana.com/upgrades는 2026년 12월 예정인 "Solana 2.0" upgrade의 지원 client를 Agave v4.5로 표기. Validator 명령과 CLI에 호환성이 깨지는 변경이 있음.',
      groups: [
        ['운영자 조치 필요 (Breaking)', [
          ['repair-shred-from-peer에 --pubkey 필수 (Alpenglow 전환 때문)', []],
          ['cargo-build-sbf·cargo-test-sbf가 release에 더는 포함되지 않음, 별도 설치 필요', []],
          ['Solana CLI가 v1 transaction(txv1) 생성, 미지원 하드웨어 지갑은 동작 안 할 수 있음', []],
          ['solana program deploy가 임시 keypair를 기본 생성하지 않음, 필요하면 --generate-ephemeral-program-id 지정', []],
          ['withdraw-from-vote-account --sign-only에 --allow-vat-withdrawal 필수', []],
          ['solana-genesis의 --alpenglow 옵션 제거', []],
          ['macOS x86-64, Windows 사전 빌드 바이너리 제공 중단', []]]],
        ['Validator 변경', [
          ['기본 전체 snapshot 간격 200,000 slot', []],
          ['Banking trace 제거, 기존 banking_trace 디렉터리 삭제 가능', []],
          ['폐기 예정 flag: --vote-use-quic, --enable-banking-trace, --tpu-max-connections-per-peer, --require-tower', []],
          ['Turbine: root slot보다 100분 넘게 앞선 shred 거부', [17321]],
          ['아직 어느 network에도 활성화되지 않은 v4.4, v4.5 feature gate의 키를 multisig 키로 교체', [17335]]]],
        ['CLI', [
          ['withdraw-from-vote-account가 다음 epoch의 VAT(Validator Admission Ticket) 납부액을 남기고 출금', []],
          ['solana-test-validator와 solana-genesis가 Alpenglow를 genesis부터 활성화', []]]],
        ['RPC', [
          ['폐기 예정: getProgramAccounts, getLargestAccounts, getSupply, getTokenLargestAccounts, getTokenAccountsByOwner, getTokenAccountsByDelegate, /v0/circulating-supply', []],
          ['getAccountInfo, getMultipleAccounts를 --full-rpc-api 없이도 제공', []],
          ['getFeeForMessage가 메시지만으로 수수료 계산, blockhash가 만료돼도 null을 반환하지 않음', []],
          ['getVatActiveSetRankMap 추가', []],
          ['Block 수익 공유가 켜지면 getBlock, getInflationReward에 block 보상 별도 표기', []]]]
      ]
    },
    {
      v: 'v4.5.0-rc.1', d: '2026-11-27', kind: 'rc', tag: 'v4.5.0-rc.1',
      tags: [['', 'Mainnet upgrade 후보']],
      facts: [['권장 범위', 'Mainnet-beta 20% 채택 권장', 1], ['Testnet·devnet', '권장']],
      sum: '4.5 mainnet upgrade 후보. 스테이크 기준 20%까지만 먼저 올리도록 안내된 버전.',
      groups: [['변경', [
        ['Votor: 보상 대상 투표를 reward leader에게 3번 추가 전송', [17098]],
        ['BLS 서명 검증: 압축 서명이 든 certificate는 거부하되 보낸 validator는 차단하지 않음', [17109]],
        ['AccessViolationHandler를 Firedancer와 같은 동작으로 수정, protocol 변경 없음', [17083]],
        ['Vendored quinn crate 갱신', [17132]]]]]
    },
    {
      v: 'v4.4.2', d: '2026-11-27', kind: 'patch', tag: 'v4.4.2',
      tags: [['', 'Patch']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장', 1]],
      sum: '4.4 계열 patch. RPC endpoint 하나가 --full-rpc-api 필요로 바뀜.',
      groups: [['변경', [
        ['RPC: /v0/circulating-supply에 --full-rpc-api 필요 (Breaking)', [16999]],
        ['tpu-client-next: 쓰지 않는 TLS early data 끔', [17070]],
        ['Vendored quinn crate 갱신', [17131]]]]]
    },
    {
      v: 'v4.4.1', d: '2026-11-05', kind: 'patch', tag: 'v4.4.1',
      tags: [['', 'Patch'], ['', 'Solana 1.0 지원 client']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장', 1], ['Testnet·devnet', '권장']],
      sum: 'solana.com/upgrades가 2026년 11월 출시된 "Solana 1.0"의 지원 client로 표기한 버전.',
      groups: [['변경', [['SVM: 계정 로딩에 ProgramData 크기 하한(loaderv3_programdata_size_floor) 적용', [16775]]]]]
    },
    {
      v: 'v4.4.0', d: '2026-10-28', kind: 'major', tag: 'v4.4.0',
      tags: [['major', '안정 release · 4.4 첫 버전']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장', 1], ['Testnet·devnet', '권장']],
      sum: '4.4 계열 첫 안정판. 외부 scheduler 인터페이스 버전이 올라가 연결된 scheduler는 갱신이 필요함.',
      groups: [
        ['운영자 조치 필요 (Breaking)', [
          ['scheduler-bindings 버전 5, 외부 scheduler 갱신 필요', []],
          ['--experimental-retransmit-xdp-interface, -cpu-cores, -zero-copy flag 제거. --xdp-interface, --xdp-cpu-cores, --xdp-zero-copy로 대체', []]]],
        ['변경', [
          ['투표 보상: vote 계정 생성 시 불필요한 0 채우기 제거', [16386]],
          ['SIMD-0550 feature gate 키 교체', [16503]],
          ['Windows 사전 빌드 중단', [16469]],
          ['RPC: getTransaction, getSignatureStatuses에 minContextSlot 지원', []],
          ['RPC: getLeaderSchedule에 지정한 identity가 schedule에 없으면 새 오류 코드 -32022 반환', []],
          ['RPC: accountSubscribe, programSubscribe가 binary 계정 데이터에 dataSlice 적용', []],
          ['CLI: leader-schedule에 --key-by-vote-account 추가', []]]]
      ]
    },
    {
      v: 'v4.4.0-rc.1', d: '2026-10-26', kind: 'rc', tag: 'v4.4.0-rc.1',
      tags: [['', 'Mainnet upgrade 후보']],
      facts: [['권장 범위', 'Mainnet-beta 10% 채택 권장', 1], ['Testnet·devnet', '권장']],
      sum: '4.4 mainnet upgrade 후보. 스테이크 기준 10%까지만 먼저 올리도록 안내된 버전.',
      groups: [['주요 변경', [
        ['Streamer: unstaked 연결 한도를 2,000개에서 3,000개로 상향, 전체 포화 시 연결당 보장량은 200 TPS에서 100 TPS로 축소', [15912]],
        ['Streamer: 포화 상태가 아닐 때 unstaked peer당 한도를 200 TPS에서 400 TPS로 상향', [15913]],
        ['accounts-db: Alpenglow에서도 write cache에 32 slot을 유지해 storage 읽기 감소', [16263]],
        ['Remote wallet: 새 버전 Solana 앱이 더 긴 앱 설정을 반환하는 Ledger에서 나던 오류 수정', [15853]]]]]
    },
    {
      v: 'v4.3', d: '2026-09-21', kind: 'major', tag: '', factsTop: true, tags: [], refs: 'simd',
      relTags: ['v4.3.0', 'v4.3.2'],
      facts: [['Mainnet', 'Recommended for general adoption 2026-09-21'], ['Releases', 'v4.3.0 (2026-09-18), latest v4.3.2 (2026-10-15)'], ['Feature gates', 'All listed gates active on mainnet since 2026-12-09']],
      sum: '합의 프로토콜을 TowerBFT에서 Alpenglow로 바꾼 버전. TowerBFT에서 약 12.8초 걸리던 block 확정을 약 150ms로 줄이는 것이 목표.',
      groups: [
      ['Features', [
        // 약 150ms는 solana.com의 목표치. 단일 RPC node로 잰 외부 측정값은 측정 방식의 한계가 있어 싣지 않는다.
        ['Alpenglow', [326, 384], '투표와 block 확정을 맡는 Votor를 적용해, validator가 직접 주고받는 1~2회 투표로 block을 확정. Block 전파 방식을 바꾸는 Rotor는 다음 단계이며 일정 미정. 활성화 때 validator는 Agave 기반 client v4.3.2가 필요했고 Firedancer는 지원되지 않음. Epoch 1064 (2026-10-21) 활성화, slot 459,653,000부터 Alpenglow로 합의', 'Live', {
          problem: 'TowerBFT는 투표를 transaction으로 보내 block에 기록하고, 그 위로 32 slot만큼 투표가 쌓여야 block을 확정함. Slot 400ms 기준 약 12.8초, 200ms 기준 약 6.4초. 투표가 network와 연산 자원을 쓰고, 프로토콜의 안전성 증명이 없음.',
          fix: 'Validator끼리 투표를 직접 보내고 BLS 서명으로 묶어 certificate를 만듦. 1차 투표에서 stake의 80% 이상이 찬성하면 바로 확정하고, 60% 이상이면 2차 투표에서 다시 60% 이상이 찬성할 때 확정. Skip 투표가 60% 이상이면 그 slot은 건너뜀.',
          pros: '확정 시간 목표 약 150ms. 악의적인 stake 20%에 더해 offline stake 20%까지 견딤. Transaction 실행, 형식, 수수료는 그대로임.',
          cons: '악의적인 stake를 견디는 한도는 20%로, 2회 투표 방식의 33%보다 낮음. 합의에 참여하는 validator는 최대 2,000개. 투표 transaction이 block에서 빠져 transaction 수와 TPS가 실제 사용량과 무관하게 낮아짐. confirmed와 finalized가 같은 상태를 뜻하게 됐고, confirmed는 이후 release에서 제거될 예정.' }],
        ['Incremental Rent Reduction (step 3)', [437], '바이트당 rent를 5,080에서 2,575 lamports로 인하. Epoch 1110 (2026-12-09) 활성화', 'Live']], 'Live 2'],
      ['운영자 조치 필요 (Breaking)', [
        ['BigTable flag를 켠 상태에서 연결에 실패하면 validator가 종료됨', []],
        ['유효하지 않은 vote 계정이 든 snapshot은 로딩 실패', []],
        ['Banking trace 기본 꺼짐, --enable-banking-trace로 켬', []],
        ['--tpu-connection-pool-size 제거', []]]],
      ['CLI', [
        ['vote-update-commission-bps, vote-update-commission-collector 추가', []]]]
      ]
    },
    {
      v: 'v4.2', d: '2026-08-11', kind: 'major', tag: '', factsTop: true, tags: [], refs: 'simd',
      relTags: ['v4.2.0', 'v4.2.1', 'v4.2.2'],
      facts: [['Mainnet', 'Recommended for general adoption 2026-08-11'], ['Releases', 'v4.2.0 (2026-08-07), latest v4.2.2 (2026-08-28)'], ['Feature gates', 'All listed gates active on mainnet since 2026-10-09']],
      sum: 'Slot 시간을 절반으로 줄이고, transaction 최대 크기를 늘리고, rent 인하를 시작한 버전.',
      groups: [
      ['Features', [
        ['Larger Transaction Sizes', [296, 385], 'V1 transaction 형식을 추가해 최대 크기를 1,232에서 4,096 바이트로 확대. RPC node는 v4.2.2 이상 필요. Epoch 1035 (2026-09-15) 활성화', 'Live'],
        ['Incremental Rent Reduction (steps 1-2)', [437], '바이트당 rent를 6,960에서 5,080 lamports로 인하. Epoch 1028 (2026-09-03), epoch 1033 (2026-09-11) 활성화', 'Live'],
        ['Reduced Slot Times', [525], 'Slot 시간을 400ms에서 200ms로 네 단계에 걸쳐 단축. Epoch 1020 (2026-08-21), 1024 (2026-08-28), 1037 (2026-09-18), 1053 (2026-10-09)에 50ms씩 적용. Epoch는 약 48시간에서 24시간으로, blockhash 만료는 약 60초에서 30초로 짧아짐', 'Live']], 'Live 3'],
      ['운영자 조치 필요 (Breaking)', [
        ['Linux에서 XDP 전송(copy mode)이 기본으로 켜짐. CAP_NET_ADMIN, CAP_NET_RAW 권한 필요, 끄려면 --no-xdp', []],
        ['jsonParsed의 confidential transfer 입출금에서 source, destination 대신 account 필드 사용', []],
        ['v1.5 이전 형식(bincode)의 blockstore reward 기록 읽기 지원 종료', []]]]
      ]
    },
    {
      v: 'v4.1', d: '2026-06-29', kind: 'major', tag: '', factsTop: true, tags: [], refs: 'simd',
      relTags: ['v4.1.0', 'v4.1.1', 'v4.1.2'],
      facts: [['Mainnet', 'Recommended for general adoption 2026-06-29'], ['Releases', 'v4.1.0 (2026-06-26), latest v4.1.2 (2026-07-10)'], ['Feature gates', 'All listed gates active on mainnet since 2026-07-29']],
      sum: 'Block 용량을 늘리고 Alpenglow 전환에 필요한 validator 등록 절차를 추가한 버전. 기능 분류는 solana.com/upgrades 기준이며, 일부는 이전 버전부터 지원됨 (SIMD-0286 v3.0.0, SIMD-0266 v3.1.7, SIMD-0302와 SIMD-0388 v4.0.0).',
      groups: [
      ['Features', [
        ['Optimized Token Program (p-token)', [266], 'Token 프로그램을 compute unit을 95~98% 덜 쓰는 구현으로 교체. Epoch 971 활성화', 'Live'],
        ['100M CU Blocks', [286], 'Block당 compute unit 한도를 60M에서 100M으로 확대. Epoch 1009 (2026-07-29) 활성화', 'Live'],
        ['BN254 G2 Syscalls', [302], '영지식 증명 검증에 쓰는 BN254 G2 연산 syscall 추가. Epoch 985 활성화', 'Live'],
        // SIMD-0357의 1.6 SOL은 epoch 48시간 기준. Slot 200ms(epoch 약 24시간)에서는 0.8 SOL (solana.com/upgrades/bls-pubkey-vat).
        ['Validator Admission Ticket', [357], 'BLS 공개키를 등록한 validator 중 stake 상위 최대 2,000개만 합의에 참여. Epoch 1006 (2026-07-22) 활성화. 참가비는 Alpenglow가 활성화된 epoch 1064 (2026-10-21)부터 부과되며, epoch마다 vote 계정에서 0.8 SOL을 다음 epoch 몫으로 차감해 소각. 잔액이 부족하면 다음 epoch에 투표와 block 생성 불가', 'Live'],
        ['BLS Pubkey Management in Vote Account', [387], 'Vote 계정에 BLS 공개키를 등록하는 기능 추가. Alpenglow는 투표를 BLS 서명으로 묶으며, 기존 ed25519 공개키는 여기에 쓸 수 없어 별도 등록이 필요. Epoch 999 (2026-07-08) 활성화', 'Live'],
        ['BLS12-381 Syscalls', [388], 'BLS12-381 곡선 연산 syscall 추가. Epoch 986 활성화', 'Live'],
        ['XDP on Solana', [], 'Kernel의 network 처리를 우회해 block 전파를 빠르게 함. Protocol 변경이 아니라 Agave 설정. 4.1에서 experimental 표시가 빠졌고, 4.2부터 Linux에서 copy mode가 기본으로 켜짐', 'No feature gate']], 'Live 6, no feature gate 1'],
      ['운영자 조치 필요 (Breaking)', [
        ['--block-production-method central-scheduler 지원 종료, greedy-scheduler로 동작', []],
        ['scheduler-bindings 버전 4, 외부 scheduler 갱신 필요', []],
        ['--dynamic-port-range는 port 26개 이상 필요', []]]]
      ]
    }
  ]
};
