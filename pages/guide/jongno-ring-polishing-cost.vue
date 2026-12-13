<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/jongno-ring-polishing-cost'
const pageTitle = '종로 반지 광택 비용, 잔기스 제거와 새제품 마감 견적 기준 | 귀족'
const pageDescription = '종로 반지 광택 비용을 세척·폴리싱·표면 재마감 차이, 흠집 깊이, 반지 폭과 보석 세팅, 도금 여부, 추가 수리 항목으로 나눠 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/jongno-ring-polishing-cost-hero.webp`
const publishedAt = '2026-08-05'

const faqItems = [
  {
    question: '종로 반지 광택 비용은 어떻게 정해지나요?',
    answer: '단순 세척인지 금속을 다듬는 폴리싱인지, 반지 폭과 형태, 흠집 깊이, 유광·무광 마감, 보석 세팅과 도금 유무에 따라 달라집니다. 사진으로 1차 상담한 뒤 실물에서 변형과 세팅 상태를 확인해야 최종 작업 범위를 정할 수 있습니다.',
  },
  {
    question: '금반지 잔기스는 광택으로 모두 없어지나요?',
    answer: '표면의 가벼운 잔기스는 정돈할 수 있지만 깊게 패인 흠집이나 찍힘을 완전히 없애려면 주변 금속을 많이 깎아야 할 수 있습니다. 반지 두께와 각인 보존을 고려해 흔적을 일부 남기거나 별도 보강을 선택할 수 있습니다.',
  },
  {
    question: '세척과 반지 폴리싱은 같은 작업인가요?',
    answer: '다릅니다. 세척은 유분과 틈새 오염을 제거하는 작업이고, 폴리싱은 금속 표면을 연마해 광택과 결을 다시 만드는 작업입니다. 색을 입히는 도금도 별도 공정이므로 견적에 무엇이 포함되는지 확인하세요.',
  },
  {
    question: '보석이 박힌 반지도 광택을 낼 수 있나요?',
    answer: '가능한 경우가 많지만 먼저 프롱, 난집과 보석 흔들림을 확인해야 합니다. 작업 중 닿으면 안 되는 보석이나 민감한 표면 처리가 있으면 세척·연마 방법이 제한되고 세팅 보강이 추가될 수 있습니다.',
  },
  {
    question: '화이트골드 반지 광택에는 도금도 포함되나요?',
    answer: '자동으로 포함된다고 볼 수 없습니다. 화이트골드는 표면을 다듬은 뒤 로듐 도금이 필요한 경우가 있어 폴리싱 비용과 재도금 비용, 도금 색상, 보석 보호 작업을 각각 확인해야 합니다.',
  },
]

const quickAnswers = [
  '종로 반지 광택 비용은 세척만 하는지, 잔기스를 연마하는지, 유광·무광 결을 새로 만드는지부터 구분해야 비교할 수 있습니다.',
  '깊은 찍힘을 무조건 지우면 반지 두께와 모서리, 안쪽 각인이 줄 수 있어 완전 제거보다 안전한 마감 범위를 먼저 정하는 것이 좋습니다.',
  '보석 세팅, 화이트골드 재도금, 사이즈 수리나 땜이 필요하면 광택과 별도 항목으로 견적서에 나눠 적으세요.',
]

