<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/jongno-jewelry-store-visit-guide'
const pageTitle = '종로 금은방 방문 예약, 상담 전 준비하면 좋은 것 | 귀족'
const pageDescription = '종로 금은방 방문 예약이 필요한 경우와 상담 전 준비할 사진, 예산, 희망 수령일, 수리·주문제작·예물 상담 체크리스트를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/jongno-jewelry-visit-consultation.webp`
const publishedAt = '2026-07-08'
const updatedAt = '2026-09-06'

const faqItems = [
  {
    question: '종로 금은방은 예약 없이 방문해도 되나요?',
    answer: '간단한 제품 상담은 방문 상담도 가능하지만, 예물·주문제작·수리처럼 확인할 내용이 많다면 미리 연락하고 방문하는 편이 좋습니다. 매장 상황에 따라 대기 시간이 생길 수 있습니다.',
  },
  {
    question: '방문 전 사진만 보내도 견적을 알 수 있나요?',
    answer: '사진으로 대략적인 상담 방향은 잡을 수 있지만, 중량·순도·세팅 상태·손상 정도는 실물 확인이 필요합니다. 전체 사진과 문제 부위 근접 사진을 함께 보내면 상담이 빨라집니다.',
  },
  {
    question: '종로 금은방 방문 전에 예산을 꼭 정해야 하나요?',
    answer: '정확한 금액을 확정하지 않아도 됩니다. 다만 희망 예산 범위를 알려주시면 14K·18K·순금, 중량, 디자인 범위를 좁혀 상담할 수 있습니다.',
  },
  {
    question: '수리 상담도 같은 준비물이 필요한가요?',
    answer: '수리 상담은 제품 전체 사진, 손상 부위 사진, 마지막 수리 시점, 희망 수령일이 중요합니다. 반지 사이즈 조절이나 체인 수리는 실물 상태에 따라 가능 여부가 달라집니다.',
  },
]

const quickAnswers = [
  '종로 금은방 방문 예약은 필수는 아니지만, 예물·주문제작·수리 상담은 미리 연락하면 대기와 재방문을 줄일 수 있습니다.',
  '상담 전에는 원하는 디자인 사진, 예산 범위, 희망 수령일, 현재 제품 사진을 준비하는 것이 가장 효과적입니다.',
  '가격 비교는 디자인명보다 소재, 중량, 세팅, 공임, 사후관리 조건을 같은 기준으로 맞춰야 정확합니다.',
]

