<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-magnet-test-limitations'
const pageTitle = '금이 자석에 붙으면 가짜일까? 자석 테스트 한계와 확인 순서 | 귀족'
const pageDescription = '금이 자석에 붙을 때 본체와 잠금장식을 나눠 확인하는 법, 자석에 안 붙어도 진품을 보장할 수 없는 이유와 각인·XRF·시금석 검사 순서를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/gold-magnet-test-hero.webp`
const publishedAt = '2026-07-28'

const faqItems = [
  {
    question: '금이 자석에 붙으면 무조건 가짜인가요?',
    answer: '본체 전체가 강하게 끌린다면 철이나 니켈처럼 자성 반응이 큰 금속을 포함했을 가능성을 확인해야 하지만, 그 반응만으로 가짜라고 확정할 수는 없습니다. 잠금장치의 작은 스프링, 보강 부품이나 의도적인 자석 잠금이 원인일 수 있어 부위별로 나눠 봐야 합니다.',
  },
  {
    question: '자석에 안 붙으면 진짜 금인가요?',
    answer: '아닙니다. 구리, 황동과 은처럼 자석에 강하게 붙지 않는 바탕 금속도 금색 도금에 사용할 수 있습니다. 자석에 반응하지 않는다는 결과는 일부 자성 금속 가능성을 낮출 뿐 금 순도나 도금 여부를 증명하지 않습니다.',
  },
  {
    question: '14K나 18K 금도 자석에 반응할 수 있나요?',
    answer: '14K와 18K는 순금에 다른 금속을 섞은 합금이므로 배합과 부품 구조에 따라 미세한 반응이 달라질 수 있습니다. 다만 제품 본체가 자석에 강하게 달라붙는다면 각인만 믿지 말고 여러 지점의 조성과 내부 구조를 확인하는 것이 좋습니다.',
  },
  {
    question: '목걸이 잠금장치만 자석에 붙는 이유는 무엇인가요?',
    answer: '스프링링이나 랍스터 잠금장치 안에는 탄성을 내는 작은 철계 스프링이 들어갈 수 있습니다. 체인 본체는 반응하지 않고 잠금 부분에서만 국소 반응이 나타난다면 부품 구조를 먼저 확인해야 합니다.',
  },
  {
    question: '금 진위는 어떤 검사로 확인하나요?',
    answer: '각인과 판매 명세를 확인한 뒤 시금석, X선 형광분석(XRF), 밀도나 정련 분석 등 목적에 맞는 방법을 사용합니다. 각 방법에는 표면 도금, 제품 구조와 측정 오차 같은 한계가 있어 중요한 거래라면 한 가지 결과보다 여러 근거를 함께 봅니다.',
  },
]

const quickAnswers = [
  '금이 자석에 붙으면 본체와 잠금장식을 분리해 반응 위치부터 확인하세요. 잠금장치 안의 철계 스프링 때문에 그 부분만 끌릴 수 있습니다.',
  '자석에 붙지 않아도 진짜 금이라는 뜻은 아닙니다. 구리·황동처럼 비자성에 가까운 바탕 금속 위에 금색 표면 처리를 한 제품도 있습니다.',
  '본체가 강하게 끌리거나 고가 거래라면 각인만 보지 말고 여러 지점의 XRF, 시금석 등 전문 검사를 조합해 확인해야 합니다.',
]

