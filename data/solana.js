// Solana(Agave) 릴리스 데이터. 필드 설명은 ../data.js 맨 위 주석에 있다.
const SOLANA = {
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
  status: 'status.solana.com 기준 2026-12-21 Mainnet Beta 클러스터와 RPC node 정상(All Systems Operational), 최근 15일 장애 보고 없음.',
  scope: 'Mainnet 권장 문구가 있는 release(stable, Mainnet-beta upgrade 후보)와 최신 pre-release만 넣었습니다. alpha·beta, 그리고 "Testnet·Devnet 권장"만 적힌 v4.5.0-rc.0은 뺐습니다.',
  releases: [
    {
      v: 'v4.5.1', d: '2026-12-16', kind: 'pre', tag: 'v4.5.1', cmp: 'v4.5.0...v4.5.1',
      tags: [['pre', 'Pre-release'], ['', 'Mainnet 권장 문구 없음']],
      facts: [['GitHub 표시', 'Pre-release'], ['권장 범위', '노트에 없음']],
      sum: 'v4.5.0 이후 backport 묶음. slot당 entry 바이트 예산을 절반으로 줄이는 runtime 변경이 들어 있음. 아직 mainnet 채택 권장 대상이 아님.',
      groups: [['변경', [
        ['Runtime: slot당 entry 바이트 예산 절반으로 축소', [17424]],
        ['Runtime 성능: 수정된 계정의 lt hash 계산 지연', [17373]],
        ['Snapshot: manifest의 stakes 필드 더 이상 채우지 않음', [17367]],
        ['accounts-db: 쓰기 cache 사용량 추적 정확도 개선', [17454]]]]]
    },
    {
      v: 'v4.5.0', d: '2026-12-08', kind: 'major', tag: 'v4.5.0', cmp: 'v4.5.0-rc.1...v4.5.0',
      tags: [['major', '안정 release · 4.5 첫 버전'], ['', 'GitHub Latest']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장 (general adoption)', 1], ['Testnet·devnet', '권장']],
      sum: '4.5 계열 첫 안정판. solana.com/upgrades는 2026년 12월 예정인 "Solana 2.0" upgrade의 지원 클라이언트를 Agave v4.5로 표기. validator flag와 CLI에 호환성이 깨지는 변경이 있음.',
      groups: [
        ['운영자 조치 필요 (Breaking)', [
          ['repair-shred-from-peer에 --pubkey 필수 (Alpenglow 전환 때문)', []],
          ['cargo-build-sbf·cargo-test-sbf가 release에 더는 포함되지 않음, 별도 설치 필요', []],
          ['solana CLI가 v1 transaction(txv1) 생성, 미지원 하드웨어 지갑은 동작 안 할 수 있음', []],
          ['program deploy가 임시 keypair를 기본 생성하지 않음', []],
          ['macOS x86-64, Windows 사전 빌드 바이너리 제공 중단', []]]],
        ['Validator 변경', [
          ['기본 전체 snapshot 간격 200,000 slot', []],
          ['banking trace 제거, 기존 banking_trace 디렉터리 삭제 가능', []],
          ['폐기 예정 flag: --vote-use-quic, --enable-banking-trace, --tpu-max-connections-per-peer, --require-tower', []],
          ['root slot보다 100분 넘게 앞선 shred 거부 (turbine)', [17321]],
          ['feature-set multisig 키 갱신', [17335]]]],
        ['RPC', [
          ['폐기 예정: getProgramAccounts, getLargestAccounts, getSupply, getTokenLargestAccounts, getTokenAccountsByOwner, getTokenAccountsByDelegate, /v0/circulating-supply', []],
          ['getAccountInfo, getMultipleAccounts를 --full-rpc-api 없이도 제공', []],
          ['getFeeForMessage가 메시지만으로 수수료 계산', []],
          ['Block 수익 공유가 켜지면 getBlock, getInflationReward에 block 보상 별도 표기', []]]],
        ['Solana 2.0에 묶인 기능 (solana.com/upgrades)', [
          ['Reduced Rent 4~5단계: 바이트당 696 lamports, 기능 활성화 대기', []],
          ['CPI 비용 절감, SOL 디스인플레이션 가속, 패스키·RSA 검증 등은 개발 중', []]]]
      ]
    },
    {
      v: 'v4.5.0-rc.1', d: '2026-11-27', kind: 'rc', tag: 'v4.5.0-rc.1', cmp: 'v4.5.0-rc.0...v4.5.0-rc.1',
      tags: [['', 'Mainnet upgrade 후보']],
      facts: [['권장 범위', 'Mainnet-beta 20% 채택 권장', 1], ['Testnet·devnet', '권장']],
      sum: '4.5 mainnet upgrade 후보. 스테이크 기준 20%까지만 먼저 올리도록 안내된 버전.',
      groups: [['변경', [
        ['votor: 각 투표를 3회 재전송', [17098]],
        ['BLS 서명 검증: 압축 서명으로 validator를 차단하지 않음', [17109]],
        ['AccessViolationHandler 수정', [17083]],
        ['vendored quinn crate 갱신', [17132]]]]]
    },
    {
      v: 'v4.4.2', d: '2026-11-27', kind: 'patch', tag: 'v4.4.2', cmp: 'v4.4.1...v4.4.2',
      tags: [['', 'Patch']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장', 1]],
      sum: '4.4 계열 patch. RPC endpoint 하나가 --full-rpc-api 필요로 바뀜.',
      groups: [['변경', [
        ['RPC: /v0/circulating-supply에 --full-rpc-api 필요 (Breaking)', [16999]],
        ['tpu-client-next: 쓰지 않는 TLS early data 끔', [17070]],
        ['vendored quinn crate 갱신', [17131]]]]]
    },
    {
      v: 'v4.4.1', d: '2026-11-05', kind: 'patch', tag: 'v4.4.1', cmp: 'v4.4.0...v4.4.1',
      tags: [['', 'Patch'], ['', 'Solana 1.0 지원 클라이언트']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장', 1], ['Testnet·devnet', '권장']],
      sum: 'solana.com/upgrades가 2026년 11월 출시된 "Solana 1.0"의 지원 클라이언트로 표기한 버전. 그 묶음의 Account Data Direct Mapping은 mainnet 적용, sBPFv3 프로그램 의무화는 기능 활성화 대기.',
      groups: [
        ['변경', [['SVM: 계정 로딩 시 ProgramData 크기 하한 적용', [16775]]]],
        ['Solana 1.0에 묶인 기능 (solana.com/upgrades)', [
          ['Account Data Direct Mapping: validator가 계정 데이터를 복사하지 않음, mainnet 적용', []],
          ['sBPFv3: 새 프로그램 배포는 sBPFv3만 허용, 기존 프로그램은 계속 동작, 활성화 대기', []]]]
      ]
    },
    {
      v: 'v4.4.0', d: '2026-10-28', kind: 'major', tag: 'v4.4.0', cmp: 'v4.4.0-rc.1...v4.4.0',
      tags: [['major', '안정 release · 4.4 첫 버전']],
      facts: [['권장 범위', 'Mainnet 일반 채택 권장', 1], ['Testnet·devnet', '권장']],
      sum: '4.4 계열 첫 안정판. 외부 scheduler 인터페이스 버전이 올라가 연결된 scheduler는 갱신이 필요함.',
      groups: [
        ['운영자 조치 필요 (Breaking)', [
          ['scheduler-bindings 버전 5, 외부 scheduler 갱신 필요', []],
          ['--experimental-retransmit-xdp-* flag 제거, --xdp-interface 등으로 대체', []]]],
        ['변경', [
          ['투표 보상: 패딩된 vote state 인코딩으로 vote 계정 구성', [16386]],
          ['SIMD-550 기능 키 재지정', [16503]],
          ['Windows 사전 빌드 중단', [16469]],
          ['RPC: getTransaction, getSignatureStatuses에 minContextSlot 지원', []],
          ['CLI: vote-update-commission-bps, vote-update-commission-collector 추가', []]]]
      ]
    }
  ]
};
