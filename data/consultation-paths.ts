export interface ConsultationPath {
  title: string
  kakaoLabel?: string
  priceGuidance?: string[]
  description: string
  type: 'custom' | 'repair' | 'wholesale' | 'other'
  prompts: string[]
  gallerySlugs: string[]
  links?: { to: string; label: string }[]
}

const custom: ConsultationPath = {
  title: '원하는 디자인에서 제작 상담으로',
  description: '참고 사진과 바꾸고 싶은 부분을 알려주세요. 제작 가능한 범위와 확인할 사항부터 안내합니다.',
  type: 'custom', prompts: ['원하는 스타일 또는 참고 사진', '새로 제작할지, 가지고 있는 제품을 리폼할지', '희망 수령일 · 제작은 최소 4주'],
  gallerySlugs: ['rose-gold-chunky-chain-pave-lock-necklace', 'gold-layered-chain-bracelet-trio'],
  links: [{ to: '/custom', label: '디자인 변경·맞춤 제작 안내' }],
}
const repair: ConsultationPath = {
  title: '수리할 부분을 사진으로 먼저 보여주세요',
  description: '제품 전체와 손상된 부분을 함께 확인하면 상담이 수월합니다. 최종 작업 가능 여부는 제품 상태를 확인한 뒤 안내합니다.',
  type: 'repair', prompts: ['제품 전체와 손상 부위 사진', '소재·각인 등 알고 있는 정보', '방문 또는 발송 희망 여부'], gallerySlugs: [],
  links: [{ to: '/repair', label: '수리 가능 범위와 사진 상담 안내' }, { to: '/guide/necklace-bracelet-chain-repair', label: '끊어진 체인 수리 안내' }, { to: '/guide/jongno-ring-size-repair', label: '종로 반지 사이즈 수리 안내' }],
}
const baby: ConsultationPath = {
  title: '돌 선물, 디자인과 일정부터 골라보세요',
  description: '마음에 드는 디자인과 선물할 날짜를 알려주세요. 소재와 주문 조건은 상담으로 안내합니다.',
  type: 'custom', prompts: ['마음에 드는 디자인', '각인 등 원하는 변경', '선물할 날짜 · 제작은 최소 4주'],
  gallerySlugs: ['pure-gold-horse-baby-ring'],
}
const couple: ConsultationPath = {
  title: '두 분이 원하는 커플링을 함께 고르세요',
  description: '원하시는 디자인과 예산 범위, 희망 수령일을 알려주세요. 호수를 아직 정하지 않았다면 상담 내용에 미정으로 적어주세요.',
  kakaoLabel: '예산·일정 카톡 상담',
  priceGuidance: ['견적은 상담 시점의 금시세와 소재, 두 반지의 호수·폭·디자인에 따라 달라집니다.', '보석과 각인 등 원하는 변경 사항을 함께 알려주세요. 제작 가능 범위와 비용을 확인한 뒤 결정할 수 있습니다.', '정해 둔 예산 범위가 있다면 먼저 알려주세요. 상세 가격과 중량은 개별 상담에서 안내합니다.'],
  type: 'custom', prompts: ['두 반지의 예산 범위', '참고 디자인과 선호 색상', '착용할 손가락·호수 (미정 가능)', '각인 등 원하는 변경', '희망 수령일 · 제작은 최소 4주'],
  gallerySlugs: ['promise-couple-ring', 'two-tone-lattice-tension-couple-ring'],
  links: [{ to: '/couple-ring', label: '커플링 디자인·각인 상담 안내' }, { to: '/guide/couple-ring-14k-18k-price-difference', label: '14K·18K 견적이 달라지는 기준' }],
}
const buying: ConsultationPath = {
  title: '매입 상담 전에 준비하면 좋은 정보',
  description: '품목과 각인을 먼저 알려주시면 확인 순서를 안내합니다. 최종 금액은 실물의 순도·중량과 상담 당일 시세를 확인한 뒤 정합니다.',
  type: 'other', prompts: ['매입하려는 품목과 전체 사진', '확인 가능한 각인이나 보증서', '방문 희망일'], gallerySlugs: [],
  links: [{ to: '/guide/silver-buying', label: '은 제품 매입 안내' }, { to: '/guide/gold-price-how-to-check', label: '시세와 실제 매입가의 차이' }],
}
const necklace: ConsultationPath = {
  ...custom,
  title: '새 목걸이 제작과 가지고 있는 줄의 길이 조정을 나눠보세요',
  description: '새로 만들 목걸이는 체인과 펜던트의 조합을, 기존 목걸이는 잠금장식과 연결부를 먼저 확인합니다. 아래 등록 디자인은 참고용이며 길이 변경 가능 여부는 상담 후 안내합니다.',
  prompts: ['참고 디자인 또는 현재 목걸이 전체 사진', '원하는 착용 위치와 펜던트 유무', '새로 제작할지, 기존 줄을 조정할지'],
  gallerySlugs: ['rose-gold-chunky-chain-pave-lock-necklace', 'white-gold-pave-rondelle-pendant-necklace'],
  links: [{ to: '/custom', label: '원하는 길이·디자인으로 제작 상담' }, { to: '/repair', label: '기존 목걸이 길이·연결부 수리 상담' }],
}
const bracelet: ConsultationPath = {
  ...custom,
  title: '측정한 손목 둘레로 제작·길이 조정을 상담하세요',
  description: '체인 팔찌와 뱅글은 착용 방법이 다릅니다. 등록된 디자인을 참고해 원하는 형태를 고르고, 기존 팔찌를 조정하려면 전체와 잠금장식 사진을 함께 보내주세요.',
  prompts: ['측정한 손목 둘레와 원하는 착용감', '참고 디자인 또는 현재 팔찌 사진', '새로 제작할지, 기존 팔찌를 조정할지'],
  gallerySlugs: ['gold-layered-chain-bracelet-trio', 'rose-gold-cross-pave-bangle'],
  links: [{ to: '/custom', label: '착용감에 맞춘 팔찌 제작 상담' }, { to: '/repair', label: '기존 팔찌 길이·잠금장치 수리 상담' }],
}