const sections = [
  {
    title: '반지 광택 비용은 세척·폴리싱·재마감부터 구분하세요',
    paragraphs: [
      '반지가 흐려 보인다는 같은 증상에도 필요한 작업은 다릅니다. 손기름과 화장품이 쌓인 상태라면 세척으로 밝아질 수 있지만, 금속 표면에 잔기스가 겹쳐 뿌옇게 보이면 연마와 폴리싱이 필요합니다. 원래 무광이었던 반지는 광을 내는 것이 아니라 기존 결을 다시 맞추는 표면 재마감으로 상담해야 합니다.',
      '종로에서 반지 광택 비용을 비교할 때는 광택이라는 한 단어만 묻지 말고 세척, 흠집 정리, 유광 또는 무광 재현, 도금과 최종 검수 중 포함 항목을 확인하세요. 작업 이름이 같아도 완성 기준이 다르면 견적을 직접 비교하기 어렵습니다.',
    ],
    bullets: [
      '세척: 유분, 화장품과 세팅 틈 오염 제거',
      '폴리싱: 미세 연마 뒤 반사 광택을 되살리는 작업',
      '재마감: 헤어라인·새틴·샌드 같은 표면 결 복원',
      '도금: 금속 표면에 별도 색상층을 입히는 공정',
      '수리: 찌그러짐, 땜, 사이즈와 세팅 보강 작업',
    ],
  },
  {
    title: '잔기스의 깊이와 반지 두께가 작업 범위를 만듭니다',
    paragraphs: [
      '얕은 생활 흠집은 주변 표면을 고르게 정돈하며 눈에 덜 띄게 만들 수 있습니다. 반대로 손톱이 걸릴 만큼 깊은 홈, 찍힘이나 찌그러짐은 단순 폴리싱만으로 평평하게 만들기 어렵습니다. 모든 흔적을 없애려고 연마하면 금속이 불필요하게 줄고 모서리와 형태가 둥글어질 수 있습니다.',
      '폭이 가는 반지, 이미 여러 번 광택을 낸 제품, 속이 빈 구조는 남은 두께를 더 조심해서 봐야 합니다. 견적 전에는 흠집을 완전히 없애는지, 착용 시 덜 보이게 정리하는지, 깊은 부분은 보강 가능한지 원하는 결과를 나눠 상담하세요.',
    ],
    bullets: [
      '빛에서만 보이는 미세 스월과 잔기스',
      '손톱 끝이 걸리는 깊은 선과 찍힌 홈',
      '반지 옆면 눌림과 원형 변형 여부',
      '현재 폭·두께와 과거 폴리싱 횟수',
      '안쪽 각인과 날카로운 모서리 보존 범위',
    ],
  },
  {
    title: '반지 구조와 보석 세팅에서 추가 점검이 생깁니다',
    paragraphs: [
      '민자 금반지는 표면 전체에 접근하기 쉽지만 홈이 깊은 디자인, 밀그레인, 조각, 여러 색 금속이 결합된 반지는 같은 방식으로 연마할 수 없습니다. 의도된 무늬까지 닳지 않도록 광택을 낼 부분과 그대로 둘 부분을 작업 전에 표시하는 것이 좋습니다.',
      '다이아나 유색 보석이 있는 반지는 금속보다 세팅 상태를 먼저 봅니다. 프롱이 얇아졌거나 보석이 흔들리면 회전 공구와 세척 진동을 바로 사용할 수 없고, 세팅 보강이나 보석 탈착이 선행될 수 있어 비용과 기간이 달라집니다.',
    ],
    bullets: [
      '민자, 조각, 밀그레인과 투톤 디자인 구분',
      '프롱 마모와 보석 흔들림 확인',
      '난집 주변의 깊은 오염과 금속 손실',
      '열·진동·약품에 민감한 보석 또는 처리 여부',
      '레이저 각인과 수작업 각인의 보존 요청',
    ],
  },
  {
    title: '표면 확인부터 세척·연마·광택·검수 순서를 보세요',
    paragraphs: [
      '전문 작업은 먼저 세척 전 상태와 함량 각인, 변형, 보석 개수를 기록하는 것에서 시작합니다. 표면 상태에 맞는 미세 연마 도구로 결을 정돈하고, 유광 제품은 폴리싱 휠로 반사를 맞춘 뒤 남은 연마제와 틈새 오염을 제거합니다.',
      'GIA의 벤치 주얼러 교육 자료도 줄질, 표면 질감, 폴리싱과 수리를 서로 다른 기술로 다룹니다. 마지막에는 밝은 조명과 확대경 아래에서 얼룩, 과도하게 둥글어진 모서리, 프롱과 각인 상태를 다시 확인해야 결과를 판단할 수 있습니다.',
    ],
    bullets: [
      '작업 전 전체 형태, 흠집과 각인 사진 기록',
      '소재와 깊이에 맞춘 단계별 표면 정돈',
      '유광·무광 목표에 맞는 최종 결 만들기',
      '남은 연마제와 세팅 틈 오염 세척',
      '확대 점검과 좌우·안팎 광택 균형 확인',
    ],
    image: {
      src: '/Image/guide/ring-polishing-process-tools.webp',
      alt: '잔기스가 있는 금반지와 고무 연마 휠, 흰색 폴리싱 휠, 금속 세척 바스켓 네 가지 작업 도구',
      caption: '반지 표면 마감은 상태 확인 뒤 연마, 폴리싱, 세척과 확대 검수 순서로 범위를 정합니다.',
    },
  },
  {
    title: '화이트골드·도금 제품은 색상 공정을 별도로 확인하세요',
    paragraphs: [
      '화이트골드는 착용으로 로듐 도금층이 닳으면 누런 바탕색이 비칠 수 있습니다. 이 경우 오염을 지우거나 표면만 연마해도 기존 색이 돌아오지 않을 수 있어 폴리싱 이후 재도금 여부를 따로 결정해야 합니다.',
      '금도금 액세서리는 표면을 연마하면 얇은 도금층이 더 벗겨져 바탕 금속이 드러날 수 있습니다. 14K·18K 통금 제품인지 도금 제품인지, 기존 도금 색과 두께를 확인하지 않은 채 민자 금반지와 같은 광택 작업을 요청하지 마세요.',
    ],
    bullets: [
      '14K·18K 통금과 금도금 제품 구분',
      '화이트골드의 기존 로듐 도금 마모 범위',
      '폴리싱 뒤 재도금 포함 여부와 색상',
      '투톤 경계와 도금하지 않을 부위의 보호',
      '도금 후 보석과 세팅 최종 점검',
    ],
  },
  {
    title: '견적서에는 결과 기준과 추가 작업을 분리해 적으세요',
    paragraphs: [
      '방문 전 사진을 보낼 때는 반지 전체, 흠집이 빛에 드러나는 각도, 안쪽 각인과 보석 주변을 각각 찍으세요. 사진 상담은 작업 가능성을 좁히는 데 유용하지만 깊이와 금속 두께는 실물 확인이 필요하므로 예상 비용과 확정 비용의 시점을 구분해야 합니다.',
      '접수할 때는 세척, 유광·무광 재마감, 도금, 세팅 보강과 사이즈 수리를 항목별로 나누고 희망 수령일을 확인하세요. 수령 시에는 원래 남기기로 한 무늬와 각인, 보석 흔들림, 반지 안팎의 광택 차이를 접수 사진과 대조하는 것이 좋습니다.',
    ],
    bullets: [
      '제품 소재와 함량 표시, 폭과 보석 유무',
      '완전 제거 또는 흔적 완화 중 원하는 기준',
      '세척·폴리싱·무광·도금의 포함 항목',
      '세팅·땜·사이즈 수리의 별도 비용',
      '예상 완료일, 수령 검수와 사후 조정 기준',
    ],
  },
]

