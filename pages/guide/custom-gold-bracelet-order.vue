<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/custom-gold-bracelet-order'
const pageTitle = '금팔찌 주문제작, 길이·굵기·체인·잠금장치 정하는 법 | 귀족'
const pageDescription = '금팔찌 주문제작 전 손목 둘레와 완성 길이, 14K·18K, 체인 구조, 폭·두께·중량, 잠금장치, 각인과 제작 확인서 항목을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/custom-gold-bracelet-order-hero.webp`
const publishedAt = '2026-08-03'

const faqItems = [
  {
    question: '금팔찌 주문제작 상담에서 무엇부터 정해야 하나요?',
    answer: '착용할 사람의 손목 둘레와 선호하는 여유, 체인형·뱅글형 같은 구조, 14K·18K와 금색, 폭·두께·예상 중량, 잠금장치 순서로 정하면 견적과 디자인을 구체화하기 쉽습니다.',
  },
  {
    question: '손목 둘레만 알려주면 팔찌 길이를 정할 수 있나요?',
    answer: '손목 둘레는 시작값이지만 체인 링크 크기, 폭, 참과 잠금장치가 차지하는 길이, 원하는 착용감에 따라 완성 길이가 달라집니다. 기존에 잘 맞는 팔찌의 전체 길이와 착용 사진을 함께 비교하는 것이 좋습니다.',
  },
  {
    question: '14K와 18K 금팔찌 중 무엇이 좋나요?',
    answer: '금 함량뿐 아니라 같은 외형에서의 예상 중량, 색, 예산과 사용 환경을 함께 비교해야 합니다. 선택한 순도와 색상을 제작 확인서에 적고, 견적이 어떤 중량을 기준으로 한 것인지 확인하세요.',
  },
  {
    question: '사진과 똑같은 금팔찌를 주문할 수 있나요?',
    answer: '참고 사진은 체인 분위기와 비율을 정하는 자료로 사용할 수 있지만 링크 크기, 단면, 잠금 구조와 착용 치수는 새로 설계해야 합니다. 타사 제품의 고유 디자인을 그대로 복제하기보다 원하는 요소를 정리해 제작 가능한 새 사양으로 확정하는 것이 좋습니다.',
  },
  {
    question: '금팔찌를 받을 때 무엇을 확인해야 하나요?',
    answer: '완성 길이와 중량, 소재 각인, 링크 움직임, 잠금장치 체결, 보조 안전장치, 납땜과 표면 마감을 확인하세요. 손목을 움직였을 때 뒤집힘이나 날카로운 부분이 없는지도 착용해 점검해야 합니다.',
  },
]

const quickAnswers = [
  '금팔찌 주문제작은 손목 둘레만 전달하지 말고 완성 길이, 폭·두께, 체인 구조와 잠금장치를 함께 숫자로 확정해야 합니다.',
  '같은 디자인도 14K·18K, 솔리드·중공 구조, 링크 크기와 예상 중량에 따라 착용감과 견적이 크게 달라질 수 있습니다.',
  '제작 확인서에는 소재·색상·길이·폭·예상 중량·잠금 방식·마감·각인·수령일과 최종 중량 정산 기준을 남기세요.',
]

