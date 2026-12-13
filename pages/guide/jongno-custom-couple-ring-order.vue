<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/jongno-custom-couple-ring-order'
const pageTitle = '종로 커플링 주문제작, 상담부터 수령까지 확인할 것 | 귀족'
const pageDescription = '종로 커플링 주문제작 전 예산·수령일·디자인 자료를 준비하고 소재, 폭, 두께, 호수, 표면 마감, 각인과 제작 확인서를 정하는 순서를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/jongno-custom-couple-ring-order-hero.webp`
const publishedAt = '2026-07-31'

const faqItems = [
  {
    question: '종로 커플링 주문제작 상담 전에 무엇을 준비해야 하나요?',
    answer: '두 사람의 총예산 범위, 반드시 필요한 수령일, 선호하는 금속 색과 디자인 사진을 준비하세요. 사진은 그대로 복제해 달라는 자료보다 폭·표면·모서리처럼 마음에 드는 요소를 설명하는 참고 자료로 쓰는 편이 정확합니다.',
  },
  {
    question: '커플링 두 개를 꼭 같은 디자인으로 해야 하나요?',
    answer: '같은 모티프를 유지하면서 폭, 두께, 금속 색과 보석 유무를 다르게 만들 수 있습니다. 다만 변경할수록 중량과 공임이 달라지므로 두 반지의 사양과 개별 견적을 주문서에 나눠 기록하세요.',
  },
  {
    question: '14K와 18K 중 무엇을 선택해야 하나요?',
    answer: '함량만으로 결정하지 말고 원하는 색, 예산, 반지 폭과 착용 습관을 함께 비교해야 합니다. 같은 디자인도 함량과 중량에 따라 견적이 달라지므로 샘플 사양과 실제 주문 사양이 같은지 확인하세요.',
  },
  {
    question: '사진만 보내도 커플링 주문이 가능한가요?',
    answer: '대략적인 디자인과 견적 상담은 가능하지만 최종 호수, 폭, 두께와 착용감은 실물 샘플로 확인하는 편이 안전합니다. 비대면 주문이라면 호수 측정 방식과 오차 발생 시 수정 조건을 먼저 확인하세요.',
  },
  {
    question: '커플링 수령할 때 무엇을 검사해야 하나요?',
    answer: '두 반지의 소재·색·폭·호수와 각인을 주문서와 대조하고 표면 흠집, 좌우 대칭, 보석 흔들림을 확인하세요. 직접 착용해 마디를 통과하고 손을 내렸을 때 쉽게 빠지지 않는지도 확인해야 합니다.',
  },
]

const quickAnswers = [
  '종로 커플링 주문제작은 디자인 사진보다 예산, 반드시 필요한 수령일, 두 사람의 착용 손가락을 먼저 정하면 상담 범위를 빠르게 좁힐 수 있습니다.',
  '견적은 14K·18K 같은 함량뿐 아니라 두 반지의 폭·두께·중량, 보석, 표면 마감과 각인 사양을 같은 조건으로 맞춰 비교하세요.',
  '계약 전 주문서에 두 반지의 개별 호수와 사양, 예상 중량·비용, 제작 시작일·완성 예정일, 수정·환불 조건을 기록해야 합니다.',
]