const sections = [
  {
    title: '종로 금은방 방문 예약, 언제 하는 게 좋을까요',
    paragraphs: [
      '종로 금은방 방문 예약을 검색하는 분들은 보통 “그냥 가도 되는지”, “무엇을 준비해야 상담이 빠른지”가 궁금한 경우가 많습니다. 간단히 제품을 둘러보거나 금·은 매입 가능 여부를 확인하는 정도라면 방문 상담도 가능하지만, 예물·커플링·주문제작·수리처럼 확인할 내용이 많은 상담은 미리 연락하고 방문하는 편이 좋습니다.',
      '예약이라는 말이 거창할 필요는 없습니다. 방문 날짜와 상담 목적, 대략적인 품목만 알려주셔도 매장에서 확인할 자료를 미리 준비할 수 있습니다. 특히 반지 사이즈 조절, 체인 수리, 금 리폼, 다이아 상담은 실물 확인이 필요해도 사전 사진이 있으면 상담 시간이 줄어듭니다.',
    ],
    bullets: [
      '방문 상담: 제품 구경, 간단 문의, 기본 견적 방향 확인',
      '사전 연락 추천: 예물, 커플링, 주문제작, 수리, 리폼, 다이아 상담',
      '미리 알려주면 좋은 것: 상담 품목, 예산 범위, 희망 수령일, 참고 사진',
    ],
    image: {
      src: '/Image/guide/jongno-jewelry-visit-checklist.webp',
      alt: '종로 금은방 방문 예약 전 준비할 체크리스트와 주얼리 상담 도구',
      caption: '방문 전 상담 목적과 사진, 예산 범위만 정리해도 매장 상담 시간이 훨씬 줄어듭니다.',
    },
  },
  {
    title: '상담 목적별로 준비할 것이 다릅니다',
    paragraphs: [
      '종로 금은방 상담은 목적에 따라 필요한 정보가 달라집니다. 새 제품 구매 상담이라면 원하는 디자인 사진과 착용 목적이 중요하고, 수리 상담이라면 손상 부위와 소재 확인이 먼저입니다. 예물 상담은 두 분의 일정과 예산, 반지 소재, 다이아 여부까지 함께 봐야 합니다.',
      '준비가 많아 보이지만 핵심은 간단합니다. “무엇을 하려는지”, “언제까지 필요한지”, “어느 정도 예산인지”, “참고할 사진이 있는지” 네 가지를 정리해오시면 됩니다.',
    ],
    bullets: [
      '구매 상담: 원하는 디자인 사진, 소재 후보, 착용 용도',
      '예물 상담: 예식·촬영 일정, 예산 상한선, 웨딩밴드·다이아 여부',
      '수리 상담: 제품 전체 사진, 손상 부위 근접 사진, 소재 각인',
      '리폼 상담: 기존 금제품 사진, 중량·순도 확인 가능 여부, 원하는 새 디자인',
      '매입 상담: 제품 종류, 보증서·감정서 여부, 방문 가능 시간',
    ],
  },
  {
    title: '사진은 이렇게 보내면 상담이 빨라집니다',
    paragraphs: [
      '카톡이나 전화 문의 전에 사진을 준비하면 상담이 훨씬 정확해집니다. 전체 사진만 있으면 디자인은 보이지만 세팅 상태, 끊어진 위치, 각인, 잠금장식 구조를 확인하기 어렵습니다. 그래서 전체 사진과 근접 사진을 나눠 찍는 것이 좋습니다.',
      '반지는 앞면, 옆면, 안쪽 각인을 찍고, 목걸이와 팔찌는 전체 길이와 잠금장식, 끊어진 부위를 찍어주세요. 다이아나 유색석이 있는 제품은 보석 주변 발 상태도 가까이 찍으면 좋습니다.',
    ],
    bullets: [
      '전체 형태가 보이는 사진 1장',
      '문제 부위 또는 원하는 디자인 포인트 근접 사진',
      '14K·18K·585·750 등 각인 사진',
      '보석 세팅, 잠금장식, 체인 연결 부위 사진',
      '착용 예정일 또는 수령 희망일',
    ],
  },
  {
    title: '가격 비교는 같은 조건으로 맞춰야 합니다',
    paragraphs: [
      '종로 금은방 여러 곳을 비교할 때는 “이 반지 얼마예요?”보다 조건을 맞추는 것이 중요합니다. 같은 디자인처럼 보여도 소재, 폭, 두께, 중량, 보석 세팅, 마감 방식에 따라 견적이 달라집니다. 특히 금시세가 반영되는 제품은 상담 날짜가 달라져도 금액 차이가 생길 수 있습니다.',
      '비교 견적을 받을 때는 14K인지 18K인지, 완성 중량은 어느 정도인지, 각인과 사이즈 조절이 포함되는지, 사후관리 범위가 어디까지인지 함께 확인하세요. 그래야 낮은 가격이 실제로 유리한 조건인지 판단할 수 있습니다.',
    ],
    bullets: [
      '소재: 14K, 18K, 순금, 백금, 화이트골드',
      '중량: 완성 중량 또는 예상 중량',
      '디자인: 폭, 두께, 보석 세팅, 무광·유광 마감',
      '포함 사항: 각인, 사이즈 조절, 세척·광택, 보증 범위',
      '일정: 제작 기간과 수령 가능 날짜',
    ],
  },
  {
    title: '방문 전 이렇게 문의해보세요',
    paragraphs: [
      '처음 문의할 때 문장을 길게 쓸 필요는 없습니다. 상담 목적과 사진, 예산, 희망 날짜만 알려주시면 됩니다. 예를 들어 “커플링 14K로 보고 있고 예산은 한 쌍 기준 00만원대, 다음 달 초 수령 가능할까요?”처럼 보내면 상담 방향이 바로 잡힙니다.',
      '수리라면 “금목걸이 잠금장식이 끊어졌고, 사진 첨부했습니다. 이번 주 안에 수리 가능할까요?”처럼 증상과 희망 날짜를 같이 적어주세요. 방문 전에 가능한 범위를 먼저 확인하면 불필요한 이동과 대기를 줄일 수 있습니다.',
    ],
    bullets: [
      '상담 품목: 반지, 목걸이, 예물, 수리, 매입 등',
      '원하는 방향: 구매, 주문제작, 리폼, 수리, 감정 상담',
      '예산 범위: 정확하지 않아도 대략적인 상한선',
      '희망 일정: 착용일, 선물일, 촬영일, 예식일',
      '첨부 사진: 참고 디자인 또는 현재 제품 상태',
    ],
  },
]

const cautions = [
  '사진 상담은 방향을 잡는 데 도움이 되지만, 최종 견적과 수리 가능 여부는 실물 확인 후 달라질 수 있습니다.',
  '금시세와 재료 수급에 따라 같은 디자인도 상담 시점마다 가격이 달라질 수 있습니다.',
  '예물·주문제작 상담은 결정해야 할 항목이 많아 여유 있게 방문 일정을 잡는 것이 좋습니다.',
]

const relatedLinks = [
  { to: '/contact', label: '방문 상담 문의', description: '사진과 일정으로 먼저 상담하기' },
  { to: '/custom', label: '주문제작 안내', description: '원하는 디자인 제작 기준 보기' },
  { to: '/repair', label: '수리·AS 안내', description: '수리 가능 여부와 상담 방법' },
  { to: '/guide/silver-buying', label: '은 매입 상담 준비', description: '은제품의 순도·중량과 방문 전 확인할 내용' },
  { to: '/guide/jongno-jewelry-wholesale-method', label: '도매 거래 상담 준비', description: '품목·수량·소재와 희망 납기를 정리하는 방법' },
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
        { name: '종로 금은방 방문 예약', path: pagePath },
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
        dateModified: updatedAt,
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
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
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
      { label: '귀족 · 매장 위치와 운영 시간', url: 'https://noblessegold.com/contact', note: '방문 전 주소와 정기 휴무를 확인하세요.' },
    ]"
    category="주문"
    keyword="종로 금은방 방문 예약"
    inquiry-type="custom"
    inquiry-topic="종로 금은방 방문 상담"
    title="종로 금은방 방문 예약, 상담 전 준비하면 좋은 것"
    lead="종로 금은방 방문 예약을 꼭 해야 하는지, 그냥 가도 되는지 헷갈릴 때가 많습니다. 예물·커플링·주문제작·수리·매입 상담은 준비한 사진과 예산, 희망 수령일에 따라 상담 속도와 정확도가 크게 달라집니다."
    :published-at="publishedAt"
    :updated-at="updatedAt"
    :hero-image="ogImage"
    hero-alt="종로 금은방 방문 예약 전 주얼리 상담 준비 이미지"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