const sections = [
  {
    title: '착용 목적과 손목 치수부터 정하세요',
    paragraphs: [
      '매일 착용할 얇은 팔찌와 존재감 있는 선물용 팔찌는 필요한 구조가 다릅니다. 작업할 때 계속 착용할지, 다른 시계나 팔찌와 겹쳐 찰지, 쉽게 빼고 끼어야 하는지를 먼저 정하면 체인 굵기와 잠금 방식을 고르기 쉽습니다.',
      '손목의 가장 가는 부분을 부드러운 줄자로 재고 원하는 착용 여유를 확인하세요. 단순히 손목 둘레에 일정 숫자를 더하기보다 기존에 잘 맞는 팔찌의 끝부터 끝까지 길이와 착용 사진을 함께 비교해야 실제 완성 길이를 정할 수 있습니다.',
    ],
    bullets: [
      '매일 착용·선물·기념품 등 사용 목적',
      '단독 착용 또는 시계·다른 팔찌와 겹침',
      '손목의 실제 둘레와 선호하는 움직임',
      '잘 맞는 기존 팔찌의 전체 길이',
      '직접 착용자 측정이 어려운 선물 주문 여부',
    ],
  },
  {
    title: '체인형과 뱅글형의 구조 차이를 비교하세요',
    paragraphs: [
      '가는 케이블 체인은 가볍고 펜던트나 참을 연결하기 좋지만 링크 굵기와 연결 고리를 확인해야 합니다. 커브 체인은 링크가 평평하게 눕는지, 로프 체인은 꼬임 구조가 손목에서 자연스럽게 움직이는지 봐야 합니다. 뱅글은 체인처럼 길이가 휘어지지 않아 손을 통과하는 치수와 내부 형태가 중요합니다.',
      '사진으로는 링크의 단면과 실제 두께를 판단하기 어렵습니다. 가능하면 샘플을 손목에 대보고 같은 폭에서도 속이 빈 중공인지 솔리드인지, 링크가 유연하게 움직이는지 확인하세요. 구조를 먼저 정해야 예상 중량과 잠금장치까지 계산할 수 있습니다.',
    ],
    bullets: [
      '케이블 체인: 가는 링크와 참 연결 위치 확인',
      '커브 체인: 링크가 평평하게 눕는 방향 확인',
      '로프 체인: 꼬임 구조와 유연성 확인',
      '뱅글: 내부 지름·타원 비율과 여닫는 방식 확인',
      '중공·솔리드 여부와 눌림 위험 비교',
    ],
    image: {
      src: '/Image/guide/gold-bracelet-design-types.webp',
      alt: '가는 케이블 체인, 커브 체인, 로프 체인과 금 뱅글 네 가지 금팔찌 디자인',
      caption: '체인 링크와 뱅글은 같은 길이 표기라도 손목에 닿는 면적, 움직임과 잠금 구조가 다릅니다.',
    },
  },
  {
    title: '14K·18K와 금색을 제작 사양으로 남기세요',
    paragraphs: [
      '금팔찌 주문제작에서는 “금색 팔찌”보다 소재를 구체적으로 적어야 합니다. 14K·18K 같은 순도와 옐로·화이트·로즈 계열의 색을 정하고, 화이트 계열은 최종 표면 마감과 도금 여부도 확인하세요.',
      '같은 외형이라도 합금과 구조, 완성 중량에 따라 견적과 착용감이 달라집니다. 참고 견적이 몇 g을 기준으로 하는지, 완성 후 실제 중량 차이를 어떤 방식으로 정산하는지 확인해야 제품을 받을 때 비교할 기준이 생깁니다.',
    ],
    bullets: [
      '14K·18K 등 금 순도',
      '옐로·화이트·로즈 계열 색상',
      '도금과 유광·무광 마감 여부',
      '견적의 기준 중량과 허용 범위',
      '완성 중량 차이의 정산 방식',
    ],
  },
  {
    title: '길이·폭·두께·중량을 한 세트로 확인하세요',
    paragraphs: [
      '팔찌의 폭만 넓히면 같은 비율로 튼튼해지는 것은 아닙니다. 링크 단면의 두께, 연결 고리, 납땜 면적과 내부 구조를 함께 봐야 합니다. 너무 얇은 링크는 일상 충격에 변형될 수 있고, 지나치게 무거우면 손목 아래로 돌아가거나 다른 물건에 부딪히기 쉽습니다.',
      'CAD를 사용하는 맞춤 제작은 화면에서 크기와 비율을 조정할 수 있지만 실제 제조 가능한 구조인지 검토해야 합니다. GIA의 CAD·CAM 교육 자료도 비례와 요소 관계, 비용·시간·크기와 제조 방식 안에서 내구성 있는 주얼리를 설계하는 것을 핵심으로 설명합니다.',
    ],
    bullets: [
      '잠금장치를 포함한 완성 전체 길이',
      '정면에서 보이는 링크 또는 판의 폭',
      '옆면 두께와 링크 단면',
      '솔리드·중공 구조와 예상 완성 중량',
      '뒤집힘, 처짐과 손목 아래로 돌아가는 정도',
    ],
  },
  {
    title: '잠금장치와 안전 구조를 팔찌 무게에 맞추세요',
    paragraphs: [
      '팔찌는 목걸이보다 손을 자주 움직이기 때문에 잠금장치의 크기와 조작성도 중요합니다. 랍스터형, 박스형, 토글형 등은 열고 닫는 방법이 다르고 팔찌 무게를 지지하는 방식도 다릅니다. 한 손으로 실제 체결할 수 있는지 샘플로 확인해보세요.',
      '무게가 있는 팔찌는 보조 안전고리나 이중 잠금이 필요한지 검토합니다. 참, 이니셜 판과 보석을 추가한다면 한쪽으로 무게가 쏠리지 않는지, 연결 고리가 체인보다 약한 부분이 되지 않는지도 확인해야 합니다.',
    ],
    bullets: [
      '한 손으로 열고 닫을 수 있는 잠금 방식',
      '팔찌 중량에 맞는 잠금장치 크기',
      '보조 안전고리 또는 이중 잠금 필요 여부',
      '참·이니셜 판·보석의 연결 위치와 균형',
      '침구·옷에 걸릴 수 있는 돌출부 확인',
    ],
  },
  {
    title: '제작 확인서와 수령 검수 항목을 준비하세요',
    paragraphs: [
      '디자인이 확정되면 제작 데이터 또는 원형, 주조, 링크 조립, 잠금장치 연결, 세공과 연마, 품질 검수가 이어집니다. GIA가 소개한 제조 공정도 왁스, 주조, 세팅, 최종 폴리싱과 품질 관리를 별도 단계로 구분합니다. 수정 가능 시점과 예상 수령일을 사양 확정일 기준으로 확인하세요.',
      '제작 확인서에는 소재, 색, 길이, 폭, 두께, 구조, 예상 중량, 잠금장치, 마감, 각인과 수령일을 남기세요. 받을 때는 실제 길이와 중량을 대조하고 링크 움직임, 잠금 체결, 납땜, 날카로운 부분과 착용 균형을 확인해야 합니다.',
    ],
    bullets: [
      '확정 디자인과 앞·옆면 치수',
      '금 순도·색·구조와 예상 중량',
      '잠금장치·안전고리·각인·마감',
      '제작 시작일, 예상 완료일과 수정 기준',
      '수령 시 길이·중량·링크·잠금·표면 검수',
    ],
  },
]