const sections = [
  {
    title: '예산·수령일·선호 요소를 먼저 정하세요',
    paragraphs: [
      '종로에서 커플링 주문제작 상담을 받을 때 디자인 사진만 여러 장 보여주면 원하는 기준이 서로 섞일 수 있습니다. 두 사람이 쓸 수 있는 총예산 범위와 프로포즈, 기념일 또는 촬영처럼 반드시 반지가 필요한 날짜를 먼저 알려주세요. 이후 사진마다 마음에 드는 부분을 폭, 금속 색, 표면 마감과 보석 배치로 나눠 설명하면 상담자가 가능한 사양을 제안하기 쉽습니다.',
      '온라인 사진은 화면 밝기와 촬영 조명 때문에 실제 금속 색과 굵기가 다르게 보일 수 있습니다. 특정 제품을 그대로 복제하는 요청보다 두 사람이 원하는 분위기와 착용 조건을 정리한 참고 자료로 사용하고, 최종 결정은 실물 샘플과 주문서 수치로 확인하는 편이 정확합니다.',
    ],
    bullets: [
      '두 반지를 합친 총예산 범위',
      '반드시 필요한 수령일과 사용 목적',
      '선호하는 옐로·화이트·로즈 색',
      '사진별로 마음에 드는 폭·마감·보석 요소',
      '평소 손을 많이 쓰는지와 매일 착용 여부',
    ],
  },
  {
    title: '폭·두께·모서리·마감은 실물로 비교합니다',
    paragraphs: [
      '같은 색의 민자 커플링도 폭과 두께, 단면 모양에 따라 손에서 보이는 인상과 착용감이 크게 달라집니다. 넓은 반지는 존재감이 있지만 손가락과 닿는 면적이 넓고, 모서리가 각진 디자인은 손가락 사이에서 더 또렷하게 느껴질 수 있습니다. 사진의 정면만 보지 말고 옆면 높이와 안쪽 마감도 함께 확인하세요.',
      '유광, 무광, 헤어라인과 해머 같은 표면은 새 제품의 인상뿐 아니라 사용 중 생기는 흔적과 재마감 방식도 다릅니다. 두 사람이 같은 디자인을 원해도 손 크기와 취향에 맞춰 폭이나 마감을 다르게 정할 수 있으므로 각각의 사양을 따로 기록해야 합니다.',
    ],
    bullets: [
      '좁은 폭과 넓은 폭의 손 위 비율',
      '옆면 두께와 손가락 사이 압박감',
      '평평한 단면·둥근 단면·컴포트 핏',
      '유광·브러시·무광 등 표면 마감',
    ],
    image: {
      src: '/Image/guide/custom-couple-ring-spec-options.webp',
      alt: '폭과 색, 표면 마감이 다른 커플링 샘플 반지 네 개',
      caption: '폭·두께·금속 색과 표면 마감을 하나씩 분리해 비교하면 두 사람에게 필요한 주문 사양을 더 명확하게 정할 수 있습니다.',
    },
  },
  {
    title: '소재와 예상 중량을 같은 조건으로 견적 받으세요',
    paragraphs: [
      '14K와 18K는 금 함량이 다르고 합금 비율에 따라 색과 물성이 달라집니다. 견적을 비교할 때 한 매장은 얇은 14K 샘플, 다른 매장은 두꺼운 18K 샘플을 기준으로 제시하면 함량 외의 조건까지 달라져 정확한 비교가 어렵습니다. 두 반지의 소재, 폭, 두께와 예상 중량을 같은 표에 놓고 보세요.',
      '보석 개수, 안쪽 막음 구조, 특수 표면과 각인도 공임을 바꾸는 항목입니다. 최종 중량이 예상 범위와 달라질 때 금액을 어떻게 조정하는지, 금 시세를 어느 날짜 기준으로 적용하는지, 부가 작업비가 별도인지 주문 전에 확인해야 합니다.',
    ],
    bullets: [
      '각 반지의 14K·18K·백금 등 소재',
      '폭·두께와 예상 중량 범위',
      '보석 종류·크기·개수와 세팅 공임',
      '표면 마감·각인·CAD 변경 비용',
      '중량 차이와 시세 변동의 정산 기준',
    ],
  },
  {
    title: '호수는 두 사람이 착용할 손에서 각각 측정합니다',
    paragraphs: [
      '같은 사람도 오른손과 왼손, 손가락마다 굵기가 다르므로 자주 끼는 기존 반지의 호수만 전달하면 오차가 생길 수 있습니다. GIA는 주얼러가 링 게이지로 손가락을 측정하고 온도, 습도와 시간대처럼 손가락 굵기에 영향을 주는 조건도 고려한다고 설명합니다. 실제 착용할 손가락을 매장에서 재는 것이 기본입니다.',
      '폭이 넓은 반지는 좁은 링 게이지보다 더 조이게 느껴질 수 있습니다. 주문할 반지와 비슷한 폭의 샘플을 충분히 착용해 마디는 통과하지만 손을 내렸을 때 쉽게 빠지지 않는지 확인하세요. 온라인 주문이라면 제공받은 사이저 종류와 측정 시간, 착용 손을 사진과 함께 기록하는 편이 좋습니다.',
    ],
    bullets: [
      '각 반지를 착용할 왼손·오른손과 손가락',
      '주문 폭과 비슷한 링 게이지 사용',
      '손이 붓거나 차가운 상태인지 확인',
      '마디 통과와 손가락 뿌리 착용감',
      '호수 수정 가능 범위·비용·기간',
    ],
  },
  {
    title: '기존 모델과 신규 CAD 제작을 구분하세요',
    paragraphs: [
      '매장 샘플과 동일한 모델을 원하는 소재와 호수로 제작하는 주문과, 폭·패턴·보석 위치를 새로 설계하는 맞춤 제작은 확인 단계가 다릅니다. 신규 디자인은 스케치나 CAD 렌더링, 모형 승인 후 주조와 세팅으로 이어질 수 있어 수정 횟수와 승인 시점이 전체 일정에 영향을 줍니다.',
      'GIA가 설명하는 주얼리 생산 과정도 CAD·모형, 주조, 세팅, 연마와 최종 품질 검사를 별도 단계로 나눕니다. 렌더링은 완성품의 조명과 표면을 가상으로 보여주는 자료이므로 실제 폭·두께와 보석 치수, 금속 색을 주문서 수치로 함께 대조해야 합니다.',
    ],
    bullets: [
      '기존 모델 재제작인지 신규 설계인지',
      'CAD·모형 확인이 포함되는지',
      '무료 수정 횟수와 제작 시작 승인 시점',
      '주조·세팅·각인·마감·검수 단계',
      '디자인 변경 시 비용과 새 완성 예정일',
    ],
  },
  {
    title: '주문서와 수령 검수가 주문제작의 기준입니다',
    paragraphs: [
      '결제 전 두 반지의 사양을 한 줄로 묶지 말고 각각 소재, 색, 폭, 두께, 호수, 보석, 표면 마감과 각인을 기록하세요. 예상 중량과 총액, 계약금·잔금, 제작 시작일과 완성 예정일, 디자인 변경·호수 수정·취소 조건도 문서나 메시지로 남겨야 합니다.',
      '수령할 때는 주문서와 두 반지를 나란히 놓고 함량 각인, 색과 폭, 각인 문구를 확인합니다. 직접 착용해 호수와 모서리 감촉을 보고 표면 흠집, 좌우 대칭과 보석 흔들림도 살펴보세요. 이후 재마감과 사이즈 수리의 유상·무상 기준, 접수 방법까지 확인하면 주문 과정이 끝납니다.',
    ],
    bullets: [
      '두 반지의 개별 사양과 예상 중량',
      '계약금·잔금·추가 작업비',
      '제작 시작일·완성 예정일·수령일',
      '디자인 변경·호수 수정·취소 조건',
      '수령 검수와 사후관리 범위',
    ],
  },
]

