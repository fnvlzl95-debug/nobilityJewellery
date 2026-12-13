<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-jewelry-remodeling-cost'
const pageTitle = '금 리폼 비용, 오래된 금제품을 새 반지·목걸이로 바꾸는 기준 | 귀족'
const pageDescription = '금 리폼 비용은 기존 금 중량, 순도, 새 디자인, 세공 공임, 추가 금 사용 여부에 따라 달라집니다. 오래된 금제품 리폼 전 확인할 기준을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/gold-jewelry-remodeling-cost.webp`
const publishedAt = '2026-05-18'
const updatedAt = '2026-09-05'

const faqItems = [
  {
    question: '금 리폼 비용은 무엇으로 정해지나요?',
    answer: '기존 금제품의 순도와 중량, 새로 만들 디자인, 세공 공임, 추가 금 사용 여부, 보석 세팅 여부에 따라 달라집니다.',
  },
  {
    question: '오래된 금반지를 녹여서 새 반지로 만들 수 있나요?',
    answer: '가능한 경우가 많습니다. 다만 기존 금의 순도, 상태, 중량과 새 디자인에 필요한 금 양을 확인해야 정확한 상담이 가능합니다.',
  },
  {
    question: '금 리폼이 새 제품 구매보다 항상 저렴한가요?',
    answer: '항상 그렇지는 않습니다. 기존 금을 활용해 금값 부담은 줄일 수 있지만, 디자인에 따라 세공 공임과 추가 금 비용이 발생할 수 있습니다.',
  },
  {
    question: '리폼과 수리는 어떻게 다른가요?',
    answer: '수리는 기존 형태를 고쳐 쓰는 작업이고, 리폼은 기존 금제품을 활용해 새 디자인의 반지·목걸이·팔찌 등으로 다시 제작하는 작업입니다.',
  },
]

const quickAnswers = [
  '금 리폼 비용은 기존 금값을 빼고 공임만 보는 방식이 아니라, 순도·중량·디자인·추가 금까지 함께 계산합니다.',
  '오래된 금반지, 금목걸이, 금팔찌는 상태와 순도 확인 후 새 반지·목걸이로 리폼 상담이 가능합니다.',
  '리폼 전에는 기존 제품 사진, 보유 중량, 원하는 디자인 사진, 예산 범위를 준비하면 상담이 빨라집니다.',
]

