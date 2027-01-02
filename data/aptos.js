// Aptos(aptos-node) 릴리스 데이터. 필드 설명은 ../data.js 맨 위 주석에 있다.
// 기준: 제목에 [Mainnet]이 붙은 release만 넣는다. testnet용 -rc와 CLI release는 뺀다. 제목 표기가 없는 v1.50.2-hotfix는 '추정'으로, GitHub에서 Pre-release인 v1.50.3-hotfix는 kind 'pre'로 표시.
// 날짜는 GitHub release의 게시일(published_at, UTC)이다. 태그의 commit 날짜와 다르다.
const APTOS = {
  id: 'aptos',
  name: 'Aptos',
  client: 'aptos-core',
  repo: 'aptos-labs/aptos-core',
  specsLabel: 'Node client',
  specs: [['aptos-core', 'https://github.com/aptos-labs/aptos-core/releases']],
  sources: [],
  releases: [
    {
      v: 'v1.50.4-hotfix', d: '2026-12-30', kind: 'hot', tag: 'aptos-node-v1.50.4-hotfix',
      tags: [['hot', '비공개 hotfix']],
      facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended']],
      sum: '소스 미공개, 바이너리·도커 이미지로 배포. hotfix commit c8f2b24. 제목에 [Mainnet] 표기가 있음. 먼저 나온 testnet용 v1.50.4-hotfix-rc(12-29)와 commit이 같음. 변경 내용은 노트에 없음.',
      groups: []
    },
    {
      v: 'v1.50.3-hotfix', d: '2026-12-25', kind: 'pre', tag: 'aptos-node-v1.50.3-hotfix',
      tags: [['pre', 'Pre-release'], ['hot', '비공개 hotfix'], ['', '대상 network 표기 없음']],
      facts: [['GitHub 표시', 'Pre-release'], ['Validator', 'YES', 1], ['Fullnode', 'Recommended']],
      sum: '소스 미공개, 바이너리·도커 이미지로 배포. hotfix commit b3bcd79. GitHub에 Pre-release로 표시돼 있고, 제목과 노트에 mainnet용인지 testnet용인지 표기가 없음. 변경 내용도 노트에 없음.',
      groups: []
    },
    {
      v: 'v1.50.2-hotfix', d: '2026-12-16', kind: 'hot', tag: 'aptos-node-v1.50.2-hotfix',
      tags: [['hot', '비공개 hotfix'], ['inf', 'Mainnet용 (추정)']],
      facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended']],
      sum: '소스 미공개, 바이너리·도커 이미지로 배포. hotfix commit 60d1bfb. 제목에 [Mainnet] 표기가 없지만 -rc가 아닌 태그이고 v1.50.2-hotfix-rc(12-14)가 먼저 나온 패턴이라 mainnet용으로 추정.',
      groups: []
    },
    {
      v: 'v1.50.1', d: '2026-11-13', kind: 'major', tag: 'aptos-node-v1.50.1',
      tags: [['major', '정기 release'], ['', 'v1.49.8 → v1.50.1']],
      facts: [['Validator', 'YES', 1], ['Fullnode', 'YES', 1]],
      sum: 'v1.50 계열 첫 mainnet release. hot state snapshot 동기화, 합의 안정성 수정, VM gas·보안 강화 포함. node 운영과 관련된 항목만 추림.',
      groups: [
        ['Hot state · 상태 동기화', [
          ['Hot state snapshot 제공·요청·빠른 동기화', [20365, 20480, 20640]],
          ['복원한 hot state snapshot 저장·활성화', [20486, 20479]],
          ['Hot state 온체인 설정 추가, shard별 값 크기 상한', [20849, 20864]],
          ['Block 경계 단위로 체인 재생·백업·복원', [20757, 20774, 20812]]]],
        ['합의', [
          ['Commit 투표를 전체 LedgerInfo와 대조', [20335]],
          ['복구용 secret share 저장 (v1.49.1에 먼저 포함)', [20469]],
          ['Epoch 종료 block을 종료 전에 commit', [20350]],
          ['buffer manager 유입 backpressure 제거 (v1.49.8에 먼저 포함)', [20738]],
          ['잘못된 자기 랜덤 share로 인한 crash 수정', [20852]]]],
        ['Move VM · gas', [
          ['BCS 역직렬화 값 node 과금 (v1.49.1에 먼저 포함)', [20433]],
          ['Closure type tag 과금 (v1.49.1에 먼저 포함)', [20581]],
          ['Type tag cache 크기 추적 (v1.49.2에 먼저 포함)', [20683]],
          ['high-limit 초과분 gas 가격 과금', [20929]],
          ['참조 aliasing 강화', [20439]],
          ['온체인 최소 bytecode 버전으로 모듈 배포 제한', [20721]],
          ['permissioned signer VM 로직 제거', [20203]]]],
        ['기능 flag · 프레임워크', [
          ['CHECK_FUNCTION_TYPE_ABILITIES flag로 함수 타입 ability 검사 제어', [20506]],
          ['eager 모듈 초기화 끄는 flag 추가', [20635]],
          ['Ethereum DAA의 SIWE 필드 검증', [20589]],
          ['lazy 모듈 초기화 감사 지적사항 수정', [20516]]]],
        ['Mempool · 기타', [
          ['잘못된 암호화 transaction 제출 거부', [20762]],
          ['리소스 계정 재생성 수정', [20356]],
          ['trading-native(네이티브 주문장·담보) 모듈 개발 진행, 활성화 여부는 노트에 없음', [20821, 20855]]]]
      ]
    },
    {
      v: 'v1.49.8', d: '2026-11-04', kind: 'oss', tag: 'aptos-node-v1.49.8',
      tags: [['', 'Hotfix 공개본']], facts: [],
      sum: 'v1.49.8-hotfix의 오픈소스 공개본.',
      groups: [['변경', [['합의: buffer manager 유입 backpressure 제거', [20871]], ['VM: 1.49.8 수정사항 반영', [20870]]]]]
    },
    {
      v: 'v1.49.8-hotfix', d: '2026-10-29', kind: 'hot', tag: 'aptos-node-v1.49.8-hotfix',
      tags: [['hot', '비공개 hotfix']],
      facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended'], ['입출금', 'No impact']],
      sum: '소스 미공개. hotfix commit 771cd05. 내용은 이후 v1.49.8에서 공개됨.', groups: []
    },
    {
      v: 'v1.49.6', d: '2026-10-16', kind: 'oss', tag: 'aptos-node-v1.49.6',
      tags: [['', 'Hotfix 공개본']], facts: [],
      sum: 'v1.49.6-hotfix의 오픈소스 공개본.', groups: [['변경', [['Mempool 수정', [20767]]]]]
    },
    {
      v: 'v1.49.6-hotfix', d: '2026-10-12', kind: 'hot', tag: 'aptos-node-v1.49.6-hotfix',
      tags: [['hot', '비공개 hotfix']],
      facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended'], ['입출금', 'No impact']],
      sum: '소스 미공개. 내용은 이후 v1.49.6에서 공개됨(mempool 수정).', groups: []
    },
    {
      v: 'v1.49.5', d: '2026-10-07', kind: 'patch', tag: 'aptos-node-v1.49.5',
      tags: [['', 'Patch']], facts: [],
      sum: 'DKG(분산 키 생성) 재시도 버그 수정.', groups: [['변경', [['Chunky DKG transcript 가져오기 재시도 수정', [20708]]]]]
    },
    {
      v: 'v1.49.4', d: '2026-10-07', kind: 'patch', tag: 'aptos-node-v1.49.4',
      tags: [['', 'Patch']], facts: [],
      sum: 'DKG 관련 수정 2건. v1.49.5와 같은 날 게시.',
      groups: [['변경', [['Chunky DKG의 validator set 변경 처리 수정', [20694]], ['재시작 시 현재 epoch DKG 상태 복구', [20701]]]]]
    },
    {
      v: 'v1.49.2', d: '2026-10-06', kind: 'oss', tag: 'aptos-node-v1.49.2',
      tags: [['', 'Hotfix 공개본']], facts: [],
      sum: 'v1.49.2-hotfix의 오픈소스 공개본.', groups: [['변경', [['VM: type tag cache 크기 추적', [20687]]]]]
    },
    {
      v: 'v1.49.2-hotfix', d: '2026-10-02', kind: 'hot', tag: 'aptos-node-v1.49.2-hotfix',
      tags: [['hot', '비공개 hotfix']],
      facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended'], ['입출금', 'No impact']],
      sum: '소스 미공개. hotfix commit 9769b10. 내용은 이후 v1.49.2에서 공개됨.', groups: []
    },
    {
      v: 'v1.49.1', d: '2026-09-23', kind: 'major', tag: 'aptos-node-v1.49.1',
      tags: [['major', '정기 release'], ['', 'Hotfix 공개본'], ['', 'v1.48.6 → v1.49.1']],
      facts: [['Upgrade 대상', '노트에 표시 없음']],
      sum: 'v1.49.1-hotfix의 오픈소스 공개본이자 v1.49 계열에서 소스가 공개된 첫 mainnet release. gas 스케줄 v49, Block-STM v2 기본 활성화, 암호화 transaction 관련 합의 변경 포함.',
      groups: [
        ['실행 · gas', [['Gas 스케줄 버전 v49', [20050]], ['Block-STM v2 기본 활성화', [20116]], ['Hot state 승격의 비결정성 수정', [20057]], ['Gas 환불을 APT FA(MintRef)로 지급', [20132]]]],
        ['합의', [['암호화 라운드와 합의 라운드 분리', [20065]], ['재시도 가능한 암호화 transaction을 실행에서 제외', [20115]], ['ProposalMsg 수신 단계에서 opt block 거부', [20161]], ['복구용 secret share 저장', [20542]]]],
        ['프레임워크 · VM', [['federated JWK 한도 상향', [20105]], ['AIP-133 함수 reflection 강화', [20147]], ['permissioned signer 프레임워크에서 제거', [20198]], ['multisig script 기능 flag 복원', [20142]], ['std::result::Result 공개', [20150]], ['BCS 역직렬화 값 node 과금', [20441]], ['Closure type tag 과금', [20586]]]],
        ['스토리지', [['DB 병렬 오픈', [20036]], ['Hot state snapshot 읽기 API 추가', [20092]]]]
      ]
    },
    {
      v: 'v1.49.1-hotfix', d: '2026-09-17', kind: 'hot', tag: 'aptos-node-v1.49.1-hotfix',
      tags: [['hot', '비공개 hotfix'], ['', 'v1.49 첫 mainnet release']],
      facts: [['Validator', 'YES', 1], ['Fullnode', 'Recommended']],
      sum: '소스 미공개. hotfix commit b5756b2. 내용은 이후 v1.49.1에서 공개됨.', groups: []
    }
  ]
};
