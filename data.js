// 체인별 메인넷 노드 릴리스 데이터.
// 새 체인은 CHAINS 배열에 객체를 하나 더 추가하면 페이지에 섹션이 생긴다.
// releases는 최신순. 화면에서 처음 선택되는 버전은 kind가 'pre'가 아닌 첫 항목.
//
// chain 필드 clientUrl: 체인 이름 옆 클라이언트 이름(예: aptos-node)에 거는 링크
// release 필드
//   v      버전 (태그 이름)
//   d      GitHub 릴리스 게시일 (YYYY-MM-DD)
//   kind   'major' 정기·마이너 릴리스 | 'patch' 패치 | 'hot' 비공개 핫픽스 | 'oss' 핫픽스 공개본 | 'rc' 메인넷 업그레이드 후보 | 'pre' 프리릴리스
//   tags   [[class, 텍스트]]  class 'inf'는 추정 표시
//   facts  [[항목, 값, 강조여부]]  운영자에게 필요한 사실
//   sum    한 줄 요약
//   groups [[제목, [[내용, [PR 번호...]]...]]]
//   tag    릴리스 태그 (링크용)
//   cmp    비교 범위 'a...b' (선택)

const CHAINS = [
{
  id: 'solana',
  name: 'Solana',
  client: 'Agave',
  repo: 'anza-xyz/agave',
  clientUrl: 'https://github.com/anza-xyz/agave/releases',
  sources: [
    ['Agave CHANGELOG (v4.5)', 'https://github.com/anza-xyz/agave/blob/v4.5/CHANGELOG.md'],
    ['Solana 업그레이드', 'https://solana.com/upgrades'],
    ['Solana 상태', 'https://status.solana.com/'],
    ['Solana Changelog', 'https://solana.com/changelog']
  ],
  status: 'status.solana.com 기준 2026-12-21 Mainnet Beta 클러스터와 RPC 노드 정상(All Systems Operational), 최근 15일 장애 보고 없음.',
  scope: '메인넷 권장 문구가 있는 릴리스(stable, Mainnet-beta 업그레이드 후보)와 최신 프리릴리스만 넣었습니다. alpha·beta, 그리고 "Testnet·Devnet 권장"만 적힌 v4.5.0-rc.0은 뺐습니다.',
  releases: [
    {v:'v4.5.1', d:'2026-12-16', kind:'pre', tag:'v4.5.1', cmp:'v4.5.0...v4.5.1',
     tags:[['pre','프리릴리스'],['','메인넷 권장 문구 없음']],
     facts:[['GitHub 표시','Pre-release'],['권장 범위','노트에 없음']],
     sum:'v4.5.0 이후 백포트 묶음. 슬롯당 entry 바이트 예산을 절반으로 줄이는 런타임 변경이 들어 있음. 아직 메인넷 채택 권장 대상이 아님.',
     groups:[['변경',[
       ['런타임: 슬롯당 entry 바이트 예산 절반으로 축소',[17424]],
       ['런타임 성능: 수정된 계정의 lt hash 계산 지연',[17373]],
       ['스냅샷: 매니페스트의 stakes 필드 더 이상 채우지 않음',[17367]],
       ['accounts-db: 쓰기 캐시 사용량 추적 정확도 개선',[17454]]]]]},
    {v:'v4.5.0', d:'2026-12-08', kind:'major', tag:'v4.5.0', cmp:'v4.5.0-rc.1...v4.5.0',
     tags:[['major','안정 릴리스 · 4.5 첫 버전'],['','GitHub Latest']],
     facts:[['권장 범위','메인넷 일반 채택 권장 (general adoption)',1],['테스트넷·데브넷','권장']],
     sum:'4.5 계열 첫 안정판. solana.com/upgrades는 2026년 12월 예정인 "Solana 2.0" 업그레이드의 지원 클라이언트를 Agave v4.5로 표기. 검증자 플래그와 CLI에 호환성이 깨지는 변경이 있음.',
     groups:[
      ['운영자 조치 필요 (Breaking)',[
        ['repair-shred-from-peer에 --pubkey 필수 (Alpenglow 전환 때문)',[]],
        ['cargo-build-sbf·cargo-test-sbf가 릴리스에 더는 포함되지 않음, 별도 설치 필요',[]],
        ['solana CLI가 v1 트랜잭션(txv1) 생성, 미지원 하드웨어 지갑은 동작 안 할 수 있음',[]],
        ['program deploy가 임시 keypair를 기본 생성하지 않음',[]],
        ['macOS x86-64, Windows 사전 빌드 바이너리 제공 중단',[]]]],
      ['검증자 변경',[
        ['기본 전체 스냅샷 간격 200,000 슬롯',[]],
        ['banking trace 제거, 기존 banking_trace 디렉터리 삭제 가능',[]],
        ['폐기 예정 플래그: --vote-use-quic, --enable-banking-trace, --tpu-max-connections-per-peer, --require-tower',[]],
        ['root 슬롯보다 100분 넘게 앞선 shred 거부 (turbine)',[17321]],
        ['feature-set 멀티시그 키 갱신',[17335]]]],
      ['RPC',[
        ['폐기 예정: getProgramAccounts, getLargestAccounts, getSupply, getTokenLargestAccounts, getTokenAccountsByOwner, getTokenAccountsByDelegate, /v0/circulating-supply',[]],
        ['getAccountInfo, getMultipleAccounts를 --full-rpc-api 없이도 제공',[]],
        ['getFeeForMessage가 메시지만으로 수수료 계산',[]],
        ['블록 수익 공유가 켜지면 getBlock, getInflationReward에 블록 보상 별도 표기',[]]]],
      ['Solana 2.0에 묶인 기능 (solana.com/upgrades)',[
        ['Reduced Rent 4~5단계: 바이트당 696 lamports, 기능 활성화 대기',[]],
        ['CPI 비용 절감, SOL 디스인플레이션 가속, 패스키·RSA 검증 등은 개발 중',[]]]]
     ]},
    {v:'v4.5.0-rc.1', d:'2026-11-27', kind:'rc', tag:'v4.5.0-rc.1', cmp:'v4.5.0-rc.0...v4.5.0-rc.1',
     tags:[['','메인넷 업그레이드 후보']],
     facts:[['권장 범위','Mainnet-beta 20% 채택 권장',1],['테스트넷·데브넷','권장']],
     sum:'4.5 메인넷 업그레이드 후보. 스테이크 기준 20%까지만 먼저 올리도록 안내된 버전.',
     groups:[['변경',[
       ['votor: 각 투표를 3회 재전송',[17098]],
       ['BLS 서명 검증: 압축 서명으로 검증자를 차단하지 않음',[17109]],
       ['AccessViolationHandler 수정',[17083]],
       ['vendored quinn 크레이트 갱신',[17132]]]]]},
    {v:'v4.4.2', d:'2026-11-27', kind:'patch', tag:'v4.4.2', cmp:'v4.4.1...v4.4.2',
     tags:[['','패치']],
     facts:[['권장 범위','메인넷 일반 채택 권장',1]],
     sum:'4.4 계열 패치. RPC 엔드포인트 하나가 --full-rpc-api 필요로 바뀜.',
     groups:[['변경',[
       ['RPC: /v0/circulating-supply에 --full-rpc-api 필요 (Breaking)',[16999]],
       ['tpu-client-next: 쓰지 않는 TLS early data 끔',[17070]],
       ['vendored quinn 크레이트 갱신',[17131]]]]]},
    {v:'v4.4.1', d:'2026-11-05', kind:'patch', tag:'v4.4.1', cmp:'v4.4.0...v4.4.1',
     tags:[['','패치'],['','Solana 1.0 지원 클라이언트']],
     facts:[['권장 범위','메인넷 일반 채택 권장',1],['테스트넷·데브넷','권장']],
     sum:'solana.com/upgrades가 2026년 11월 출시된 "Solana 1.0"의 지원 클라이언트로 표기한 버전. 그 묶음의 Account Data Direct Mapping은 메인넷 적용, sBPFv3 프로그램 의무화는 기능 활성화 대기.',
     groups:[
      ['변경',[['SVM: 계정 로딩 시 ProgramData 크기 하한 적용',[16775]]]],
      ['Solana 1.0에 묶인 기능 (solana.com/upgrades)',[
        ['Account Data Direct Mapping: 검증자가 계정 데이터를 복사하지 않음, 메인넷 적용',[]],
        ['sBPFv3: 새 프로그램 배포는 sBPFv3만 허용, 기존 프로그램은 계속 동작, 활성화 대기',[]]]]
     ]},
    {v:'v4.4.0', d:'2026-10-28', kind:'major', tag:'v4.4.0', cmp:'v4.4.0-rc.1...v4.4.0',
     tags:[['major','안정 릴리스 · 4.4 첫 버전']],
     facts:[['권장 범위','메인넷 일반 채택 권장',1],['테스트넷·데브넷','권장']],
     sum:'4.4 계열 첫 안정판. 외부 스케줄러 인터페이스 버전이 올라가 연결된 스케줄러는 갱신이 필요함.',
     groups:[
      ['운영자 조치 필요 (Breaking)',[
        ['scheduler-bindings 버전 5, 외부 스케줄러 갱신 필요',[]],
        ['--experimental-retransmit-xdp-* 플래그 제거, --xdp-interface 등으로 대체',[]]]],
      ['변경',[
        ['투표 보상: 패딩된 vote state 인코딩으로 vote 계정 구성',[16386]],
        ['SIMD-550 기능 키 재지정',[16503]],
        ['Windows 사전 빌드 중단',[16469]],
        ['RPC: getTransaction, getSignatureStatuses에 minContextSlot 지원',[]],
        ['CLI: vote-update-commission-bps, vote-update-commission-collector 추가',[]]]]
     ]}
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
    {v:'v1.50.2-hotfix', d:'2026-12-16', kind:'hot', tag:'aptos-node-v1.50.2-hotfix',
     tags:[['hot','비공개 핫픽스'],['inf','메인넷용 (추정)']],
     facts:[['Validator','YES',1],['Fullnode','Recommended']],
     sum:'소스 미공개, 바이너리·도커 이미지로 배포. 핫픽스 커밋 60d1bfb. 제목에 [Mainnet] 표기가 없지만 -rc가 아닌 태그이고 v1.50.2-hotfix-rc(12-14)가 먼저 나온 패턴이라 메인넷용으로 추정.',
     groups:[]},
    {v:'v1.50.1', d:'2026-11-13', kind:'major', tag:'aptos-node-v1.50.1', cmp:'aptos-node-v1.49.8...aptos-node-v1.50.1',
     tags:[['major','정기 릴리스'],['','v1.49.8 → v1.50.1']],
     facts:[['Validator','YES',1],['Fullnode','YES',1]],
     sum:'v1.50 계열 첫 메인넷 릴리스. 핫 스테이트 스냅샷 동기화, 합의 안정성 수정, VM 가스·보안 강화 포함. 노드 운영과 관련된 항목만 추림.',
     groups:[
      ['핫 스테이트 · 상태 동기화',[
        ['핫 스테이트 스냅샷 제공·요청·빠른 동기화',[20365,20480,20640]],
        ['복원한 핫 스테이트 스냅샷 저장·활성화',[20486,20479]],
        ['핫 스테이트 온체인 설정 추가, 샤드별 값 크기 상한',[20849,20864]],
        ['블록 경계 단위로 체인 재생·백업·복원',[20757,20774,20812]]]],
      ['합의',[
        ['커밋 투표를 전체 LedgerInfo와 대조',[20335]],
        ['복구용 secret share 저장',[20469]],
        ['에포크 종료 블록을 종료 전에 커밋',[20350]],
        ['buffer manager 유입 backpressure 제거',[20738]],
        ['잘못된 자기 랜덤 share로 인한 크래시 수정',[20852]]]],
      ['Move VM · 가스',[
        ['BCS 역직렬화 값 노드 과금',[20433]],
        ['클로저 type tag 과금, type tag 캐시 크기 추적',[20581,20683]],
        ['high-limit 초과분 가스 가격 과금',[20929]],
        ['참조 aliasing 강화',[20439]],
        ['온체인 최소 바이트코드 버전으로 모듈 배포 제한',[20721]],
        ['permissioned signer VM 로직 제거',[20203]]]],
      ['기능 플래그 · 프레임워크',[
        ['CHECK_FUNCTION_TYPE_ABILITIES 플래그로 함수 타입 ability 검사 제어',[20506]],
        ['eager 모듈 초기화 끄는 플래그 추가',[20635]],
        ['Ethereum DAA의 SIWE 필드 검증',[20589]],
        ['lazy 모듈 초기화 감사 지적사항 수정',[20516]]]],
      ['멤풀 · 기타',[
        ['잘못된 암호화 트랜잭션 제출 거부',[20762]],
        ['리소스 계정 재생성 수정',[20356]],
        ['trading-native(네이티브 주문장·담보) 모듈 개발 진행, 활성화 여부는 노트에 없음',[20821,20855]]]]
     ]},
    {v:'v1.49.8', d:'2026-11-04', kind:'oss', tag:'aptos-node-v1.49.8', cmp:'aptos-node-v1.49.6...aptos-node-v1.49.8',
     tags:[['','핫픽스 공개본']], facts:[],
     sum:'v1.49.8-hotfix의 오픈소스 공개본.',
     groups:[['변경',[['합의: buffer manager 유입 backpressure 제거',[20871]],['VM: 1.49.8 수정사항 반영',[20870]]]]]},
    {v:'v1.49.8-hotfix', d:'2026-10-29', kind:'hot', tag:'aptos-node-v1.49.8-hotfix',
     tags:[['hot','비공개 핫픽스']],
     facts:[['Validator','YES',1],['Fullnode','Recommended'],['입출금','No impact']],
     sum:'소스 미공개. 핫픽스 커밋 771cd05. 내용은 이후 v1.49.8에서 공개됨.', groups:[]},
    {v:'v1.49.6', d:'2026-10-16', kind:'oss', tag:'aptos-node-v1.49.6', cmp:'aptos-node-v1.49.5...aptos-node-v1.49.6',
     tags:[['','핫픽스 공개본']], facts:[],
     sum:'v1.49.6-hotfix의 오픈소스 공개본.', groups:[['변경',[['멤풀 수정',[20767]]]]]},
    {v:'v1.49.6-hotfix', d:'2026-10-12', kind:'hot', tag:'aptos-node-v1.49.6-hotfix',
     tags:[['hot','비공개 핫픽스']],
     facts:[['Validator','YES',1],['Fullnode','Recommended'],['입출금','No impact']],
     sum:'소스 미공개. 내용은 이후 v1.49.6에서 공개됨(멤풀 수정).', groups:[]},
    {v:'v1.49.5', d:'2026-10-07', kind:'patch', tag:'aptos-node-v1.49.5', cmp:'aptos-node-v1.49.4...aptos-node-v1.49.5',
     tags:[['','패치']], facts:[],
     sum:'DKG(분산 키 생성) 재시도 버그 수정.', groups:[['변경',[['Chunky DKG transcript 가져오기 재시도 수정',[20708]]]]]},
    {v:'v1.49.4', d:'2026-10-07', kind:'patch', tag:'aptos-node-v1.49.4', cmp:'aptos-node-v1.49.2...aptos-node-v1.49.4',
     tags:[['','패치']], facts:[],
     sum:'DKG 관련 수정 2건. v1.49.5와 같은 날 게시.',
     groups:[['변경',[['Chunky DKG의 validator set 변경 처리 수정',[20694]],['재시작 시 현재 에포크 DKG 상태 복구',[20701]]]]]},
    {v:'v1.49.2', d:'2026-10-06', kind:'oss', tag:'aptos-node-v1.49.2', cmp:'aptos-node-v1.49.1...aptos-node-v1.49.2',
     tags:[['','핫픽스 공개본']], facts:[],
     sum:'v1.49.2-hotfix의 오픈소스 공개본.', groups:[['변경',[['VM: type tag 캐시 크기 추적',[20687]]]]]},
    {v:'v1.49.2-hotfix', d:'2026-10-02', kind:'hot', tag:'aptos-node-v1.49.2-hotfix',
     tags:[['hot','비공개 핫픽스']],
     facts:[['Validator','YES',1],['Fullnode','Recommended'],['입출금','No impact']],
     sum:'소스 미공개. 핫픽스 커밋 9769b10. 내용은 이후 v1.49.2에서 공개됨.', groups:[]},
    {v:'v1.49.1', d:'2026-09-23', kind:'major', tag:'aptos-node-v1.49.1',
     tags:[['major','정기 릴리스'],['','v1.48.6 → v1.49.1']],
     facts:[['업그레이드 대상','노트에 표시 없음']],
     sum:'v1.49 계열 첫 메인넷 릴리스이자 v1.49.1-hotfix의 공개본. 가스 스케줄 v49, Block-STM v2 기본 활성화, 암호화 트랜잭션 관련 합의 변경 포함.',
     groups:[
      ['실행 · 가스',[['가스 스케줄 버전 v49',[20050]],['Block-STM v2 기본 활성화',[20116]],['핫 스테이트 승격의 비결정성 수정',[20057]],['가스 환불을 APT FA(MintRef)로 지급',[20132]]]],
      ['합의',[['암호화 라운드와 합의 라운드 분리',[20065]],['재시도 가능한 암호화 트랜잭션을 실행에서 제외',[20115]],['ProposalMsg 수신 단계에서 opt block 거부',[20161]]]],
      ['프레임워크 · VM',[['federated JWK 한도 상향',[20105]],['AIP-133 함수 리플렉션 강화',[20147]],['permissioned signer 프레임워크에서 제거',[20198]],['multisig script 기능 플래그 복원',[20142]],['std::result::Result 공개',[20150]]]],
      ['스토리지',[['DB 병렬 오픈',[20036]],['핫 스테이트 스냅샷 읽기 API 추가',[20092]]]]
     ]}
  ]
}
];