const sections = [
  {
    title: '금 리폼 비용, 어떤 기준으로 정해질까요',
    paragraphs: [
      '금 리폼 비용은 오래된 금제품을 새 반지나 목걸이로 바꾸고 싶을 때 가장 많이 묻는 검색 키워드입니다. 하지만 비용은 “리폼 얼마예요?” 한마디로 고정되지 않습니다. 기존 금의 순도와 중량, 새 디자인의 구조, 세공 공임, 추가 금 사용 여부가 함께 반영됩니다.',
      '예를 들어 오래된 18K 금반지를 새 커플링이나 어머니 목걸이 펜던트로 바꾸는 경우, 기존 금을 그대로 활용할 수 있는지 먼저 확인합니다. 새 디자인에 필요한 중량이 더 많다면 추가 금 비용이 생기고, 보석 세팅이나 표면 마감이 들어가면 공임도 달라집니다.',
    ],
    bullets: [
      '기존 금 순도: 24K, 18K, 14K 여부 확인',
      '기존 금 중량: 실제 사용 가능한 금 양 확인',
      '새 디자인: 반지, 목걸이, 팔찌, 펜던트 구조 확인',
      '추가 작업: 보석 세팅, 광택, 무광, 각인, 체인 연결',
      '추가 금: 기존 금만으로 부족할 때 발생',
    ],
    image: {
      src: '/Image/guide/gold-jewelry-remodeling-cost.webp',
      alt: '금 리폼 비용 상담을 위한 오래된 금반지와 새 반지 디자인',
      caption: '금 리폼 비용은 기존 금 중량과 새 디자인에 필요한 세공 범위를 함께 봐야 정확합니다.',
    },
  },
  {
    title: '오래된 금제품 리폼이 유리한 경우',
    paragraphs: [
      '오래된 금제품 리폼은 추억이 담긴 제품을 새 디자인으로 다시 착용하고 싶을 때 유리합니다. 부모님께 받은 금반지, 유행이 지난 금목걸이, 끊어진 금팔찌처럼 보관만 하고 있던 제품을 새 반지·목걸이·펜던트로 바꾸면 실사용 가치가 높아집니다.',
      '특히 금시세가 높은 시기에는 기존 금을 활용하는 의미가 큽니다. 새 제품을 전부 구매하는 것보다 기존 금의 중량을 반영해 상담할 수 있기 때문입니다. 다만 디자인이 복잡하거나 추가 금이 많이 필요하면 예상보다 비용이 올라갈 수 있습니다.',
    ],
    bullets: [
      '추억이 있는 금제품을 버리지 않고 다시 착용하고 싶을 때',
      '유행 지난 금반지나 금목걸이를 현대적인 디자인으로 바꾸고 싶을 때',
      '끊어지거나 변형된 금제품을 수리보다 새 디자인으로 바꾸고 싶을 때',
      '기존 금 중량을 활용해 새 제품 제작 부담을 줄이고 싶을 때',
    ],
    image: {
      src: '/Image/guide/gold-remodeling-before-after.webp',
      alt: '오래된 금제품을 새 반지와 목걸이로 리폼하는 전후 이미지',
      caption: '보관만 하던 금제품도 상태와 중량이 맞으면 새 반지·목걸이 디자인으로 다시 제작할 수 있습니다.',
    },
  },
  {
    title: '금 리폼 비용이 올라가는 대표 상황',
    links: [{ to: '/guide/diamond-ring-lower-setting-remodel', label: '다이아를 살리고 세팅 높이만 낮출 때 확인할 구조' }],
    paragraphs: [
      '금 리폼 비용이 올라가는 가장 흔한 상황은 새 디자인에 필요한 금 양이 기존 제품보다 많은 경우입니다. 얇은 반지를 폭 넓은 반지로 바꾸거나, 작은 펜던트를 중량감 있는 목걸이로 바꾸려면 추가 금이 필요할 수 있습니다.',
      '보석 세팅도 비용에 영향을 줍니다. 다이아, 큐빅, 유색석을 새로 세팅하거나 기존 보석을 분리해 다시 물리는 작업은 세공 난이도가 올라갑니다. 표면 무광 처리, 각인, 체인 연결, 잠금장치 교체도 견적에 포함될 수 있습니다.',
    ],
    bullets: [
      '새 디자인이 기존 금 중량보다 더 많은 금을 필요로 할 때',
      '다이아·큐빅·유색석 세팅 또는 재세팅이 들어갈 때',
      '목걸이 체인, 잠금장치, 연결 부속을 새로 맞출 때',
      '무광·유광 혼합, 깊은 각인, 복잡한 패턴이 들어갈 때',
      '기존 제품 상태가 많이 손상되어 분리 작업이 필요한 경우',
    ],
  },
  {
    title: '반지·목걸이·팔찌 리폼 방식별 차이',
    links: [{ to: '/guide/single-earring-to-pendant-remodel', label: '한 짝 귀걸이를 펜던트로 바꿀 때 남길 부분' }],
    paragraphs: [
      '반지 리폼은 기존 금반지를 녹여 새 반지로 만들거나, 기존 보석을 살려 디자인만 바꾸는 방식이 많습니다. 목걸이 리폼은 펜던트를 새로 만들거나 기존 체인을 활용할지에 따라 방향이 달라집니다. 팔찌 리폼은 중량과 잠금장치 구조가 중요합니다.',
      '리폼은 단순히 금을 녹이는 작업만이 아닙니다. 착용 목적, 디자인 균형, 내구성, 사후 수리 가능성까지 함께 봐야 합니다. 종로금은방에서 상담할 때는 원하는 완성품 사진을 보여주면 가능한 제작 방식과 비용 범위를 빠르게 좁힐 수 있습니다.',
    ],
    bullets: [
      '반지 리폼: 기존 보석 재사용 여부와 사이즈 조절 가능성 확인',
      '목걸이 리폼: 체인 재사용, 펜던트 제작, 길이 조정 확인',
      '팔찌 리폼: 중량, 잠금장치, 착용 내구성 확인',
      '펜던트 리폼: 기존 금 활용과 새 체인 조합 가능',
    ],
    image: {
      src: '/Image/guide/gold-remodeling-workshop.webp',
      alt: '금 리폼 제작 방식과 세공 도구가 놓인 작업대',
      caption: '반지·목걸이·팔찌 리폼은 디자인뿐 아니라 내구성과 사후 관리까지 함께 고려해야 합니다.',
    },
  },
  {
    title: '금 리폼 상담 전 준비하면 좋은 것',
    paragraphs: [
      '금 리폼 비용을 빠르게 확인하려면 기존 제품과 원하는 디자인 정보를 함께 준비하는 것이 좋습니다. 제품을 직접 가져오면 가장 정확하지만, 방문 전이라면 사진과 대략적인 중량, 14K·18K·24K 각인 여부를 먼저 보내주셔도 상담 방향을 잡을 수 있습니다.',
      '최종 견적은 실제 제품 확인 후 달라질 수 있습니다. 기존 금을 얼마나 활용할 수 있는지, 추가 금이 필요한지, 보석을 재사용할 수 있는지 현장에서 확인해야 하기 때문입니다. 그래도 아래 정보를 준비하면 첫 상담부터 훨씬 구체적으로 이야기할 수 있습니다.',
    ],
    bullets: [
      '리폼할 기존 금제품 사진',
      '제품 안쪽 각인: 14K, 18K, 24K, 585, 750 등',
      '대략적인 중량 또는 보증서 정보',
      '원하는 새 디자인 참고 사진 2~3장',
      '반지·목걸이·팔찌 중 만들고 싶은 품목',
      '예산 범위와 희망 수령일',
    ],
  },
]