const sections = [
  {
    title: '자석 반응은 금 함량 검사가 아니라 선별 신호입니다',
    paragraphs: [
      '순금은 철처럼 자석에 강하게 달라붙는 금속이 아닙니다. 그래서 금제품 본체가 자석을 따라 빠르게 움직이거나 매달릴 정도로 끌리면 다른 금속의 존재를 의심해 볼 수 있습니다. 그러나 이 반응은 어떤 금속이 몇 퍼센트 들어 있는지 알려주지 않으므로 14K·18K 여부를 결정하는 순도 검사가 아닙니다.',
      '금 주얼리는 합금과 여러 부품으로 만들어집니다. 체인, 잠금장식, 땜 부위와 보강재의 구성이 다를 수 있어 제품 전체를 한 번에 자석에 대면 반응 원인을 놓치기 쉽습니다. 자석 테스트는 정답을 내는 절차가 아니라 다음 검사가 필요한 위치를 찾는 1차 관찰로 사용하세요.',
    ],
    bullets: [
      '약한 움직임과 자석에 달라붙는 강한 반응을 구분',
      '본체·잠금장식·연결 고리를 따로 확인',
      '자석 결과로 K 순도를 계산하지 않기',
      '이상 반응 위치를 사진이나 메모로 남기기',
    ],
  },
  {
    title: '목걸이 잠금장치만 붙는다면 내부 스프링을 확인하세요',
    paragraphs: [
      '스프링링과 랍스터 클라스프는 손을 놓았을 때 문이 닫히도록 작은 탄성 부품을 사용합니다. 이 내부 부품이 철계 금속이면 금합금으로 만든 외피와 별개로 잠금장치에서 자석 반응이 나타날 수 있습니다. 체인은 움직이지 않는데 잠금 부분만 끌린다고 해서 목걸이 전체가 가짜라고 단정하면 안 됩니다.',
      '자석 잠금장식을 사용한 팔찌나 목걸이는 원래 강하게 붙도록 설계됩니다. 장식 뒷면, 핀과 보강판처럼 기능상 다른 금속을 쓴 곳도 있습니다. 제품을 손상시키지 않는 범위에서 자석을 천천히 이동해 반응 지점을 좁히고 판매 명세의 부품 소재와 대조하세요.',
    ],
    bullets: [
      '체인 본체와 클라스프의 반응 차이',
      '스프링·핀·보강판 사용 여부',
      '자석 잠금장치로 설계된 제품인지',
      '판매자가 표시한 본체와 부속 소재',
    ],
  },
  {
    title: '자석에 안 붙는 가짜 금도 충분히 가능합니다',
    paragraphs: [
      '금색 제품의 바탕 금속이 모두 철인 것은 아닙니다. 구리와 황동, 일부 스테인리스와 은처럼 일반 자석에 강하게 끌리지 않는 재료도 있으며 그 위에 금을 도금하거나 금색 코팅을 할 수 있습니다. 따라서 자석에 아무 반응이 없다는 결과는 표면 아래까지 금합금이라는 증거가 아닙니다.',
      '도금 두께와 바탕 금속을 자석만으로 구분할 수도 없습니다. 겉면의 14K·18K 색감, 무게감과 광택도 합금 배합과 제작 방식에 따라 달라집니다. 육안, 자석과 손의 감각만으로 결론을 내리지 말고 각인과 제품 명세를 다음 확인 단계로 연결해야 합니다.',
    ],
    bullets: [
      '비자성 바탕 금속도 도금에 사용될 수 있음',
      '무반응은 순도와 금 함량을 증명하지 않음',
      '색과 무게만으로 도금 구조를 판정하지 않기',
      '각인 주변 마모와 이음 부위를 함께 관찰',
    ],
  },
  {
    title: '집에서는 부위별 반응과 각인까지만 안전하게 보세요',
    paragraphs: [
      '작은 자석을 제품에 세게 부딪치지 말고 가까이 가져가며 본체, 연결 고리와 잠금장식 순으로 확인하세요. 섬세한 체인을 자석으로 들어 올리거나 반복해서 당기면 링크가 변형될 수 있습니다. 시계, 자기식 카드와 전자기기에서 떨어진 곳에서 검사하고 자석 잠금 제품은 별도로 표시하세요.',
      '그다음 585·750·14K·18K 같은 순도 각인과 제작자 표기, 영수증을 대조합니다. 각인이 있다는 사실만으로 진위를 보장할 수 없지만 검사 위치와 주장된 소재를 정하는 자료가 됩니다. 집에서 산 용액으로 긁거나 산을 떨어뜨리는 방식은 제품과 피부를 손상시킬 수 있어 권하지 않습니다.',
    ],
    bullets: [
      '약한 자석을 천천히 가까이 대기',
      '제품을 자석으로 매달거나 끌지 않기',
      '반응 위치와 각인 위치를 각각 기록',
      '가정용 산·칼·줄로 표면을 손상시키지 않기',
    ],
  },
  {
    title: '전문 검사는 여러 지점과 방법을 조합해야 합니다',
    paragraphs: [
      'GIA 연구는 금합금 함량 확인에 밀도, 시금석, 전기식 장비와 XRF 같은 방법을 비교했으며 각 방법에 한계가 있음을 보여 줍니다. XRF는 제품을 크게 손상시키지 않고 표면 조성을 빠르게 확인하는 데 유용하지만 측정 깊이와 표면 상태의 영향을 받습니다. 한 지점의 숫자를 제품 전체 결과로 확대하지 않아야 합니다.',
      'GIA의 금 위 금도금 사례처럼 표면에 다른 순도의 금층이 있으면 XRF 결과가 바탕 합금과 다르게 나타날 수 있습니다. 의심 부위, 마모된 곳과 본체 여러 지점을 비교하고 필요하면 시금석이나 정련 분석을 추가하세요. 매입이나 고가 거래에서는 검사 방식과 오차, 도금 가능성을 기록으로 남기는 편이 좋습니다.',
    ],
    bullets: [
      'XRF를 한 지점이 아닌 여러 부위에서 측정',
      '표면 도금과 코팅의 영향 확인',
      '시금석 등 다른 방법과 결과 교차 확인',
      '검사 방식·측정 위치·판정 근거 기록',
    ],
    image: {
      src: '/Image/guide/gold-testing-methods.webp',
      alt: '검은 시금석 위 금반지 한 개와 주얼리 루페 한 개, 화면이 꺼진 XRF 분석기 한 대',
      caption: '자석 반응은 선별 신호일 뿐이며 실제 조성은 시금석과 XRF 등 목적에 맞는 검사 결과를 함께 해석해야 합니다.',
    },
  },
  {
    title: '판매·매입 상담에는 제품 구조와 검사 목적을 알리세요',
    paragraphs: [
      '상담 전에는 제품 전체 사진, 자석에 반응한 부위의 가까운 사진, 각인과 영수증을 준비하세요. 진품 여부만 묻기보다 착용을 위한 소재 확인인지, 매입가 산정을 위한 순도 확인인지, 도금 여부가 궁금한지 목적을 분명히 하면 필요한 검사 범위를 정하기 쉽습니다.',
      '보석이 세팅됐거나 속이 빈 중공 제품, 여러 색 금속이 결합된 디자인은 분해 없이 확인할 수 있는 범위가 제한될 수 있습니다. 검사 흔적이 생기는지, 보석과 부속 중량을 어떻게 처리하는지, 결과가 제품 전체를 대표하는지 설명을 들은 뒤 진행하세요.',
    ],
    bullets: [
      '전체·반응 부위·각인 사진',
      '구매 영수증과 주장된 K 순도',
      '본체·부속·도금 여부 중 확인 목적',
      '비파괴 검사 범위와 추가 검사 가능성',
    ],
  },
]

