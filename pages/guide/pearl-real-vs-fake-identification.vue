<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/pearl-real-vs-fake-identification'
const pageTitle = '진주 진짜 가짜 구별법, 양식·천연·모조 진주 확인 순서 | 귀족'
const pageDescription = '천연 진주와 양식 진주가 모두 진짜인 이유, 모조 진주의 표면·광택·구멍 단서와 치아 테스트의 한계, X선 검사와 감별서 확인 순서를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/pearl-real-imitation-hero.webp`
const publishedAt = '2026-07-29'

const faqItems = [
  {
    question: '양식 진주도 진짜 진주인가요?',
    answer: '네. 양식 진주는 사람이 조개에 핵이나 조직을 넣어 성장을 시작하게 하지만 이후 진주층은 조개 안에서 형성됩니다. 플라스틱, 유리나 조개껍데기 구슬에 코팅한 모조 진주와는 구분해야 합니다.',
  },
  {
    question: '진주를 치아에 문지르면 진짜인지 알 수 있나요?',
    answer: '표면 감촉이 선별 단서가 될 수는 있지만 확정 검사가 아닙니다. 코팅과 표면 상태에 따라 감촉이 달라지고 진주층을 긁거나 오염시킬 수 있으며 천연과 양식 진주도 구분하지 못합니다. 귀중한 제품에는 사용하지 않는 편이 좋습니다.',
  },
  {
    question: '진짜 진주는 모두 표면이 울퉁불퉁한가요?',
    answer: '아닙니다. 천연과 양식 진주에도 매끈한 고품질 표면이 있을 수 있고 모조 제품도 일부러 불규칙하게 만들 수 있습니다. 표면의 미세한 층, 광택의 깊이와 구멍 가장자리를 함께 보되 외관만으로 결론을 내리지 마세요.',
  },
  {
    question: '천연 진주와 양식 진주는 육안으로 구별할 수 있나요?',
    answer: '대부분의 경우 외관만으로 확정하기 어렵습니다. GIA는 내부 성장 구조를 확인하는 X선 방사선 촬영을 핵심 비파괴 검사로 사용하고 필요에 따라 분광 분석과 XRF 등 추가 장비를 활용합니다.',
  },
  {
    question: '진주 감별서에서는 무엇을 확인해야 하나요?',
    answer: '제출품의 개수와 치수, 색, 천연 또는 양식 여부, 해수·담수 환경, 확인 가능한 처리와 사진을 대조하세요. 품질 분류가 포함된 보고서라면 광택, 표면, 진주층과 매칭 평가 범위도 확인합니다.',
  },
]

const quickAnswers = [
  '양식 진주는 조개 안에서 자란 진짜 진주입니다. 진위 확인에서는 천연·양식의 성장 방식과 플라스틱·유리·조개 구슬로 만든 모조품을 먼저 구분해야 합니다.',
  '광택, 표면과 구멍 가장자리는 선별 단서일 뿐입니다. 치아 마찰, 긁기와 불로 가열하는 검사는 제품 손상과 오판 위험이 있어 권하지 않습니다.',
  '천연과 양식 여부가 가격에 중요한 제품은 외관 추측보다 X선으로 내부 구조를 확인하는 전문 감별과 보고서의 사진·치수 대조가 우선입니다.',
]