const cautions = [
  '리폼 견적은 실제 금제품의 순도와 중량 확인 후 정확해집니다.',
  '도금 제품이나 금 함량 확인이 어려운 제품은 리폼 가능 여부가 달라질 수 있습니다.',
  '기존 보석은 상태와 크기에 따라 재사용이 어려울 수 있으므로 현장 확인이 필요합니다.',
]

const relatedLinks = [
  { to: '/guide/gold-jewelry-remodeling-time', label: '금 리폼 기간', description: '디자인 확정부터 수령까지 일정을 확인하세요' },
  { to: '/custom', label: '주문제작 안내', description: '원하는 디자인으로 새 주얼리를 제작하고 싶다면' },
  { to: '/guide/diamond-ring-resetting-cost', label: '다이아 반지 리세팅 비용', description: '기존 다이아 재사용 견적을 확인하세요' },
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
        { name: '금 리폼 비용', path: pagePath },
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
      { label: '귀족 · 리폼과 주문제작 상담', url: 'https://noblessegold.com/custom', note: '보유 제품을 활용할 수 있는 범위에 따라 작업과 견적이 달라집니다.' },
    ]"
    :updated-at="updatedAt"
    category="비용"
    keyword="금 리폼 비용"
    inquiry-type="custom"
    inquiry-topic="금 리폼 비용"
    title="금 리폼 비용, 오래된 금제품을 새 반지·목걸이로 바꾸는 기준"
    lead="금 리폼 비용은 오래된 금제품을 새 반지·목걸이로 다시 만들기 전 꼭 확인해야 할 기준입니다. 기존 금의 순도와 중량, 새 디자인의 세공 난이도, 추가 금 사용 여부, 보석 세팅까지 함께 봐야 실제 리폼 견적을 정확히 판단할 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="금 리폼 비용 상담"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