const cautions = [
  '자석에 붙지 않는다는 이유만으로 진짜 금 또는 특정 K 순도라고 판정할 수 없습니다.',
  '잠금장치 내부 스프링과 보강 부품은 본체와 다른 금속일 수 있으므로 반응 위치를 먼저 구분하세요.',
  '산, 칼과 줄을 이용한 가정 검사는 제품 가치와 안전에 영향을 줄 수 있어 전문 검사 전에 시행하지 않는 편이 좋습니다.',
]

const relatedLinks = [
  { to: '/guide/jewelry-hallmark-numbers-meaning', label: '귀금속 각인 숫자 뜻', description: '585·750·925와 K 표기 확인' },
  { to: '/guide/gold-filled-vermeil-plated-difference', label: '골드필드·금도금 차이', description: '바탕 금속과 표면 금층 구분' },
  { to: '/guide/gold-price-how-to-check', label: '금 시세 보는 법', description: '순도·중량·공임을 나눠 확인' },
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
        { name: '금 자석 테스트 한계', path: pagePath },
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
      { label: 'GIA · 주얼리 금 함량 확인 방법 PDF', url: 'https://www.gia.edu/dam/migrated-assets/docs/doc1/Methods-for-Determining-Gold-Content-of-Jewelry-Metals.pdf', note: '금 함량을 확인하는 여러 검사 방법과 그 한계를 설명합니다. 자석 반응만으로 순도를 확정할 수 없습니다.' },
    ]"
    category="소재·보석"
    keyword="금 자석에 붙으면"
    inquiry-type="other"
    inquiry-topic="금제품 소재와 순도 확인"
    title="금이 자석에 붙으면 가짜일까? 자석 테스트 한계와 확인 순서"
    lead="금이 자석에 붙으면 바로 가짜라고 판단하기 쉽지만 잠금장치 스프링과 보강 부품이 원인일 수 있습니다. 자석에 안 붙어도 진품을 보장할 수 없는 이유와 부위별 관찰, 각인·XRF·시금석 확인 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="금색 반지와 짧은 체인은 바닥에 놓이고 금색 타원 시료만 검은 자석 한 개에 끌린 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