export const consultationPaths: Record<string, ConsultationPath> = {
  '/guide/gold-ring-swimming-pool-care': {
    title: '수영 후 반지에 어떤 변화가 생겼나요?',
    description: '반지 색이 달라졌거나 보석이 옷에 걸린다면 해당 부분을 보여 주세요. 세척 전에 점검할 곳을 먼저 살펴봅니다.',
    type: 'repair', kakaoLabel: '수영 후 반지 점검 카톡 상담',
    prompts: ['수영 후 달라진 점과 발견 시점', '반지 정면과 보석 옆면 사진', '반지 소재와 보석 종류 · 모르면 각인 사진'],
    gallerySlugs: [],
    links: [{ to: '/guide/diamond-ring-cleaning-care', label: '다이아 반지 관리법' }, { to: '/repair', label: '종로 귀족 수리 안내' }],
  },
  '/guide/pearl-stud-earring-reattachment': {
    title: '떨어진 진주와 받침을 함께 보여 주세요',
    description: '부품을 다시 끼우지 않고 사진을 찍어 주세요. 원래 진주를 살리고 싶다면 그 점도 함께 알려주세요.',
    type: 'repair', kakaoLabel: '진주 귀걸이 수리 카톡 상담',
    prompts: ['떨어진 진주알 보관 여부', '진주 구멍과 받침 옆면 사진', '직접 접착한 적이 있는지와 희망 수령일'],
    gallerySlugs: [],
    links: [{ to: '/guide/earring-post-bent-repair', label: '귀걸이 침 손상 확인' }, { to: '/repair', label: '종로 귀족 수리 안내' }],
  },
  '/guide/wedding-band-polishing-timeline': {
    title: '촬영 전에 두 반지를 언제까지 찾으셔야 하나요?',
    description: '촬영일과 두 분 중 한 분이 방문할 수 있는 시간을 알려주세요. 반지마다 필요한 작업과 수령 일정을 확인합니다.',
    type: 'repair', kakaoLabel: '웨딩밴드 점검 카톡 상담',
    prompts: ['촬영일과 마지막 수령 가능 시각', '반지 한 쌍과 흠집이 보이는 사진', '보석 흔들림 여부와 유지하고 싶은 무광·유광 부분'],
    gallerySlugs: [],
    links: [{ to: '/guide/jongno-ring-polishing-cost', label: '반지 광택 견적 확인' }, { to: '/repair', label: '종로 귀족 수리 안내' }],
  },
  '/guide/gold-necklace-extension-cost': {
    title: '목걸이를 얼마나 늘리고 싶으세요?',
    description: '조절 고리와 잠금장식이 보이게 찍어 주세요. 평소 길이도 유지하고 싶은지 알려주시면 연장 방법을 함께 살펴봅니다.',
    type: 'repair', kakaoLabel: '금목걸이 연장 카톡 상담',
    prompts: ['현재 최대 길이와 원하는 길이', '목걸이 전체와 양쪽 끝 사진', '탈착식 또는 고정 연장 선호 여부와 희망 수령일'],
    gallerySlugs: [],
    links: [{ to: '/guide/necklace-clasp-types', label: '목걸이 잠금장치 확인' }, { to: '/repair', label: '종로 귀족 수리 안내' }],
  },
  '/guide/diamond-tennis-bracelet-price': {
    title: '테니스 팔찌, 원하는 길이로 견적 받기',
    description: '알 크기와 전체 폭 중 더 중요한 조건을 알려주세요. 원하는 디자인 사진이 있으면 함께 보내주세요.',
    type: 'custom', kakaoLabel: '테니스 팔찌 견적 카톡 상담',
    prompts: ['원하는 완성 길이와 총 캐럿', '다이아몬드 종류와 금속 소재', '예산과 희망 수령일 · 주문제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/tennis-bracelet-structure-selection-guide', label: '팔찌 세팅 확인' }, { to: '/custom', label: '종로 귀족 주문제작 안내' }],
  },
  '/guide/silver-ring-hot-spring-tarnish': {
    title: '온천에 다녀온 뒤 은반지 색이 달라졌나요?',
    description: '노랗거나 검게 변한 부분과 원래 남기고 싶은 무늬가 보이게 찍어주세요. 이미 닦아 보셨다면 어떤 제품을 쓰셨는지도 알려주세요.',
    type: 'repair', kakaoLabel: '은반지 변색 카톡 상담',
    prompts: ['온천 전후 반지 사진', '원래 표면 마감과 변색 위치', '사용한 세척액이나 광택천 여부'],
    gallerySlugs: [],
    links: [{ to: '/guide/oxidized-silver-ring-cleaning', label: '유화 은반지 관리법' }, { to: '/repair', label: '종로 귀족 세척·광택 상담' }],
  },
  '/guide/cut-off-gold-ring-repair': {
    title: '잘린 반지와 남은 조각을 함께 보여주세요',
    description: '절단한 위치와 휘어진 정도를 살펴봅니다. 안쪽 문구를 간직하고 싶거나 반지 크기도 바꾸고 싶다면 함께 알려주세요.',
    type: 'repair', kakaoLabel: '절단 반지 수리 카톡 상담',
    prompts: ['반지와 남은 조각 전체 사진', '양쪽 단면과 안쪽 각인 사진', '기존 호수와 크기 변경 희망 여부'],
    gallerySlugs: [],
    links: [{ to: '/guide/thin-gold-ring-shank-repair', label: '금반지 밴드 보강 안내' }, { to: '/repair', label: '종로 귀족 수리 상담' }],
  },
  '/guide/graduation-ring-group-order-timeline': {
    title: '졸업사진을 찍기 전까지 반지를 받으셔야 하나요?',
    description: '신청을 받고 있다면 확정 인원과 예상 인원을 나눠 알려주세요. 대표자가 반지를 받아야 하는 날에 맞춰 도안과 명단을 언제까지 정할지 상담합니다.',
    type: 'custom', kakaoLabel: '졸업반지 일정 카톡 상담',
    prompts: ['예상 수량과 촬영 날짜', '공통 도안과 개인별 각인 여부', '호수 확인 예정일', '대표자 수령 희망일 · 새 주문제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/ring-size-measuring-method', label: '신청자별 반지 호수 확인' }, { to: '/custom', label: '종로 귀족 주문제작 안내' }],
  },
  '/guide/wedding-band-guard-ring-soldering-cost': {
    title: '가드링을 어느 위치에 고정하고 싶으세요?',
    description: '두 반지를 원하는 순서로 겹친 사진을 보내주세요. 가드링만 움직이는지, 두 반지가 함께 돌아가는지 알려주시면 상담에 도움이 됩니다.',
    type: 'repair', kakaoLabel: '가드링 접합 카톡 상담',
    prompts: ['두 반지를 겹친 정면과 옆면 사진', '각 반지의 소재와 호수', '고정할 방향과 남기고 싶은 무늬·각인'],
    gallerySlugs: [],
    links: [{ to: '/guide/ring-spinning-fit-balance-guide', label: '반지 회전 원인 확인하기' }, { to: '/repair', label: '종로 귀족 수리 안내' }],
  },
  '/guide/akoya-pearl-necklace-price-comparison': {
    title: '아코야 진주 한 줄, 두 가지 크기로 비교해 보세요',
    description: '마음에 든 목걸이 사진과 원하는 길이를 보내주세요. 같은 잠금장식을 기준으로 비교할 수 있는 진주와 제작 조건을 안내합니다.',
    type: 'custom', kakaoLabel: '아코야 진주 목걸이 카톡 상담',
    prompts: ['진주 지름 범위와 원하는 색감', '목걸이 전체 길이와 잠금장식 소재', '예산과 희망 수령일 · 새 주문제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/pearl-value-factors', label: '진주 광택과 품질 비교' }, { to: '/custom', label: '종로 귀족 주문제작 안내' }],
  },
  '/guide/wedding-ring-gym-weight-training-care': {
    title: '운동 후 반지 모양이 달라졌나요?',
    description: '손잡이가 닿은 곳과 반지 전체를 함께 보여주세요. 표면 흠집과 밴드 눌림, 보석 고정 상태 중 어디를 살펴봐야 할지 안내합니다.',
    type: 'repair', kakaoLabel: '결혼반지 점검 카톡 상담',
    prompts: ['반지 안쪽 원과 손바닥 쪽 사진', '운동 뒤 달라진 부분', '보석이 있다면 옆면 사진'],
    gallerySlugs: [],
    links: [{ to: '/guide/jongno-ring-polishing-cost', label: '반지 표면 마감과 비용' }, { to: '/repair', label: '종로 귀족 수리 안내' }],
  },
  '/guide/travel-proposal-ring-order-timeline': {
    title: '여행 전에 반지를 언제 찾을 수 있으세요?',
    description: '출발 전에 방문할 수 있는 날을 알려주세요. 호수가 아직 미정이라면 원하는 디자인의 사이즈 조절 가능 여부도 함께 살펴봅니다.',
    type: 'custom', kakaoLabel: '프로포즈 반지 일정 카톡 상담',
    prompts: ['여행 출발일과 마지막 수령 가능일', '원하는 디자인과 호수 확인 여부', '희망하는 보석과 각인 문구', '새 주문제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/find-girlfriend-ring-size-guide', label: '선물할 반지 호수 확인하기' }, { to: '/custom', label: '귀족 주문제작 안내' }],
  },
  '/guide/tennis-bracelet-shortening-cost': {
    title: '테니스 팔찌를 얼마나 줄이고 싶으세요?',
    description: '희망 길이를 모르시면 착용했을 때 팔찌가 어디까지 내려오는지 알려주세요. 마디와 잠금장치 상태를 보고 가능한 작업 범위를 안내합니다.',
    type: 'repair', kakaoLabel: '팔찌 길이 조절 카톡 상담',
    prompts: ['팔찌 전체와 잠금장치 사진', '현재 길이와 희망 길이', '분리한 마디 반환 희망 여부'],
    gallerySlugs: [],
    links: [{ to: '/guide/bracelet-size-measuring-guide', label: '팔찌 길이 재는 법' }, { to: '/repair', label: '종로 귀족 수리 안내' }],
  },
  '/guide/fancy-yellow-diamond-ring-price': {
    title: '옐로우 다이아몬드 반지 견적 문의',
    description: '마음에 드는 노란빛과 반지 사진을 보내주세요. 중심석을 바꿀 때와 밴드 디자인을 바꿀 때의 견적을 비교할 수 있습니다.',
    type: 'custom',
    kakaoLabel: '옐로우 다이아 반지 카톡 상담',
    prompts: ['원하는 노란빛과 중심석 모양', '중심석 한 알의 희망 캐럿', '밴드 소재와 양옆 파베 유무', '완성 반지 예산과 희망 수령일 · 새 제작은 최소 4주'],
    gallerySlugs: ['fancy-yellow-diamond-solitaire-ring'],
    links: [{ to: '/guide/diamond-color-grades', label: '다이아몬드 색상 등급 확인' }, { to: '/custom', label: '종로 주문제작 상담 안내' }],
  },
  '/guide/oxidized-silver-ring-cleaning': {
    title: '은반지에 남기고 싶은 유화 무늬가 있나요?',
    description: '밝아진 홈과 원래 색이 남은 부분을 함께 보여주세요. 기존 마감을 살펴 가능한 관리 방법이나 작업 범위를 안내합니다.',
    type: 'repair',
    kakaoLabel: '유화 은반지 마감 카톡 상담',
    prompts: ['구입 당시와 현재 반지 사진', '남기고 싶은 검은 무늬의 위치', '사용한 세척제나 광택천', '소재·도금·보석 정보'],
    gallerySlugs: [],
    links: [{ to: '/guide/silver-ring-rhodium-plating-guide', label: '은반지 도금 구분하기' }, { to: '/repair', label: '귀족 수리 상담 안내' }],
  },
  '/guide/fingerprint-ring-custom-order-timeline': {
    title: '기념일에 맞춘 지문 각인 반지 일정 문의',
    description: '원본 준비 여부와 반지 안쪽·겉면 중 원하는 위치를 알려주세요. 처음 착용할 날에 맞춰 제작 가능 범위와 시안 확인 일정을 살펴봅니다.',
    type: 'custom',
    kakaoLabel: '지문 각인 반지 일정 카톡 상담',
    prompts: ['원본 준비 여부와 시안 확인 가능일', '반지별 호수와 원하는 각인 위치', '참고 디자인과 희망 폭', '희망 수령일 · 새 주문제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/couple-ring-engraving-guide', label: '커플링 각인 위치 고르기' }, { to: '/custom', label: '귀족 주문제작 안내' }],
  },
  '/guide/gold-bracelet-safety-chain-cost': {
    title: '금팔찌 안전체인 견적 문의',
    description: '팔찌 잠금을 열었을 때와 닫았을 때의 사진을 보내주세요. 원하는 착용 방식에 맞춰 보조 체인의 연결 위치와 부품을 확인합니다.',
    type: 'custom',
    kakaoLabel: '팔찌 안전체인 카톡 상담',
    prompts: ['팔찌 전체와 주 잠금 양끝 사진', '양쪽 고정 또는 한쪽 탈착 희망 여부', '알고 있는 소재와 현재 팔찌 길이', '새 주문제작 또는 기존 팔찌에 추가'],
    gallerySlugs: [],
    links: [{ to: '/guide/custom-gold-bracelet-order', label: '금팔찌 주문 사양' }, { to: '/custom', label: '귀족 주문제작 안내' }],
  },
  '/guide/opal-doublet-triplet-price-comparison': {
    title: '오팔 펜던트 견적 문의',
    description: '원하는 색과 크기, 체인을 포함할지 알려주세요. 가지고 있는 오팔이 있다면 구입 당시 설명과 옆면 사진도 도움이 됩니다.',
    type: 'custom',
    kakaoLabel: '오팔 펜던트 카톡 상담',
    prompts: ['오팔 정면과 옆면 사진 또는 참고 디자인', '접합 여부와 원하는 정면 크기', '펜던트 단품 또는 체인 포함 예산', '희망 수령일 · 새 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/opal-types-guide', label: '오팔 종류 확인' }, { to: '/custom', label: '귀족 주문제작 안내' }],
  },
  '/guide/diamond-grading-time-before-ring-setting': {
    title: '보석이 돌아오는 날에 맞춰 반지 제작 일정 상담',
    description: '다이아몬드가 현재 어디에 있는지와 처음 착용할 날짜를 알려주세요. 실물을 받기 전에 준비할 부분과 세팅 후 수령 일정을 함께 확인합니다.',
    type: 'custom',
    kakaoLabel: '다이아 반지 제작 일정 카톡 상담',
    prompts: ['나석 또는 기존 반지 사진', '감정서 보유 여부와 보석 반환 예정일', '원하는 반지 디자인과 호수', '처음 착용할 날과 희망 수령일 · 새 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/gemstone-grading-vs-identification-report', label: '가지고 있는 보고서 읽기' }, { to: '/custom', label: '귀족 주문제작 절차' }],
  },
  '/guide/inside-birthstone-wedding-band-cost': {
    title: '내 반지에 탄생석을 넣을 때의 견적 문의',
    description: '한 짝에만 넣을지, 두 짝에 각각 넣을지 알려주세요. 원하는 보석과 밴드 디자인을 보고 가능한 구성과 비용을 안내합니다.',
    type: 'custom',
    kakaoLabel: '안쪽 탄생석 카톡 상담',
    prompts: ['탄생석을 넣을 반지와 각 호수', '원하는 보석의 종류와 수량', '참고 디자인 또는 기존 반지 안쪽·옆면 사진', '예산과 희망 수령일 · 새 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/family-birthstone-ring-custom-order', label: '가족 탄생석 고르기' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/lost-couple-ring-single-remake-time': {
    title: '분실한 커플링 한 짝의 수령일 상담하기',
    description: '남은 반지와 잃어버린 쪽의 특징, 필요한 날짜를 알려 주세요. 한 짝으로 제작할 수 있는 범위와 일정을 확인합니다.',
    type: 'custom',
    kakaoLabel: '커플링 한 짝 제작 카톡 상담',
    prompts: ['남은 반지의 정면과 옆면 사진', '잃어버린 쪽의 폭과 착용자 호수', '다시 넣고 싶은 각인과 소재', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/ring-size-measuring-method', label: '착용자 호수 확인' }, { to: '/couple-ring', label: '종로 커플링 맞춤제작' }],
  },
  '/guide/turquoise-bracelet-matrix-treatment': {
    title: '원하는 무늬로 터키석 팔찌 상담하기',
    description: '선호하는 무늬와 중심석 크기를 알려 주세요. 실제 후보석의 색과 확인된 처리 내역, 제작 가능한 팔찌 구성을 상담합니다.',
    type: 'custom',
    kakaoLabel: '터키석 팔찌 카톡 상담',
    prompts: ['선호하는 바탕색과 무늬 사진', '원하는 중심석 크기와 방향', '손목 둘레와 팔찌 길이', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/bracelet-size-measuring-guide', label: '팔찌 치수 확인' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/princess-cut-diamond-kite-setting': {
    title: '프린세스컷 카이트 세팅 상담하기',
    description: '손끝 방향을 표시한 정면 사진과 보유석 치수를 보내 주세요. 두 방향의 완성 폭과 꼭짓점을 보호할 구조를 확인합니다.',
    type: 'custom',
    kakaoLabel: '카이트 세팅 반지 카톡 상담',
    prompts: ['보유석의 가로·세로·깊이', '손끝 방향을 표시한 정면 사진', '원하는 꼭짓점 보호 방식', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/ai-ring-design-existing-diamond-fit', label: '보유 다이아 치수 확인' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/pearl-necklace-removable-enhancer-pendant': {
    title: '내 진주 목걸이에 맞는 펜던트 상담하기',
    description: '진주 알 사이와 펜던트 뒷면 사진을 보내 주세요. 기존 목걸이에 걸 수 있는 고리와 장식 방향을 확인합니다.',
    type: 'custom',
    kakaoLabel: '탈부착 펜던트 카톡 상담',
    prompts: ['진주 알 사이와 매듭 사진', '보유 펜던트의 뒷면 연결부', '장식을 걸 위치와 원하는 방향', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/gold-pendant-only-custom-cost', label: '펜던트 단품 견적' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/inside-out-diamond-hoop-earrings': {
    title: '다이아 링귀걸이의 앞뒤 세팅 상담하기',
    description: '편하게 착용하는 링의 외경과 보석을 넣고 싶은 면을 알려 주세요. 원하는 크기에서 가능한 세팅 구간을 확인합니다.',
    type: 'custom',
    kakaoLabel: '다이아 링귀걸이 카톡 상담',
    prompts: ['착용 중인 후프의 외경과 한쪽 무게', '보석을 넣을 앞면과 뒤 안쪽 구간', '소재와 다이아 종류', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/earring-closure-selection-guide', label: '귀걸이 잠금 방식' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/tanzanite-necklace-blue-violet-color': {
    title: '원하는 빛깔로 탄자나이트 목걸이 상담하기',
    description: '마음에 드는 청보라색 사진과 원하는 보석 크기를 보내 주세요. 후보석 확보와 펜던트 제작 가능 범위를 확인합니다.',
    type: 'custom',
    kakaoLabel: '탄자나이트 목걸이 카톡 상담',
    prompts: ['정면에서 원하는 파란빛과 보랏빛', '선호하는 보석 모양과 가로·세로 치수', '체인 포함 여부와 기존 끝장식 사진', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/gold-pendant-only-custom-cost', label: '체인 제외 펜던트 견적' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/hidden-halo-ring-side-profile': {
    title: '히든 헤일로 반지 옆면으로 제작 상담하기',
    description: '원하는 옆면 장식과 함께 낄 웨딩밴드 사진을 보내 주세요. 중심석과 받침 구조에 맞는 높이를 확인합니다.',
    type: 'custom',
    kakaoLabel: '히든 헤일로 반지 카톡 상담',
    prompts: ['중심석 모양과 보유석 치수', '옆면 보석 줄과 밴드 장식 여부', '함께 낄 웨딩밴드 옆면 사진', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/wedding-band-guard-ring-guide', label: '겹쳐 낄 반지 높이 확인' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/ring-holder-necklace-wedding-band-fit': {
    title: '내 반지에 맞는 링홀더 목걸이 상담하기',
    description: '반지의 정면과 옆면, 체인 끝장식 사진을 보내 주세요. 원하는 탈착 방식과 제작 가능한 구조를 확인합니다.',
    type: 'custom',
    kakaoLabel: '링홀더 목걸이 카톡 상담',
    prompts: ['반지 안지름과 밴드 폭·두께', '보석 옆면과 함께 걸 반지 개수', '체인 끝장식과 원하는 탈착 방식', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/necklace-chain-replacement-guide', label: '체인과 펜던트 호환 확인' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/mother-of-pearl-necklace-pendant-selection': {
    title: '원하는 자개 빛깔로 목걸이 상담하기',
    description: '마음에 드는 자개의 결이나 평소 쓰는 펜던트 사진을 보내 주세요. 자개가 보이는 폭과 금테, 체인 구성을 함께 확인합니다.',
    type: 'custom',
    kakaoLabel: '자개 목걸이 카톡 상담',
    prompts: ['원하는 자개의 바탕색과 반사빛', '자개 노출 폭과 금테 포함 크기', '펜던트 단품 또는 체인 포함 여부', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: ['rose-gold-compass-star-bangle'],
    links: [{ to: '/guide/gold-pendant-only-custom-cost', label: '펜던트 단품 견적 안내' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/diamond-stud-earrings-pair-total-carat': {
    title: '다이아 귀걸이 한 쌍 견적 상담하기',
    description: '한쪽에 원하는 중량과 세팅 사진을 보내 주세요. 중심석과 주변석, 금속과 뒷마개를 포함한 구성을 확인합니다.',
    type: 'custom',
    kakaoLabel: '다이아 귀걸이 한 쌍 카톡 상담',
    prompts: ['한쪽 중심석 중량과 한 쌍 총중량', '천연 또는 랩그로운 다이아 선호', '주변석·금속·뒷마개 구성', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/custom-earrings-production-time', label: '한 쌍 제작 일정 확인' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/alexandrite-ring-color-change-lighting': {
    title: '원하는 색으로 알렉산드라이트 반지 상담하기',
    description: '보유석 사진이나 원하는 색을 보내 주세요. 보석 준비 여부와 실물 확인 방법, 반지 제작 범위를 상담합니다.',
    type: 'custom',
    kakaoLabel: '알렉산드라이트 반지 카톡 상담',
    prompts: ['주광과 백열등에서 선호하는 색', '보유석 여부와 감별서·치수', '천연 또는 합성 선호와 반지 소재', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/gemstone-grading-vs-identification-report', label: '보석 감별서 확인법' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/custom-constellation-necklace-star-layout': {
    title: '별자리 도안으로 목걸이 제작 상담하기',
    description: '기준이 될 별 그림과 보석을 놓고 싶은 위치를 보내주세요. 펜던트 크기와 각인 범위를 확인해 견적을 안내합니다.',
    type: 'custom',
    kakaoLabel: '별자리 목걸이 카톡 상담',
    prompts: ['별자리 기준 그림과 AI 시안', '각인할 점과 보석을 넣을 별', '펜던트 지름·소재·체인 포함 여부', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/gold-pendant-only-custom-cost', label: '펜던트 단품 견적 안내' }, { to: '/custom', label: '종로 주문제작 과정' }],
  },
  '/guide/ai-signet-ring-seal-design-direction': {
    title: 'AI 문양으로 시그넷 반지 제작 상담하기',
    description: '원본 시안에 부리나 글자의 방향을 표시해 보내주세요. 원하는 용도와 윗면 크기에 맞춰 제작 범위를 확인합니다.',
    type: 'custom',
    kakaoLabel: '시그넷 반지 제작 카톡 상담',
    prompts: ['AI 원본과 반지 또는 왁스 기준 방향', '꼭 남길 문양과 정확한 이니셜', '윗면 크기와 희망 소재, 반지 호수', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/guide/signet-ring-face-shape-selection-guide', label: '시그넷 반지 모양 비교' }, { to: '/custom', label: '종로 주문제작 안내' }],
  },
  '/guide/custom-tie-clip-length-engraving': {
    title: '넥타이 사진으로 타이핀 제작 상담하기',
    description: '자주 매는 넥타이와 원하는 각인 문구를 보내주세요. 착용 위치에 맞춰 앞판 길이와 부속, 소재를 상담합니다.',
    type: 'custom',
    kakaoLabel: '넥타이핀 제작 카톡 상담',
    prompts: ['착용할 넥타이 사진과 핀 위치의 폭', '앞판 길이와 각인할 이니셜', '소재·마감과 커프스 세트 여부', '예산과 수령 희망일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/wedding', label: '신랑 예물 구성 보기' }, { to: '/custom', label: '주문제작 일정과 상담 안내' }],
  },
  '/guide/custom-pearl-earrings-pair-matching': {
    title: '원하는 진주 귀걸이로 제작 상담하기',
    description: '참고 사진이나 보유 진주 사진을 보내주세요. 한 쌍의 조합과 착용 형태를 확인해 제작 범위와 견적을 상담합니다.',
    type: 'custom',
    kakaoLabel: '진주 귀걸이 제작 카톡 상담',
    prompts: ['원하는 귀걸이 또는 보유 진주 사진', '새 진주 선택·보유 진주 활용과 한 쌍 구성', '스터드·드롭 형태, 금속 소재와 색상', '예산과 희망 수령일 · 제작은 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/custom', label: '주얼리 주문제작 상담 안내' }, { to: '/guide/pearl-value-factors', label: '진주 한 쌍의 품질 비교 기준' }],
  },
  '/guide/pierced-earrings-to-clip-on-remodel': {
    title: '귀걸이 사진으로 귀찌 변경 상담하기',
    description: '앞장식을 살리고 싶은 귀걸이를 보여주세요. 연결 구조와 클립 부속을 확인해 변경 가능 범위와 준비사항을 안내합니다.',
    type: 'repair',
    kakaoLabel: '귀찌 변경 카톡 상담',
    prompts: ['귀걸이 한 쌍의 정면·옆면·뒷면 사진', '소재와 보존할 앞장식·원상태 유지 희망 여부', '한쪽 또는 한 쌍 변경과 원하는 착용 방식', '예산 범위와 희망 수령일'],
    gallerySlugs: [],
    links: [{ to: '/repair', label: '귀걸이 수리·리폼 상담 안내' }, { to: '/guide/custom-earrings-production-time', label: '새 귀걸이 주문제작 일정 확인' }],
  },
  '/guide/thin-gold-ring-shank-repair': {
    title: '얇아진 반지 밴드 사진으로 수리 상담하기',
    description: '손바닥 쪽 밴드와 옆면 사진에 이전 수리 이력을 함께 보내주세요. 실물 점검에 필요한 내용과 보강 가능한 범위를 상담합니다.',
    type: 'repair',
    kakaoLabel: '반지 밴드 보강 카톡 상담',
    prompts: ['반지 전체·아래쪽·옆면과 안쪽 각인 사진', '얇아짐·휘어짐·벌어짐 등 현재 상태', '이전 수리 이력과 보존할 장식·문구', '현재 착용감과 희망 수령일'],
    gallerySlugs: [],
    links: [{ to: '/repair', label: '수리 가능 범위와 방문 상담 안내' }, { to: '/guide/gold-ring-repair-cost', label: '금반지 수리 견적 항목 확인' }],
  },
  '/guide/diamond-ring-lower-setting-remodel': {
    title: '반지 옆면 사진으로 낮은 세팅 상담하기',
    description: '현재 반지에서 불편한 점과 유지하고 싶은 부분을 알려주세요. 구조와 보석 상태를 확인해 리폼 가능 범위와 견적을 상담합니다.',
    type: 'custom',
    kakaoLabel: '반지 높이·리폼 카톡 상담',
    prompts: ['반지 정면·옆면·안쪽 사진과 알고 있는 소재', '옷에 걸리는 위치와 불편함이 시작된 시점', '유지할 보석·밴드와 원하는 디자인', '예산 범위와 희망 수령일 · 주문제작 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/custom', label: '리폼·주문제작 가능 범위 안내' }, { to: '/contact', label: '종로 매장 위치와 방문 문의' }],
  },
  '/custom': custom, '/repair': repair, '/baby-gold': baby, '/couple-ring': couple, '/buy-gold': buying,
  '/wedding': { ...couple, priceGuidance: undefined, prompts: ['참고 디자인과 선호 색상', '각인 등 원하는 변경', '희망 수령일 · 제작은 최소 4주'], title: '예물 구성의 우선순위를 함께 정해보세요', description: '원하는 품목과 스타일, 준비 일정을 기준으로 구성 선택을 돕습니다.', gallerySlugs: ['rose-gold-chain-necklace-bracelet-set'] },
  '/guide/gold-one-don-gram': { ...buying, title: '무게를 확인한 다음, 어떤 상담이 필요하세요?', description: '돌 선물, 맞춤 제작, 보유한 금의 매입 중 목적에 맞는 안내를 선택하세요. 실제 제품 조건과 금액은 상담에서 확인합니다.', prompts: ['돌 선물·제작·매입 중 상담 목적', '관심 디자인 또는 보유 제품 사진', '희망 수령일 또는 방문일'], links: [{ to: '/buy-gold', label: '금·은 매입 상담' }, { to: '/baby-gold', label: '돌반지 디자인과 주문 안내' }, { to: '/custom', label: '맞춤 제작·리폼 상담' }], gallerySlugs: ['pure-gold-horse-baby-ring'] },
  '/guide/gold-necklace-length-guide': necklace,
  '/guide/necklace-chain-types-guide': {
    ...necklace,
    title: '체인의 굵기와 펜던트 고리를 함께 비교하세요',
    description: '볼 비즈와 굵은 링크는 같은 길이에서도 목에 닿는 느낌이 다릅니다. 펜던트를 함께 쓴다면 체인 끝의 장식이 고리를 통과하는지도 확인하세요.',
    prompts: ['선호하는 체인의 형태와 착용 위치', '함께 쓸 펜던트와 고리 안쪽 사진', '기존 체인 활용 또는 새 제작 여부'],
    gallerySlugs: ['rose-gold-silver-ball-bead-necklace', 'rose-gold-chunky-chain-pave-lock-necklace'],
  },
  '/guide/necklace-clasp-types': {
    ...repair,
    title: '잠금장치와 옆 고리까지 한 장에 담아주세요',
    description: '잠금장치가 닫히지 않는지, 옆 고리가 벌어졌는지에 따라 확인할 부품이 달라집니다. 억지로 움직이지 말고 현재 모습을 보여주세요.',
    prompts: ['목걸이 전체와 양끝 연결부 사진', '잘 열리지 않거나 저절로 풀리는 상황', '교체 시 원하는 크기와 사용 방식'],
  },
  '/guide/necklace-breakage-meaning-and-causes': {
    ...repair,
    title: '끊어진 자리에서 확인할 것',
    description: '체인 중간과 잠금장치 옆은 수리 방법이 다를 수 있습니다. 떨어진 부속이 있다면 함께 보관하고 양쪽 끝을 나란히 찍어주세요.',
    prompts: ['끊어진 양쪽 끝 사진과 목걸이 전체 사진', '착용 중 걸린 곳 또는 이전 수리 위치', '기존 길이를 유지해야 하는지 여부'],
  },
  '/guide/anniversary-ring-gift-selection': {
    ...couple,
    title: '기념일 반지의 폭과 표면을 먼저 비교하세요',
    description: '한 사람이 착용할지, 두 사람이 맞출지에 따라 준비할 치수가 달라집니다. 각인과 표면 마감 예시를 보며 선물할 분의 취향을 골라보세요.',
    priceGuidance: undefined,
    prompts: ['착용할 사람과 손가락', '원하는 각인과 표면 마감', '선물할 날짜 · 제작은 최소 4주'],
    gallerySlugs: ['promise-couple-ring', 'satin-matte-diagonal-cut-couple-ring'],
  },
  '/guide/diamond-ring-setting-types': {
    ...custom,
    title: '중심석을 보이게 할 부분을 비교해 보세요',
    description: '한 개의 보석을 강조하는 디자인과 옆면에도 장식이 있는 디자인을 비교해 보세요. 사진은 디자인 참고용이며 보유한 보석과의 호환 여부는 치수와 상태를 보고 안내합니다.',
    prompts: ['원하는 반지의 정면과 옆면', '보유한 보석의 치수와 감정서 유무', '착용할 때 걸림이 신경 쓰이는 부분'],
    gallerySlugs: ['diamond-solitaire-couple-ring', 'two-line-solitaire-pave-couple-ring'],
  },
  '/guide/wedding-jewelry-set-composition': {
    ...custom,
    title: '예물 세트에서 자주 착용할 품목을 정해보세요',
    description: '목걸이와 팔찌의 연결 모양이나 표면 장식을 맞춘 예시입니다. 필요한 품목과 색상, 예식 전 처음 착용할 날짜를 알려주세요.',
    prompts: ['필요한 품목과 이미 가지고 있는 예물', '맞추고 싶은 색상과 장식', '촬영일 또는 예식일 · 새 제작은 최소 4주'],
    gallerySlugs: ['modern-dual-chain-set', 'u-link-lettering-signature-set'],
    links: [{ to: '/wedding', label: '결혼예물 구성과 일정 상담' }],
  },
  '/guide/mother-necklace-production-time': {
    ...necklace,
    title: '선물 날짜와 원하는 목걸이를 함께 알려주세요',
    prompts: ['선물을 전달할 날짜 · 제작은 최소 4주', '참고할 목걸이 사진과 길이', '각인·포장 등 희망 사항'],
    description: '체인에 장식이 이어진 디자인과 펜던트가 중심인 디자인을 비교해 보세요. 특정 날짜 수령 가능 여부는 주문 사양을 확인한 후 안내합니다.',
  },
  '/guide/gold-585-vs-750-selection': {
    ...custom, title: '각인과 색상, 확인하고 싶은 점을 나눠 보내주세요',
    description: '585와 750은 금 함량을 나타냅니다. 같은 순도에서도 색이 다를 수 있어 각인 사진과 선호하는 색상 예시를 함께 보면 도움이 됩니다.',
    prompts: ['보이는 숫자·문자 각인', '원하는 색상과 마감', '새 제작 또는 기존 제품 확인 여부'],
    gallerySlugs: [], links: [{ to: '/custom', label: '주문제작 소재 안내' }, { to: '/buy-gold', label: '보유 제품의 매입 절차' }],
  },
  '/guide/bracelet-size-measuring-guide': bracelet,
  '/guide/white-gold-discoloration-care': {
    ...repair,
    title: '변색 부위를 확인한 뒤 세척·광택·도금을 구분하세요',
    description: '같은 색 변화라도 표면 오염과 도금 마모는 필요한 작업이 다를 수 있습니다. 보석과 접합부 상태를 함께 확인한 뒤 작업 가능 여부를 안내합니다.',
    prompts: ['제품 전체와 색이 달라진 부분 사진', '소재·각인과 알고 있는 도금 이력', '변색 시점과 사용한 세척제'],
    links: [{ to: '/repair', label: '세척·광택·도금 수리 상담' }, { to: '/guide/gold-plating-repair', label: '재도금 전에 확인할 작업 기준' }],
  },
  '/guide/ring-finger-meaning-guide': {
    ...couple,
    title: '착용할 손가락을 정했다면 디자인과 호수를 함께 보세요',
    priceGuidance: undefined,
    kakaoLabel: '반지 제작·조정 카톡 상담',
    description: '상징은 자유롭게 정하되, 반지 폭과 장식 높이에 따라 착용감이 달라질 수 있습니다. 아래 등록 디자인을 참고해 새 반지를 상담하거나, 가진 반지의 사이즈 조정 가능 여부를 확인하세요.',
    prompts: ['착용할 손과 손가락', '참고 디자인 또는 현재 반지 사진', '새 반지 제작 또는 기존 반지 사이즈 조정'],
    links: [{ to: '/custom', label: '착용 위치에 맞는 반지 제작 상담' }, { to: '/repair', label: '가지고 있는 반지 사이즈 수리 상담' }],
  },
  '/guide/jongno-ring-size-repair': {
    ...repair,
    title: '반지 전체·안쪽·세팅 부위를 함께 보여주세요',
    description: '줄이거나 늘릴 수 있는 범위는 소재, 밴드 구조, 보석과 각인 위치에 따라 다릅니다. 실제 반지 상태를 확인한 뒤 작업 방법과 일정을 안내합니다.',
    prompts: ['반지 전체와 안쪽 각인·보석 세팅 사진', '헐거움·조임 등 현재 착용감과 원하는 변화', '이전 수리 이력과 방문 희망일'],
    links: [{ to: '/repair', label: '반지 사이즈 수리·방문 상담 안내' }, { to: '/guide/ring-resizing-repair-time', label: '사이즈 수리 기간을 정하는 기준' }],
  },
  '/guide/couple-ring-finger-placement': { ...couple, title: '두 분에게 맞는 커플링을 찾아보세요' },
  '/guide/ring-spinning-fit-balance-guide': {
    ...repair,
    title: '반지가 돌아가는 상황과 착용감을 알려주세요',
    description: '호수뿐 아니라 반지 폭과 장식의 무게 균형도 함께 확인합니다. 사진만으로 수리 방법을 확정하지 않고, 실제 상태를 확인한 뒤 가능한 작업을 안내합니다.',
    kakaoLabel: '반지 착용감 카톡 상담',
    prompts: ['반지 전체·옆면·안쪽 각인 사진', '언제 돌아가는지와 헐거움·조임 여부', '이전 사이즈 조절 이력과 희망 방문일'],
    links: [{ to: '/repair', label: '반지 수리 상담 안내' }, { to: '/guide/jongno-ring-size-repair', label: '사이즈 조절 전에 확인할 기준' }],
  },
  '/guide/couple-ring-14k-18k-price-difference': couple,
  '/guide/gold-necklace-repair-time': { ...repair, title: '수리한 목걸이가 필요한 날짜를 알려주세요', prompts: ['목걸이 전체와 끊어진 부분 또는 잠금장치 사진', '추가로 원하는 길이 조정·세척·광택', '방문 가능일과 희망 수령일'] },
  '/guide/necklace-bracelet-chain-repair': repair,
  '/guide/silver-ring-repair-cost': repair,
  '/guide/gold-ring-repair-cost': repair,
  '/guide/gold-jewelry-remodeling-cost': custom,
  '/guide/single-earring-to-pendant-remodel': {
    title: '남은 귀걸이 사진으로 목걸이 리폼 상담하기',
    description: '귀걸이 사진과 남기고 싶은 부분을 보내주세요. 가능한 제작 방향과 실물로 확인할 항목을 안내합니다.',
    type: 'custom',
    kakaoLabel: '귀걸이 사진으로 리폼 상담',
    prompts: ['귀걸이 앞·옆·뒤 사진과 알고 있는 소재', '살리고 싶은 장식 또는 보석', '보유 체인 사용 또는 새 체인 구매 희망', '예산 범위와 희망 수령일 · 주문제작 최소 4주'],
    gallerySlugs: [],
    links: [{ to: '/custom', label: '리폼·주문제작 진행 안내' }],
  },
  '/guide/platinum-vs-white-gold-difference': couple,
}

const defaultGuideStep = {
  custom: {
    description: '마음에 드는 예시와 바꾸고 싶은 부분을 알려주세요. 소재와 사용 목적에 맞춰 가능한 제작 방법을 안내합니다.',
    prompts: ['참고 사진과 바꾸고 싶은 부분', '희망 소재와 착용 목적', '필요한 날짜 · 새 제작은 최소 4주'],
    links: [{ to: '/custom', label: '주문제작 과정과 소재 확인' }],
  },
  repair: {
    description: repair.description, prompts: repair.prompts,
    links: [{ to: '/repair', label: '수리할 부분을 찍는 방법과 접수 안내' }],
  },
  wholesale: {
    description: '취급 품목과 거래 방식을 확인하고 상담을 준비하세요.',
    prompts: ['관심 품목', '문의할 거래 조건', '희망 상담일'],
    links: [{ to: '/wholesale', label: '도매 거래 안내' }],
  },
  other: {
    description: '비교할 제품의 용도와 궁금한 점을 알려주세요. 확인할 소재와 관리 방법을 안내합니다.',
    prompts: ['제품 사진이나 알고 있는 소재', '착용할 상황', '확인하고 싶은 내용'],
    links: [{ to: '/custom', label: '소재 선택과 제작 과정' }],
  },
}

export function guideConsultation(path: string, type: ConsultationPath['type'], topic?: string): ConsultationPath {
  const current = consultationPaths[path]
  if (path === '/guide/gold-one-don-gram' && type !== 'other') {
    if (type === 'repair') return { ...repair, title: '수리할 금제품의 상태를 확인해 주세요' }
    if (type === 'custom') return {
      ...baby, title: '돌 선물과 맞춤 제작 상담',
      links: [{ to: '/baby-gold', label: '돌반지 디자인과 주문 안내' }, { to: '/custom', label: '주문제작 과정과 소재 확인' }],
    }
  }
  if (current) return { ...current, type }
  const common = {
    title: topic ? topic.replace(/\s*상담$/, '') + ' 상담 준비' : '상담 전에 준비해 주세요',
    type, gallerySlugs: [], ...defaultGuideStep[type],
  }
  switch (path) {
    case '/guide/wedding-paemul-yesul-difference':
    case '/guide/jongno-wedding-jewelry-consultation-checklist':
      return { ...common, links: [{ to: '/wedding', label: '두 분이 필요한 예물 구성과 일정 정하기' }] }
    case '/guide/ring-stuck-finger-removal':
      return { ...common, description: '반지를 뺀 후 제품을 다시 착용하기 전에 변형과 치수부터 확인하세요.',
        prompts: ['반지의 전체 모양과 안쪽 각인', '변형되거나 잘린 부분 사진', '현재 반지의 호수'],
        links: [{ to: '/repair', label: '반지를 뺀 뒤 제품 변형과 수리 범위 확인' }] }
    case '/guide/ring-metal-allergy-guide':
      return { ...common, description: '제품의 각인과 도금 유무를 알려주시면 확인 가능한 소재 정보를 안내합니다.',
        links: [{ to: '/custom', label: '제작에 쓰이는 금속의 종류 확인' }] }
    case '/guide/yellow-gold-ring-discoloration-causes':
      return { ...common, links: [{ to: '/repair', label: '변색된 표면과 마감 상태 확인' }] }
    case '/guide/earring-back-lost-types':
    case '/guide/earring-closure-selection-guide':
      return { ...common, links: [{ to: '/repair', label: '남은 잠금 부품의 확인과 교체 문의' }] }
    case '/guide/gemstone-grading-vs-identification-report':
      return { ...common, links: [{ to: '/wedding', label: '예물 상담에서 확인할 보석과 예산' }] }
    default: return common
  }
}