const sections = [
  {
    title: '양식 진주는 가짜가 아니라 조개가 만든 진주입니다',
    paragraphs: [
      '진주를 구별할 때는 천연, 양식과 모조라는 세 범주를 먼저 나눠야 합니다. 천연 진주는 사람의 핵 삽입 없이 조개 안에서 형성되고, 양식 진주는 사람이 핵이나 외투막 조직을 넣어 성장을 시작하게 합니다. 형성 계기는 다르지만 두 종류 모두 조개가 만든 실제 진주입니다.',
      '모조 진주는 플라스틱, 유리, 조개껍데기나 복합 재료로 만든 구슬 표면을 진주처럼 보이게 처리한 제품입니다. 판매 설명에서 양식 진주를 단순히 천연이라고 부르거나 모조 핵진주를 진주라고만 표시하면 의미가 달라질 수 있으므로 재료와 형성 방식을 문장 단위로 확인하세요.',
    ],
    bullets: [
      '천연 진주: 인위적인 핵 삽입 없이 형성',
      '양식 진주: 사람의 개입으로 성장을 시작한 실제 진주',
      '모조 진주: 다른 재료의 구슬과 표면 코팅',
      '천연·양식·모조 표기를 각각 구분',
    ],
  },
  {
    title: '광택과 표면은 한 알보다 여러 알을 함께 비교하세요',
    paragraphs: [
      '진주층이 있는 진주는 표면에서 반사되는 빛과 내부에서 돌아 나오는 듯한 광택이 겹쳐 보일 수 있습니다. 모조 코팅은 반사가 한 층에 고르게 머무는 경우가 있지만 재료와 제작 품질이 다양해 광택 하나만으로 판정할 수는 없습니다. 같은 목걸이 안의 여러 알을 같은 각도로 돌려 보며 빛의 깊이와 색 변화를 비교하세요.',
      '성장 과정에서 생긴 점, 융기와 미세한 층은 실제 진주의 단서가 될 수 있지만 결점이 거의 없는 양식 진주도 있습니다. 반대로 모조 구슬에 불규칙한 무늬를 넣을 수도 있습니다. 한 특징을 정답처럼 사용하지 말고 표면, 광택, 형태와 판매 명세를 묶어 1차 선별에 활용해야 합니다.',
    ],
    bullets: [
      '중립 조명에서 여러 알의 광택 깊이 비교',
      '정면과 측면에서 색과 오버톤 변화 관찰',
      '표면 특징이 있다는 사실만으로 진품 확정 금지',
      '지나치게 균일한 코팅과 반복 무늬 확인',
    ],
  },
  {
    title: '치아 마찰과 긁기 테스트는 확정 검사로 쓰지 마세요',
    paragraphs: [
      '진주를 치아에 살짝 문질러 거친 감촉이면 진짜라고 보는 방법이 널리 알려져 있습니다. 그러나 감촉은 진주층, 코팅, 오염과 마모 상태에 따라 달라지고 고급 모조품도 비슷한 느낌을 낼 수 있습니다. 이 방법은 천연 진주와 양식 진주의 내부 성장 차이를 전혀 보여 주지 못합니다.',
      '진주는 모스 경도 약 2.5로 긁힘과 마모에 민감합니다. 치아, 칼, 바늘과 사포를 이용한 테스트는 표면을 손상시키고 위생 문제를 만들 수 있습니다. 불에 대거나 용제를 묻혀 코팅을 확인하는 방식도 접착제, 실과 주변 금속까지 훼손할 수 있으므로 거래 전 자가 검사로 적합하지 않습니다.',
    ],
    bullets: [
      '치아 감촉은 진위와 성장 기원을 확정하지 못함',
      '칼·바늘·사포로 표면을 긁지 않기',
      '불과 강한 용제로 코팅을 시험하지 않기',
      '귀중한 제품은 비파괴 검사 우선',
    ],
  },
  {
    title: '구멍 가장자리와 목걸이 구조에서 보조 단서를 찾으세요',
    paragraphs: [
      '구멍이 있는 진주는 확대경으로 가장자리를 관찰하세요. 코팅이 벗겨져 아래의 유리나 플라스틱이 보이거나 표면층이 들뜬다면 모조 가능성을 확인할 단서가 됩니다. 실제 진주도 드릴 작업과 마찰로 진주층이 깨지거나 닳을 수 있으므로 구멍 하나만 보고 결론을 내리면 안 됩니다.',
      '진주 목걸이는 알 사이에 개별 매듭이 있는지, 실이 늘어났는지, 잠금장식 소재와 수리 흔적이 있는지도 함께 봅니다. 무게와 차가운 감촉은 핵, 크기와 재료에 따라 겹칠 수 있어 보조 정보에 불과합니다. 구매 기록과 판매자의 천연·양식·모조 표기를 사진으로 남겨 두는 편이 좋습니다.',
    ],
    bullets: [
      '구멍 주변의 코팅 들뜸과 바탕 재료 노출',
      '진주층 손상과 단순 드릴 흔적 구분',
      '개별 매듭·실 늘어짐·잠금장식 점검',
      '무게와 온도감만으로 진위 판정 금지',
    ],
  },
  {
    title: '천연과 양식 구분은 내부 구조를 보는 검사가 핵심입니다',
    paragraphs: [
      'GIA는 진주가 천연인지 양식인지 판단할 때 디지털 X선 방사선 촬영으로 내부 성장 구조를 확인합니다. 천연 진주, 유핵 양식과 무핵 양식은 중심부와 성장층의 모습이 다를 수 있습니다. 외관이 비슷한 진주도 내부 구조가 다르기 때문에 X선 검사가 중요한 이유입니다.',
      '필요하면 UV-Vis 분광, XRF와 형광 반응 등 보완 검사를 이용해 형성 환경과 색 처리 가능성을 살핍니다. 보고서에서는 제출한 알 전체가 검사됐는지 표본만 검사됐는지, 천연·양식 판정과 해수·담수 환경, 검출된 처리를 확인하고 사진·개수·치수를 실물과 대조하세요.',
    ],
    bullets: [
      'X선 방사선 촬영으로 내부 성장 구조 확인',
      '천연·유핵 양식·무핵 양식 판정 범위',
      '색 처리와 코팅 등 검출된 처리 확인',
      '보고서 사진·개수·치수와 실물 대조',
    ],
    image: {
      src: '/Image/guide/pearl-identification-lab.webp',
      alt: '검은 방사선 촬영 플레이트 위 흰 진주 네 개와 주얼리 루페 한 개',
      caption: '천연과 양식 진주는 외관만으로 확정하기 어려우므로 중요한 거래에서는 X선으로 내부 성장 구조를 확인하는 전문 감별이 필요합니다.',
    },
  },
  {
    title: '확인 후에는 마찰·화학물질·열을 피해 관리하세요',
    paragraphs: [
      '진주 종류를 확인한 뒤에도 표면 상태와 실의 안전을 함께 관리해야 합니다. 향수, 화장품과 헤어 제품을 먼저 사용한 뒤 진주를 착용하고, 벗은 다음에는 매우 부드러운 천으로 땀과 오염을 닦으세요. 다른 주얼리와 맞닿지 않도록 부드러운 파우치에 따로 보관하는 편이 좋습니다.',
      'GIA는 진주에 초음파와 스팀 세척을 사용하지 말고 필요할 때 미지근한 비눗물로 조심스럽게 세척하라고 안내합니다. 목걸이라면 실이 완전히 마른 뒤 착용하고, 구멍 주변의 진주층이 깨지거나 실이 늘어졌다면 감별보다 먼저 착용을 중단하고 재줄 작업 여부를 상담하세요.',
    ],
    bullets: [
      '향수와 화장품 사용 후 마지막에 착용',
      '착용 후 매우 부드러운 천으로 닦기',
      '초음파·스팀 세척 피하기',
      '실과 매듭을 완전히 말리고 늘어짐 점검',
    ],
  },
]