const cautions = [
  '온라인 사진의 색과 굵기를 완성품 보증으로 보지 말고 실물 샘플과 주문서 수치로 사양을 확정하세요.',
  '최저 총액만 비교하면 폭·두께·중량과 보석 공임이 다른 견적일 수 있으므로 같은 조건으로 다시 맞춰야 합니다.',
  '호수·각인·디자인이 미정인 상태에서 제작을 시작하면 변경 비용과 일정 지연이 생길 수 있습니다.',
]

const relatedLinks = [
  { to: '/guide/ring-size-measuring-method', label: '반지 사이즈 재는 법', description: '커플링 주문 전 호수 측정 기준' },
  { to: '/guide/couple-ring-14k-18k-price-difference', label: '14K·18K 커플링 가격 차이', description: '함량과 중량별 견적 비교' },
  { to: '/guide/wedding-ring-production-time', label: '결혼반지 제작 기간', description: '촬영·행사 날짜에 맞춘 일정 확인' },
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
        { name: '종로 커플링 주문제작', path: pagePath },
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
    source-note="귀족의 매장 상담과 작업 절차를 기준으로 정리했습니다. 개별 제품의 조건은 상담할 때 다시 확인하세요."
    :sources="[
      { label: '귀족 · 커플링 주문 상담', url: 'https://noblessegold.com/couple-ring', note: '두 반지의 치수와 각인, 희망 수령일을 기준으로 주문 조건을 정합니다.' },
    ]"
    category="주문"
    keyword="종로 커플링 주문제작"
    inquiry-type="custom"
    inquiry-topic="종로 커플링 주문제작"
    title="종로 커플링 주문제작, 상담부터 수령까지 확인할 것"
    lead="종로 커플링 주문제작은 사진만 고르는 과정이 아닙니다. 상담 전 준비물부터 소재·폭·두께·호수·마감·각인 견적, CAD 확인과 주문서 작성, 수령 검수까지 순서대로 정리했습니다."
    :published-at="publishedAt"
    hero-image="/Image/guide/jongno-custom-couple-ring-order-hero.webp"
    hero-alt="커플링 두 개와 캘리퍼 한 개, 빈 주문서 한 장"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