const cautions = [
  '깊은 흠집을 완전히 지우는 폴리싱은 금속 두께와 형태를 줄일 수 있으므로 작업 전 보존할 부분을 정하세요.',
  '화이트골드 재도금, 보석 세팅 보강과 사이즈 수리는 기본 광택에 자동 포함되는 항목이 아닙니다.',
  '골드필드·도금 액세서리는 연마로 표면층이 벗겨질 수 있어 통금 반지와 같은 방식으로 작업하면 안 됩니다.',
]

const relatedLinks = [
  { to: '/guide/jewelry-cleaning-care-at-home', label: '금·은 주얼리 세척', description: '오염 제거와 표면 연마의 차이를 확인하세요' },
  { to: '/guide/gold-plating-repair', label: '금반지·화이트골드 도금 수리', description: '광택 뒤 재도금이 필요한 조건을 보세요' },
  { to: '/guide/gold-ring-repair-cost', label: '금반지 수리 비용', description: '사이즈·땜·재세팅 추가 작업을 비교하세요' },
]

const gmSourceNote = 'GIA 자료는 백금 반지의 폴리싱·버핑과 마감 품질을 다룹니다. 금속마다 작업 방식이 같다는 뜻은 아니며, 이 자료로 매장의 광택 가격이나 흠집 제거 가능 범위를 확정할 수는 없습니다.'
const gmSources = [
  {
    "label": "GIA — 백금 반지의 폴리싱과 버핑",
    "url": "https://www.gia.edu/quality-assurance-benchmark/prefinish-polish-buff-platinum",
    "note": "백금 제품에 적용되는 표면 마감 작업과 품질 확인 자료"
  }
]

const updatedAt = '2026-09-06'
useHead({
  title: pageTitle,
  link: [{ rel: 'canonical', href: `${siteConfig.url}${pagePath}` }],
  meta: [
    { name: 'description', content: pageDescription },
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: pageDescription },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: `${siteConfig.url}${pagePath}` },
    { property: 'og:image', content: ogImage },
    { property: 'og:locale', content: 'ko_KR' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: pageDescription },
    { name: 'twitter:image', content: ogImage },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(buildBreadcrumbJsonLd([
        { name: '홈', path: '/' },
        { name: '귀금속 가이드', path: '/guide' },
        { name: '종로 반지 광택 비용', path: pagePath },
      ])),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageTitle,
        description: pageDescription,
        image: ogImage,
        datePublished: publishedAt,
        dateModified: updatedAt || publishedAt,
        mainEntityOfPage: `${siteConfig.url}${pagePath}`,
        author: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
        publisher: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }),
    },
  ],
})
</script>

<template>
  <GuideArticleView
    :updated-at="updatedAt || undefined"
    :sources="gmSources"
    :source-note="gmSourceNote"
    category="비용"
    keyword="종로 반지 광택 비용"
    inquiry-type="repair"
    inquiry-topic="종로 반지 광택·폴리싱 비용 상담"
    title="종로 반지 광택 비용, 잔기스 제거와 새제품 마감 견적 기준"
    lead="종로 반지 광택 비용은 반짝이게 닦는 작업 하나로 정해지지 않습니다. 세척과 폴리싱, 유광·무광 재마감, 도금을 구분하고 흠집 깊이와 보석 세팅에 따라 달라지는 견적 기준을 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="잔기스가 있는 금반지와 매끄럽게 광택을 낸 금반지, 흰색 천과 확대경 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