const cautions = [
  '양식 진주는 가짜가 아니며, 천연·양식의 성장 기원과 모조 재료 여부는 서로 다른 질문입니다.',
  '광택, 표면, 치아 감촉과 무게는 보조 단서일 뿐 진위나 천연 여부를 확정하지 못합니다.',
  '진주는 긁힘과 화학물질에 민감하므로 파괴적인 자가 테스트보다 전문 비파괴 검사를 우선하세요.',
]

const relatedLinks = [
  { to: '/guide/pearl-value-factors', label: '진주 등급 보는 법', description: '광택·표면·진주층 등 가치 7요소' },
  { to: '/guide/pearl-necklace-restringing', label: '진주 목걸이 줄 교체', description: '매듭과 실 늘어짐 점검' },
  { to: '/guide/gemstone-grading-vs-identification-report', label: '보석 감정서·감별서 차이', description: '보고서 검사 범위 읽기' },
]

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
        { name: '진주 진짜 가짜 구별법', path: pagePath },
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
        dateModified: publishedAt,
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
    source-note="소재와 관리에 관한 기준은 아래 자료에서 확인할 수 있습니다. 귀족의 작업 범위와 견적, 소요 기간은 제품 상태와 상담 시점에 따라 달라집니다."
    :sources="[
      { label: 'GIA · 진주 검사와 보고서', url: 'https://www.gia.edu/gem-lab-service/pearl', note: '종류와 생성 환경 등 감별기관에서 확인하는 항목을 소개합니다. 표면만으로 진위를 확정하기 어렵습니다.' },
    ]"
    category="소재·보석"
    keyword="진주 진짜 가짜 구별법"
    inquiry-type="custom"
    inquiry-topic="진주 종류와 진위 확인"
    title="진주 진짜 가짜 구별법, 양식·천연·모조 진주 확인 순서"
    lead="양식 진주는 조개 안에서 자란 진짜 진주이며 모조 진주와 다릅니다. 표면·광택·구멍의 보조 단서, 치아 테스트의 한계와 천연·양식을 나누는 X선 검사·감별서 확인 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="표면 광택이 다른 흰색 진주형 구슬 세 개를 한 줄로 비교한 모습"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