const cautions = [
  '참고 사진만으로 링크의 실제 두께와 중량을 알 수 없으므로 제작 전 숫자로 된 완성 사양을 확인하세요.',
  '중공 팔찌는 같은 외형의 솔리드 제품보다 가벼울 수 있지만 눌림과 변형 시 수리 조건이 달라질 수 있습니다.',
  '선물용 팔찌는 착용자 손목을 직접 재기 어렵기 때문에 길이 수정 가능 범위와 추가 기간·비용을 먼저 확인하세요.',
]

const relatedLinks = [
  { to: '/guide/bracelet-size-measuring-guide', label: '팔찌 사이즈 재는 법', description: '손목 둘레와 착용 여유를 계산하세요' },
  { to: '/guide/hollow-vs-solid-gold-jewelry', label: '중공·솔리드 금제품 차이', description: '중량과 눌림 위험을 비교하세요' },
  { to: '/custom', label: '주문제작 안내', description: '디자인 상담과 제작 접수 방법' },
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
        { name: '금팔찌 주문제작', path: pagePath },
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
      { label: '귀족 · 팔찌 주문제작 절차', url: 'https://noblessegold.com/custom', note: '참고 디자인과 손목 둘레, 희망 수령일을 기준으로 상담합니다.' },
    ]"
    category="주문"
    keyword="금팔찌 주문제작"
    inquiry-type="custom"
    inquiry-topic="금팔찌 주문제작 상담"
    title="금팔찌 주문제작, 길이·굵기·체인·잠금장치 정하는 법"
    lead="금팔찌 주문제작은 손목 둘레와 사진만 전달해서 끝나는 주문이 아닙니다. 완성 길이, 체인 또는 뱅글 구조, 14K·18K, 폭·두께·중량, 잠금장치와 마감까지 숫자와 방식으로 확정해야 견적과 착용감을 정확하게 비교할 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="금 커브 체인 팔찌와 줄자, 디자인 카드로 준비하는 금팔찌 주문제작"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
